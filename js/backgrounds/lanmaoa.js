/* Lanmaoa asiatica. Low: the yellow pores under the cap of the mushroom, and a few people about 2 cm high who walk along the lines between them.
   Where they tread, the pores turn blue. Medium: columns of tiny people in bright clothes march and climb over the red caps. High: swarms
   of them on every layer, while the blue bruise of the mushroom spreads over all of it: this is a poisoning.
   Sources: the guide's text for each dose (small figures that march and climb, they look real; crowds, vomiting, confusion; the flesh turns blue
   when it is touched); University of Utah 2025, attheu.utah.edu (hundreds of figures, 2 cm high, in clothes as from a cartoon, marching) */
LOOKS.lanmaoa = { pace: 1, lift: 0.42, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
vec3 cloth(float i) { i = floor(mod(i, 6.)); return i < 1. ? vec3(.95, .20, .16) : i < 2. ? vec3(.10, .62, .60) : i < 3. ? vec3(.98, .72, .12) : i < 4. ? vec3(.42, .24, .86) : i < 5. ? vec3(.92, .34, .60) : vec3(.20, .42, .92); }
// one tiny person who walks to the right, 1 high, feet at 0. No face: a ball under a cap. t: where in the step, px: softness
vec4 person(vec2 q, float t, float seed, float px) {
  if (abs(q.x) > .42 || q.y < -.08 || q.y > 1.22) return vec4(0.); float a = .52*sin(t), up = .030*abs(cos(t)); q.y -= up; q.x -= .05*(q.y - .3);
  vec2 hip = vec2(0., .36), hand = vec2(0., .60), f1 = hip + .35*vec2(sin(a), -cos(a)), f2 = hip + .35*vec2(-sin(a), -cos(a) + .10*max(cos(t), 0.)), h1 = hand + .25*vec2(-sin(a*1.1) + .10, -cos(a)), h2 = hand + .25*vec2(sin(a*1.1) + .10, -cos(a));
  vec3 coat = cloth(seed*31.), hat = cloth(seed*31. + 2. + floor(seed*3.)), legs = cloth(seed*17. + 3.)*.45 + .04, k = legs*.6; float side = clamp(.72 - 1.9*q.x + .35*(q.y - .5), .30, 1.15);
  float on = ink(min(seg(q, hip, f2) - .050, seg(q, hand, h2) - .036), px); k = q.y > .37 ? coat*.45 : k;
  float d = min(seg(q, hip, f1) - .054, length((q - f1 - vec2(.030, .0))*vec2(1., 1.5)) - .058), o = ink(d, px); k = mix(k, legs*side, o); on = max(on, o);
  float y = clamp((q.y - .28)/.40, 0., 1.); d = max(abs(q.x) - mix(.170, .085, y) - .012*sin(t + 1.)*(1. - y), abs(q.y - .47) - .19); o = ink(d - .012, px); k = mix(k, coat*side*(1. - .35*smoothstep(.02, .0, abs(q.y - .42) - .012)), o); on = max(on, o);
  o = ink(seg(q, hand, h1) - .040, px); k = mix(k, coat*side*.82, o); on = max(on, o);
  o = ink(length(q - vec2(.012, .775)) - .098, px); k = mix(k, vec3(.93, .68, .42)*side, o); on = max(on, o);
  vec2 z = q - vec2(0., .80); float tip = seed < .5 ? max(abs(z.x + .30*z.y*z.y) - .125*(1. - z.y/.36), -z.y) : max(length(z*vec2(1., .92)) - .118, -z.y + .012); tip = min(tip, seed < .5 ? 9. : max(abs(z.x) - .165, abs(z.y - .012) - .020)); o = ink(tip, px); k = mix(k, hat*side*1.05, o); on = max(on, o);
  return vec4(k, on);
}
// people in a row. q.x along the line they walk on, q.y up from it; gap between them, h their height, v their speed, many: how full the row is, wave: how high the line goes up and down
float END = 1e3; // how far from the middle of the line they still walk; there each one fades as a whole
vec4 march(vec2 q, float gap, float h, float v, float seed, float many, float wave, float px) {
  if (q.y < -.1*h - wave || q.y > 1.3*h + wave) return vec4(0.); float way = v < 0. ? -1. : 1., x = (q.x - v*P)*way, n = floor(x/gap), id = mod(n, 89.) + seed*7.3, me = rand(id); if (rand(id + 40.) > many) return vec4(0.);
  float big = h*(.84 + .28*rand(id + 9.)), at = (n + .5 + .16*(me - .5))*gap, y = wave > 0. ? q.y - wave*cos((at*way + v*P)*10.472) : q.y; vec4 k = person(vec2(x - at, y)/big, abs(v)*P/big*7. + me*TAU, me, px/big);
  k.a *= smoothstep(END, END - .4*h, abs(at*way + v*P)); return k;
}
vec4 pores(vec2 q, out vec2 g, out float id) { // the spongy underside: round, uneven holes in rows. Returns colour and height
  vec2 r = vec2(.60, 1.0392), a = mod(q, r) - .5*r, b = mod(q - .5*r, r) - .5*r; g = dot(a, a) < dot(b, b) ? a : b; id = hash(floor((q - g)/vec2(.30, .5196) + .5) + 7.);
  vec2 z = g*vec2(1., 1.06 + .22*(id - .5)); float l = length(z), R_ = .150 + .075*id + .012*sin(atan(z.y, z.x)*3. + id*20.) + .012*sin(z.x*17. + z.y*13. + id*9.), d = l - R_; vec2 n = z/max(l, .001); float lamp = dot(n, vec2(-.62, .78));
  vec3 wall = mix(vec3(.92, .62, .10), vec3(1., .90, .36), smoothstep(-.4, .6, lamp*smoothstep(.12, .0, d) + .2)); wall *= .90 + .10*smoothstep(.0, .07, d) + .13*lamp*smoothstep(.12, .0, d);
  float deep = smoothstep(.05, -.75*R_, d); vec3 dip = mix(vec3(.78, .55, .12), vec3(.68, .47, .13), noise(q*5.)); dip *= 1. - .16*lamp*smoothstep(-.9*R_, .0, d); // a shallow dimple with a floor like velvet
  return vec4(mix(wall, dip, deep*.92), d);
}
vec4 low(vec2 p) {
  vec2 q = p + .16*vec2(sin(p.y*.9 + 1.), sin(p.x*.8)) + .05*vec2(sin(p.y*2.3), cos(p.x*2.1 + 1.)) + .012*vec2(sin(p.y*3. + P*.5), cos(p.x*3. - P*.45)), g; float id; vec4 s = pores(q, g, id); vec3 c = s.rgb;
  float sun = .5 + .5*sin(p.x*.5 - p.y*.35 + P*.22); c *= .62 + .46*sun; c = mix(c, c*vec3(.72, .66, .95), smoothstep(.4, 1., 1. - sun)*.5);
  for (int i = 0; i < 4; i++) { // four of the lines between the rows of pores, and who walks on them
    float f = float(i), way = mod(f, 2.)*2. - 1., y0 = .5196*(4. - 4.*f) - 1.299; vec2 z = vec2(q.x, q.y - y0); if (z.y > 1.1 || z.y < -.5) continue;
    float v = way*(.17 + .03*f), gap = .62, x = (q.x - v*P)*way/gap, u = (mod(floor(x), 10.) + .5 - 4. - mod(f, 3.)), w = mod(x, 10.) - 4. - mod(f, 3.); // three or four of them, and then a long gap
    float line_ = z.y - .085*cos(q.x*10.472), blue = smoothstep(-5., 0., w)*smoothstep(1.2, -.2, w)*exp(-line_*line_*46.)*smoothstep(-.03, .04, s.a); c = mix(c, vec3(.06, .26, .66)*(.45 + .75*c.r), blue*.9); // where they trod, it turns blue
    if (u < 0. || u > 3.) continue; vec4 k = march(z + vec2(-.09, .10), gap, .74, v, f, 1., .085, .10); c *= 1. - .55*k.a; k = march(z, gap, .74, v, f, 1., .085, 1.4/U); c = mix(c, k.rgb, k.a);
  }
  return vec4(day(c), 1.);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.02, .10, .20), vec3(.05, .34, .42), smoothstep(-.1, 1., s.y)); c = mix(c, vec3(.98, .62, .28), smoothstep(.55, 1.25, s.y + .10*sin(p.x*.6 + P*.1))*.55); // evening behind the caps
  for (int i = 0; i < 4; i++) { // rows of caps like hills, from far to near
    float f = float(i), R_ = 1.20 + .38*f, step_ = R_*2.12, x = p.x + 1.5 + f*1.37 + .05*sin(P*.2 + f), cell = floor(x/step_ + .5), me = rand(cell*3.7 + f*11.), y0 = i == 0 ? .75 : i == 1 ? -1.10 : i == 2 ? -3.15 : -5.45; vec2 q = vec2(x - cell*step_, p.y - y0 - .25*(me - .5)); R_ *= .94 + .10*me;
    float r = length(q), v = atan(q.x, q.y), far = 1. - f/3., h = .40 + .075*f, way = mod(cell + f, 2.) < .5 ? 1. : -1., px = 1.4/U; if (q.y > R_ + 1.) continue; vec3 mist = vec3(.10, .34, .42);
    // the stem, yellow above and red below
    float wide = R_*(.27 + .05*smoothstep(.0, -2., q.y)), on = ink(abs(q.x) - wide, px)*step(q.y, 0.); if (on > 0.) { float z = q.x/wide; vec3 k = mix(vec3(.60, .10, .22), vec3(.98, .74, .22), smoothstep(-1.5, -.35, q.y + .2*noise(q*3.)))*(.30 + .75*clamp(.8 - .55*z - .5*z*z, 0., 1.)); c = mix(c, mix(k, mist, far*.45), on); }
    // the yellow underside, with its pores, seen from a little below
    float e = length(vec2(q.x, q.y*3.1))/R_; on = ink((e - 1.)*R_*.33, px)*step(q.y, .02); if (on > 0.) { vec2 g = vec2(q.x*8./(1. + .30*q.y), q.y*19.); g.x += .5*mod(floor(g.y), 2.); g = fract(g) - .5; float hole = smoothstep(.40, .22, length(g*vec2(1., 1.1))); vec3 k = mix(vec3(1., .80, .24), vec3(.62, .32, .05), hole)*(.40 + .60*smoothstep(1., .3, e))*(1. - .35*q.x/R_); c = mix(c, mix(k, mist, far*.35), on); }
    // the red cap
    on = ink(r - R_, px)*smoothstep(-.02 - px, -.02 + px, q.y + .05*(1. - q.x*q.x/R_/R_)); vec2 n = q/R_; float z = sqrt(max(1. - dot(n, n), 0.)), lamp = clamp(dot(vec3(n, z), vec3(-.52, .62, .59)), 0., 1.);
    if (on > 0.) { vec3 k = mix(vec3(.26, .02, .12), vec3(.94, .17, .12), lamp*lamp*.55 + lamp*.45); k = mix(k, vec3(1., .54, .30), pow(max(lamp, 0.), 10.)*.60); k *= 1. + .20*(noise(rot(.7)*vec2(v*3.4, r*1.3) + me*9.) - .5)*smoothstep(.2, .8, r/R_); k += vec3(1., .42, .16)*smoothstep(.10, .0, R_ - r)*.35*(.3 + .7*lamp); c = mix(c, mix(k, mist, far*.40), on); }
    // and the people who march over it: along the top, and on a path across the red
    if (q.y > -.05) {
      float R2 = R_*.60; END = 1.27*R2; vec4 k = march(vec2(v*R2, r - R2) + vec2(-.05, .06), h*.82, h*.92, -way*.17, f + 9., .90, 0., .07); k.a *= smoothstep(0., .12, q.y); c *= 1. - .45*k.a; k = march(vec2(v*R2, r - R2), h*.82, h*.92, -way*.17, f + 9., .90, 0., px); k.a *= smoothstep(0., .12, q.y); c = mix(c, mix(k.rgb, mist, far*.35), k.a);
    }
    for (int j = 0; j < 2; j++) { // along the rims of the two nearest caps, always in the same order, because their people reach into each other's place
      float n2 = floor(x/step_), k2 = n2 + abs(float(j) - mod(n2, 2.)), me2 = rand(k2*3.7 + f*11.), R3 = (1.20 + .38*f)*(.94 + .10*me2); vec2 z2 = vec2(x - k2*step_, p.y - y0 - .25*(me2 - .5));
      float r3 = length(z2); if (z2.y < -.05 || r3 < R3 - .2 || r3 > R3 + 1.2*h) continue; END = 1.28*R3; vec4 k = march(vec2(atan(z2.x, z2.y)*R3, r3 - R3 + .02), h*.80, h, (mod(k2 + f, 2.) < .5 ? 1. : -1.)*.21, f + k2*.31, .94, 0., px); c = mix(c, mix(k.rgb, mist, far*.35), k.a);
    }
  }
  return vec4(day(c), 1.);
}
vec4 high(vec2 p) {
  p += .10*vec2(sin(p.y*1.1 + P*.33), cos(p.x*.9 - P*.29)); vec2 q = p*1.05 + .16*vec2(sin(p.y*.9 + 1.), sin(p.x*.8)), g; float id; vec4 s = pores(q, g, id); vec3 c = s.rgb*vec3(.78, .80, .55);
  float d = 9., z = noise(p*.9)*1.2 + noise(p*2.7 + 4.)*.45; // the bruise: it starts at many places, grows until they meet, draws back and starts elsewhere
  for (int i = 0; i < 5; i++) { float f = float(i), t = P*.020 + f*.2, n = mod(floor(t), 31.), age = fract(t); vec2 at = R.x > R.y ? vec2(-2.5 + 10.*rand(n + f*5.), -3.2 + 6.4*rand(n*3. + f*2.)) : vec2(-3.6 + 4.4*rand(n + f*5.), -5.4 + 7.8*rand(n*3. + f*2.)); d = min(d, length(p - at) - 4.3*(smoothstep(-.15, .75, age) - .12)*smoothstep(1., .78, age)); }
  d += z; float vein = smoothstep(-.12, .06, s.a), blue = smoothstep(.40, -.10, d), edge = smoothstep(.75, .1, d)*vein, wash = .5 + .5*sin(p.x*.7 + p.y*.5 + P*.2);
  vec3 ink_ = mix(vec3(.05, .22, .58), vec3(.12, .13, .44), smoothstep(-.4, -2.6, d))*(.74 + .26*wash); ink_ = mix(ink_*.86, ink_*1.08, vein); c *= .86;
  c = mix(c, vec3(.10, .34, .62), edge*.55); c = mix(c, ink_, blue*.97); c += vec3(.10, .30, .60)*exp(-d*d*26.)*vein*.35;
  for (int i = 0; i < 4; i++) { // swarms, from far and small to near and large. Every second row walks upside down
    float f = float(i), h = i == 0 ? .36 : i == 1 ? .50 : i == 2 ? .72 : 1.22, down = i == 1 ? 1. : 0., way = i == 0 || i == 3 ? 1. : -1., row = i == 0 ? 1.30 : i == 1 ? 2.60 : i == 2 ? 2.60 : 5.20, near = f/3.;
    float y = p.y + (i == 0 ? .10 : i == 1 ? .75 : i == 2 ? -.62 : 3.15) + .16*sin(p.x*.75 + f*2. + P*.21), j = floor(y/row), px = 1.4/U; y -= (j + .5)*row; y *= 1. - 2.*down; if (abs(y) > h*.95) continue;
    vec2 w = vec2(p.x + f*.7 + j*.4 + .06*sin(P*.5 + f)*y, y + h*.5); vec4 k = march(w, h*(.62 + .16*near), h, way*(.11 + .03*f), f*1.3 + j*.7, i == 3 ? .80 : .94, 0., px); if (i > 1) c *= 1. - .40*march(w + vec2(-.10, .10)*h, h*(.62 + .16*near), h, way*(.11 + .03*f), f*1.3 + j*.7, i == 3 ? .80 : .94, 0., .10).a;
    if (k.a <= 0.) continue; vec3 cold = mix(k.rgb, vec3(.16, .34, .74)*(.35 + dot(k.rgb, vec3(.5))), .62*(1. - near)); // the far ones have taken on the blue
    k.rgb = mix(k.rgb, cold, blue)*(.62 + .38*near) + vec3(.30, .52, .90)*smoothstep(.98, .55, k.a)*.4; c = mix(c, k.rgb, k.a);
  }
  return vec4(day(c), 1.);
}
` };
