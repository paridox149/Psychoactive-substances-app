/* Psilocybin. Low: colours look warmer, the mood is soft and dreamy. Medium: walls and patterns breathe and flow.
   High: the ordinary world drops away and everything grows into everything.
   Sources: the guide's text for each dose; Hirschfeld 2021 (doi 10.1177/0269881121992676): changes in perception grow with the dose;
   breathing and flowing surfaces: PsychonautWiki, TripSit */
LOOKS.psilocybin = { pace: 0.85, code: `
vec3 pal(float t) { return five(t, vec3(1., .56, .06), vec3(.96, .20, .16), vec3(.72, .08, .50), vec3(.12, .32, .66), vec3(.12, .62, .30)); }
float lens(vec2 q, float w, float h) { float a = (w*w + h*h)/(2.*h); return length(vec2(q.x, abs(q.y) + a - h)) - a; }
vec4 low(vec2 p) {
  float breath = sin(P*.62), t = P*.06;
  p *= 1. + .08*breath;
  vec2 q = p*.42;
  for (int i = 1; i < 4; i++) { float f = float(i); q += .55/f*vec2(sin(f*1.3*q.y + t + f), cos(f*1.2*q.x - t + 2.*f)); }
  float h = .5 + .5*sin(q.x*1.7 + q.y), g = .5 + .5*sin(q.y*1.9 - q.x*.8 + 1.);
  vec3 c = mix(vec3(1., .56, .10), vec3(.96, .30, .26), smoothstep(.25, .95, h));
  c = mix(c, vec3(.50, .52, .10), smoothstep(.55, 1., g)*.55);
  c = mix(c, vec3(.62, .16, .42), smoothstep(.45, .0, g)*.55);
  float light = .20 + .56*pow(max(.35*h + .65*g, 0.), 1.5)*(1. + .22*breath);
  float grain = noise(vec2(q.x*5. + q.y*3., (q.y - q.x*.4)*46.));  // the grain of a surface seems closer than usual
  if (L > .5) return vec4(mix(vec3(1., .93, .80), c, .15 + .75*light)*(.94 + .06*grain), .92);
  return vec4(c*light*(.80 + .32*grain), .92);
}
vec4 mid(vec2 p) {
  float r = length(p), t = P*.05;
  p *= 1. + .08*sin(P*.5 - r*.7);                             // breathing in and out, like a chest
  p.x += .16*sin(p.y*1.1 + P*.24) + .07*sin(p.y*2.7 - P*.3);
  // the grain of wood, flowing round its knots like a river
  vec2 s = p*vec2(1.05, .30);
  float knots = fbm(s*1.15 + vec2(0., t)), bend = noise(s*.9 + vec2(4., -t));
  float n = p.x*2.1 + knots*9. + bend*3. + .22*noise(vec2(p.x*5., p.y*.8)), f = fract(n), id = floor(n), w = min(fwidth(n)*1.2, .4);
  float fine = fract(n*4. + .7*noise(vec2(n*2., p.y*1.6 - P*.2))), tone = knots*.95 + bend*.5 + hash(vec2(id, 3.))*.12 + t*.5;
  vec3 c = five(tone, vec3(.98, .58, .08), vec3(.78, .20, .06), vec3(.56, .06, .28), vec3(.10, .40, .34), vec3(.46, .56, .08));
  float body = smoothstep(0., .22, f)*smoothstep(1., .45, f);
  c = dim(c, .06 + .95*body)*(.70 + .42*smoothstep(0., .35, fine)*smoothstep(1., .5, fine));
  c += vec3(1., .74, .28)*smoothstep(.10 + w, .02, abs(f - .16))*.42*smoothstep(.35, .75, noise(vec2(n*.7, p.y*.9 - P*.2)));
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  p += .16*vec2(sin(p.y*1.3 + P*.32), sin(p.x*1.2 - P*.28)); // melting
  float r = length(p), v = atan(p.y, p.x)/TAU, u = log(max(r, .04));
  u += .07*sin(P*.48 - 2.1*u) + .035*sin(TAU*3.*v + P*.3);
  v += .014*sin(u*4. - P*.4);
  u -= P*.035;
  // two families of spirals, 8 and 13, cross and make leaves; each leaf is made of leaves
  float a = 8.*v - 2.1*u, b = 13.*v + 1.25*u, px = .75*2.44/(U*max(r, .12));
  vec3 col = vec3(.02, .05, .03);
  for (int i = 0; i < 6; i++) {
    vec2 near = i == 0 ? vec2(-1., 0.) : i == 1 ? vec2(0., 1.) : i == 2 ? vec2(0.) : i == 3 ? vec2(0., -1.) : i == 4 ? vec2(1., 0.) : vec2(1., -1.);
    vec2 id = floor(vec2(a, b)) + near, z = vec2(a, b) - id - .5, q = vec2(z.x + z.y, z.y - z.x)*.7071;
    float age = (8.*id.y - 13.*id.x)/37.3, tone = age*.42 + .06*sin(id.x*TAU*.375) + P*.02, m = .5 + .5*sin(P*.34 + age*2.2 + id.x*TAU*.125);
    q.y -= .18; q.x += .10*sin(q.y*3. + P*.5 + age*3.);
    float d = lens(q.yx*vec2(1., 1. + .35*q.y), 1.04, .56 + .10*m), on = ink(d, px);
    if (on <= 0.) continue;
    // the leaves within the leaf stand along its middle, in pairs
    float s = q.y*5.2 - abs(q.x)*4.4 - P*.06, k = fract(s) - .5, tag = floor(s);
    float d2 = lens(vec2(abs(q.x)*2.6 - .62, k*.72), .64, .27 + .05*m), on2 = ink(d2, px*2.6);
    vec3 c = dim(mix(pal(tone), pal(tone + .18), smoothstep(-.7, .8, q.y)), .30 + .35*smoothstep(-.6, .9, q.y));
    vec3 c2 = dim(pal(tone + .30 + .07*tag), .45 + .75*smoothstep(0., .26, -d2));
    c = mix(c, c2, on2);
    c += vec3(1., .82, .38)*(ink(abs(q.x) - .016*(1.1 - q.y), px)*.65 + ink(abs(d2) - .018, px*2.6)*.35*on2);
    c = dim(c, smoothstep(-.10, .16, -d));
    col = mix(col, c, on);
  }
  return vec4(col, 1.);
}` };
