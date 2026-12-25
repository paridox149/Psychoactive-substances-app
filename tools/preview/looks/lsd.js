/* LSD. Low: colours and edges sharpen, with a faint shimmer. Medium: surfaces ripple, patterns move, trails follow what moves.
   High: the distortion takes over the whole field of view.
   Sources: the guide's text for each dose; Holze 2021 (doi 10.1038/s41386-020-00883-6), 25 to 200 micrograms: effects grow with the dose,
   the pleasant ones stop growing at 100; ripples, trails and patterns: PsychonautWiki, TripSit. At equal strength LSD and psilocybin
   hardly differ in studies (Holze 2022, doi 10.1038/s41386-022-01297-2), so their two styles are a choice of this guide */
LOOKS.lsd = { pace: 0.9, code: `
vec3 pal(float t) { return five(t, vec3(1., .06, .50), vec3(1., .42, .02), vec3(.80, .92, .05), vec3(.0, .80, .86), vec3(.38, .16, 1.)); }
vec2 flow(vec2 q, float t, float much) { // a liquid that folds over itself
  for (int i = 1; i < 5; i++) {
    float f = float(i);
    q.x += much/f*sin(f*1.25*q.y + t + 1.7*f);
    q.y += much/f*cos(f*1.15*q.x - t*.8 + 2.3*f);
  }
  return q;
}
vec3 trail(vec2 p) { // what moves leaves a row of copies behind, each in another colour
  vec3 c = vec3(0.);
  for (int i = 0; i < 8; i++) {
    float f = float(i), d = length(p - F[i].xy);
    c += pal(f*.11 + P*.05)*(smoothstep(.04, .0, abs(d - .36 - .02*f)) + .16*smoothstep(.40, .0, d))*F[i].z;
  }
  return c;
}
vec4 low(vec2 p) {
  float t = P*.10;
  vec2 q = flow(p*.62, t, .55);
  float h = q.x*.6 + q.y*.5, n = h*3.2;
  vec3 c = pal(h*.22 + t*.12);
  float shine = smoothstep(.42, .80, noise(p*2.0 + vec2(P*.20, -P*.16))), sheen = .5 + .5*sin(n*TAU);
  float edge = line(n, .035);
  vec3 o = dim(c, .55)*(.10 + .30*sheen*sheen) + c*edge*(.40 + 1.2*shine) + pal(h*.22 + .45)*line(n*2. + .5, .03)*.16;
  return vec4(o, .50 + .3*sheen + edge);
}
vec4 mid(vec2 p) {
  float t = P*.20, r = length(p);
  vec2 q = flow(p*.80 + .05*vec2(sin(p.y*7. + P*1.1), cos(p.x*7. - P)), t, .78);
  float h = q.x*.55 + q.y*.5, n = h*4.2 + .30*sin(r*3.2 - P*.9) - P*.10, f = fract(n), id = floor(n), w = fwidth(n)*1.2;
  vec3 a = pal(mod(id, 50.)*.14 + h*.10 + t*.10), b = pal(mod(id, 50.)*.14 + .16 + h*.10 + t*.10);
  vec3 c = mix(a, b, f);
  c = dim(c, .10 + .95*pow(f, 1.3));                          // each band is lit at one side, like a fold
  float m = n*5., g = fract(m);
  c *= .78 + .34*smoothstep(0., .5, g)*smoothstep(1., .5, g);  // and finer ripples run inside it
  c += vec3(1., .94, .88)*.75*smoothstep(1. - w - .06, 1. - w*.3, f)*smoothstep(1., 1. - w*.6, f)*(.35 + .8*noise(p*2.5 + P*.2));
  return vec4(c + trail(p), 1.);
}
vec4 high(vec2 p) {
  // the same liquid in a hall of mirrors: the view repeats itself in three directions, and in every piece again
  vec2 o_ = p;
  p += .30*vec2(sin(p.y*.9 + P*.26), cos(p.x*.8 - P*.22)) + .10*vec2(sin(p.y*2.3 - P*.38), sin(p.x*2.1 + P*.34));
  p *= .46 + .05*sin(P*.23);
  p = rot(P*.02)*p;
  vec2 cell = vec2(1., 1.7320508), a = mod(p, cell) - .5*cell, b = mod(p - .5*cell, cell) - .5*cell, g = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = p - g;
  float v = atan(g.y, g.x), s = TAU/6., k = 1., tone = hash(floor(id*2. + .5))*.35;
  v = abs(mod(v, s) - .5*s);
  vec2 q = length(g)*vec2(cos(v), sin(v));
  for (int j = 0; j < 3; j++) {
    float f = float(j);
    q = abs(rot(.50 + .20*sin(P*.13 + f*1.9))*q) - vec2(.16 + .04*sin(P*.19 + f*2.), .09 + .04*cos(P*.16 + f));
    q *= 1.40; k *= 1.40;
    tone += .11*step(q.y, q.x) + .07*step(0., q.x);
  }
  float h = q.x*1.2 + q.y*.9 + .11*sin(q.y*5. + P*.5) + dot(o_, vec2(.10, -.14)), n = h*2.7 - P*.12, f = fract(n), w = fwidth(n)*1.2;
  w = min(w, .45);
  vec3 c = mix(pal(tone + floor(n)*.15 + P*.03), pal(tone + floor(n)*.15 + .15 + P*.03), f);
  c = dim(c, .06 + 1.05*pow(f, 1.2));
  c += vec3(1., .95, .88)*.8*smoothstep(1. - w - .08, 1. - w*.3, f)*smoothstep(1., 1. - w*.6, f);
  float seam = min(abs(q.x), abs(q.y))/k;
  c += pal(tone + .5 + P*.05)*exp(-seam*95.)*.42;
  // now and then the middle of one of them opens like an eye, and closes again
  float turn = P/9. + hash(floor(id*2. + .5) + 5.), one = step(.97, hash(floor(id*2. + .5) + floor(mod(turn, 64.))*1.7)), open = .085*sin(3.14159*fract(turn))*one;
  if (open > .004) {
    float a_ = (.0256 + open*open)/(2.*open), d = length(vec2(g.x, abs(g.y) + a_ - open)) - a_, e = 1.2*fwidth(p.x), z = length(g);
    vec3 i_ = mix(vec3(.02, .01, .05), mix(pal(tone + .6), pal(tone + .3), z*14.)*(.6 + .4*sin(v*40.)), smoothstep(.026, .032, z));
    i_ = mix(mix(vec3(1., .97, .93), pal(tone + .5), .30)*(.6 + .4*smoothstep(0., .03, -d)), i_, ink(z - .066, e));
    c = mix(c, vec3(.03, .01, .07), smoothstep(.03, .0, d)*.75);
    c = mix(c, i_ + ink(length(g - vec2(-.02, .024)) - .010, e), ink(d, e));
  }
  return vec4(c + trail(o_), 1.);
}` };
