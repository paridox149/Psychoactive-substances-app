/* Benzodiazepines. Nothing is seen that is not there either. Low: calm water. Medium: heavy, slow, and edges seen double.
   High: the eyes close over it.
   Source: the guide's text for each dose. Double edges stand for unsteadiness and poor focus */
LOOKS.benzodiazepines = { lift: 0.25, code: `
vec4 silk(vec2 p, float rise, float pace, float soft, float weight, float dusky) {
  vec3 deep = mix(K, vec3(.02, .16, .46), .80), high = mix(K, vec3(.62, 1., .92), .45), dusk = vec3(.42, .34, .98);
  high = mix(high, vec3(.62, .46, 1.), dusky); deep = mix(deep, vec3(.10, .06, .40), dusky);
  if (L > .5) { deep = mix(vec3(.50, .72, .86), vec3(.56, .46, .86), dusky); high = mix(vec3(.80, 1., .94), vec3(.84, .78, 1.), dusky); dusk = mix(vec3(.62, .86, 1.), vec3(.66, .54, 1.), dusky); }
  float a = 0., t = P*pace, px = .8/U + soft; vec3 col = vec3(0.);
  for (int i = 0; i < 6; i++) { // from the front fold to the back one, until nothing more can be seen behind
    float f = float(5 - i), x = p.x*(.44 + .05*f) + f*1.7, w1 = x + t*(.16 + .015*f), w2 = x*1.9 - t*.11 + f;
    float top = rise + 1.2 - f*.62 + .36*sin(w1) + .15*sin(w2), lean = .36*cos(w1) + .28*cos(w2), over_ = top - p.y, on = smoothstep(-px, px, over_), d = max(over_, 0.);
    if (on < .001) continue;
    float fold = sin(d*2.1 + 1.9*sin(x*1.2 + d*.6 - t*.09) + f*2.1 + lean*1.5), shine = pow(max(.5 + .5*fold, 0.), 4.);
    vec3 c = mix(deep, mix(high, dusk, .5 + .5*sin(f*1.9 + x*.7 + d*.4)), clamp(.10 + .62*shine + .22*lean, 0., 1.));
    c *= mix(.42 + .80*shine + .20*exp(-d*1.4), .88 + .18*shine, L);
    c += high*(exp(-d/(.03 + soft))*.50 + exp(-d*5.)*.12)*(.6 + .8*lean)*(1. - .5*L);
    col += c*weight*on*(1. - a); a += on*(1. - a);
    if (a > .995) break;
  }
  return vec4(col/max(a, .001), a);
}
vec2 page(vec2 f) { return (f - vec2(.5, .42)*R)/U; }
vec4 low(vec2 p) {
  vec2 q = page(gl_FragCoord.xy); float up = R.y/U;
  vec4 c = silk(q, -.16*up, 1., .0, 1.35, 0.);
  float moon = exp(-dot(p, p)*.35);
  vec3 sky = mix(vec3(.30, .30, .85), mix(K, vec3(.6, 1., .95), .5), moon);
  return vec4(mix(sky*(.26 + .75*moon), c.rgb, c.a), max(c.a, .55 + .4*moon));
}
vec4 mid(vec2 p) {
  vec2 q = page(gl_FragCoord.xy); float up = R.y/U, off = .16 + .07*sin(P*.21);
  vec4 a = silk(q + vec2(off, .07), .20*up, .55, .06, 1.05, .85), b = silk(q - vec2(off, .07), .20*up, .55, .06, 1.05, .85); // seen double
  vec4 c = mix(a, b, .5);
  return vec4(mix(vec3(.05, .03, .13), c.rgb, c.a), 1.);
}
vec4 high(vec2 p) {
  vec2 q = page(gl_FragCoord.xy); float up = R.y/U*.5, breath = sin(P*.55);
  vec4 c = silk(q*.8, .30*up, .28, .16, .85, .4);
  // the lids: heavy, nearly shut, and lifting a little with each slow breath
  float x = q.x/(R.x/U*.62), slit = (.12 + .045*breath)*up*max(1. - x*x, 0.), d = abs(q.y - .05*up) - slit;
  float lid = smoothstep(-.35, .55, d);
  vec3 dark = mix(vec3(.030, .040, .085), vec3(.46, .52, .66), L);
  vec3 rim = mix(K, vec3(.35, .45, .95), .6)*exp(-max(d, 0.)*1.5)*.30;
  float crease = exp(-sq((d - .75*up)*1.3))*.10;
  return vec4(mix(c.rgb, dark + (rim + crease*vec3(.4, .5, .9))*(1. - .6*L), lid), max(c.a, lid));
}` };
