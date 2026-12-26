/* Jurema (Mimosa tenuiflora). Low: a weave of its fibrous root bark, red and purple, and a warm light behind it that comes and goes. Medium: its
   thorny branches in the light of the moon, with feathered leaves and white flower spikes, and the light passes over them in waves. High: a wood
   of thorn trees that branch without end. One goes deeper into it, and the small lights far inside never come nearer.
   Sources: the guide's text for each dose (warmth, soft patterns; strong visions in waves, fear without warning; reality replaced by visions,
   sacred or terrifying); the plant: Barneby 1991, New York Botanical Garden (prickles, leaves twice feathered, white flowers in spikes) */
LOOKS.jurema = { pace: 1, lift: 0.4, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
// a strip of bark. a: -1 to 1 across it, s: along it, h: how high it lies here
vec3 bark(float a, float s, float h, float id, float glow) {
  float z = sqrt(max(1. - a*a*.92, 0.)), hair = noise(vec2(a*7. + id*5. + .5*sin(s*1.3 + id), s*1.1 + id*3.)), fine = noise(vec2(a*19. + id*9., s*2.1)), rip = smoothstep(.60, .74, noise(vec2(a*3.4 + id*2., s*.55 + id)));
  vec3 k = mix(vec3(.72, .13, .16), vec3(.46, .15, .62), smoothstep(.25, .75, rand(id*1.3 + 2.) + .3*sin(s*.6 + id))); k = mix(k, vec3(.95, .42, .26), hair*hair*.42);
  float lamp = clamp(-.50*a + .72*z, 0., 1.); k = dim(k, (.12 + .78*lamp)*(.50 + .35*hair + .30*fine)*mix(.42, 1.1, h)); k *= 1. - .55*rip; k += vec3(1., .50, .24)*glow*(.55*pow(abs(a), 5.) + .35*rip); return k;
}
vec4 low(vec2 p) {
  vec2 q = rot(.62)*(p + .07*vec2(sin(p.y*1.1 + P*.31), cos(p.x*1.0 - P*.27)))*1.02; q += .10*vec2(sin(q.y*.9 + 1.), cos(q.x*.8));
  float warm = .5 + .5*sin(p.x*.45 + p.y*.62 - P*.55), pull = .5 + .5*sin(p.x*.4 - p.y*.5 + P*.42);
  vec3 c = mix(vec3(.86, .26, .12), vec3(1., .74, .34), warm*warm)*(.55 + .60*warm); // the light behind the bark
  vec2 n = floor(q), f = fract(q) - .5; float even = mod(n.x + n.y, 2.);
  for (int k = 0; k < 2; k++) { // the strip that lies below here, then the one above
    float up = float(k), over = abs(even - up); vec2 g = over > .5 ? f : vec2(f.y, f.x); float id = over > .5 ? n.x : n.y + 41., s = over > .5 ? q.y : q.x; // g.x across the strip, g.y along it
    float wide = .435 - .055*pull + .035*(rand(id + 5.) - .5) + .020*sin(s*2.3 + id*4.), a = g.x/wide, on = ink(abs(g.x) - wide + .020*noise(vec2(s*9., id*7. + sign(g.x)*3.)), 1.6/U); if (on <= 0.) continue;
    float h = up > .5 ? .80 + .20*cos(g.y*TAU*.5) : .30 + .55*smoothstep(.30, .52, abs(g.y)); c = mix(c, bark(a, s, h, id, .35 + .65*warm), on);
    if (k == 0) { vec2 o = over > .5 ? vec2(f.y, f.x) : f; o.x += .05; c *= 1. - .62*smoothstep(.56, .36, abs(o.x))*on; } // the shadow of the strip that comes next
  }
  return vec4(day(c), 1.);
}
vec4 feather(vec2 q, float size, float seed, float lamp, float soft) { // a leaf that is feathered twice, along x from 0 to 1
  q /= size; q.y += .10*q.x*q.x; float v = abs(q.y); if (q.x < -.05 || q.x > 1.25 || v > .48) return vec4(0.);
  float px = 1.3/(U*size) + soft, u = (q.x - v*.62)*6.5, n = floor(u), y = fract(u) - .5, len = .40*sin(clamp(.18 + (n + .5)/6.5*.82, 0., 1.)*2.9), along = v/max(len, .02), d = abs(y)/7.6;
  float comb = abs(fract(v*21. + seed) - .5), wide = .062*sqrt(max(1. - along*along*along, 0.))*(.55 + .45*smoothstep(.46, .20, comb)); float on = step(-.5, n)*step(n, 6.5)*step(along, 1.)*smoothstep(px, -px, d - wide), rib = max(smoothstep(.012 + px, .004, v)*step(q.x, 1.), smoothstep(.007 + px, .001, d)*step(along, .95)*step(-.5, n)*step(n, 6.5));
  vec3 k = mix(vec3(.07, .30, .34), vec3(.30, .62, .52), clamp(lamp*(.55 + .6*q.x) + .35*y*sign(q.y), 0., 1.)); k = mix(k, vec3(.72, .92, .84)*(.4 + .6*lamp), rib*.55); return vec4(k, max(on, rib));
}
vec4 spike(vec2 q, float size, float seed, float lamp, float soft) { // a white flower spike, along x from 0 to 1: hundreds of fine threads round an axis
  q /= size; q.y -= .05*sin(q.x*2.6 + seed); float px = 1.3/(U*size) + soft, v = abs(q.y); if (q.x < -.25 || q.x > 1.42 || v > .38) return vec4(0.);
  float x = clamp(q.x - v*.45, .10, 1.), r = length(q - vec2(x, 0.)), w = .31*(.25 + .75*sqrt(sin(x*2.75 + .2))), t = r/w, way = step(0., q.y), end = step(1., q.x - v*.45), arc = atan(v, max(q.x - 1., .001));
  float a = mix((q.x - v*.45)*24., 24. + arc*5., end) + way*.5 + .3*sin(t*4. + seed), b = mix((q.x - v*.85)*19., 19. - arc*4., end) + way*.3 + seed, m1 = abs(fract(a) - .5), m2 = abs(fract(b) - .5); // two rows of threads that cross
  float l1 = .74 + .26*rand(floor(a) + seed*7. + way*50.), l2 = .62 + .30*rand(floor(b) + seed*3. + way*20.), t1 = smoothstep(.42 - .14*t, .12, m1)*smoothstep(l1 + .05, l1 - .22, t), t2 = smoothstep(.46 - .10*t, .10, m2)*smoothstep(l2 + .05, l2 - .22, t);
  float down_ = smoothstep(.86, .28, t), on = max(down_, max(t1, t2*.85)), stem = smoothstep(.016 + px, .006, v)*step(q.x, .15)*step(-.2, q.x), lit = clamp(.62 + 1.7*q.y + .22*(1. - t), 0., 1.), halo = .22*smoothstep(1.3, .5, t)*lamp*(1. - L);
  vec3 k = mix(vec3(.40, .34, .92), vec3(1., .97, .93), lit*(.42 + .58*lamp)*(.60 + .28*t1 + .24*t2)); k = mix(k, vec3(1., .86, .72)*(.4 + .6*lamp), smoothstep(.30, .0, t)*.30); k = mix(k, vec3(1.), max(t1, t2)*smoothstep(.3, .8, t)*.42*lamp);
  on = max(on*(1. - soft*3.), halo); return mix(vec4(.16, .10, .16, stem), vec4(k, on), on);
}
vec4 twig(vec2 q, float w, float seed, float lamp) { // a branch along x with its thorns
  float px = 1.4/U, u = q.x*1.5 + seed*3., n = floor(u), f = fract(u) - .5, way = mod(n, 2.)*2. - 1., y = q.y*way; float d = abs(q.y) - w, thorn = 9.;
  if (y > 0.) { float t = clamp((y - w*.5)/(.30 + w), 0., 1.), x = f/1.5 + .10*t*t - .05; thorn = max(abs(x) - (.055 + w*.4)*(1. - t)*(1. - .35*t), y - w*.5 - .30 - w); d = smin(d, thorn, .05); }
  float on = smoothstep(px, -px, d); if (on <= 0.) return vec4(0.); float z = clamp(q.y/w, -1., 1.), h = sqrt(max(1. - z*z, 0.)); vec3 k = mix(vec3(.10, .055, .14), vec3(.52, .34, .52), clamp(.62*z + .45*h, 0., 1.)*(.3 + .7*lamp)*(.7 + .5*noise(vec2(q.x*2.2, z*2. + seed)))); k += vec3(.70, .72, 1.)*smoothstep(.030, .0, -d)*step(0., q.y)*.55*lamp; return vec4(k, on);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/R, moon = R.x > R.y ? vec2(2.5, 1.0) : vec2(-2.05, .55); float dm = length(p - moon); vec3 c = mix(vec3(.02, .03, .13), vec3(.16, .08, .36), smoothstep(-.1, 1.1, s.y)); c += vec3(.38, .42, .95)*exp(-dm*.62)*.62; c = mix(c, vec3(.34, .20, .62), smoothstep(.40, .80, noise(p*vec2(.5, 1.2) + vec2(P*.05, 0.)))*.40*exp(-dm*.12));
  if (dm < .82) c = mix(c, mix(vec3(.80, .84, 1.), vec3(1., .96, .90), noise((p - moon)*1.7 + 5.))*(.80 + .25*noise((p - moon)*3.9)), smoothstep(.80, .785, dm));
  for (int i = 0; i < 6; i++) { // branches from far to near
    float f = float(i), near = i < 2 ? 0. : 1., way = mod(f, 2.)*2. - 1.; vec2 at = i == 0 ? vec2(0., 1.6) : i == 1 ? vec2(0., -1.7) : i == 2 ? vec2(0., 1.75) : i == 3 ? vec2(0., -.55) : i == 4 ? vec2(0., -2.75) : vec2(0., -4.9);
    float wind = .06*sin(P*.62 + f*1.9 + p.x*.35), a = way*(.30 + .10*sin(f*2.3)) + .035*sin(P*.31 + f); vec2 q = rot(a)*(p - at); q.x *= way; q.y -= .34*sin(q.x*.55 + f*2.) + wind*(1. + .2*q.x); if (abs(q.y) > (i < 2 ? 1.0 : 1.65)) continue;
    float big = near > .5 ? 1. : .62, soft = near > .5 ? 0. : .05, wave = .5 + .5*sin(P*.62 - p.x*.55 - p.y*.75 + 1.), lamp = clamp(1.05 - .10*dm, .25, 1.)*(.34 + .66*wave), u = q.x/1.55 + f*.37, n0 = floor(u); vec4 k = vec4(0.);
    c *= 1. - .30*near*exp(-abs(q.y + .25)*2.2);
    for (int j = -1; j < 1; j++) {
      float n = n0 + float(j), me = rand(n + f*13.), up = mod(n, 2.)*2. - 1.; vec2 z = q - vec2((n - f*.37)*1.55, 0.); z.y *= up; float tilt = .85 + .35*(me - .5) + .045*sin(P*.6 + n*2.);
      if (z.y > -.30) { vec4 g = feather(rot(-(tilt - .10))*z, (1.45 + .3*me)*big, me, lamp, soft); k = mix(k, vec4(g.rgb, 1.), g.a); }
      if (z.y < .22 && near > .5) { z.x -= .46; z.y *= -1.; vec4 g = spike(rot(-(tilt + .12))*z, .95 + .30*me, me*9. + n, lamp, soft); k = mix(k, vec4(g.rgb, 1.), g.a); }
    }
    vec4 g = twig(q, .055*big + .012*sin(q.x*1.3), f, lamp); k = mix(k, vec4(g.rgb, 1.), g.a); if (near < .5) k.rgb = mix(k.rgb, vec3(.12, .10, .34), .55); c = mix(c, k.rgb, k.a);
  }
  return vec4(day(c), 1.);
}
float tree(vec2 q, float seed, float wind) { // a thorn tree with its foot at 0. Each branch parts in two, and each of them again. Returns how far q is from it
  float d = 9., s = 1., me = seed, room = 9., next = 9.; // room: how far it is to the middle line of an older branch. A twig that gets there ends in a point
  for (int n = 0; n < 6; n++) {
    float slim = smoothstep(.0, .06, room); room = min(room, next);
    me = fract(me*7.31 + .37); float y = clamp(q.y, n == 0 ? -7. : 0., 1.), f = fract(y*4. + step(0., q.x)*.5 + seed) - .3, spine = max(0., 1. - abs(f)*(f < 0. ? 3.6 : 2.1))*(n == 0 ? 1. : smoothstep(.10, .34, next/s)); // no thorns in the fork
    d = min(d, (length(vec2(q.x, q.y - y)) - (.092 - .030*max(y, 0.) + .15*spine*spine*spine*(n == 0 ? 1. : smoothstep(0., .14, q.y))*smoothstep(1., .84, q.y))*slim)*s + .05*(1. - slim));
    q.y -= .95; q += vec2(-q.y, q.x)*((me - .5)*.36 + wind); float hand = step(0., q.x), out_ = smoothstep(.1, .8, length(q)); q.x = abs(q.x); next = q.x*s; q = mat2(.888, .460, -.460, .888)*q/.75; q += vec2(-q.y, q.x)*(fract(me*3.7 + hand*.47) - .22)*.46*out_; s *= .75; if (dot(q, q) > 9.8 - 2.05*float(n)) break; // the rest of the tree ends before it gets here // .46 = the sine of the angle between two branches
  }
  return d;
}
vec4 high(vec2 p) {
  vec2 eye = vec2((R.x > R.y ? 2.2 : -1.35) + .10*sin(P*.13), -.75), v = p - eye; float r = length(v*vec2(1., .72)), go = P*.055;                       // the far point of the path
  vec3 fog = mix(vec3(.10, .025, .25), vec3(.62, .20, 1.), exp(-r*.95)) + vec3(.55, .10, .40)*exp(-r*r*1.1)*.5, shine = vec3(0.); if (L > .5) fog = fog*1.3 + vec3(.22, .12, .34);
  vec3 c = fog*(.80 + .4*noise(vec2(v.x*1.1, v.y*.5 - P*.05)));
  // small lights, very far inside. They tremble a little and never come nearer
  if (r < 1.9) for (int i = 0; i < 7; i++) { float f = float(i), a = f*2.4 + .06*sin(P*.3 + f*2.), far = .16 + .115*f; vec2 at = far*vec2(cos(a)*1.15, sin(a)*1.1 + .1); float d = length(v - at); shine += (vec3(1., .80, .50)*smoothstep(.050, .015, d)*1.5 + mix(vec3(1., .50, .50), vec3(1., .70, .36), fract(f*.37))*(exp2(-d*11.)*.50))*smoothstep(1.9, 1.4, r)*(.72 + .28*sin(P*.8 + f*2.4)); }
  c += shine;
  for (int i = 0; i < 4; i++) { // the trees, from far to near, each row of them larger than the last. Every second row hangs from above
    float f = float(i), age = fract(go + f/4.), id = mod(floor(go + f/4.)*4. + f, 41.), z = exp(-age*2.3)*1.45, down = mod(f, 2.); vec2 q = v*z; q.y *= 1. - 2.*down;
    float show = smoothstep(0., .16, age)*smoothstep(1., .80, age); if (show < .01) continue;
    float step_ = 3.0, x = q.x + step_*rand(id + 3.), way = x/step_ + .07*sin(q.y*1.9 + id), cell = floor(way), slim = smoothstep(.20, .0, .5 - abs(way - cell - .5)), me = rand(cell*3.1 + id*1.7), px = 1.3*z/U; vec2 b = vec2(x - (cell + .5 + .16*(me - .5))*step_, q.y + 1.55 - .25*down); b.x *= me > .5 ? 1. : -1.;
    float d = tree(b*1.15, me, .03*sin(P*.33 + me*6.))/1.15 + .18*slim*slim, on = smoothstep(px + .02*age*age, -px, d); // where the next tree begins, the branches end in a point
    if (on*show < .003) { c += shine*.10*show; continue; }
    vec3 deep = mix(fog*(.42 - .22*L), vec3(.022, .006, .05), smoothstep(.0, .5, age)) + L*vec3(.07, .0, .15); float rim = smoothstep(.045, .0, -d)*smoothstep(3.8, .2, r);
    c = mix(c, deep + mix(vec3(.62, .30, 1.), vec3(1., .40, .66), me)*rim*(.95 - .45*age), on*show) + shine*.10*show;
  }
  return vec4(day(c), 1.);
}
` };
