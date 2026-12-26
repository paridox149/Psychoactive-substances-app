/* Methallylescaline. Low: threads of neon light, asleep until a shiver runs along them: the body wakes up before the mind does, and there is
   hardly any geometry. Medium: star polygons of neon lines that fold like a kaleidoscope. High: too many layers of them at once, all driving,
   with no free space left.
   Sources: the guide's text for each dose (colours look neon, kaleidoscopic geometry, a tense body, overload); two reports on Erowid (109458,
   107907), about 65 mg each: "strands of neon-ish light", "geometric shapes, made of lines", colours "leaning towards neon". Both are single
   reports, not studies: there are none */
LOOKS.mal = { pace: 1, lift: 0.3, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
vec3 neon(float t) { return five(t, vec3(.0, 1., .80), vec3(.12, .38, 1.), vec3(1., .06, .66), vec3(1., .55, .04), vec3(.50, 1., .12)); }
vec3 tube(float d, vec3 k, float w) { // a glass tube with burning gas: white core, colour, and its glow on what lies around it
  d = abs(d); return k*(smoothstep(w, w*.35, d)*1.1 + .55*exp(-d*d/(w*w*7.)) + .20*exp(-d*3.4)) + vec3(1.)*smoothstep(w*.5, w*.08, d)*.75;
}
vec4 low(vec2 p) {
  // a few threads of light, asleep; now and then a shiver runs along one of them and wakes it
  vec3 c = mix(vec3(.03, .02, .10), vec3(.01, .08, .12), .5 + .5*sin(p.y*.5 + p.x*.4 + P*.1)); if (L > .5) c = vec3(.94, .96, 1.);
  for (int i = 0; i < 8; i++) {
    float f = float(i), me = rand(f*3.7 + 1.), way = mod(f, 2.)*2. - 1.; vec2 q = rot(way*(.62 + .5*me) + (way > 0. ? 0. : .2))*(p + vec2(1., 1.2)); q.y -= (f - 3.5)*1.25; float s = q.x*(me > .5 ? 1. : -1.);
    float x = q.x*.55 + f*2., y0 = .55*sin(x + P*.13) + .22*sin(x*2.1 - P*.17 + f), k0 = .55*cos(x + P*.13)*.55 + .22*2.1*.55*cos(x*2.1 - P*.17 + f); if (abs(q.y - y0) > 1.6) continue;
    float u = mod(s - P*(1.05 + .35*me) + me*40., 8.5) - 4.25, env = exp(-u*u*.62), wave = s*7.5 - P*3.4 + me*40., amp = .17*env, y = y0 + amp*sin(wave), slope = k0 + amp*7.5*cos(wave);
    float d = (q.y - y)/sqrt(1. + slope*slope), d2 = (q.y - y0 - amp*sin(wave - .8))/sqrt(1. + slope*slope), wake = exp(-u*u*.20)*.75 + .25*smoothstep(1., -3., u); vec3 k = neon(f*.4 + .06 + .03*sin(s*.4)), k2 = neon(f*.4 + .20);
    float on = .30 + .85*wake;
    if (L > .5) { float o = clamp(on*(smoothstep(.040, .016, abs(d)) + .40*exp(-abs(d)*6.)*wake), 0., 1.); c = mix(c, k2, smoothstep(.030, .008, abs(d2))*env*.8); c = mix(c, k*.95, o); }
    else { c = max(c, k2*(smoothstep(.026, .006, abs(d2)) + .4*exp(-d2*d2*90.))*env); c = max(c, tube(d, k, .034)*on) + k*exp(-abs(q.y - y0)*2.2)*(.05 + .20*env); }
  }
  return vec4(c, .97);
}
float stars(vec2 q, float n, float m, float R_) { // how far q is from the lines of a star polygon {n/m}
  float w = TAU/n, v = atan(q.y, q.x), r = length(q), in_ = R_*cos(m*w*.5), d = 9., a0 = mod(m, 2.)*.5*w;
  for (int i = 0; i < 4; i++) { float a = (floor((v - a0)/w) + float(i) - 1.)*w + a0; vec2 u = vec2(cos(a), sin(a)); float along = abs(dot(q, vec2(-u.y, u.x))) - R_*sin(m*w*.5); d = min(d, length(vec2(dot(q, u) - in_, max(along, 0.)))); }
  return d;
}
vec2 fold(vec2 p, float n, float turn_) { // a kaleidoscope with n pairs of mirrors
  float w = TAU/n, v = atan(p.y, p.x) + turn_; v = abs(mod(v, w) - .5*w); return length(p)*vec2(cos(v), sin(v));
}
vec4 mid(vec2 p) {
  p += .05*vec2(sin(p.y*1.4 + P*.5), cos(p.x*1.3 - P*.45)); vec2 q = fold(p, 7., P*.020); float r = length(p);
  vec3 c = mix(vec3(.05, .01, .10), vec3(.0, .07, .11), .5 + .5*sin(r*1.4 - P*.3)); if (L > .5) c = vec3(.90, .92, 1.); float a = 0.;
  for (int i = 0; i < 5; i++) {
    float f = float(i), t = P*(.034 + .006*f)*(mod(f, 2.) < .5 ? 1. : -1.) + f*1.7, n = i == 0 ? 7. : i == 1 ? 8. : i == 2 ? 7. : i == 3 ? 9. : 5., m = i == 0 ? 3. : i == 1 ? 3. : i == 2 ? 2. : i == 3 ? 4. : 2.;
    vec2 at = i == 0 ? vec2(0.) : vec2(i == 1 ? 1.75 : i == 2 ? 3.35 : i == 3 ? 4.9 : 6.7, i == 1 ? 0. : .45 + .45*sin(t*1.3 + f));
    if (i > 0) at.x += .30*sin(t*1.7); float R_ = (i == 0 ? 1.15 : i == 1 ? .95 : i == 2 ? 1.10 : i == 3 ? 1.35 : 1.6)*(1. + .05*sin(P*.4 + f*2.));
    vec2 z = q - at; float rz = length(z)/R_; if (rz > 1.55) continue; z = rot(t*1.6)*z;
    vec3 k = neon(f*.4 + P*.012), k2 = neon(f*.4 + .4 + P*.012); float d = stars(z, n, m, R_), d2 = rz < 1. ? stars(rot(-t*.9)*z, n, m, R_*.52) : 9., d3 = abs(rz - 1.)*R_, core = exp(-rz*rz*(i == 0 ? 60. : 22.));
    float glass = smoothstep(1., L > .5 ? .45 : .92, rz), w = .030; // the facets between the lines are panes of coloured glass
    if (L > .5) { float o = clamp(smoothstep(w*1.2, w*.5, d) + .35*exp(-d*7.), 0., 1.), o2 = clamp(smoothstep(w, w*.4, d2) + .3*exp(-d2*8.), 0., 1.); c = mix(c, k, glass*.16); c = mix(c, k, o); c = mix(c, k2, max(o2, core*.8)); }
    else c = max(c*(1. - .3*glass), k*glass*(.10 + .16*exp(-d*2.4)) + tube(d, k, w)) , c = max(c, tube(d2, k2, w*.75)*.95 + k2*core*.75), c = max(c, k2*smoothstep(.018, .004, d3)*.6);
  }
  vec2 e = q; float seam = abs(e.y); c += neon(P*.025 + r*.12)*exp(-seam*26.)*.30*smoothstep(.4, 1.6, r)*(1. - L);
  return vec4(c, .98);
}
vec4 high(vec2 p) {
  // layer over layer of star shapes inside star shapes, all of them driving outward, and no gap left to look through
  float r0 = length(p), push = .5 + .5*sin(P*1.6 - r0*1.1); p += .09*vec2(sin(p.y*2.1 + P*.7), cos(p.x*1.9 - P*.6)); vec3 c = vec3(0.);
  for (int i = 0; i < 5; i++) {
    float f = float(i), n = i == 0 ? 9. : i == 1 ? 5. : i == 2 ? 8. : i == 3 ? 6. : i == 4 ? 7. : 5., way = mod(f, 2.)*2. - 1.; vec2 q = fold(p, n, way*P*(.018 + .005*f) + f);
    float tilt = way*(.75 + .22*sin(P*.12 + f*2.)) + (i > 2 ? 1.2 : 0.), many = i < 2 ? .60 : i < 4 ? .86 : 1.15, m = (q.x + tilt*q.y)*many - P*(.085 + .010*f) + f*.37, id = mod(floor(m), 50.), g = fract(m) - .5;
    float d = abs(g)/many/sqrt(1. + tilt*tilt), w = .046 - .004*f + .010*push; vec3 k = neon(f*.4 + id*.2), k2 = neon(f*.4 + id*.2 + .2);
    vec3 pane = k2*(.05 + .42*(g + .5)*(g + .5)); float shut = mod(id, 2.)*.86; // every second strip is a pane that hides what lies behind it
    if (L > .5) { if (i == 0) c = mix(vec3(1.), k, .45); c = mix(c, k, .20); c = mix(c, k, clamp(smoothstep(w*1.1, w*.5, d) + .35*exp(-d*9.), 0., 1.)); }
    else c = max(mix(c*.96, pane, i == 0 ? 1. : shut), tube(d, k, w)*(.70 + .20*push));
  }
  return vec4(c, 1.);
}
` };
