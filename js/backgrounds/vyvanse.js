/* Vyvanse. Low: beads leave a capsule in an even stream at sunrise. Medium: the sun goes along one long, even arc over the hills, and each
   place where it stood stays visible. High: a hard noon that does not end, over a square whose long shadows do not move on.
   Sources: the guide's text for each dose (it builds gradually, "without a noticeable kick"; steady and spread across the day; most of the
   waking day, and nothing makes it end sooner) and its colours of the capsules. The day is a choice of this guide */
LOOKS.vyvanse = { lift: 0.4, code: `
vec4 hills(vec2 q, float t, vec3 far, vec3 near, vec3 rim, float sun) { // rows of hills, from the front one back
  vec3 c = vec3(0.); float open = 1.;
  for (int i = 0; i < 5; i++) {
    float f = 4. - float(i), k = f/4., x = q.x*(.36 + .10*k) + f*2.7 + t*(.010 + .02*k);
    float top = -.62 - f*.68 + .34*sin(x*1.7) + .20*sin(x*3.1 + f) + .05*sin(x*7.3 + f*2.);
    float d = top - q.y, on = smoothstep(-1.2/U, 1.2/U, d);
    if (on > .001) {
      float lean = .58*cos(x*1.7)*(.36 + .10*k) + .62*cos(x*3.1 + f)*(.36 + .10*k), lit = clamp(.5 + lean*sun*1.5, 0., 1.);
      vec3 h = mix(far, near, k)*(.55 + .75*lit*exp(-d*.55)) + rim*exp(-d*9.)*(.25 + .75*lit)*.8 + far*.22*smoothstep(0., 1.4, d);
      c += h*on*open; open *= 1. - on;
    }
    if (open < .01) break;
  }
  return vec4(c, 1. - open);
}
vec2 stage(vec2 p) { return vec2(gl_FragCoord.x/U - R.x/U*.5, gl_FragCoord.y/U - R.y/U*.5); } // the place on the screen, from its middle
vec4 low(vec2 p) {
  vec2 q = stage(p); float up = R.y/U*.5, y = q.y/up;
  vec2 sun = vec2(R.x/U*.18, -.50*up + .12*sin(P*.09)); float d = length(q - sun);
  vec3 sky = mix(vec3(1., .50, .20), vec3(.86, .30, .38), smoothstep(-.5, -.05, y));
  sky = mix(sky, vec3(.36, .24, .56), smoothstep(-.15, .40, y)); sky = mix(sky, vec3(.10, .16, .44), smoothstep(.25, 1.05, y));
  if (L > .5) { sky = mix(vec3(1., .80, .56), vec3(1., .74, .70), smoothstep(-.5, -.05, y)); sky = mix(sky, vec3(.84, .80, 1.), smoothstep(-.15, .4, y)); sky = mix(sky, vec3(.68, .84, 1.), smoothstep(.25, 1.05, y)); }
  float band = noise(vec2(q.x*.35 + P*.03, q.y*2.2)), veil = smoothstep(.45, .85, band)*smoothstep(-.6, .1, y)*smoothstep(1., .3, y);
  vec3 c = sky*(.50 + .37*L) + vec3(1., .42, .12)*exp(-d*.85)*.70*(1. - .6*L) + vec3(1., .55, .35)*veil*.22;
  c = mix(c, vec3(1.9, 1.35, .55), smoothstep(.52 + 1.2/U, .52 - 1.2/U, d));
  vec4 h = hills(q + vec2(0., .50*up - .55), P, vec3(.62, .26, .34)*(1. + .55*L), vec3(.09, .07, .22) + vec3(.55, .48, .62)*L, vec3(1., .55, .22), -1.);
  c = mix(c, h.rgb, h.a);
  // the stream: one bead after another, all at the same distance, along one line from the open end of the capsule
  vec2 store = vec2(-.22*R.x/U, .30*up), way = normalize(vec2(.50, -.86));
  store += .05*vec2(sin(P*.4), cos(P*.33));
  vec2 e = q - store; float s = dot(e, way), side = dot(e, vec2(way.y, -way.x));
  float bend = .55*sin((s - 1.)*.62), ds = .341*cos((s - 1.)*.62), hh = (side - bend*smoothstep(.9, 2.4, s))/sqrt(1. + ds*ds);
  if (s > .6 && abs(hh) < .5) {
    float gap = .40, x = s/gap - P*.75, dx = (fract(x) - .5)*gap, id = floor(x), r = .105;
    vec2 b = vec2(dx, hh*sqrt(1. + ds*ds) + ds*dx); float bd = length(b)/r, here = smoothstep(1.02, 1.3, s), on = smoothstep(1. + 1.5/(r*U), 1. - 1.5/(r*U), bd)*here;
    vec3 n = vec3(b/r, sqrt(max(1. - bd*bd, 0.))); vec2 l2 = n.x*way + n.y*vec2(way.y, -way.x);
    float l = max(dot(vec3(l2, n.z), normalize(vec3(.35, -.45, .75))), 0.), kind = rand(mod(id, 173.));
    vec3 tone = kind < .5 ? vec3(1., .46, .08) : kind < .78 ? vec3(1., .92, .80) : vec3(.18, .48, 1.);
    c += tone*exp(-bd*.9)*.34*(1. - on)*here*(1. - L);
    c = mix(c, tone*(.42 + 1.0*l) + pow(max(l, 0.), 24.)*.7, on);
  }
  // the capsule: clear at the open end, so the beads inside can be seen
  float cap = box(vec2(s, side), vec2(1.12, .44), .44), px = 1.3/U;
  float z = sqrt(max(1. - side*side/.1936, 0.)), shine = smoothstep(.10, .0, abs(side + .20))*smoothstep(1.0, .7, abs(s)), edge = sq(1. - z);
  vec2 g = vec2(s, side)*7.2 + vec2(-P*.18, 0.); g.x += .5*mod(floor(g.y), 2.); vec2 gi = floor(g), gf = fract(g) - .5; float gk = hash(vec2(mod(gi.x, 131.), gi.y));
  float gd = length(gf)/.46; vec3 bt = gk < .5 ? vec3(1., .50, .12) : gk < .8 ? vec3(1., .93, .82) : vec3(.25, .52, .95);
  vec3 inside = mix(c*.72 + vec3(.10, .07, .08), bt*(.35 + .65*clamp(1. - length(gf - vec2(.12, .10))*1.6, 0., 1.)), smoothstep(1.05, .92, gd)*smoothstep(.98, .60, s));
  vec3 lid = mix(vec3(1., .46, .08), vec3(1., .72, .30), z*z)*(.42 + .68*z);
  vec3 body = mix(inside + edge*vec3(1., .75, .5)*.45, lid, smoothstep(.02 + px, .02 - px, s));
  body += vec3(1., .92, .8)*(shine*.55 + edge*.12) - .20*smoothstep(.06, .0, abs(s - .05))*step(.03, s);
  c = mix(c*(1. - .35*smoothstep(.35, -.1, box(vec2(s, side) - vec2(.05, .16), vec2(1.12, .44), .44))*(1. - .5*L)), body, smoothstep(px, -px, cap));
  return vec4(c, 1.);
}
vec3 hour(float t) { // the light of the day, from 0 (sunrise) to 1 (sunset)
  vec3 c = mix(vec3(1., .42, .14), vec3(1., .74, .26), smoothstep(0., .28, t));
  c = mix(c, vec3(1., .85, .40), smoothstep(.22, .5, t)); c = mix(c, vec3(1., .66, .24), smoothstep(.52, .8, t));
  return mix(c, vec3(.96, .28, .34), smoothstep(.76, 1., t));
}
vec4 mid(vec2 p) {
  vec2 q = stage(p); float up = R.y/U*.5, half_ = R.x/U*.5, y = q.y/up, x = q.x/half_;
  float across = clamp(.5 + .5*x, 0., 1.);                                        // morning at the left, evening at the right
  vec3 day = mix(vec3(.12, .30, .66), vec3(.10, .44, .86), smoothstep(0., .5, across)); day = mix(day, vec3(.28, .16, .52), smoothstep(.5, 1.1, across));
  vec3 low_ = mix(mix(vec3(.98, .38, .16), vec3(.30, .70, .86), smoothstep(.0, .48, across)), vec3(.80, .20, .42), smoothstep(.52, 1., across));
  vec3 sky = mix(low_, day, smoothstep(-.42, .62, y));
  if (L > .5) sky = mix(sky, vec3(1.), .42);
  vec3 c = sky*(.58 + .32*L);
  // the arc: the sun every hour of the day, moving on without a pause
  vec2 mid_ = vec2(0., -.62*up), a_ = vec2(half_*.96, up*1.28), e = (q - mid_)/a_; float v = 1. - atan(max(e.y, .0001), e.x)/3.14159;
  float slide = P*.16, many = 9.;
  for (int i = 0; i < 11; i++) {
    float t = (float(i) + fract(slide))/many - .05; if (t > 1.02) break;
    float w = 3.14159*(1. - t); vec2 at = mid_ + a_*vec2(cos(w), sin(w)); float d = length(q - at);
    if (d > 2.6) continue;
    float r = .27 + .05*sin(3.14159*clamp(t, 0., 1.)), on = smoothstep(r + 1.3/U, r - 1.3/U, d), show = smoothstep(-.03, .06, t)*smoothstep(1.02, .94, t);
    vec3 s = hour(clamp(t, 0., 1.));
    c += s*(exp(-max(d - r, 0.)*2.3)*.34 + exp(-max(d - r, 0.)*9.)*.25)*show*(1. - .75*L);
    c = mix(c, s*(1.55 + .5*smoothstep(r, .0, d))*mix(1., .7, L), on*show);
  }
  float line_ = smoothstep(2.2/U, .4/U, abs(length(e) - 1.)*min(a_.x, a_.y)); c += hour(across)*line_*.22*step(0., e.y);
  vec4 h = hills(q + vec2(0., .50*up - .75), P*1.6, vec3(.10, .40, .46)*(1. + .9*L), vec3(.02, .10, .20) + vec3(.42, .60, .58)*L, hour(across)*.9, clamp(x*2.5, -1., 1.));
  c = mix(c, h.rgb*mix(vec3(1.), hour(across), .45), h.a);
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 q = stage(p); float up = R.y/U*.5, hor = .10*up, near_ = exp(-(q.y - hor)*(q.y - hor)*3.);
  vec2 sun = q - p + vec2(-.15, .25), o = q;                                    // it stands behind the round photo and does not move
q.x += near_*.022*sin(q.y*2.2 + P*.8); // heat over the ground: one slow, wide sway
  float d = length(o - sun), h = clamp((q.y - hor)/(up - hor), 0., 1.), px = 1.4/U;
  vec3 sky = mix(vec3(1., .56, .10), vec3(.40, .42, .26), smoothstep(0., .30, h)); sky = mix(sky, vec3(.02, .24, .30), smoothstep(.14, .58, h)); sky = mix(sky, vec3(.01, .08, .17), smoothstep(.5, 1., h));
  if (L > .5) { sky = mix(vec3(1., .86, .50), vec3(.80, .92, .78), smoothstep(0., .35, h)); sky = mix(sky, vec3(.50, .82, .86), smoothstep(.2, 1., h)); }
  vec3 c = sky*(.72 + .28*L);
  float v = atan(o.y - sun.y, o.x - sun.x), beat = .5 + .5*sin(P*1.1), ray = pow(.5 + .5*sin(v*9. + P*.34), 3.) + .7*pow(.5 + .5*sin(v*5. - P*.23 + 1.), 3.);
  vec2 w = vec2(o.x*.34 - P*.42, o.y*2.6 + .22*o.x);                               // thin clouds race past, the sun does not
  float cloud = smoothstep(.50, .86, noise(w)*.62 + noise(w*vec2(2.3, 2.1) + vec2(-P*.25, 4.))*.38)*smoothstep(0., .25, h);
  c += vec3(1., .56, .12)*(exp(-max(d - .8, 0.)*2.2)*(.50 + .10*beat) + exp(-max(d - .8, 0.)*.42)*.30*ray*smoothstep(.75, 1.5, d))*(1. - .45*L);
  c = mix(c, mix(vec3(1.25, .80, .42), vec3(1., .97, .90), L), cloud*(.42 + .20*L)*exp(-max(d - .8, 0.)*.10));
  float limb = .80;
  c = mix(c, mix(vec3(2.3, 2.0, 1.35), vec3(1., .97, .84), L), smoothstep(limb + px, limb - px, d));
  float depth = hor - q.y; vec3 dark = mix(vec3(.10, .055, .30), vec3(.62, .52, .82), L), lit_ = mix(vec3(1.3, .90, .46), vec3(1., .92, .72), L);
  float z = 2.2/(max(depth, 0.) + .02); vec2 G_ = vec2(q.x*z/3., z);               // the place on the ground
  float shade = 0., dust = 0.;
  if (depth > 0.) { // the square: pale slabs, seen from standing height
    vec2 g = G_*vec2(1.7, 1.25) + .3;
    vec3 slab = mix(vec3(1., .54, .15), vec3(.74, .28, .08), smoothstep(4., .5, z)); if (L > .5) slab = mix(slab, vec3(1., .84, .60), .62);
    vec2 cell = .5 - abs(fract(g) - .5); vec2 thin = vec2(.012 + .5*z/U, .012 + 1.*z*z/U);
    float seam = max(smoothstep(thin.x*1.6, thin.x*.4, cell.x), smoothstep(thin.y*1.6, thin.y*.4, cell.y))*exp(-z*.16);
    c = slab*(.90 + .14*hash(floor(g)))*(1. - .34*seam*(1. - .5*L)) + vec3(1., .66, .24)*exp(-depth*2.2)*.36*(1. - .5*L);
    vec2 a = vec2(G_.x*.9 - P*1.15, G_.y*1.9 + .3*sin(G_.x - P*.5)); dust = smoothstep(.52, .90, noise(a)*.6 + noise(a*2.2 + 5.)*.4)*exp(-z*.24); // dust driven over the slabs
  }
  // tapered pillars, each with its long hard shadow. The shadows lead away from the sun and never move on
  vec3 posts = vec3(0.); float cover = 0.;
  for (int i = 0; i < 8; i++) { // from the near ones to the far ones
    float f = float(i), row = mod(f, 2.), far = 1.55 + .62*f + .10*f*f*.5; vec2 at = vec2(row < .5 ? .62 + .03*f : -1.05 - .10*f, far);
    if (depth > 0.) {
      vec2 e = G_ - at, way = normalize(vec2((sun.x > 0. ? -.62 : .62) + .030*sin(P*.9 + f) + .018*sin(P*1.7 + f*2.), -.78)); float a = dot(e, way), b = abs(dot(e, vec2(way.y, -way.x))), soft = .004 + .9*z/3./U*1.4;
      shade = max(shade, smoothstep(soft, -soft, b - .085)*smoothstep(-.02, .02, a)*smoothstep(2.7, 2.68, a));
    }
    vec2 e = q - vec2(3.*at.x/far, hor - 2.2/far + .02); float s = 3./far, tall = 1.75*s, wide = .095*s, y = clamp(e.y/tall, 0., 1.), taper = wide*(1. - .40*y);
    float post = smoothstep(px, -px, abs(e.x) - taper)*smoothstep(-px, px, e.y + .3*(wide - abs(e.x)))*smoothstep(px, -px, e.y - tall + abs(e.x)*1.3);
    float face = smoothstep(-px, px, (e.x - .25*taper*sign(sun.x - at.x*s))*sign(sun.x - at.x*s));
    vec3 col = mix(dark*(1. + .5*y), lit_*(.74 + .26*y), face); col = mix(col, vec3(.90, .50, .18), .05*f);
    posts += col*post*(1. - cover); cover += post*(1. - cover);
  }
  c = mix(c, dark*.95 + c*.14, shade*(.92 - .25*smoothstep(3., 9., z)));
  c = c*(1. - cover) + posts; c = mix(c, mix(vec3(1.35, .86, .46), vec3(1., .95, .84), L), dust*.46*(1. - cover));
  return vec4(c, 1.);
}` };
