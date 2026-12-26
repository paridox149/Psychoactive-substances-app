# Tools for the models: shapes, materials, the stage with its lights. Used by kinds.py and render.py.
import bpy, bmesh, math, random, sys, colorsys
from mathutils import Vector, Matrix, noise, Euler
R=random.Random()
def lin(h,a=1):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
    return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(a,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
C=lambda:bpy.context.scene.collection
def obj(me,name='o',mat=None,smooth=True):
    o=bpy.data.objects.new(name,me); C().objects.link(o)
    if mat: me.materials.append(mat)
    if smooth and me.polygons: me.shade_smooth()
    return o
def mesh(v,f,mat=None,smooth=True):
    me=bpy.data.meshes.new('m'); me.from_pydata(v,[],f); me.update(); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return obj(me,mat=mat,smooth=smooth)
def place(o,loc=(0,0,0),rot=(0,0,0),s=1):
    o.location=loc; o.rotation_euler=rot; o.scale=(s,s,s) if not hasattr(s,'__len__') else s; return o
def mod(o,t,**k):
    m=o.modifiers.new(t,t)
    for a,b in k.items(): setattr(m,a,b)
    return m
def lathe(prof,n=96,mat=None,fn=None,smooth=True):
    v=[];f=[];m=len(prof)
    for i in range(n):
        a=2*math.pi*i/n
        for j,(r,z) in enumerate(prof):
            q=(r*math.cos(a),r*math.sin(a),z); v.append(fn(q,a,j/(m-1)) if fn else q)
    for i in range(n):
        for j in range(m-1):
            a,b=i*m+j,((i+1)%n)*m+j; f.append((a,b,b+1,a+1))
    o=mesh(v,f,mat,smooth)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); return o
def spline(pts,n=60):
    """smooth profile through points (Catmull-Rom)"""
    P=[pts[0]]+list(pts)+[pts[-1]];out=[]
    for i in range(1,len(P)-2):
        for k in range(n//(len(pts)-1)):
            t=k/(n//(len(pts)-1));a,b,c,d=P[i-1],P[i],P[i+1],P[i+2]
            out.append(tuple(.5*((2*b[q])+(-a[q]+c[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(-a[q]+3*b[q]-3*c[q]+d[q])*t**3) for q in range(len(b))))
    out.append(tuple(pts[-1]));return [(max(0,p[0]),*p[1:]) for p in out]
def mat(col='#ffffff',rough=.5,metal=0,trans=0,ior=1.5,sss=0,ssr=(1,.6,.4),sscale=.1,coat=0,crough=.05,bump=None,vary=None,sheen=0,emit=0,vol=None,rvar=0):
    """bump: list of (kind,scale,strength[,detail]); vary: (colour2, scale, lo, hi)"""
    m=bpy.data.materials.new('m'); m.use_nodes=True; T=m.node_tree; N=T.nodes; L=T.links; p=N['Principled BSDF']; I=p.inputs
    c=lin(col) if isinstance(col,str) else col
    I['Base Color'].default_value=c; I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['IOR'].default_value=ior
    I['Transmission Weight'].default_value=trans; I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=ssr; I['Subsurface Scale'].default_value=sscale
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=crough; I['Sheen Weight'].default_value=sheen
    if emit: I['Emission Color'].default_value=c; I['Emission Strength'].default_value=emit
    co=N.new('ShaderNodeTexCoord').outputs['Object']
    def tex(kind,scale,detail=6,rough=.6):
        if kind=='voro': t=N.new('ShaderNodeTexVoronoi'); t.inputs['Scale'].default_value=scale; o=t.outputs['Distance']
        else: t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=detail; t.inputs['Roughness'].default_value=rough; o=t.outputs['Fac']
        v=co
        if isinstance(kind,tuple): mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=kind; L.new(co,mp.inputs[0]); v=mp.outputs[0]
        L.new(v,t.inputs['Vector']); return o
    if vary:
        c2,s,lo,hi=vary[:4]; r=N.new('ShaderNodeValToRGB'); L.new(tex(vary[4] if len(vary)>4 else 'n',s),r.inputs[0]); r.color_ramp.elements[0].position=lo; r.color_ramp.elements[1].position=hi
        r.color_ramp.elements[0].color=c; r.color_ramp.elements[1].color=lin(c2); L.new(r.outputs[0],I['Base Color'])
    prev=None
    for b in bump or []:
        n=N.new('ShaderNodeBump'); n.inputs['Strength'].default_value=1; n.inputs['Distance'].default_value=b[2]; L.new(tex(b[0],b[1],b[3] if len(b)>3 else 6),n.inputs['Height'])
        if prev: L.new(prev,n.inputs['Normal'])
        prev=n.outputs[0]
    if prev:
        L.new(prev,I['Normal'])
        if coat: L.new(prev,I['Coat Normal'])
    if vol: a=N.new('ShaderNodeVolumeAbsorption'); a.inputs['Color'].default_value=lin(vol[0]); a.inputs['Density'].default_value=vol[1]; L.new(a.outputs[0],N['Material Output'].inputs['Volume'])
    return m
def fbm(p,s,o=5): return noise.fractal(Vector(p)*s,1,2,o)
def light(loc,to,size,power,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=power; l.color=col[:3]; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); C().objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def stage(hue,cam=(0,-7.2,2.7),aim=(0,0,.72),lens=78,res=900,samples=96,floor=True,key=1,rim=1,fill=1,glow=.85,see=True):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=samples; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
    c.max_bounces=14; c.transmission_bounces=12; c.transparent_max_bounces=12; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6
    s.render.film_transparent=True; c.film_transparent_glass=see; c.film_transparent_roughness=.3
    s.render.resolution_x=s.render.resolution_y=res; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='Khronos PBR Neutral'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    h=lin(hue); b.inputs[0].default_value=(h[0]*.5+.5,h[1]*.5+.5,h[2]*.5+.5,1); b.inputs[1].default_value=.16*fill
    T=w.node_tree; lp=T.nodes.new('ShaderNodeLightPath'); tc=T.nodes.new('ShaderNodeTexCoord'); sx=T.nodes.new('ShaderNodeSeparateXYZ'); T.links.new(tc.outputs['Generated'],sx.inputs[0])
    rp=T.nodes.new('ShaderNodeValToRGB'); T.links.new(sx.outputs['Z'],rp.inputs[0]); e=rp.color_ramp.elements; e[0].position=.0; e[0].color=(h[0]*.25+.05,h[1]*.25+.05,h[2]*.25+.05,1); e[1].position=.8; e[1].color=(1,1,1,1); q=e.new(.34); q.color=(h[0]*.42+.36,h[1]*.42+.36,h[2]*.42+.36,1)
    b2=T.nodes.new('ShaderNodeBackground'); T.links.new(rp.outputs[0],b2.inputs[0]); b2.inputs[1].default_value=glow; mx=T.nodes.new('ShaderNodeMixShader'); mt=T.nodes.new('ShaderNodeMath'); mt.operation='MAXIMUM'
    T.links.new(lp.outputs['Is Transmission Ray'],mt.inputs[0]); T.links.new(lp.outputs['Is Glossy Ray'],mt.inputs[1]); T.links.new(mt.outputs[0],mx.inputs[0]); T.links.new(b.outputs[0],mx.inputs[1]); T.links.new(b2.outputs[0],mx.inputs[2]); T.links.new(mx.outputs[0],T.nodes['World Output'].inputs[0])
    d=bpy.data.cameras.new('c'); d.lens=lens; o=bpy.data.objects.new('c',d); C().objects.link(o); o.location=cam; o.rotation_euler=(Vector(aim)-Vector(cam)).to_track_quat('-Z','Y').to_euler(); s.camera=o
    m=max(h[:3]); hv=tuple((x/m)**1.25 for x in h[:3])
    light((-3.2,-3,5.2),(0,0,.6),2.6,330*key,(1,.97,.93))          # key, soft, from the upper left
    light((3.8,2.6,2.2),(0,0,.7),1.2,300*rim,hv,3.4)                # rim, in the substance's colour
    light((-3.6,3.0,1.6),(0,0,.7),1.0,190*rim,hv,3.2)
    light((0,3.6,4.4),(0,0,.8),3.2,200*rim,(1,1,1),.7)             # thin white hair light
    light((2.8,-4.5,1.2),(0,0,.6),2.2,38*fill,hv)
    if floor:
        bpy.ops.mesh.primitive_plane_add(size=30); f=bpy.context.object; f.is_shadow_catcher=True; f.visible_transmission=False; f.visible_glossy=False
def render(path): bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
