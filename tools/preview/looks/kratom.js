/* Kratom. The leaf itself. Low: a green leaf from close up, light runs quickly through its veins, as clear as a strong coffee.
   Medium: whole leaves, and the light has turned amber and slowed down, like the calm that takes over. High: "the wobbles": the leaf is seen
   two and three times, and none of them holds still.
   Source: the guide's text for each dose. Leaf: oval with a pointed tip, 12 to 17 pairs of veins that curve towards the tip */
LOOKS.kratom = { lift: 0.40, code: `
float half_(float u) { return u <= 0. || u >= 1. ? 0. : .33*pow(sin(3.14159*pow(u, .74)), .80)*(1. - .22*u); } // half the width of the leaf at u, 0 = stem, 1 = tip
// The veins: x = distance to the nearest one, y = the way the light has gone to get here, z = 1 on a side vein, w = place between two of them
vec4 veins(vec2 q, float gap) {
  float side = step(0., q.y), a = abs(q.y), b = q.x - a*.62 - a*a*.55 + side*gap*.5, n = floor(b/gap + .5), off = b - n*gap;
  float d1 = abs(off)*.82 - gap*.055*exp(-a*3.), d0 = a - .011*(1.2 - q.x);
  return vec4(min(d0, d1), d0 < d1 ? q.x : n*gap - side*gap*.5 + a*1.22, step(d1, d0), off/gap);
}
vec4 low(vec2 p) {
  vec2 q = rot(2.20 + .03*sin(P*.27))*(p - vec2(1.75, 2.3))/9.4; q.y += .012*sin(q.x*9. + P*.5); q.x += .05;
  float gap = .088; vec4 v = veins(q, gap); float a = abs(q.y);
  // the net of small veins between the big ones
  vec2 g = vec2(q.x - a*.62, q.y)*vec2(52., 40.); g += .35*vec2(sin(g.y*.9), cos(g.x*.8)); vec2 gi = floor(g), gf = fract(g); float d1 = 9., d2 = 9., own = 0.;
  for (int k = 0; k < 9; k++) {
    vec2 o = vec2(mod(float(k), 3.) - 1., floor(float(k)/3.) - 1.), h = o + .15 + .7*vec2(hash(gi + o + 60.), hash(gi + o + 97.)) - gf; float d = dot(h, h);
    if (d < d1) { d2 = d1; d1 = d; own = hash(gi + o + 11.); } else d2 = min(d2, d);
  }
  float net = sqrt(d2) - sqrt(d1), pillow = cos(v.w*3.14159), slope = -sin(v.w*3.14159)*sign(q.y);
  float vein = smoothstep(.0052, .0018, v.x), under = exp(-max(v.x, 0.)*95.), sun = exp(-length(p + vec2(1., 1.2))*.30);
  vec3 c = mix(vec3(.03, .22, .13), vec3(.24, .62, .16), clamp(.20 + .42*pillow + .30*slope + .22*(own - .5), 0., 1.))*(.62 + .75*sun);
  c = mix(c*.62, c, smoothstep(.02, .16, net));
  c += vec3(.36, .60, .10)*under*.24;
  if (L > .5) c = mix(vec3(.44, .80, .50), vec3(.80, .96, .56), clamp(.35 + .4*pillow + .3*slope + .22*(own - .5), 0., 1.))*(.92 + .08*smoothstep(.02, .16, net));
  c = mix(c, mix(vec3(.50, .78, .30), vec3(.92, 1., .74), L), vein*.80);
  // light on its way: out along the middle, then into every side vein
  float way = v.y*2.3 - P*.30, h = fract(way), run = smoothstep(.25, .88, h)*smoothstep(1., .86, h), fill = run*run;
  c += vec3(.86, 1., .46)*run*vein*.95 + vec3(.42, .86, .20)*fill*under*.75 + vec3(.20, .42, .08)*fill*exp(-max(v.x, 0.)*62.)*.80*smoothstep(.02, .20, net);
  c *= 1. - .35*smoothstep(.012, .0, abs(v.x - .009))*step(slope, 0.)*(1. - run)*(1. - .6*L);
  return vec4(c, 1.);
}
// One whole leaf. q: place, stem at 0, tip at (1, 0). blur softens its edge
vec4 leaf(vec2 q, float t, float slow, vec3 dark, vec3 light, vec3 glow, float blur_) {
  q.y += .06*sin(q.x*2.6 + t)*q.x;
  float w = half_(q.x), a = abs(q.y), d = w - a, stem = smoothstep(.007 + blur_, .007 - blur_, a)*step(-.20, q.x)*step(q.x, .02), on = max(smoothstep(-blur_, blur_, d)*step(0., q.x), stem);
  if (on < .002) return vec4(0.);
  vec4 v = veins(q, .074); float pillow = cos(v.w*3.14159), slope = -sin(v.w*3.14159)*sign(q.y);
  float soft = max(blur_*.8, .0016), vein = smoothstep(.0046 + soft, .0030 - soft*.5, v.x), under = exp(-max(v.x, 0.)*70.);
  vec3 c = mix(dark, light, clamp(.18 + .42*pillow + .24*slope + .55*q.y*sign(q.y)/.33*step(0., q.y) + .16*step(0., q.y), 0., 1.));
  float way = v.y*1.25 - P*slow, h = fract(way), run = smoothstep(.10, .92, h)*smoothstep(1., .90, h);
  c = mix(c, light*1.15, vein*.55) + glow*(run*vein*.85 + run*run*under*.55 + run*run*run*.22);
  c += glow*smoothstep(.016 + blur_, .0, abs(d))*.28*step(0., q.x);
  return vec4(mix(c, light*.8, stem*step(q.x, 0.)), on);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/U, all = R/U; float px = 1./U;
  vec3 c = mix(vec3(.46, .20, .06), vec3(.09, .07, .07), smoothstep(.2, 5.2, length(p + vec2(.4, .3))));
  if (L > .5) c = mix(vec3(1., .92, .74), vec3(.95, .93, .84), smoothstep(.2, 5.2, length(p)));
  vec3 sum = vec3(0.); float left = 1.;
  for (int i = 5; i >= 0; i--) { // from the front, where the largest and sharp one is, to the back, until nothing more can be seen
    float f = float(i), k = f/5., len = mix(3.4, 6.9, k), way = -1.95 + .75*sin(f*2.4 + .6) + .05*sin(P*.33 + f*1.7);
    vec2 at = all*vec2(fract(.12 + f*.618), mod(f, 2.) < .5 ? .60 : 1.02) + vec2(.2, .5*sin(f*1.7)), q = rot(-way)*(s - at)/len; q.y *= -1.;
    if (i == 3) { at = all*vec2(1.0, .44) + vec2(.5, 0.); q = rot(2.45 + .05*sin(P*.29))*(s - at)/len; }
    if (i == 4) { at = all*vec2(0., .36) + vec2(-.5, 0.); q = rot(1.02 + .05*sin(P*.26 + 2.))*(s - at)/len; }
    if (i == 5) { at = vec2(all.x*.5 + 1.2, all.y*.5 + 3.4); q = rot(2.02 - .035*sin(P*.31))*(s - at)/len; }
    if (q.x < -.25 || q.x > 1.02 || abs(q.y) > .42) continue;
    float shade = smoothstep(.10, -.02, abs(q.y + .03) - half_(q.x - .01))*step(0., q.x); float dim_ = 1. - .40*shade*(1. - .6*L);
    vec3 dark = mix(vec3(.12, .13, .05), vec3(.30, .16, .03), k), light = mix(vec3(.36, .34, .10), vec3(.86, .52, .10), k);
    if (L > .5) { dark = mix(vec3(.80, .78, .46), vec3(.88, .56, .16), k); light = mix(vec3(.94, .92, .62), vec3(1., .82, .40), k); }
    vec4 l = leaf(q, P*.30 + f, .085, dark, light, vec3(1., .66, .16)*(L > .5 ? .35 : .55 + .55*k), px/len*mix(9., 1., k));
    float a = l.a*mix(.80, 1., k); sum += l.rgb*a*left; left *= (1. - a)*dim_;
    if (left < .01) break;
  }
  return vec4(sum + c*left, 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U, all = R/U; float px = 1./U;
  // the floor tilts, and tilts back
  float tilt = .15*sin(P*.50) + .05*sin(P*.91 + 1.), heave = .16*sin(P*.43 + 2.);
  s = rot(tilt)*(s - all*.5) + all*.5; s += .10*vec2(sin(s.y*1.3 + P*.68), cos(s.x*1.2 - P*.60));
  vec3 c = mix(vec3(.10, .13, .07), vec3(.05, .05, .09), smoothstep(0., all.y, s.y)) + vec3(.09, .10, .02)*(.5 + .5*sin(s.y*1.1 + s.x*.5 - P*.7));
  if (L > .5) c = mix(vec3(.84, .86, .70), vec3(.80, .80, .86), s.y/all.y);
  for (int i = 0; i < 3; i++) { // the same leaf, three times
    float f = float(i) - 1.; vec2 off = f*vec2(.80 + .40*sin(P*.57), .40*cos(P*.46 + 1.)) + vec2(.10*sin(P*.83 + f*2.), heave*(1. + .4*f));
    vec2 at = vec2(all.x*.5 + 1.2, all.y*.5 + 3.5) + off, q = rot(1.98 + .13*f*sin(P*.49 + 1.) + .06*sin(P*.67 + f*2.))*(s - at)/(7.4 + .6*f);
    if (q.x < -.25 || q.x > 1.05 || abs(q.y) > .45) continue;
    vec3 dark = f < -.5 ? vec3(.02, .17, .16) : f < .5 ? vec3(.10, .16, .05) : vec3(.26, .13, .03), light = f < -.5 ? vec3(.10, .48, .40) : f < .5 ? vec3(.42, .52, .14) : vec3(.70, .44, .10);
    if (L > .5) { dark = mix(light, vec3(1.), .50); light = mix(light, vec3(1.), .76); }
    vec4 l = leaf(q, P*.6 + f, .05, dark, light, light*.6, px/6.*(2.5 + 6.*abs(f)));
    if (L > .5) c = mix(c, c*l.rgb*1.06, l.a*.92); else c = mix(c, c*.35 + l.rgb*.85, l.a*(f == 0. ? .72 : .58));
  }
  return vec4(c, 1.);
}` };
