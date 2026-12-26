/* Flunitrazepam. The maker added a blue dye to the tablet as a warning, so that it colours clear drinks. Low: one thread of the dye sinks
   into clear liquid. Medium: clouds of it unroll and cover what was clear. High: opaque midnight blue, hardly any light left.
   Sources: the guide's text for each dose and for the look of the tablet; Suzuki 1985 (PubMed 3865560): marked loss of memory in healthy
   volunteers after 0.015 mg/kg into the vein. That the dye stands for the effect is a choice of this guide */
LOOKS.flunitrazepam = { lift: 0.40, code: `
vec3 water(vec2 s, vec2 p) { // the clear liquid, lit from the upper right
  float beam = noise(vec2(s.x*3.4 - s.y*1.5 + P*.04, 2.))*.6 + noise(vec2(s.x*8. - s.y*3.2 - P*.05, 6.))*.4;
  vec3 c = mix(mix(vec3(.02, .13, .19), vec3(.60, .84, .86), L), mix(vec3(.20, .62, .60), vec3(.88, 1., .97), L), smoothstep(-.1, 1.1, s.y*.75 + .35*s.x));
  c += mix(vec3(.26, .56, .46), vec3(.16), L)*smoothstep(.42, .85, beam)*(.2 + .8*s.y);
  return c + vec3(.40, .62, .50)*exp(-dot(p, p)*.30)*mix(.55, .2, L);
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R, q = vec2(p.x + (R.x > R.y ? -2.4 : 1.6), p.y - 2.6); float t = P*.34;
  vec3 c = water(s, p), blue = mix(vec3(.03, .10, .74), vec3(.10, .20, .84), L), glow = vec3(.18, .46, 1.);
  // the thread is a straight line in water that gets more and more restless on its way down, so it folds into loops and veils
  float down = max(-q.y, 0.), wild = smoothstep(.2, 5.5, down), ink_ = 0., lit = 0.;
  vec2 z = q + vec2(0., t);
  z += wild*.62*vec2(sin(z.y*1.15 + .3*t), cos(z.x*1.4 - .2*t));
  z += wild*.40*vec2(sin(z.y*2.3 - .25*t + 1.7), cos(z.x*2.6 + .3*t + .8));
  z += wild*.22*vec2(sin(z.y*4.1 + .2*t + 4.), cos(z.x*4.4 - .2*t + 2.));
  float x = z.x + .10*sin(q.y*1.3 + t*.4) + .03*sin(q.y*4. - t*.7), g = max(fwidth(x), .4/U)*1.2;
  float wide = .030 + .060*wild, veil = .13 + .52*wild, body = smoothstep(veil, veil*.15, abs(x));
  ink_ = max(ink(abs(x) - wide*.55, g), .0);
  float sheet = .5 + .5*sin(x*(26. - 9.*wild) + sin(z.y*1.7)*2.); // fine layers in the veil
  ink_ = max(ink_, body*mix(.20 + .50*sheet*sheet, .28 + .34*sheet*sheet, L)*smoothstep(.02, .5, wild + .08));
  ink_ = max(ink_, ink(abs(x + .30*wild) - .012, g)*wild*.8);
  ink_ = max(ink_, ink(abs(x - .42*wild) - .009, g)*wild*.65);
  lit = exp(-abs(x)*(9. - 5.*wild));
  c = mix(c, blue + glow*(.16 + .40*sheet*body)*mix(1., .5, L), min(ink_, 1.)*.95);
  c = mix(c, c*vec3(.45, .62, 1.12), lit*.42*(1. - ink_));
  return vec4(c, .97);
}
// Eddies side by side roll up what lies between them. They turn one after the other, and each only turns a round piece of the picture. So a line
// is bent but never torn into closed rings: rings look like eyes, and two of them like a face. start, full: the heights where they begin and are at full strength
vec2 wind(vec2 q, float t, float start, float full, float force) {
  for (int n = 0; n < 4; n++) {
    float f = float(n); vec2 o = vec2(mod(f, 2.), floor(f*.5)), c = floor((q/1.8 - o)*.5 + .5)*2. + o; float h = hash(mod(c, 64.) + 3.), way = mod(c.x + c.y, 2.)*2. - 1.;
    c = (c + .24*vec2(sin(t*.5 + h*40.), cos(t*.4 + h*70.)))*1.8; vec2 z = q - c; float r = dot(z, z)/1.87; if (r > 1.) continue; // 1.87 = (1.8*.76)^2: no two of the same round touch
    q = c + rot(way*force*smoothstep(start, full, c.y)*(2.9 + 1.4*sin(t*.45 + h*TAU*3.))*(1. - r)*(1. - r)*(1. - r))*z;
  }
  return q;
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float up = R.y/U, t = P*.62;
  vec3 c = vec3(0.); float left = 1.; // how much is still seen
  for (int i = 0; i < 2; i++) { // a cloud bank in front and one behind
    float f = 1. - float(i), size = .72 + .34*f; vec2 q = (vec2(p.x, (s.y - .5)*up) + f*vec2(2.3, 0.))*size, fall = vec2(0., mod(t*(.24 + .10*f), 115.2));
    float front = up*size*(-.02 - .20*f + .035*sin(P*.13 + f*2.)); // how deep the dye has come
    vec2 w = wind(q + fall, t, front - 2.0 + fall.y, front - .1 + fall.y, .75 + .25*f) - fall;
    float d = w.y - front - .42*sin(w.x*.9 + f*2. + P*.09) - .18*sin(w.x*2.1 - P*.12), g = max(fwidth(d), 1./U), on = smoothstep(-g, g, d);
    if (on <= 0.) { left *= 1. - .34*smoothstep(-.7, 0., d)*(1. - .6*L); continue; }
    float n = d*.64, k = fract(n), e = min(fwidth(n)*1.5, .5), edge = smoothstep(0., e, k), thin = exp(-d*2.2); // bank over bank, each with a bright lower rim
    float round_ = exp(-k*2.3), fine = .5 + .5*sin(k*21. - 3.*k*k + 1.4*sin(w.x*2.1 + floor(n)*2.));
    vec3 deep = mix(mix(vec3(.02, .06, .30), vec3(.02, .05, .46), f), mix(vec3(.52, .66, .98), vec3(.26, .38, .92), f), L), high_ = mix(mix(vec3(.16, .38, 1.), K, .22), vec3(.80, .92, 1.), L);
    vec3 b = mix(deep, high_, round_*.80 + .13*fine*(1. - k)) + vec3(.36, .66, 1.)*exp(-k*13.)*.50;
    b = mix(mix(deep*.55, deep, L), b, edge)*(1. - mix(.45, .06, L)*smoothstep(.55, 1., k));
    b = mix(b, mix(vec3(.10, .64, .92), vec3(.40, .74, 1.), L), thin*.62); // where it is thin, light comes through
    float all = on*(1. - .25*thin);
    c += b*mix(.70 + .30*f, 1., L)*all*left; left *= (1. - all)*(1. - .34*(1. - .6*L));
    if (left < .01) break;
  }
  return vec4(c + (left > .01 ? water(s, p)*left : vec3(0.)), 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float up = R.y/U, t = P*.30;
  vec2 q = vec2(p.x, (s.y - .5)*up)*.56, fall = vec2(0., mod(t*.13, 115.2)), w = wind(q + fall, t, -99., -98., .62) - fall;
  float n = w.y*.80 + .22*sin(w.x*1.2 + 1.), k = fract(n), e = min(fwidth(n)*2., .5), high_ = smoothstep(-.15, 1., s.y);
  float fold = (exp(-k*2.6) + .55*exp(-k*12.))*smoothstep(0., e, k);
  vec3 night = mix(vec3(.006, .014, .070), vec3(.44, .52, .84), L), lit = mix(vec3(.030, .085, .36), vec3(.62, .72, .98), L);
  vec3 c = mix(night, lit, fold*(.16 + .84*high_*high_));
  // the last clear water, a strip high up that the dye rolls over
  float d = w.y - up*.56*(.33 + .02*sin(P*.17)), rest = smoothstep(.0, .5, d)*smoothstep(1.5, .5, d);
  c += mix(vec3(.05, .34, .42), vec3(.18, .26, .14), L)*(rest*.62 + .35*exp(-abs(d)*6.))*(.6 + .4*sin(w.x*1.4 + P*.1));
  return vec4(c, 1.);
}` };
