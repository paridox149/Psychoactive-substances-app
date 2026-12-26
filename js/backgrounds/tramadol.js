/* Tramadol. It works in two ways at once, so there are two currents. Low: side by side, one warm and slow, one bright and quick.
   Medium: bright sparks travel inside the warm one. High: discharges branch out slowly through the dark, always from somewhere else and
   without warning, for the seizures it can cause.
   Source: the guide's text for each dose. The discharges grow over seconds on purpose: nothing here may flash */
LOOKS.tramadol = { lift: 0.40, code: `
vec4 stream(vec2 q, float t, float id) { // threads that run side by side. Returns light, body, height of the thread, place across
  float a = q.y + .42*sin(q.x*.55 - t*.5 + id) + .16*sin(q.x*1.3 + t*.4 + id*2.);
  a += .10*sin(q.x*2.1 - t*.8 + a*3.);
  float n = a*5.2 + 1.1*noise(vec2(q.x*.42 - t*.35, a*1.3 + id*5.)), f = fract(n), k = mod(floor(n), 97.), m = rand(k + id*13.);
  float body = sin(f*3.14159), run = noise(vec2(q.x*(.8 + .5*m) - t*(1.1 + .8*m) + m*30., k*3.1 + id));
  return vec4(body*body*smoothstep(.38, .80, run), body, m, a);
}
vec4 low(vec2 p) {
  vec2 q = rot(.98)*(p + vec2(1.3, 1.4)); float edge = q.y + .30*sin(q.x*.62 + P*.17) + .12*sin(q.x*1.5 - P*.23), px = .9/U;
  float two = smoothstep(-px, px, edge);
  vec4 w = stream(q*.80 + vec2(0., 3.), P*.34, 1.), b = stream(q*1.25 + vec2(0., -2.), P*.80, 4.);
  vec3 warm = mix(vec3(.30, .11, .06), vec3(.94, .54, .12), w.y*.75 + .2*w.z) + vec3(1., .76, .38)*w.x*.42;
  vec3 cool = mix(vec3(.02, .05, .26), vec3(.08, .34, 1.), b.y*.7 + .3*b.z) + vec3(.40, .90, 1.)*b.x*.66;
  if (L > .5) {
    warm = mix(vec3(.98, .68, .34), vec3(1., .86, .56), w.y) + vec3(.0, .10, .10)*w.x;
    cool = mix(vec3(.42, .62, 1.), vec3(.66, .84, 1.), b.y) + vec3(-.20, .10, .0)*b.x;
  }
  // the warm one lies on top and lays its shadow on the quick one
  vec3 c = mix(warm*(1. - .15*exp(min(edge, 0.)*3.)), cool*(1. - .62*exp(-max(edge, 0.)*2.6)*(1. - .5*L)), two);
  c += vec3(1., .74, .42)*exp(-abs(edge + .02)*30.)*.42*(1. - .8*L);
  c *= .80 + .45*exp(-length(p)*.35)*(1. - L) + .2*L;
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 q = rot(.80)*(p + vec2(1.3, 1.4)); q.y += .35*sin(q.x*.8 - P*.12);
  vec4 w = stream(q*.62, P*.46, 2.);
  vec3 c = mix(vec3(.26, .08, .06), vec3(.96, .54, .10), pow(max(w.y, 0.), 1.3)*.8 + .15*w.z) + vec3(1., .62, .28)*w.x*.38;
  if (L > .5) c = mix(vec3(.98, .66, .32), vec3(1., .88, .58), w.y);
  c *= .74 + .5*exp(-length(p)*.35)*(1. - L) + .26*L;
  // sparks: each follows its own thread
  for (int i = 0; i < 3; i++) {
    float f = float(i), a = w.w*(2.3 + 1.1*f) + f*.37, k = mod(floor(a), 89.), m = rand(k*1.7 + f*31.), y = (fract(a) - .5)/(2.3 + 1.1*f)/.62;
    float x = q.x*.30 - P*(.10 + .07*m) + m*9., n = floor(x), h = fract(x), here = step(.46, rand(mod(n, 83.)*2.3 + k));
    // a sliver of light, thin at both ends, with a small star where it is brightest
    float d = (h - .5)/.30, len = clamp(1. - d*d*1.1, 0., 1.), wide = .034*len*len + .0001;
    float light = here*smoothstep(1., .25, abs(y)/wide)*len*step(.01, len), star = here*exp(-(abs(d)*9. + abs(y)*9.) - abs(d*y)*900.), halo = here*exp(-d*d*3.2 - y*y*70.);
    light += star*1.4;
    vec3 e = mix(vec3(.24, .52, 1.), vec3(.40, .94, 1.), step(.5, m));
    if (L > .5) c = mix(c, mix(e*.62, vec3(.08, .26, .92), .5), clamp(light, 0., 1.)); else c += e*light*1.05 + e*halo*.20 + vec3(.9, 1., .85)*star*.7;
  }
  return vec4(c, 1.);
}
float branch(vec2 q, float r, float seed) { // how far the nearest arm is from q. Every ring outward has twice as many arms, bent out of those before
  float v = atan(q.y, q.x)/TAU + .5, bend = (noise(q*2.6 + seed*7.) - .5)*.30 + .016*sin(q.x*9. + seed*3.)*sin(q.y*8. + seed*5. + 2.*q.x);
  v += bend*smoothstep(0., .5, r)/max(TAU*r, .8)*1.6;
  float ring = log2(max(r, .06)/.16)/.95, i = clamp(floor(ring), 0., 5.), at = clamp(ring - i, 0., 1.), many = 5.*exp2(i), x = fract(v)*many, best = 9.;
  for (int j = 0; j < 2; j++) { // the two lanes nearest to it
    float lane = floor(x - .5) + float(j), id = mod(lane, many), up = id, lost = 0., own = lane + .5 + .45*(hash(vec2(id + seed*31., i + 77.)) - .5);
    float from = i < .5 ? own : (floor(lane*.5) + .5 + .45*(hash(vec2(floor(id*.5) + seed*31., i + 76.)) - .5))*2., d = abs(x - mix(from, own, smoothstep(0., .8, at)))/many*TAU*r;
    if (d > min(best, .42)) continue;
    for (int k = 1; k < 6; k++) { // an arm that ended further in has no children
      float n = i - float(k); if (n < 0.) break;
      up = floor(up*.5); lost = max(lost, step(hash(vec2(up + seed*31., n*5. + 1.)), .26 + .03*n));
    }
    if (lost > .5) continue;
    float ends = step(hash(vec2(id + seed*31., i*5. + 1.)), .26 + .03*i);
    best = min(best, d + ends*at*at*.9);
  }
  return best;
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U, all = R/U;
  // what is left of the two currents, nearly dark
  vec2 q = rot(.90)*(p + vec2(1.3, 1.4))*.55; float t_ = P*.16, a = q.y + .42*sin(q.x*.55 - t_*.5 + 3.) + .16*sin(q.x*1.3 + t_*.4 + 6.), body = sin(3.14159*fract(a*5.2 + 1.1*noise(vec2(q.x*.42 - t_*.35, a*1.3 + 15.))));
  vec3 c = mix(vec3(.030, .020, .050), vec3(.17, .085, .045), body*body);
  if (L > .5) c = mix(vec3(.62, .54, .68), vec3(.76, .64, .72), body);
  for (int i = 0; i < 3; i++) {
    float f = float(i), t = P/(9.5 + 1.7*f) + f*.37, one = mod(floor(t), 173.), h = fract(t), seed = mod(one + f*57., 61.);
    vec2 at = all*(vec2(.12, .10) + vec2(.76, .80)*vec2(rand(seed + 1.), rand(seed + 2.)));
    float grown = 3.3*(1. - pow(max(1. - min(h/.60, 1.), 0.), 2.2)), fade = smoothstep(0., .05, h)*smoothstep(1., .62, h);
    if (fade < .004) continue;
    vec2 z = rot(rand(seed + 3.)*TAU)*(s - at); float r = length(z); if (r > grown) continue;
    float d = branch(z, r, seed), tip = exp(-(grown - r)*3.4), front = smoothstep(0., .35, grown - r);
    float thin = .040/(1. + r*.9), core = smoothstep(thin + 1./U, thin*.35, d), halo = exp(-d*11.)*.36*front; core *= smoothstep(0., .08, grown - r);
    vec3 e = mix(vec3(.70, .95, 1.), vec3(.30, .42, 1.), smoothstep(.0, 2.4, r)); e = mix(e, vec3(1., .82, .46), tip*.8);
    if (L > .5) c = mix(c, mix(vec3(.18, .30, .72), vec3(.86, .50, .10), tip), clamp(core + halo*.8, 0., 1.)*fade*.9);
    else c += e*(core*(.62 + .5*tip) + halo*(1. + tip))*fade;
    c += vec3(.20, .26, .60)*exp(-r*r*1.1)*.36*fade*(1. - L);
  }
  return vec4(c, 1.);
}` };
