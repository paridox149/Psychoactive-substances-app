# The objects: one function for each kind of form in data/substances. Sizes are in Blender's units, about 2.5 across for the largest.
from lib import *
def hull(pts,mat,bev=.012):
    me=bpy.data.meshes.new('h'); bm=bmesh.new(); [bm.verts.new(p) for p in pts]; bmesh.ops.convex_hull(bm,input=bm.verts)
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS'); bmesh.ops.dissolve_limit(bm,angle_limit=.12,verts=bm.verts,edges=bm.edges); bm.to_mesh(me); bm.free()
    o=obj(me,mat=mat,smooth=False); 
    if bev: mod(o,'BEVEL',width=bev,segments=2,limit_method='ANGLE')
    return o
def shard(L,W,mat,irr=.25,sides=6,tip=.35,flat=1):
    P=[];a0=R.random()*6
    for i in range(sides):
        a=a0+2*math.pi*i/sides+R.uniform(-irr,irr); r=W*R.uniform(1-irr,1+irr)
        P+=[(r*math.cos(a),r*math.sin(a)*flat,0),(r*.96*math.cos(a),r*.96*math.sin(a)*flat,L*(1-tip)*R.uniform(1-irr*.5,1+irr*.3))]
    P+=[(W*R.uniform(-.4,.4),W*R.uniform(-.3,.3)*flat,L),(W*R.uniform(-.5,.5),W*R.uniform(-.4,.4)*flat,L*.95)]
    return hull(P,mat)
def crystal(c,c2,o):
    k=dict(n=15,L=1.55,W=.2,irr=.22,tint=c,den=.5,rough=.03,flat=1,spread=.95,chips=16,sides=6,cloud=0); k.update(o)
    g=mat('#ffffff',k['rough'],trans=1,ior=1.56,vol=(k['tint'],k['den']),bump=[('n',9,.006,3)]) if not k['cloud'] else mat(c,k['rough'],trans=1-k['cloud'],ior=1.5,sss=.5,sscale=.3,vol=(k['tint'],k['den']),bump=[('n',7,.012,5)])
    n=k['n']
    for i in range(n):
        t=i/(n-1); a=i*2.39996+R.uniform(-.3,.3); tilt=(t**.7)*k['spread']*R.uniform(.85,1.1); L=k['L']*(1-.52*t)*R.uniform(.82,1.12)
        s=shard(L,k['W']*R.uniform(.7,1.25)*(1-.25*t),g,k['irr'],k['sides'],flat=k['flat'])
        place(s,(.34*t*math.cos(a),.34*t*math.sin(a),-.05),(0,tilt,a))
        s.rotation_euler=(Matrix.Rotation(a,3,'Z')@Matrix.Rotation(tilt,3,'Y')@Matrix.Rotation(R.random()*6,3,'Z')).to_euler()
    for i in range(k['chips']):
        a=R.random()*6.28; d=R.uniform(.85,1.5); L=R.uniform(.12,.34); s=shard(L,L*.32,g,.3,5); place(s,(d*math.cos(a),d*math.sin(a)*.8,L*.25),(math.pi/2+R.uniform(-.2,.2),R.random()*6,R.random()*6))
def powder(c,c2,o):
    k=dict(h=.92,r=1.28,clump=.05,grain=.012,n=1500,dark=None,lumps=26); k.update(o)
    dk=k['dark'] or '#%02x%02x%02x'%tuple(int(int(c[i:i+2],16)*.86) for i in (1,3,5))
    m=mat(c,.95,sss=.35,sscale=.05,vary=(dk,5,.35,.75),bump=[('n',28,.03,8),('n',120,.012,4)],sheen=.15)
    N=260;v=[];f=[];sd=R.uniform(0,90)
    for i in range(N+1):
        for j in range(N+1):
            x=(i/N*2-1)*1.75;y=(j/N*2-1)*1.75;d=math.hypot(x,y)/k['r']
            ang=math.atan2(y,x);d*=1+.07*noise.noise(Vector((math.cos(ang)*1.4+sd,math.sin(ang)*1.4,0)))
            z=k['h']*(max(0,1-d)**1.12)*(1-.13*math.exp(-d*d*60)) if d<1 else 0
            w=min(1,max(0,(1.05-d)*3.2)); z+=w*(fbm((x+sd,y,0),2.2,4)*.05+k['clump']*max(0,fbm((x,y+sd,3),7,5))+.012*fbm((x,y,7),26,3))
            z-=.03*(1-w)*(d>1) ; v.append((x,y,z if d<1.12 else -.05))
    for i in range(N):
        for j in range(N): a=i*(N+1)+j; f.append((a,a+N+1,a+N+2,a+1))
    base=mesh(v,f,m)
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1); me=bpy.data.meshes.new('g'); 
    for q in bm.verts: q.co*=R.uniform(.75,1.2)
    bm.to_mesh(me); bm.free(); me.materials.append(mat(c,.9))
    def drop(s,d):
        a=R.random()*6.28; x=d*math.cos(a);y=d*math.sin(a); e=d/k['r']; z=k['h']*max(0,1-e)**1.12 if e<1 else 0
        o=bpy.data.objects.new('g',me); C().objects.link(o); place(o,(x,y,z+s*.4),(R.random()*6,R.random()*6,0),(s*R.uniform(.7,1.3),s,s*R.uniform(.6,1)))
    for i in range(k['n']): drop(k['grain']*R.uniform(.5,1.9),k['r']*(R.uniform(.05,1.02) if R.random()<.55 else 1+abs(R.gauss(0,.13))))
    for i in range(k['lumps']): drop(R.uniform(.025,.06),k['r']*R.uniform(.6,1.12))
def tablet1(r,t,m,score=True,dome=.35):
    e=t*.28; p=[(0,t/2+t*dome*.5)]
    for i in range(1,13): q=i/12*(r-e*.4); p.append((q,t/2+t*dome*.5*(1-(q/r)**2)))
    z0=p[-1][1]
    for i in range(1,7): a=i/6*math.pi/2; p.append((r-e*.4+e*.4*math.sin(a),z0-e*(1-math.cos(a))))
    p+=[(x,-z) for x,z in reversed(p)]
    def cut(q,a,t_):
        x,y,z=q
        if score and z>0: z-=.05*math.exp(-(x/.028)**2)*(1 if abs(z)>t*.2 else 0)
        return (x,y,z)
    o=lathe(p,128,m); 
    if score:
        mod(o,'REMESH',mode='VOXEL',voxel_size=.011,use_smooth_shade=True)
        bpy.ops.mesh.primitive_cube_add(size=1); c=bpy.context.object; c.scale=(.045,3,.1); c.rotation_euler=(0,math.radians(45),0); c.location=(0,0,t/2+t*dome*.5+.0); c.parent=o; c.hide_render=True; c.scale=(.075,3,.075)
        mod(o,'BOOLEAN',operation='DIFFERENCE',object=c,solver='EXACT'); o.modifiers.move(1,0)
    return o
def tablet(c,c2,o):
    k=dict(r=.5,t=.26,coat=.25,dome=.35,score=True,rough=.42,lay=0); k.update(o)
    m=mat(c,k['rough'],sss=.25,sscale=.06,coat=k['coat'],crough=.25,bump=[('n',60,.004,4)],vary=('#%02x%02x%02x'%tuple(int(int(c[i:i+2],16)*.95) for i in (1,3,5)),30,.4,.7))
    r,t=k['r'],k['t']; h=t/2+t*k['dome']*.5
    L=[((-.52,.1,h),(0,0,.5)),((.5,.22,h),(0,0,-.4)),((.02,-.5,h),(0,0,1.2)),((-.02,-.02,h*3-.01),(.05,-.04,.25)),((.98,-.52,.44),(math.radians(68),0,math.radians(28)))]
    for l,a in L: place(tablet1(r,t,m,k['score'],k['dome']),l,a)
def capsule(c,c2,o):
    r,L=.27,1.28
    def half(col,sgn,rr,ln):
        clear=.0; m=mat(col,.18,sss=.2,sscale=.05,coat=1,crough=.04)
        p=[(rr*math.sin(i/14*math.pi/2),ln-rr+rr*math.cos(i/14*math.pi/2)) for i in range(15)]+[(rr,0)]
        q=lathe(p,96,m); q.rotation_euler=(0,math.pi if sgn<0 else 0,0); mod(q,'SOLIDIFY',thickness=.018,offset=-1); return q
    for loc,rot in [((-.45,.25,r),(0,math.pi/2,.45)),((.5,-.1,r),(0,math.pi/2,-.75)),((.02,.0,r*2.86),(0,math.pi/2+.06,.1)),((-.55,-.62,r),(0,math.pi/2,-.12))]:
        e=bpy.data.objects.new('e',None); C().objects.link(e); a=half(c,1,r,L*.52); b=half(c2,-1,r*.955,L*.6); a.parent=b.parent=e; place(e,loc,rot)
def paper(c,c2,o):
    import array
    n=5; px=1000; img=bpy.data.images.new('b',px,px); P=['#7d5bd0','#3fa7c9','#e07aa8','#e9b949']; A=array.array('f',[0])*(px*px*4); q=px//n
    cols=[lin(x) for x in P]; bg=lin('#f3eefb')
    for y in range(px):
        for x in range(px):
            i,j=x//q,y//q; dx=(x%q)/q-.5; dy=(y%q)/q-.5; d=math.hypot(dx,dy); a=math.atan2(dy,dx); w=.31+.035*math.cos(8*a); k=cols[(i*2+j*3)%4]
            v=k if (.2<d<w) else (k if d<.085 else bg)
            e=min(abs(dx),abs(dy)); edge=max(abs(dx),abs(dy)); hole=edge>.485 and int((x+y if False else (x if abs(dy)>abs(dx) else y))/9)%2==0
            if hole: v=(.35,.33,.4,1)
            z=(y*px+x)*4; A[z]=v[0];A[z+1]=v[1];A[z+2]=v[2];A[z+3]=1
    img.colorspace_settings.name='Non-Color'; img.pixels.foreach_set(A); img.update()
    m=mat('#ffffff',.85,sss=.12,sscale=.04,bump=[('n',160,.004,3)]); N=m.node_tree.nodes; t=N.new('ShaderNodeTexImage'); t.image=img; m.node_tree.links.new(t.outputs[0],N['Principled BSDF'].inputs['Base Color'])
    def sheet(u0,v0,u1,v1,S,bend,res=60):
        v=[];f=[];uv=[]
        for i in range(res+1):
            for j in range(res+1):
                x=i/res;y=j/res; X=(x-.5)*S*(u1-u0);Y=(y-.5)*S*(v1-v0); v.append((X,Y,bend(x,y))); uv.append((u0+(u1-u0)*x,v0+(v1-v0)*y))
        for i in range(res):
            for j in range(res): a=i*(res+1)+j; f.append((a,a+res+1,a+res+2,a+1))
        o=mesh(v,f,m); l=o.data.uv_layers.new(); 
        for lp in o.data.loops: l.data[lp.index].uv=uv[lp.vertex_index]
        mod(o,'SOLIDIFY',thickness=.022); return o
    s=sheet(0,0,1,1,1.75,lambda x,y:.20*(x-.5)**2*4*.6+.24*max(0,y-.45)**2*4+.03*math.sin(x*5))
    place(s,(-.12,.05,.62),(math.radians(52),math.radians(-6),math.radians(16)))
    a=sheet(.2,.4,.4,.6,1.75,lambda x,y:.03*(x-.5)**2*4); place(a,(1.02,-.72,.03),(0,0,.5)); b=sheet(.6,.2,.8,.4,1.75,lambda x,y:.04*(y-.5)**2*4); place(b,(.62,-1.02,.03),(0,0,-.35))
def stalk(path,rad,m,n=40,rough=.02,sd=0):
    P=spline(path,60);v=[];f=[]
    for i,(x,y,z) in enumerate([(p[0]-50,p[1],p[2]) for p in spline([(a+50,b,c) for a,b,c in path],60)]):
        t=i/(len(P)-1); r=rad(t)
        for j in range(n): a=2*math.pi*j/n; q=r*(1+.05*noise.noise(Vector((math.cos(a)*2+sd,math.sin(a)*2,t*4)))+.03*math.sin(a*9+sd)); v.append((x+q*math.cos(a),y+q*math.sin(a),z))
    M=len(v)//n
    for i in range(M-1):
        for j in range(n): f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    return mesh(v,f,m)
def cap(r,h,m,mg,curl=.12,wob=.05,sd=0,gills=70,under=True,cone=0,stri=0):
    top=spline([(0,h),(r*.35,h*.93),(r*.72,h*.62),(r*.95,h*.2),(r,0),(r*.965,-curl*.35)] if not cone else [(0,h*1.1),(r*.09,h*1.07),(r*.2,h*.9),(r*.5,h*.66),(r*.85,h*.26),(r,0),(r*.985,-.03)],60)
    def w(q,a,t): 
        e=max(0,t-.3)/.7; k=1+wob*e*noise.noise(Vector((math.cos(a)*1.3+sd,math.sin(a)*1.3,1))); k*=1+stri*e*e*math.cos(a*44); return (q[0]*k,q[1]*k,q[2]+wob*.9*e*e*noise.noise(Vector((math.cos(a)*1.2,math.sin(a)*1.2+sd,5)))*r)
    A=lathe(top,160,m,w); 
    if under:
        def g(q,a,t): k=1+wob*(1-t)*noise.noise(Vector((math.cos(a)*1.3+sd,math.sin(a)*1.3,1))); return (q[0]*k,q[1]*k,q[2]+.028*r*(math.cos(a*gills))*math.sin(math.pi*min(1,t*1.05))**.5)
        B=lathe([(r*.965,-curl*.35)]+[(r*(1-i/12)*.95+.02,-curl*.2+h*.42*(i/12)**.8) for i in range(13)],gills*8,mg,g); B.parent=A
    return A
def mushroom(c,c2,o):
    mc=mat('#a8692f',.3,sss=.12,sscale=.05,coat=.6,crough=.12,vary=('#dba65e',1.9,.35,.75),bump=[('n',14,.008,5)]); mg=mat('#5a4256',.8,sss=.1); ms=mat(c2,.6,sss=.12,sscale=.05,vary=('#a9b9c4',2.2,.55,.8),bump=[((9,9,1),2.6,.02,6)])
    for (x,y,h,r,lean,s) in [(-.12,.1,1.42,.5,.1,1),(.62,.22,1.02,.4,.3,2),(-.74,.12,.86,.34,-.28,3),(.2,-.42,.62,.26,.1,4)]:
        dx=lean*.9; stalk([(x-dx*.2,y,-.03),(x,y,h*.35),(x+dx*.35,y,h*.7),(x+dx*.6,y,h)],lambda t:.085*(r/.45)*(1.35-.6*t+.35*max(0,.12-t)*8*.2),ms,sd=s)
        k=cap(r*1.08,r*.8,mc,mg,sd=s,cone=1,stri=.008,wob=.11); place(k,(x+dx*.6,y,h-.04),(R.uniform(-.1,.06),lean*.8,s))
def amanita(c,c2,o):
    mc=mat(c,.22,sss=.15,sscale=.06,coat=.8,crough=.08,vary=('#f0702a',1.2,.55,1),bump=[('n',22,.004,4)]); mw=mat('#fff6e2',.7); ms=mat(c2,.65,sss=.12,sscale=.05,bump=[((7,7,1.4),3,.025,6)])
    for (x,y,h,r,lean,s,fl) in [(-.18,.08,1.12,.86,.05,1,.62),(.86,-.25,.42,.4,.12,2,.95)]:
        stalk([(x,y,-.02),(x,y,h*.3),(x+lean*.3,y,h*.7),(x+lean*.5,y,h+.05)],lambda t:.17*(r/.8)*(1.05-.35*t+.75*math.exp(-(t/.13)**2)),ms,sd=s)
        sk=lathe(spline([(r*.2,.1),(r*.3,.03),(r*.4,-.1),(r*.43,-.17)],24),96,ms,lambda q,a,t:(q[0]*(1+.05*t*math.sin(a*11)),q[1]*(1+.05*t*math.sin(a*11)),q[2]+.03*t*math.sin(a*7))); mod(sk,'SOLIDIFY',thickness=.012); place(sk,(x+lean*.35,y,h*.8))
        k=cap(r,r*fl,mc,mw,sd=s,wob=.03,gills=90); e=(R.uniform(-.05,.02),lean,s*2); place(k,(x+lean*.5,y,h-.02),e); M=Matrix.Translation(k.location)@Euler(e).to_matrix().to_4x4()
        T=spline([(0,r*fl),(r*.35,r*fl*.93),(r*.72,r*fl*.62),(r*.95,r*fl*.2)],60)
        for i in range(74 if s==1 else 40):
            u=((i+.5)/(74 if s==1 else 40))**.55; a=i*2.39996+R.uniform(-.2,.2); q=T[min(len(T)-1,int(u*(len(T)-1)))]; p=M@Vector((q[0]*math.cos(a),q[0]*math.sin(a),q[1])); nrm=(p-(k.location-Vector((0,0,r*.35)))).normalized()
            z=R.uniform(.03,.075)*(r/.8)*(1.15-.5*u); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1); w=bpy.context.object; w.data.materials.append(mw); w.data.shade_smooth()
            for vv in w.data.vertices: vv.co*=1+.35*noise.noise(vv.co*1.7+Vector((i,0,0)))
            w.location=p; w.rotation_euler=nrm.to_track_quat('Z','Y').to_euler(); w.scale=(z,z*R.uniform(.7,1.2),z*.5)

def dim(c,f): return '#%02x%02x%02x'%tuple(max(0,min(255,int(int(c[i:i+2],16)*f))) for i in (1,3,5))
def clear(tint=None,den=1,rough=.0,ior=1.47): return mat('#ffffff',rough,trans=1,ior=ior,vol=(tint,den) if tint else None)
def solid(prof,m,n=96): return lathe(prof,n,m)
def liq(c,em=.22): return mat(c,.04,sss=.35,sscale=.35,ssr=(1,1,1),coat=1,crough=.02,emit=em)
def vessel(prof,th,m,n=128):
    """glass wall from the outer outline; closed at the bottom"""
    inn=[(max(0,r-th),z+(th*1.6 if i==0 or r<th*1.2 else 0)) for i,(r,z) in enumerate(prof)]; b=prof[0][1]+th*1.8
    inn=[(r,max(z,b)) for r,z in inn]; return lathe([(0,prof[0][1])]+prof[(1 if prof[0][0]==0 else 0):]+inn[::-1]+[(0,b)],n,m)
def liquid(prof,th,top,m,n=128):
    b=prof[0][1]+th*1.7; P=[(0,b)]+[(max(.001,r-th*.8),max(z,b)) for r,z in prof if z<top and r>th]; P+= [(P[-1][0],top),(0,top)]; return lathe(P,n,m)
_B={}
def ball(loc,r,m,s=(1,1,1),sub=3):
    key=(sub,m.name)
    if key not in _B or not _alive(_B[key]):
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1); me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); me.materials.append(m); me.shade_smooth(); _B[key]=me
    o=bpy.data.objects.new('b',_B[key]); C().objects.link(o); o.location=loc; o.scale=(s[0]*r,s[1]*r,s[2]*r); return o
def _alive(me):
    try: me.name; return True
    except ReferenceError: return False
def glass(c,c2,o):
    P=spline([(.44,0),(.475,.03),(.48,.2),(.53,.9),(.6,1.62),(.612,1.72)],80); g=clear(); vessel(P,.035,g)
    q=liquid(P,.034,1.36,liq('#e8981c',.75)); fm=mat('#fff4dc',.85,sss=.3,sscale=.05,bump=[('voro',34,.012)])
    lathe([(0,1.355)]+[(r-.036,z) for r,z in P if 1.355<z<1.7]+[(0,1.69)],160,mat('#f6e2b4',.9,emit=.8,bump=[('voro',30,.01)]))
    F=[(0,1.6),(.55,1.66),(.585,1.7),(.56,1.8),(.44,1.86),(.2,1.885),(0,1.89)]
    lathe(F,160,fm,lambda q,a,t:(q[0]*(1+.02*noise.noise(Vector((math.cos(a)*3,math.sin(a)*3,q[2]*5)))),q[1],q[2]+(.03*noise.noise(Vector((q[0]*5,q[1]*5,2))) if q[2]>1.6 else 0)))
    b=clear(ior=1.0)
    for i in range(170):
        z=R.uniform(.12,1.33);a=R.random()*6.28;d=.44*R.random()**.4*(.9+.1*z); ball((d*math.cos(a),d*math.sin(a),z),R.uniform(.006,.015),b,sub=2)
def cup(c,c2,o):
    if o.get('foam'):
        w=mat('#f7f6fa',.55,sss=.3,sscale=.08,bump=[('voro',46,.004)]); P=[(.43,0),(.45,.03),(.6,1.2),(.62,1.24)]
        for s,z in [(1,0),(1.015,.09)]: v=vessel(spline(P,60),.03,w); place(v,(0,0,z),(0,0,0),(s,s,1)); r=lathe([(.6+.035*math.cos(t/16*6.2832),1.24+.028*math.sin(t/16*6.2832)) for t in range(17)],128,w); place(r,(0,0,z),(0,0,0),(s,s,1))
        solid([(0,1.2),(.592,1.2),(.585,1.12),(0,1.1)],liq(c,.3))
        for x,y,rz in [(-.2,.1,.4),(.2,.22,1.1),(.1,-.22,.2)]:
            bpy.ops.mesh.primitive_cube_add(size=.27,location=(x,y,1.25),rotation=(R.uniform(-.3,.3),R.uniform(-.3,.3),rz)); q=bpy.context.object; mod(q,'BEVEL',width=.05,segments=4); q.data.materials.append(clear(c,1.2,.05,1.31)); q.data.shade_smooth()
        return
    w=mat('#f6f3ee',.12,coat=1,crough=.03); P=spline([(.3,.0),(.34,.02),(.36,.08),(.56,.36),(.66,.72),(.685,.86)],80); vessel(P,.045,w); lathe([(.662+.024*math.cos(t/16*6.2832),.86+.02*math.sin(t/16*6.2832)) for t in range(17)],128,w)
    S=[(0,-.02),(.4,-.02),(.5,0),(.98,.1),(1.06,.15),(1.05,.17),(.96,.135),(.5,.045),(0,.04)]; place(lathe(spline(S,96),160,w),(0,0,-.03+.03))
    solid([(0,.755),(.3,.755),(.627,.752),(.63,.7),(0,.7)],mat(c,.06,coat=1,vary=('#b98046',2.6,.52,.66),bump=[('n',5,.004,3)]))
    h=[(.62+.36*math.sin(t/20*math.pi),0,.68-.44*t/20+.02*math.sin(t/20*math.pi)) for t in range(21)]
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; sp=cu.splines.new('NURBS'); sp.points.add(20); [setattr(sp.points[i],'co',(*p,1)) for i,p in enumerate(h)]; sp.use_endpoint_u=True; cu.bevel_depth=.05; cu.bevel_resolution=8; q=bpy.data.objects.new('h',cu); C().objects.link(q); cu.materials.append(w); q.rotation_euler=(0,0,-.35)
    bm=mat('#3a2014',.35,coat=.4,crough=.25,bump=[('n',12,.006,4)])
    for x,y,a in [(-1.02,-.7,.4),(-.72,-.98,1.7),(1.08,-.78,2.4),(-1.32,-.35,2.9),(.8,-1.05,.2)]:
        q=lathe([(0,.15)]+[(.105*math.sin(t/20*math.pi),.15*math.cos(t/20*math.pi)) for t in range(1,20)]+[(0,-.15)],64,bm,lambda p,an,t:(p[0],(max(p[1],-.035) if abs(p[0])>.012 else max(p[1],-.012)),p[2])); place(q,(x,y,.06),(math.pi/2+math.radians(R.uniform(-10,25))+math.pi/2*0,a,R.random()*6),1.05); q.rotation_euler=(math.radians(R.uniform(-20,20)),math.pi/2,a)
def brew(c,c2,o):
    w=mat('#8a5a3c',.7,bump=[('n',9,.02,6),((1,1,14),2,.01,2)],vary=('#5d3823',2,.3,.75)); P=spline([(.34,0),(.42,.02),(.7,.22),(.9,.52),(.95,.78)],80); vessel(P,.07,w)
    solid([(0,.62),(.85,.62),(.86,.56),(0,.5)],mat(c,.05,coat=1,sss=.2,sscale=.2,vary=(dim(c,1.7),2.5,.5,.8))); 
    fb=mat(dim(c,2.6),.5,trans=.4,coat=1)
    for i in range(46): a=R.random()*6.28; d=.84-R.random()**2*.25; ball((d*math.cos(a),d*math.sin(a),.625),R.uniform(.012,.034),fb,(1,1,.6),2)
    v=mat('#7a5434',.85,bump=[((2,2,12),3,.05,6)],vary=('#4a2f1c',3,.3,.7)); place(stalk([(-1.45,-.72,.12),(-.9,-.95,.13),(-.2,-1.02,.12),(.5,-.93,.12)],lambda t:.11,v,sd=2)); 
    lm=mat('#4f7a3a',.45,sss=.1,coat=.2,vary=('#38602c',3,.3,.7),bump=[((26,4,4),1,.006,2)])
    for x,y,a in [(.95,-.86,.5),(1.18,-.5,1.3)]: place(leaf1(.62,.17,lm,.12,.0),(x,y,.06),(0,0,a))
def leaf1(L,W,m,curl=.25,tooth=.03,n=46,w=17,fold=.18,sd=0):
    v=[];f=[]
    for i in range(n+1):
        t=i/n; hw=W*(math.sin(math.pi*t**.82)**.85)*(1-.12*t)
        if hw<.004: hw=.004
        hw*=1+tooth*abs(math.sin(t*n*.95))*3
        for j in range(w):
            u=j/(w-1)*2-1; x=(t-.5)*L; y=u*hw; z=fold*abs(u)*hw+curl*(t-.5)**2*L*1.6+.04*L*noise.noise(Vector((t*3+sd,u*1.4,sd)))+.012*L*math.sin(t*26-abs(u)*5)*abs(u); v.append((x,y,z))
    for i in range(n):
        for j in range(w-1): a=i*w+j; f.append((a,a+w,a+w+1,a+1))
    o=mesh(v,f,m); mod(o,'SOLIDIFY',thickness=.012); cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; sp=cu.splines.new('POLY'); sp.points.add(n); 
    for i in range(n+1): p=v[i*w+w//2]; sp.points[i].co=(p[0]-(.12*L if i==0 else 0),p[1],p[2]-.004,1); sp.points[i].radius=1.3-i/n
    cu.bevel_depth=.016*L; cu.materials.append(m); q=bpy.data.objects.new('v',cu); C().objects.link(q); q.parent=o; return o
def leaf(c,c2,o):
    m=[mat(dim(c,k),.62,sss=.08,vary=(dim(c,.62*k),2.4,.3,.75),bump=[((22,5,5),1,.012,3),('n',9,.012,5)]) for k in (1,1.18,.8)]
    if o.get('herb'):
        for i in range(620):
            a=R.random()*6.28; d=1.15*R.random()**.62; z=.62*max(0,1-d/1.2)**1.1; s=R.uniform(.1,.26); place(leaf1(s*1.5,s*.4,m[i%3],R.uniform(.2,1.4),.05,10,5,.5,i),(d*math.cos(a),d*math.sin(a),z*R.uniform(.7,1.05)+.03),(R.uniform(-.8,.8),R.uniform(-.8,.8),R.random()*6)); 
        return
    for i,(x,y,z,a,s) in enumerate([(-.5,.3,.12,2.6,1.5),(.55,.35,.12,.5,1.45),(0,.5,.3,1.5,1.4),(-.65,-.3,.14,3.5,1.45),(.62,-.28,.16,-.5,1.5),(-.05,-.15,.36,.9,1.7),(.12,-.62,.2,-.1,1.35)]): place(leaf1(s,s*.27,m[i%3],.42,.035,60,21,.35,i*3),(x,y,z),(R.uniform(-.3,.3),R.uniform(-.25,.1),a))
def rock(c,c2,o):
    m=mat(c,.55,sss=.3,sscale=.09,vary=(dim(c,.86),2.4,.35,.7),bump=[('n',9,.018,6)],coat=.15,crough=.4)
    for x,y,s,a in [(-.42,.15,.62,1),(.45,.05,.55,2),(.0,-.5,.4,3),(.02,.12,.42,4),(.95,-.42,.24,5),(-.98,-.42,.26,6),(.52,-.78,.17,7),(-.42,-.86,.14,8),(1.28,.05,.12,9)]:
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1); pl=[(Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,.8))).normalized(),R.uniform(.62,.95)) for _ in range(13)]
        for v in bm.verts:
            d=v.co.normalized(); r=min([k/max(1e-3,d.dot(q)) for q,k in pl if d.dot(q)>.05]+[1.1]); v.co=d*r*(1+.05*noise.fractal(d*3+Vector((a,0,0)),1,2,5))
        me=bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); q=obj(me,mat=m); z=s*.62+(.42 if a==4 else 0); place(q,(x,y,z),(R.random()*6,R.random()*6,R.random()*6),(s,s*R.uniform(.8,1),s*R.uniform(.72,.92)))
def syrup(c,c2,o):
    P=spline([(.42,0),(.5,.03),(.52,.1),(.52,.5),(.52,1.02),(.47,1.2),(.28,1.36),(.2,1.42),(.2,1.56)],120); vessel(P,.03,clear()); liquid(P,.029,1.12,liq(c,.3)); w=mat('#f4f4f6',.35,coat=.5)
    lathe([(0,1.5),(.255,1.5),(.262,1.52),(.262,1.8),(.245,1.83),(0,1.83)],192,w,lambda q,a,t:(q[0]*(1+(.018*math.cos(a*40) if 1.53<q[2]<1.79 else 0)),q[1]*(1+(.018*math.cos(a*40) if 1.53<q[2]<1.79 else 0)),q[2]))
    n=60;v=[];f=[]
    for i in range(n+1):
        a=math.radians(-90-62+124*i/n)
        for z in (.26,.86): v.append((.526*math.cos(a),.526*math.sin(a),z))
    for i in range(n): f.append((i*2,i*2+2,i*2+3,i*2+1))
    l=mat('#fbfbf8',.6); q=mesh(v,f,l); mod(q,'SOLIDIFY',thickness=.006); k=mat(c,.5)
    for z,w_,hh in [(.74,44,.07),(.62,30,.022),(.565,40,.022),(.51,26,.022),(.38,44,.045)]:
        v=[];f=[]
        for i in range(31):
            a=math.radians(-90-44+w_*2*i/30); v+=[(.5335*math.cos(a),.5335*math.sin(a),z-hh/2),(.5335*math.cos(a),.5335*math.sin(a),z+hh/2)]
        mesh(v,[(i*2,i*2+2,i*2+3,i*2+1) for i in range(30)],k if hh>.03 else mat('#9a9aa2',.6))
    sp=o.get('spoon',True)
    if sp: v=vessel(spline([(.2,0),(.235,.02),(.27,.3),(.28,.34)],40),.018,clear()); place(v,(1.02,-.42,0)); q=liquid(spline([(.2,0),(.235,.02),(.27,.3),(.28,.34)],40),.018,.2,liq(c,.3)); place(q,(1.02,-.42,0))
def vial(c,c2,o):
    g=clear(); q=(liq(c,.2) if o.get('tint') else mat('#e6f6f8',.02,trans=.72,ior=1.34,sss=.2,coat=1)); P=spline([(.4,0),(.44,.03),(.45,.1),(.45,.9),(.41,1.04),(.24,1.14),(.21,1.18),(.21,1.26),(.255,1.29),(.255,1.36)],120)
    al=mat('#d9dee4',.25,metal=1,bump=[('n',30,.002,2)]); cp=mat(o.get('cap','#3f8f86'),.35,coat=.6); ru=mat('#7c8088',.6)
    for x,y,s in [(-.42,.12,1.05),(.58,-.2,.86)]:
        for v in (vessel(P,.03,g),liquid(P,.029,.78,q),lathe([(0,1.33),(.2,1.33),(.2,1.18),(.18,1.14),(0,1.14)],96,ru),lathe([(.262,1.27),(.27,1.28),(.27,1.41),(.26,1.42),(0,1.42)],128,al),lathe([(0,1.42),(.275,1.42),(.285,1.43),(.285,1.5),(.27,1.52),(0,1.52)],128,cp)): place(v,(x,y,0),(0,0,0),s)
def ampoule(c,c2,o):
    g=clear(); q=mat('#e6f6f8',.02,trans=.72,ior=1.34,sss=.2,coat=1); P=spline([(.17,0),(.2,.02),(.21,.06),(.21,.8),(.17,.92),(.085,1.0),(.085,1.05),(.125,1.14),(.115,1.3),(.075,1.5),(.02,1.6)],160); b=mat(o.get('ring','#2f7fd0'),.3)
    def one(l,r,s=1):
        e=bpy.data.objects.new('e',None); C().objects.link(e)
        for v in (lathe([(0,0)]+P+[(0,1.605)],96,g),lathe([(0,.025)]+[(max(.001,r_-.018),max(z,.025)) for r_,z in P if z<.93]+[(0,.93)],96,q),lathe([(.0862,1.005),(.0895,1.01),(.0895,1.03),(.0862,1.035)],96,b)): v.parent=e
        place(e,l,r,s)
    one((-.5,.2,0),(0,0,0),1.05); one((0,.32,0),(0,0,1),1.05); one((.5,.2,0),(0,0,2),1.05); one((-.35,-.55,.225),(math.pi/2,0,1.75),1.0)
def flower(c,c2,o):
    m=mat(c,.5,sss=.25,sscale=.05,vary=('#cdb2e0',1.1,.55,.9),bump=[('n',9,.006,4)],sheen=.2); gr=mat('#6f9150',.55,sss=.15,vary=('#4c6b36',4,.3,.7),bump=[('n',12,.008,4)])
    P=spline([(.07,-.95),(.1,-.7),(.13,-.35),(.2,.05),(.36,.38),(.66,.6),(.98,.68)],90)
    def w(q,a,t): 
        p=max(0,(t-.45)/.55); s=1+p**2*.24*(abs(math.cos(a*2.5))**5)*1.4-p*p*.08; f=p**1.5*.05*math.cos(a*5); r=.028*math.cos(a*10)*(1-p*.4); return (q[0]*s*(1+r),q[1]*s*(1+r),q[2]+f*2-.12*p**4*(abs(math.cos(a*2.5))**6))
    t=lathe(P,240,m,w); mod(t,'SOLIDIFY',thickness=.012); cal=lathe(spline([(.05,-1.12),(.13,-1.05),(.15,-.8),(.135,-.5),(.17,-.36)],50),100,gr,lambda q,a,t:(q[0]*(1+.05*math.cos(a*5)),q[1]*(1+.05*math.cos(a*5)),q[2]+.09*t**4*math.cos(a*5))); cal.parent=t
    st=mat('#efe3b0',.6)
    for i in range(5): a=i*1.2566; s=stalk([(0,0,-.6),(.03*math.cos(a),.03*math.sin(a),0),(.09*math.cos(a),.09*math.sin(a),.5)],lambda t:.014,st,8); s.parent=t; b=ball((.095*math.cos(a),.095*math.sin(a),.54),.035,st,(1,1,2.2),2); b.parent=t
    place(t,(-.05,.05,.98),(math.radians(48),math.radians(24),0),.98)
    l=mat('#5f7d48',.5,sss=.1,vary=('#3f5a30',3,.3,.7),bump=[((20,4,4),1,.008,3)]); place(leaf1(1.5,.46,l,.25,.05,60,21,.25,2),(.62,.35,.14),(0,0,.5)); place(leaf1(1.35,.42,l,.3,.05,60,21,.25,5),(-.72,.2,.12),(0,0,2.7))
def oblong1(L,W,T,m,score=True,cutx=None):
    v=[];f=[];n=120;q=14
    for i in range(q+1):
        t=i/q; e=T*.34; k=min(1,(1-t)*3)
    prof=[(0,T/2+.05)]+[(i/8*.8,T/2+.05*(1-(i/8)**2)) for i in range(1,9)]+[(.8+.2*math.sin(i/6*math.pi/2),T/2-T*.22*(1-math.cos(i/6*math.pi/2))) for i in range(1,7)]
    prof+= [(a,-b) for a,b in reversed(prof)]
    def w(p,a,t):
        r=math.hypot(p[0],p[1]); x=r*math.cos(a)*W; y=r*math.sin(a)*W; x+=(L-W)*max(-1,min(1,math.cos(a)*4))*min(1,r*1.0)*1.0; z=p[2]
        return (x,y,z)
    o=lathe(prof,n,m,w); mod(o,'REMESH',mode='VOXEL',voxel_size=.012,use_smooth_shade=True)
    if score:
        for s in (1,-1): bpy.ops.mesh.primitive_cube_add(size=1); c=bpy.context.object; c.scale=(.06,3,.06); c.rotation_euler=(0,math.radians(45),0); c.location=(0,0,s*(T/2+.05)); c.parent=o; c.hide_render=True; mod(o,'BOOLEAN',operation='DIFFERENCE',object=c,solver='EXACT')
    if cutx is not None: bpy.ops.mesh.primitive_cube_add(size=4); c=bpy.context.object; c.location=(cutx+2,0,0); c.parent=o; c.hide_render=True; mod(o,'BOOLEAN',operation='DIFFERENCE',object=c,solver='EXACT')
    return o
def oblong(c,c2,o):
    m=mat(c,.38,sss=.2,sscale=.05,coat=.35,crough=.2,bump=[('n',60,.003,3)]); L,W,T=.62,.27,.24; h=T/2+.05
    if o.get('core'):
        k=mat(c2,.6,sss=.1,bump=[('n',40,.012,5)])
        def half(l,r): a=oblong1(L,W,T,m,False,0.0); b=oblong1(L*.86,W*.74,T*.7,k,False,0.004); e=bpy.data.objects.new('e',None); C().objects.link(e); a.parent=b.parent=e; place(e,l,r)
        half((.42,-.52,h),(0,0,-1.9)); half((-.5,-.62,h),(0,0,-1.25)); L_=[((-.5,.28,h),(0,0,.35)),((.55,.3,h),(0,0,-.45)),((.02,.26,h*3),(.03,0,.12))]
    else: L_=[((-.55,.2,h),(0,0,.5)),((.55,.22,h),(0,0,-.4)),((.0,-.45,h),(0,0,.12)),((.0,.12,h*3-.01),(.03,0,-.15)),((1.02,-.5,h),(0,0,1.0))]
    for l,r in L_: place(oblong1(L,W,T,m,True),l,r)
def bark(c,c2,o):
    m=mat(c,.85,vary=(dim(c,.5),2.2,.3,.72),bump=[((3,18,18),1.6,.05,7),('n',22,.02,6)]); mi=mat(o.get('inner',dim(c,1.55)),.8,vary=(dim(c,1.15),3,.3,.7),bump=[((2,26,26),1.4,.025,6)])
    for i,(x,y,z,a,L,r) in enumerate([(-.35,.35,.2,.35,1.9,.26),(.4,.2,.2,-.5,1.8,.24),(-.1,-.25,.22,.08,2.1,.25),(.15,.12,.55,-.18,1.7,.22),(.55,-.65,.14,.75,1.0,.16),(-.75,-.6,.13,-.7,.95,.15),(-1.2,-.1,.1,1.2,.6,.12),(1.25,-.25,.1,-1.0,.6,.12)]):
        n=70;w=26;arc=R.uniform(3.2,4.6);v=[];f=[]
        for p in range(n+1):
            t=p/n
            for q in range(w):
                u=q/(w-1); an=-math.pi/2-arc/2+arc*u; e=.09*noise.noise(Vector((u*2+i,t*2.5,i)))+.05*noise.noise(Vector((u*9,t*4,i))); rr=r*(1+e*2)*(1+.25*(u-.5)); xx=(t-.5)*L*(1+.12*noise.noise(Vector((u*5,i,t>.5)))); v.append((xx,rr*math.cos(an)+.1*math.sin(t*3+i),-rr*math.sin(an)*-1+.05*math.sin(t*4+i)))
        for p in range(n):
            for q in range(w-1): b=p*w+q; f.append((b,b+w,b+w+1,b+1))
        s=mesh(v,f,m); s.data.materials.append(mi); d=mod(s,'SOLIDIFY',thickness=.045,offset=-1 if i%2 else 1); d.material_offset=1; place(s,(x,y,z+.05),(math.pi if i in (1,3,5) else R.uniform(-.5,.5),R.uniform(-.04,.04),a))
def spray(c,c2,o):
    b=mat(c,.22,metal=.85,coat=.6,bump=[('n',3,.002,2)]); al=mat('#dfe4ea',.2,metal=1); w=mat('#f6f6f8',.35,coat=.6)
    def can(l,r,s):
        e=bpy.data.objects.new('e',None); C().objects.link(e)
        for v in (lathe([(0,.02),(.24,.0),(.275,.02),(.28,.05),(.28,1.3),(.272,1.34),(.2,1.43),(.14,1.46)],128,b),lathe([(.14,1.455),(.155,1.47),(.155,1.5),(.13,1.52),(.07,1.53),(.07,1.57),(0,1.57)],96,al),lathe([(.0,1.57),(.095,1.57),(.1,1.58),(.1,1.72),(.085,1.75),(0,1.76)],96,w),lathe([(.2815,.05),(.2835,.055),(.2835,.1),(.2815,.105)],128,al),lathe([(.2815,1.22),(.2835,1.225),(.2835,1.27),(.2815,1.275)],128,al)): v.parent=e
        n=lathe([(0,0),(.028,0),(.028,.03),(.016,.035),(.016,.05),(0,.05)],32,mat('#b9bfc8',.2,metal=1)); n.parent=e; place(n,(.0,-.095,1.665),(math.pi/2,0,0)); place(e,l,r,s)
    can((-.28,.15,0),(0,0,.5),1.12); can((-.25,-.62,.29),(math.pi/2,0,1.9),.92)
def cigarette(c,c2,o):
    pw=mat('#f7f5f0',.8,sss=.1,bump=[((1,1,60),1,.002,1)]); fl=mat('#c98a4b',.7,vary=('#e6b67c',26,.45,.6)); tb=mat(c,.8,vary=(dim(c,.5),14,.3,.7),bump=[('n',26,.04,6)]); wf=mat('#f3efe6',.9)
    def one(l,r):
        e=bpy.data.objects.new('e',None); C().objects.link(e); q=.115
        for v in (lathe([(q,.5),(q,1.9)],64,pw),lathe([(0,1.885),(q*.97,1.88)],64,tb,lambda p,a,t:(p[0],p[1],p[2]+.03*noise.noise(Vector((p[0]*30,p[1]*30,1))))),lathe([(q*1.012,0),(q*1.012,.52)],64,fl),lathe([(0,.004),(q,.004)],64,wf)): v.parent=e
        place(e,l,r)
    one((-.95,-.05,.115),(0,math.pi/2,.28)); one((-.85,.55,.115),(0,math.pi/2,-.22)); one((-.72,-.35,.33),(0,math.pi/2,.62))
    ms=[mat(dim(c,k),.7) for k in (1,.7,.5,1.2)]
    for i in range(420):
        a=R.random()*6.28;d=.52*R.random()**.6; x=.85+d*math.cos(a);y=-.62+d*.8*math.sin(a);z=.26*max(0,1-d/.55)+.02; L=R.uniform(.07,.2); g=R.uniform(-1,1); th=R.random()*6; el=R.uniform(-.4,.5)
        cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; s=cu.splines.new('NURBS'); s.points.add(3); s.use_endpoint_u=True
        for j in range(4): t=j/3-.5; s.points[j].co=(x+t*L*math.cos(th)+g*.05*math.sin(j*2)*math.sin(th),y+t*L*math.sin(th)+g*.05*math.sin(j*2),max(.01,z+t*L*el+.02*math.sin(j*3+i)),1)
        cu.bevel_depth=.009; cu.bevel_resolution=1; cu.materials.append(ms[i%4]); C().objects.link(bpy.data.objects.new('t',cu))
def whippet(c,c2,o):
    m=mat(c,.16,metal=1,bump=[('n',2.5,.002,2)]); g=mat('#e9c46a',.25,metal=1); P=spline([(0,0),(.12,.012),(.225,.09),(.25,.22),(.25,.5),(.25,.98),(.21,1.14),(.11,1.25),(.092,1.3),(.092,1.42)],110)+[(.105,1.425),(.105,1.47),(.09,1.48),(.05,1.48)]
    def one(l,r): 
        a=lathe(P,128,m); b=lathe([(0,1.474),(.055,1.478)],48,g); b.parent=a; place(a,l,r)
    h=math.pi/2
    one((-1.15,-.27,.25),(0,h,.08)); one((-1.1,.27,.25),(0,h,.08)); one((-1.0,.02,.68),(0,h,.08)); one((.98,.3,0),(0,0,0)); one((1.25,-.62,.25),(0,h,3.5))
def bolete(c,c2,o):
    mc=mat(c,.45,sss=.12,sscale=.05,vary=(dim(c,.68),1.8,.35,.75),bump=[('n',30,.008,6)],coat=.2,crough=.3); mp=mat(c2,.8,sss=.2,vary=(dim(c2,.8),5,.4,.7),bump=[('voro',42,.02)]); ms=mat(c2,.65,sss=.12,sscale=.05,vary=('#c4513a',1.5,.42,.72),bump=[('n',24,.012,6)])
    for x,y,h,r,l,s in [(-.25,.1,1.0,.82,.06,1),(.82,-.28,.55,.44,.14,2)]:
        stalk([(x,y,-.02),(x,y,h*.35),(x+l*.2,y,h*.7),(x+l*.4,y,h+.12)],lambda t:.27*(r/.8)*(1.18-.75*t+.5*t*t-.35*max(0,.12-t)*3),ms,sd=s)
        k=cap(r,r*.62,mc,mp,sd=s,wob=.05,under=False); p=lathe(spline([(r*.97,-.03),(r*.93,-r*.12),(r*.7,-r*.17),(r*.3,-r*.1),(.001,0)],50),160,mp); p.parent=k; place(k,(x+l*.5,y,h),(-.1,l,s))
def cactus(c,c2,o):
    m=mat(c,.42,sss=.12,sscale=.05,coat=.25,crough=.3,vary=(dim(c,.72),1.7,.3,.75),bump=[('n',16,.008,5)]); ar=mat('#efe6cf',.9); sp=mat('#d9b878',.5)
    for x,y,H,r,n,s in [(-.18,.12,1.95,.36,7,0),(.55,-.1,1.25,.27,6,1),(-.72,-.18,.8,.22,6,2)]:
        P=[(r*.92,0)]+[(r*(1+.03*math.sin(i*.8)),i/30*(H-r)) for i in range(1,31)]+[(r*math.cos(i/14*math.pi/2),H-r+r*.95*math.sin(i/14*math.pi/2)) for i in range(1,15)]
        sh=lambda a:1-.2*(1-abs(math.cos(a*n/2))**.8)
        o_=lathe(P,n*24,m,lambda q,a,t:(q[0]*sh(a),q[1]*sh(a),q[2]-(.05*r if t>.98 else 0))); place(o_,(x,y,0),(0,0,s))
        for k in range(n):
            a=2*math.pi*k/n+s; z=.14
            while z<H-.02:
                rr=r if z<H-r else r*math.sqrt(max(0,1-((z-(H-r))/(r*.95))**2)); nz=0 if z<H-r else (z-(H-r))/r
                p=Vector((x+rr*1.0*math.cos(a),y+rr*1.0*math.sin(a),z)); ball(p,.024,ar,(1,1,1),2); d0=Vector((math.cos(a),math.sin(a),nz*1.2)).normalized()
                for j in range(4):
                    d=(d0+Vector((R.uniform(-.8,.8),R.uniform(-.8,.8),R.uniform(-.7,.7)))*.8).normalized(); L=R.uniform(.05,.11); bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=.006,depth=L,location=p+d*L/2,rotation=d.to_track_quat('Z','Y').to_euler()); bpy.context.object.data.materials.append(sp)
                z+=.19*(r/.36)**.5
def bud(c,c2,o):
    ms=[mat(dim(c,k),.6,sss=.12,sscale=.03,vary=(dim(c,.6*k),5,.3,.7),bump=[('n',18,.01,4)]) for k in (1,1.2,.8)]; pi=mat('#d9822f',.6); tr=mat('#f4f8ee',.15,trans=.6,ior=1.4)
    def one(l,rot,s,cl):
        e=bpy.data.objects.new('e',None); C().objects.link(e); prot=[];big=[]
        for q in range(9): z=leaf1(.3,.115,ms[q%3],.9,.05,14,7,.7,q*2); prot.append(z.data); [bpy.data.objects.remove(ch) for ch in list(z.children)]; bpy.data.objects.remove(z)
        for q in range(4): z=leaf1(.62,.075,ms[2],.5,.12,26,7,.4,q*3); big.append(z.data); [bpy.data.objects.remove(ch) for ch in list(z.children)]; bpy.data.objects.remove(z)
        for i in range(cl):
            t=(i+.4)/cl; a=i*2.39996; rr=.30*math.sin(math.pi*min(1,.16+t*.84))**.8; c0=Vector((rr*math.cos(a),rr*math.sin(a),.12+t*1.28)); cr=R.uniform(.15,.21)*(1-.35*t)
            for n_ in range(30):
                u=(n_+.5)/30; th=math.acos(1-1.55*u); ph=n_*2.39996+i; d=Vector((math.sin(th)*math.cos(ph),math.sin(th)*math.sin(ph),math.cos(th))); d=(d+Vector((math.cos(a),math.sin(a),.35))*.55).normalized()
                q=bpy.data.objects.new('l',prot[(i+n_)%9]); C().objects.link(q); q.parent=e; q.modifiers.new('s','SOLIDIFY').thickness=.012
                place(q,c0+d*cr*.8,(d.to_track_quat('X','Z')@Euler((R.uniform(-1,1),R.uniform(-.5,.2),R.uniform(-.3,.3)))).to_euler() if False else (d.to_track_quat('X','Z')@Euler((R.uniform(-1,1),R.uniform(-.5,.2),0)).to_quaternion()).to_euler(),R.uniform(.62,1.0)*(1-.25*t))
                if n_%5==0:
                    b=c0+d*cr*1.25; cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; w=cu.splines.new('NURBS'); w.points.add(3); w.use_endpoint_u=True; g=Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.2,1)))
                    for j in range(4): p=b+(d*.7+g*.5)*j*.028+Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-1,1)))*.014*j; w.points[j].co=(*p,1)
                    cu.bevel_depth=.008; cu.bevel_resolution=1; cu.materials.append(pi); h=bpy.data.objects.new('p',cu); C().objects.link(h); h.parent=e
                for j in range(3): b=ball(c0+d*cr*R.uniform(1,1.5)+Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-1,1)))*.05,R.uniform(.005,.0095),tr,sub=1); b.parent=e
            if i%2==0: d=Vector((math.cos(a),math.sin(a),R.uniform(.1,.8))).normalized(); q=bpy.data.objects.new('L',big[i%4]); C().objects.link(q); q.parent=e; place(q,c0+d*cr*1.3,(d.to_track_quat('X','Z')).to_euler(),R.uniform(.7,1)*(1-.3*t))
        place(e,l,rot,s)
    one((-.3,.12,.04),(0,.05,0),1.25,26); one((.62,-.4,.3),(math.radians(80),0,math.radians(52)),.72,17)
def seeds(c,c2,o):
    ms=[mat(dim(c,k),.75,sheen=.6,vary=(dim(c,.6*k),4,.3,.7),bump=[('n',34,.012,5)]) for k in (1,1.15,.82)]; P=[(-.62,.3,0),(-.1,.45,0),(.45,.35,0),(-.35,-.15,0),(.2,-.1,0),(.75,-.1,0),(-.85,-.25,0),(-.02,-.6,0),(.55,-.62,0),(-.35,.18,.42),(.22,.2,.42),(-.05,-.2,.44),(1.2,-.5,0),(-1.15,-.62,0),(-.05,.12,.8)]
    for i,(x,y,z) in enumerate(P):
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1)
        for v in bm.verts:
            d=v.co.normalized(); a=math.atan2(d.y,d.x); k=1-.17*(1-abs(math.cos(a*1.5)))*max(0,1-abs(d.z)*.6)-.12*max(0,-d.z)**3; v.co=d*k*(1+.04*noise.fractal(d*2.2+Vector((i,0,0)),1,2,4))
        for v in bm.verts:
            if v.co.z<-.8: v.co.z=-.8+(v.co.z+.8)*.2
        me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); q=obj(me,mat=ms[i%3]); s=R.uniform(.25,.3); place(q,(x,y,z+s*.85),(R.uniform(-.9,.9),R.uniform(-.9,.9),R.random()*6),(s,s*.94,s*.96))
def rbox(x,y,z,m,b=.04,seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(x,y,z); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); mod(o,'BEVEL',width=b,segments=seg); o.data.materials.append(m); o.data.shade_smooth(); return o
def heap(n,rad,h,make,proto=8,lift=.6,s=(.8,1.2),flat=False):
    P=[make(i) for i in range(proto)]; D=[(p.data,[(m.type,{a:getattr(m,a) for a in ('thickness','width','segments') if hasattr(m,a)}) for m in p.modifiers]) for p in P]; [bpy.data.objects.remove(p) for p in P]
    for i in range(n):
        a=R.random()*6.28; d=rad*R.random()**.6; z=h*max(0,1-d/rad)**1.1*R.uniform(.55,1.05); me,ms=D[i%proto]; o=bpy.data.objects.new('h',me); C().objects.link(o)
        for t,kw in ms: mod(o,t,**kw)
        k=.35 if flat else 3; q=R.uniform(*s); place(o,(d*math.cos(a),d*math.sin(a),z+lift*q),(R.uniform(-k,k),R.uniform(-k,k),R.random()*6.28),q)
def flakes(c,c2,o):
    m=[mat(dim(c,k),.3,sss=.4,sscale=.08,coat=.5,crough=.2,bump=[('n',14,.01,4)]) for k in (1,1.2,.8)]
    def mk(i):
        r=.16;P=[]; n=R.randint(5,8)
        for j in range(n): a=6.283*j/n+R.uniform(-.3,.3); q=r*R.uniform(.55,1.2); P+=[(q*math.cos(a),q*math.sin(a),0),(q*.95*math.cos(a),q*.95*math.sin(a),.022)]
        return hull(P,m[i%3],.004)
    heap(330,1.15,.5,mk,14,.03,(.5,1.5))
def wine(c,c2,o):
    g=clear(); B=spline([(.055,.72),(.2,.8),(.42,1.02),(.47,1.28),(.42,1.62),(.36,1.86)],100); inn=[(max(.001,r-.018),z+.02) for r,z in B]
    lathe([(0,0),(.4,0),(.42,.012),(.3,.03),(.06,.07),(.035,.14),(.033,.6)]+B+inn[::-1]+[(0,.755)],128,g)
    q=[(max(.001,r-.017),z+.021) for r,z in B if z<1.3]; lathe([(0,.76)]+q+[(0,q[-1][1])],128,liq(c,.12))
def bottle(c,c2,o):
    P=spline([(.4,0),(.46,.03),(.47,.1),(.47,1.1),(.4,1.32),(.17,1.5),(.15,1.62),(.15,1.86)],140); vessel(P,.035,clear()); liquid(P,.034,1.28,mat('#eef7f8',.02,trans=.8,ior=1.34,sss=.15,coat=1)); lathe([(0,1.8),(.17,1.8),(.175,1.82),(.175,2.04),(.16,2.06),(0,2.06)],128,mat('#c9a24a',.25,metal=1,bump=[('n',4,.002,2)]))
    lathe([(.476,.3),(.476,.92)],128,mat('#f7f4ea',.6)); lathe([(.4775,.8),(.4775,.86)],128,mat('#c9a24a',.3,metal=1)); lathe([(.4775,.36),(.4775,.39)],128,mat('#c9a24a',.3,metal=1)); lathe([(.4775,.52),(.4775,.66)],128,mat('#22304a',.6))
def blob(c,s,m,sd,amp=.35,f=1.3,flat=.6):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=6,radius=1)
    for v in bm.verts:
        d=v.co.normalized(); k=1+amp*noise.fractal(d*f+Vector((sd,0,0)),1,2,5); v.co=Vector((d.x*k*s,d.y*k*s,max(-.3*s,d.z*k*s*flat)))
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); return obj(me,mat=m)
def dishg(r=1.05): lathe(spline([(0,.0),(r*.8,.0),(r,.05),(r*1.04,.16),(r*1.01,.165),(r*.97,.07),(r*.78,.035),(0,.035)],96),160,clear())
def paste(c,c2,o):
    dishg(); m=mat(c,.28,sss=.45,sscale=.12,coat=.6,crough=.15,vary=(dim(c,.8),2.2,.35,.75),bump=[('n',6,.03,5)])
    place(blob(c,.62,m,3,.42,1.6,.62),(0,.05,.22)); place(blob(c,.2,m,8,.4,1.6,.6),(.68,-.3,.1)); place(blob(c,.15,m,9,.4,1.6,.6),(-.66,-.34,.09))
def wax(c,c2,o):
    pm=mat('#efe6d2',.75,sss=.1,bump=[('n',5,.02,4)]); q=rbox(2.1,1.7,.012,pm,.004,1); q.location=(0,0,.01); q.rotation_euler=(0,0,.2)
    m=mat(c,.06,trans=.55,ior=1.5,sss=.5,sscale=.25,ssr=(1,.6,.2),coat=1,crough=.03,emit=.16,vary=(dim(c,.75),1.8,.4,.8),bump=[('n',3.5,.05,4)]); place(blob(c,.6,m,5,.5,1.3,.4),(-.08,.05,.2),(0,0,.5)); place(blob(c,.19,m,6,.4,1.5,.5),(.68,-.36,.09)); place(blob(c,.12,m,7,.4,1.5,.5),(-.66,-.5,.06))
def resin(c,c2,o):
    m=mat(c,.2,sss=.05,coat=.9,crough=.12,vary=(dim(c,1.7),2.4,.4,.85),bump=[('n',5,.05,6)]); L=[(-.32,.12,.6,1),(.55,-.05,.42,2),(.05,-.62,.26,3),(-.8,-.5,.17,4),(.92,-.6,.13,5)]
    for x,y,s,sd in L: place(blob(c,s,m,sd*3,.5,1.5,.72),(x,y,s*.32),(0,0,sd))
def vine(c,c2,o):
    b=mat(c,.85,vary=(dim(c,.5),2.4,.3,.75),bump=[((16,16,2.2),1.6,.05,6),('n',24,.015,5)]); e=mat(dim(c,1.6),.8,vary=(dim(c,1.1),6,.35,.7),bump=[('n',18,.02,4)])
    for (x,y,z,a,L,r,s) in [(-.1,.3,.24,.12,2.3,.23,1),(.1,-.12,.2,-.3,2.0,.19,2),(-.15,.1,.58,.42,1.7,.18,3),(.35,-.62,.14,.55,1.1,.13,4)]:
        n=80;w=48;v=[];f=[]
        for i in range(n+1):
            t=i/n
            for j in range(w): an=6.2832*j/w; tw=an+t*3.4+s; q=r*(1+.24*math.cos(tw*3)*.6+.08*noise.noise(Vector((math.cos(an)*2,math.sin(an)*2,t*6+s)))); v.append(((t-.5)*L,q*math.cos(an)+.07*math.sin(t*5+s),q*math.sin(an)+.05*math.cos(t*4+s)))
        for i in range(n):
            for j in range(w): f.append((i*w+j,i*w+(j+1)%w,(i+1)*w+(j+1)%w,(i+1)*w+j))
        q=mesh(v,f,b); place(q,(x,y,z),(0,0,a))
        for k in (0,n): v2=[v[k*w+j] for j in range(w)]; cx=tuple(sum(p[d] for p in v2)/w for d in range(3)); u=mesh(v2+[(cx[0]+(.01 if k else -.01),cx[1],cx[2])],[(j,(j+1)%w,w) for j in range(w)],e,False); u.parent=q
def bar(c,c2,o):
    m=mat(c,.42,sss=.2,sscale=.05,coat=.25,crough=.25,bump=[('n',60,.003,3)])
    def one(l,r):
        b=rbox(1.3,.4,.22,m,.05,4)
        for i in (-1,0,1):
            for sg in (1,-1): bpy.ops.mesh.primitive_cube_add(size=1); q=bpy.context.object; q.scale=(.1,2,.1); q.rotation_euler=(0,math.radians(45),0); q.location=(i*.325,0,sg*.125); q.parent=b; q.hide_render=True; mod(b,'BOOLEAN',operation='DIFFERENCE',object=q,solver='EXACT')
        place(b,l,r)
    one((-.35,.32,.11),(0,0,.3)); one((.45,.12,.11),(0,0,-.55)); one((-.35,-.42,.11),(0,0,-.08)); one((-.02,.08,.335),(0,0,.1)); one((.85,-.62,.11),(0,0,.75))
def can(c,c2,o):
    b=mat(c,.25,metal=.7,coat=.7,crough=.06); al=mat('#dfe4ea',.18,metal=1); w=mat('#f3f6fa',.3,metal=.4,coat=.6)
    def one(l,r,s):
        e=bpy.data.objects.new('e',None); C().objects.link(e)
        L=[lathe([(0,.05),(.26,.04),(.3,0),(.33,.03),(.42,.14)],128,al),lathe([(.42,.14),(.425,.17),(.425,1.36),(.42,1.4)],128,b),lathe([(.42,1.4),(.35,1.55),(.36,1.575),(.345,1.59),(.325,1.55),(.3,1.535),(0,1.54)],128,al),lathe([(.427,.72),(.427,.98)],128,w),lathe([(.427,.62),(.427,.66)],128,w)]
        t=rbox(.13,.24,.02,al,.009,2); t.location=(0,-.04,1.555); 
        for v in L+[t]: v.parent=e
        place(e,l,r,s)
    one((-.3,.12,0),(0,0,.4),1.12); one((.52,-.22,0),(0,0,1.4),1.0)
def dropper(c,c2,o):
    g=mat('#a4561c',.02,trans=1,ior=1.5,vol=('#c46a22',2.5)); P=spline([(.34,0),(.38,.03),(.39,.1),(.39,.8),(.34,.95),(.17,1.05),(.165,1.2)],100); vessel(P,.035,g); liquid(P,.034,.62,mat('#b5743a',.03,trans=.5,sss=.3,coat=1)); k=mat('#17171b',.4,coat=.3); lathe([(0,1.14),(.2,1.14),(.205,1.16),(.205,1.36),(.19,1.38),(0,1.38)],160,k,lambda q,a,t:(q[0]*(1+(.02*math.cos(a*36) if 1.15<q[2]<1.37 else 0)),q[1]*(1+(.02*math.cos(a*36) if 1.15<q[2]<1.37 else 0)),q[2])); lathe(spline([(.13,1.38),(.13,1.44),(.12,1.6),(.125,1.74),(.08,1.86),(0,1.88)],60),96,mat('#2b2b31',.6)); lathe([(.394,.2),(.394,.68)],128,mat('#f7f7f3',.6)); lathe([(.3955,.56),(.3955,.61)],128,mat('#8f98a6',.6)); lathe([(.3955,.28),(.3955,.3)],128,mat('#b6bcc6',.6))
    wt=mat('#eef8fb',.0,trans=.85,ior=1.33,coat=1,sss=.1)
    for x,y,r in [(.72,-.42,.13),(.95,-.12,.08),(.56,-.72,.06)]: ball((x,y,r*.3),r,wt,(1,1,.55),4)
def pod(c,c2,o):
    m=mat(c,.55,sss=.12,sscale=.05,vary=(dim(c,.72),3,.3,.75),bump=[('n',14,.02,5)]); st=mat('#6b7a45',.6,bump=[('n',14,.01,4)]); bpy.ops.mesh.primitive_cone_add(vertices=14,radius1=.03,depth=.2); q=bpy.context.object; me=q.data; me.materials.append(mat(dim(c,1.25),.5,sss=.1)); me.shade_smooth(); bpy.data.objects.remove(q)
    for x,y,s,l,sd in [(-.32,.12,.66,.2,1),(.68,-.28,.46,-.5,2)]:
        e=bpy.data.objects.new('e',None); C().objects.link(e); b=ball((0,0,0),1,m,(.86,.86,1.08),6) if False else None
        g=lathe([(math.sin(i/40*math.pi),math.cos(i/40*math.pi)*1.12) for i in range(41)],160,m,lambda q,a,t:(q[0]*.86*(1-.07*(1-abs(math.cos(a*2))**.6)),q[1]*.86*(1-.07*(1-abs(math.cos(a*2))**.6)),q[2])); g.parent=e
        for i in range(190):
            z=1-2*(i+.5)/190; r=math.sqrt(1-z*z); a=i*2.39996; d=Vector((r*math.cos(a),r*math.sin(a),z)); p=Vector((d.x*.84,d.y*.84,d.z*1.1)); k=bpy.data.objects.new('s',me); C().objects.link(k); k.parent=e; dd=(d+Vector((R.uniform(-.2,.2),R.uniform(-.2,.2),R.uniform(-.1,.25)))).normalized(); L=R.uniform(.7,1.3); place(k,p+dd*.08*L,dd.to_track_quat('Z','Y').to_euler(),(1,1,L))
        t=stalk([(0,0,-1.75),(.06,0,-1.4),(0,0,-1.05)],lambda t:.09+.05*t,st,24); t.parent=e; place(e,(x,y,s*1.12),(math.radians(-24),l,sd),s)
def softgel(c,c2,o):
    m=mat(c,.04,trans=.45,ior=1.47,sss=.5,sscale=.2,coat=1,crough=.02,emit=.14)
    for l,r in [((-.55,.22,.27),(0,0,.4)),((.5,.25,.27),(0,0,-.5)),((-.02,-.42,.27),(0,0,.1)),((-.02,.12,.68),(.1,.05,-.2)),((1.0,-.42,.27),(0,0,1.2)),((-1.02,-.45,.27),(0,0,-.9))]: q=ball((0,0,0),1,m,(.5,.28,.27),5); place(q,l,r,(.5,.28,.27))
def patch(c,c2,o):
    m=mat(c,.55,sss=.2,sscale=.04,coat=.2,bump=[('n',70,.003,3)]); f=mat('#eef2f5',.12,trans=.6,ior=1.45,coat=1)
    for x,y,z,a,sd in [(-.3,.15,.62,.1,1),(.62,-.5,.03,.5,2)]:
        def sh(S,th,mt,bend,res=40):
            v=[];fc=[]
            for i in range(res+1):
                for j in range(res+1):
                    u=i/res*2-1;w=j/res*2-1; k=.84; mx=max(abs(u),abs(w)); cu=u*S;cw=w*S
                    if abs(u)>k and abs(w)>k: du=abs(u)-k;dw=abs(w)-k; q=max(du,dw)/max(1e-6,math.hypot(du,dw)); cu=math.copysign(k+du*q,u)*S; cw=math.copysign(k+dw*q,w)*S
                    v.append((cu,cw,bend(u,w)))
            for i in range(res):
                for j in range(res): b=i*(res+1)+j; fc.append((b,b+res+1,b+res+2,b+1))
            o_=mesh(v,fc,mt); mod(o_,'SOLIDIFY',thickness=th); return o_
        bd=(lambda u,w:.09*u*u+.16*max(0,w)**2) if sd==1 else (lambda u,w:.05*max(0,u+w-.7)**2)
        A=sh(.72,.014,f,bd); B=sh(.56,.03,m,lambda u,w:bd(u*.78,w*.78)+.018); B.parent=A; place(A,(x,y,z),(math.radians(48) if sd==1 else 0,0,a))
def bolete_cut(c,c2,o):
    rd=mat('#a8432f',.45,sss=.12,sscale=.05,coat=.2,vary=(dim('#a8432f',.7),1.8,.35,.75)); fl=mat(c,.75,sss=.2,sscale=.05,vary=(c2,1.5,.5,.66),bump=[('n',14,.012,5)]); sk=mat(c,.65,vary=('#c4513a',1.5,.42,.72))
    def half(l,r,s):
        P=spline([(0,1.62),(.35,1.58),(.72,1.36),(.95,1.08),(.97,.98),(.8,.86),(.4,.88),(.28,.84),(.24,.5),(.3,.2),(.32,.04)],120)+[(0,0)]; b=lathe(P,160,rd); b.data.materials.append(sk)
        for p in b.data.polygons:
            if p.center.z<.9: p.material_index=1
        bpy.ops.mesh.primitive_cube_add(size=4); q=bpy.context.object; q.location=(0,-2,0); q.data.materials.append(fl); q.parent=b; q.hide_render=True; m=mod(b,'BOOLEAN',operation='DIFFERENCE',object=q,solver='EXACT'); m.material_mode='TRANSFER'; place(b,l,r,s)
    half((-.45,.15,.02),(math.radians(-8),0,.22),.95); half((.62,-.3,.1),(math.radians(-62),0,-.5),.8)
def seeds_small(c,c2,o):
    ms=[mat(dim(c,k),.55,coat=.15,bump=[('n',26,.01,4)]) for k in (1,1.5,.8)]
    def mk(i): return hull([(R.uniform(.8,1)*x*.075,R.uniform(.8,1)*y*.06,z*.06) for x,y,z in [(-1,-.6,-.5),(1,-.6,-.5),(-1,.6,-.5),(1,.6,-.5),(-.8,0,.7),(.8,0,.7),(0,-.9,-.3),(0,.9,-.3),(1.2,0,0),(-1.2,0,0)]],ms[i%3],.012)
    heap(520,1.05,.5,mk,9,.05,(.85,1.25))
def micro(c,c2,o):
    m=mat(c,.45,sss=.2,sscale=.03,coat=.3); mk=lambda i:lathe([(0,.055),(.07,.052),(.085,.035),(.088,0),(.085,-.035),(.07,-.052),(0,-.055)],48,m); me=mk(0); d=me.data; bpy.data.objects.remove(me); Q=[]
    for t in range(4000):
        x,y=R.uniform(-1.15,1.15),R.uniform(-.8,.8)
        if (x/1.15)**2+(y/.8)**2<1 and all((x-p)**2+(y-q)**2>.062 for p,q in Q): Q.append((x,y))
    for i,(x,y) in enumerate(Q): q=bpy.data.objects.new('m',d); C().objects.link(q); s=1.35; up=R.random()<.16; place(q,(x,y,.085*s if up else .056*s),(math.pi/2 if up else R.uniform(-.06,.06),R.uniform(-.06,.06),R.random()*6),s)
def gel(c,c2,o):
    m=mat(c,.05,trans=.6,ior=1.45,sss=.4,sscale=.2,coat=1,crough=.03,emit=.12)
    for x,y,z,a,t in [(-.5,.3,.08,.3,0),(.35,.35,.08,-.4,0),(-.2,-.35,.08,.9,0),(.72,-.3,.08,.2,0),(-.05,.12,.24,.1,.08),(-1.0,-.2,.08,1.1,0),(.3,-.78,.08,.6,0),(1.12,.2,.34,.8,1.25)]: q=rbox(.56,.56,.14,m,.04,5); place(q,(x,y,z),(t,0,a))
def dried_cap(c,c2,o):
    mc=mat(c,.5,coat=.25,crough=.3,vary=(dim(c,.55),2,.3,.75),bump=[('n',6,.06,6)]); mg=mat('#c9a878',.8,bump=[('n',9,.03,5)]); w=mat('#e3cda4',.8)
    for x,y,z,r,e,s in [(-.38,.2,.18,.72,(.15,-.12,.3),1),(.62,.05,.16,.6,(-.25,.2,1.4),2),(.1,-.62,.12,.46,(.1,.05,2.2),3)]:
        k=cap(r,r*.34,mc,mg,sd=s*3,wob=.2,gills=60,curl=.2); place(k,(x,y,z),e)
        for i in range(26): u=R.uniform(.1,.8);a=R.random()*6.28; b=ball((r*u*math.cos(a),r*u*math.sin(a),r*.3*(1-u*u)*1.0+.01),R.uniform(.02,.042),w,(1,1,.5),2); b.parent=k
def edible(c,c2,o):
    dark=sum(lin(c)[:3])<.35; ch=mat(c if dark else '#4a2a1a',.32,coat=.5,crough=.15,bump=[('n',5,.008,4)]); gm=lambda q:mat(q,.12,trans=.35,sss=.55,sscale=.25,ior=1.45,emit=.12,bump=[('voro',30,.012)]); sg=mat('#ffffff',.2,trans=.6,ior=1.5); g=[gm(c if not dark else '#c9414b'),gm('#e0a53a'),gm('#5fae5a')]
    L=[(-.48,.28,.24,.3),(.45,.3,.24,-.5),(-.05,-.4,.24,.12),(.02,.2,.7,.5),(.98,-.35,.24,.9),(-.98,-.35,.24,-.4)]
    for i,(x,y,z,a) in enumerate(L):
        gum=(not dark) or i in (2,4,3) if not o.get('cake') else False; q=rbox(.5,.5,.42,g[i%3] if gum else ch,.1 if gum else .035,6); place(q,(x,y,z),(0,0,a))
        if gum:
            for n_ in range(170):
                f=R.randint(0,2); p=[R.uniform(-.25,.25),R.uniform(-.25,.25),R.uniform(-.21,.21)]; p[f]=(.25 if f<2 else .21)*(1 if f==2 else R.choice((-1,1))); b=ball(tuple(p),R.uniform(.006,.012),sg,sub=1); b.parent=q
def vape(c,c2,o):
    k=mat('#1b1c22',.3,metal=.5,coat=.6); al=mat('#cfd5dd',.2,metal=1)
    def one(l,r):
        e=bpy.data.objects.new('e',None); C().objects.link(e)
        for v in (lathe([(0,0),(.13,0),(.15,.02),(.15,1.18),(.14,1.2),(0,1.2)],96,k),lathe([(.15,1.2),(.153,1.21),(.153,1.27),(.15,1.28),(0,1.28)],96,al),lathe([(0,1.28),(.128,1.28),(.128,1.62),(0,1.62)],96,liq(c,.35)),lathe([(.148,1.28),(.15,1.64)],96,clear()),lathe(spline([(.15,1.64),(.145,1.7),(.09,1.84),(.075,2.0),(.06,2.02),(0,2.02)],50),96,k)): v.parent=e
        place(e,l,r)
    one((-.35,.2,0),(0,0,0)); one((-.72,-.55,.153),(0,math.pi/2,-.05)); P=spline([(.26,0),(.29,.03),(.29,.62),(.2,.74),(.1,.8),(.1,.9)],60); e=[vessel(P,.022,clear()),liquid(P,.022,.56,liq(c,.35)),lathe([(0,.86),(.13,.86),(.135,.88),(.13,1.12),(.05,1.18),(0,1.18)],96,k)]
    for v in e: v.location=(.5,.22,0)
def pouch(c,c2,o):
    m=mat(c,.8,sss=.2,sscale=.05,bump=[((40,40,40),2,.006,3),('n',9,.012,4)])
    def one(l,r):
        v=[];f=[];n=48
        for s in (1,-1):
            for i in range(n+1):
                for j in range(n+1): u=i/n*2-1;w=j/n*2-1; z=s*.17*((1-u**4)*(1-w**2))**.6*(1 if abs(u)<.86 else .12); v.append((u*.48*(1-.05*w*w),w*.27*(1-.06*u*u),z+.012*s*noise.noise(Vector((u*5,w*5,l[0])))))
        for s in (0,1):
            for i in range(n):
                for j in range(n): b=s*(n+1)**2+i*(n+1)+j; f.append((b,b+n+1,b+n+2,b+1))
        place(mesh(v,f,m),l,r)
    for l,r in [((-.5,.25,.17),(0,0,.4)),((.48,.28,.17),(0,0,-.5)),((-.02,-.36,.17),(0,0,.1)),((-.02,.12,.44),(.1,.05,-.25)),((.98,-.42,.17),(0,0,1.0)),((-.98,-.42,.17),(0,0,-.8))]: one(l,r)
def tank(c,c2,o):
    b=mat(c,.3,metal=.35,coat=.6,crough=.1,bump=[('n',4,.003,3)]); br=mat('#c9a24a',.25,metal=1); k=mat('#22242a',.45)
    for x,y,s in [(-.3,.12,1),(.55,-.18,.72)]:
        L=[lathe([(0,0),(.3,0),(.36,.04),(.37,.1),(.37,1.35)]+[(.37*math.cos(i/16*1.35),1.35+.3*math.sin(i/16*1.35)) for i in range(1,17)]+[(.07,1.66)],128,b),lathe([(.075,1.6),(.09,1.62),(.09,1.76),(.05,1.78),(.05,1.86),(0,1.86)],64,br),lathe([(0,1.85),(.15,1.85),(.16,1.87),(.15,1.9),(0,1.905)],96,k,lambda q,a,t:(q[0]*(1+.06*math.cos(a*7)),q[1]*(1+.06*math.cos(a*7)),q[2]))]; n=lathe([(0,0),(.035,0),(.035,.12),(.045,.12),(.045,.17),(0,.17)],48,br); n.rotation_euler=(math.pi/2,0,.3); n.location=(0,-.05,1.69)
        for v in L+[n]: v.location=(v.location[0]*s+x,v.location[1]*s+y,v.location[2]*s); v.scale=(s,s,s)
def balloon(c,c2,o):
    for x,y,z,s,q,l in [(-.28,.1,1.1,.78,c,.12),(.62,-.15,.75,.5,dim(c,.92),-.25)]:
        m=mat(q,.12,trans=.25,sss=.5,sscale=.4,ior=1.4,coat=1,crough=.03,emit=.08); P=[(math.sin(i/50*math.pi)**.92*(1-.16*max(0,(i/50-.5))**1.2*2),math.cos(i/50*math.pi)*1.14) for i in range(48)]+[(.06,-1.17),(.035,-1.2),(.05,-1.235),(.1,-1.3),(.115,-1.33)]; place(lathe(P,128,m),(x,y,z),(0,l,0),s)
def dried_mushroom(c,c2,o):
    mc=mat(c,.6,vary=(dim(c,.5),2.2,.3,.75),bump=[('n',8,.045,6)]); mg=mat('#6a5040',.85); ms=mat(c2,.75,vary=('#7f93a8',2.4,.5,.78),bump=[((12,12,2),2.4,.045,6)])
    for x,y,z,a,L,r,t,s in [(-.7,.35,.12,.35,1.0,.27,.1,1),(.05,.45,.13,-.3,1.1,.24,-.1,2),(-.45,-.15,.14,-.55,.95,.25,.0,3),(.35,-.05,.16,.7,1.0,.28,.1,4),(-.1,-.55,.1,.1,.85,.2,.0,5),(-.15,.15,.36,.25,1.0,.25,-.12,6),(.75,-.5,.1,-.9,.7,.18,.0,7)]:
        e=bpy.data.objects.new('e',None); C().objects.link(e); q=stalk([(-L/2,0,0),(-L/6,.05*math.sin(s),.02),(L/6,-.04*math.cos(s),0),(L/2,.05,.02)],lambda t:.085+.022*math.sin(t*7+s),ms,24,sd=s); q.parent=e
        k=cap(r*1.12,r*.95,mc,mg,sd=s*2,wob=.2,cone=1,gills=36,stri=.02); k.parent=e; place(k,(L/2-.04,.05,.02),(0,math.pi/2+R.uniform(-.3,.3),0)); place(e,(x,y,z),(R.uniform(-.4,.4),t,a))
def jar(c,c2,o):
    pm=mat(c,.95,vary=(dim(c,.8),6,.35,.7),bump=[('n',30,.02,6)]); ck=mat('#b98a5a',.85,vary=('#8f6438',16,.4,.65),bump=[('n',20,.02,5)]); P=spline([(.36,0),(.4,.03),(.41,.1),(.41,.72),(.34,.86),(.24,.92),(.24,1.04),(.265,1.06)],90)
    for x,y,s in [(-.38,.12,1.1),(.55,-.15,.85)]:
        for v in (vessel(P,.03,clear()),lathe([(0,.055)]+[(r-.034,max(z,.055)) for r,z in P if z<.62]+[(.2,.66),(0,.7)],96,pm),lathe([(0,.94),(.205,.94),(.225,1.18),(.21,1.2),(0,1.2)],64,ck)): place(v,(x,y,0),(0,0,0),s)
def peyote(c,c2,o):
    m=mat(c,.55,sss=.2,sscale=.08,vary=(dim(c,.8),2,.3,.75),bump=[('n',12,.012,5)]); w=mat('#f6f1e2',.95,sss=.3,bump=[('n',30,.05,5)]); pk=mat('#e79ab8',.5,sss=.3)
    for x,y,s,n,sd in [(-.35,.1,.82,8,0),(.78,-.32,.5,7,1)]:
        P=[(math.sin(i/40*math.pi*.62+.0)*1.0 if i else 0,0) for i in range(2)]; T=[(0,.42)]+[(math.sin(i/36*1.95),.0+.5*math.cos(i/36*1.95)-.06*math.exp(-(i/6)**2)) for i in range(1,37)]
        sh=lambda a:1-.17*(1-abs(math.cos(a*n/2))**.7); b=lathe(T,n*24,m,lambda q,a,t:(q[0]*(1-(1-sh(a))*min(1,t*2.5)),q[1]*(1-(1-sh(a))*min(1,t*2.5)),q[2]*(1-(1-sh(a))*.7*min(1,t*2)))); place(b,(x,y,.17*s),(0,0,sd),s)
        for k in range(n):
            a=6.2832*k/n
            for j,(u,z) in enumerate([(.3,.45),(.55,.4),(.78,.29),(.94,.12)]):
                p=ball((u*math.cos(a+(.0)),u*math.sin(a),z+.015),.05,w,(1,1,.8),3); p.parent=b
        for k in range(30): p=ball((R.gauss(0,.08),R.gauss(0,.08),.43+R.uniform(0,.04)),.035,w,(1,1,1),2); p.parent=b
        if sd==0:
            for k in range(11): a=6.2832*k/11; q=leaf1(.26,.05,pk,.8,0,12,5,.3,k); q.parent=b; place(q,(.09*math.cos(a),.09*math.sin(a),.55),(0,-.85,a))
def sheet(c,c2,o):
    m=mat('#f3ecdc',.85,sss=.1,sscale=.03,vary=('#cbb489',1.5,.52,.72),bump=[('n',5,.03,5)])
    def sh(W,H,l,r,sd,b):
        v=[];f=[];n=50
        for i in range(n+1):
            for j in range(n+1): u=i/n-.5;w=j/n-.5; v.append((u*W+.02*noise.noise(Vector((w*9,sd,0)))*(abs(u)>.49),w*H,b*(w+.5)**2+.05*noise.noise(Vector((u*3+sd,w*3,0)))+.07*u*u))
        for i in range(n):
            for j in range(n): q=i*(n+1)+j; f.append((q,q+n+1,q+n+2,q+1))
        o_=mesh(v,f,m); mod(o_,'SOLIDIFY',thickness=.008); place(o_,l,r)
    sh(1.35,1.7,(-.15,.2,.68),(math.radians(50),-.06,.14),1,.3); sh(.6,.5,(.85,-.62,.05),(0,0,.5),2,.1); sh(.42,.42,(-.95,-.75,.05),(0,0,-.4),3,.12)
def brick(c,c2,o):
    m=mat(c,.85,vary=(dim(c,1.5),5,.35,.75,'n'),bump=[('n',9,.06,7),('voro',16,.03)]); fb=[mat(dim(c,k),.8) for k in (1.5,.7,1.9)]
    def bl(x,y,z,l,r,sd):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=36,use_grid_fill=True)
        for v in bm.verts: p=v.co.copy(); q=Vector((p.x*x,p.y*y,p.z*z)); d=noise.fractal(q*3.2+Vector((sd,0,0)),1,2,6)*.05+noise.noise(q*9)*.02; v.co=q+p.normalized()*d; e=max(0,abs(p.x)-.44)+max(0,abs(p.y)-.44)+max(0,abs(p.z)-.42); v.co*=1-e*.35
        me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); place(obj(me,mat=m),l,r)
    bl(1.7,1.05,.5,(-.1,.15,.27),(0,0,.25),1); bl(.5,.4,.3,(.85,-.62,.16),(.1,0,.8),5); bl(.28,.22,.2,(-.7,-.75,.1),(0,.2,.3),9)
    for i in range(120): L=R.uniform(.08,.2); q=leaf1(L,.02,fb[i%3],.8,0,5,3,.2,i); a=R.random()*6.28; d=R.uniform(.2,1.25); place(q,(d*math.cos(a),d*.72*math.sin(a),(.55 if d<.7 else .03)),(R.uniform(-.3,.3),R.uniform(-.3,.3),R.random()*6))
K={n:f for n,f in list(globals().items()) if callable(f) and n in "crystal powder tablet capsule paper mushroom amanita glass cup brew leaf rock syrup vial ampoule flower oblong bark spray cigarette whippet bolete cactus bud seeds flakes wine bottle paste wax resin vine bar can dropper pod softgel patch bolete_cut seeds_small micro gel dried_cap edible vape pouch tank balloon dried_mushroom jar peyote sheet brick".split()}
