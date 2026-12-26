/* Psilocybin. Low: colours look warmer, the mood is soft and dreamy. Medium: walls and patterns breathe and flow.
   High: the ordinary world drops away and everything grows into everything. Now and then a calm eye opens in the wood (medium) or in a
   leaf (high), looks past the reader and closes again: few, slow and friendly.
   Sources: the guide's text for each dose; Hirschfeld 2021 (doi 10.1177/0269881121992676): changes in perception grow with the dose;
   breathing and flowing surfaces: PsychonautWiki, TripSit */
LOOKS.psilocybin = { pace: 0.85, code: `
vec3 pal(float t) { return five(t, vec3(1., .56, .06), vec3(.96, .20, .16), vec3(.72, .08, .50), vec3(.12, .32, .66), vec3(.12, .62, .30)); }
float lens(vec2 q, float w, float h) { float a = (w*w + h*h)/(2.*h); return length(vec2(q.x, abs(q.y) + a - h)) - a; }
// a calm eye that belongs to the surface it is in: x from -1 to 1 along the lids. there: the lid shows; open: how far. Closed, it is a soft smile
vec4 eye(vec2 e, float there, float open, float px, vec3 skin, float me) {
  e.y += .10*e.x*e.x;                                        // the corners hang a little, as in a tired, friendly face
  float arch = 1. - e.x*e.x, up = mix(-.20, .47, open)*arch, lo = mix(-.20, -.44, open)*arch, steep = inversesqrt(1. + .8*e.x*e.x);
  float d = max(e.y - up, lo - e.y)*steep, lid = max(abs(e.y - .05)*steep - .66*arch, abs(e.x) - 1.1), cover = there*smoothstep(.10, -.22, lid);
  if (cover < .003) return vec4(0.);
  vec3 c = skin*(.74 + .5*smoothstep(-.5, .62, e.y)) + vec3(1., .72, .34)*.16*smoothstep(.30, .0, abs(e.y - up - .20*arch));
  vec2 g = e - vec2(.12*sin(P*.23 + me*TAU), .01 + .03*sin(P*.17 + me*9.)); float r = length(g)/.55, v = atan(g.y, g.x);
  vec3 warm = mix(mix(vec3(1., .90, .66), vec3(.96, .46, .50), smoothstep(.40, .98, abs(e.x))), skin, .16), ring = mix(vec3(.04, .58, .60), vec3(.36, .28, .86), me);
  // the iris is a flower with twelve petals round a soft light
  float petal = .5 + .5*cos(v*12. + .5*sin(P*.3 + me*6.)), leaf_ = smoothstep(.05, -.05, r - .60 - .26*petal), inner = .5 + .5*cos(v*12. + 3.1416);
  vec3 iris = mix(ring*(.62 + .30*r), mix(vec3(1., .46, .30), vec3(1., .80, .30), smoothstep(.85, .45, r)), leaf_);
  iris = mix(iris, vec3(1., .92, .62), smoothstep(.05, -.05, r - .46 - .10*inner)*.8);
  iris = mix(iris, ring*.42, smoothstep(.86, .98, r)*.8);
  vec3 ball = mix(iris, warm, smoothstep(-px, px, (r - 1.)*.55));
  ball = mix(ball, L > .5 ? vec3(.44, .22, .66) : vec3(.12, .04, .20), smoothstep(.05 + px, -.03, r*.55 - .175 - .012*sin(P*.4 + me*5.)));
  ball += vec3(1., .96, .86)*(smoothstep(.075, .03, length(g - vec2(-.08, .09))) + .35*smoothstep(.07, .0, length(g - vec2(.08, -.08))));
  ball *= .60 + .40*smoothstep(.0, .26, up - e.y); // the upper lid throws a soft shadow
  c = mix(c, ball, ink(d, px));
  c = mix(c, vec3(1., .78, .40)*.86, smoothstep(.040 + px, .012, abs(d))*step(abs(e.x), 1.)*.8); // a fine golden edge
  return vec4(c, cover);
}
float blink(float me) { float f = fract(P/7.7 + me); return 1. - smoothstep(.0, .06, f)*smoothstep(.17, .09, f); }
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
  // now and then a knot in the wood is an eye: one in the upper half of the page, one in the lower, never side by side
  vec4 E[2]; float rings = 0.;
  for (int i = 0; i < 2; i++) {
    float way = P/29. + float(i)*.5 + .2, turn = floor(way), f = way - turn, me = rand(turn*2. + float(i) + 5.), there = smoothstep(.02, .22, f)*smoothstep(.98, .78, f);
    vec2 at = (R*vec2(.20 + .60*rand(turn + 31.*float(i) + 1.), (i == 0 ? .60 : .14) + .26*me) - C)/U, e = (p - at)/.62;
    E[i] = vec4(e, there, me);
    p -= (p - at)*.45*there*exp(-dot(e, e)*.8);
    rings += 2.6*there*exp(-1.3*length(e*vec2(.8, 1.3)));     // the grain runs round it
  }
  // the grain of wood, flowing round its knots like a river
  vec2 s = p*vec2(1.05, .30);
  float knots = fbm(s*1.15 + vec2(0., t)), bend = noise(s*.9 + vec2(4., -t));
  float n = rings + p.x*2.1 + knots*9. + bend*3. + .22*noise(vec2(p.x*5., p.y*.8)), f = fract(n), id = floor(n), w = min(fwidth(n)*1.2, .4);
  float fine = fract(n*4. + .7*noise(vec2(n*2., p.y*1.6 - P*.2))), tone = knots*.95 + bend*.5 + hash(vec2(id, 3.))*.12 + t*.5;
  vec3 c = five(tone, vec3(.98, .58, .08), vec3(.78, .20, .06), vec3(.56, .06, .28), vec3(.10, .40, .34), vec3(.46, .56, .08));
  float body = smoothstep(0., .22, f)*smoothstep(1., .45, f);
  vec3 wood = c; c = dim(c, .06 + .95*body)*(.70 + .42*smoothstep(0., .35, fine)*smoothstep(1., .5, fine));
  c += vec3(1., .74, .28)*smoothstep(.10 + w, .02, abs(f - .16))*.42*smoothstep(.35, .75, noise(vec2(n*.7, p.y*.9 - P*.2)));
  for (int i = 0; i < 2; i++) if (E[i].z > .003 && abs(E[i].x) < 1.3 && abs(E[i].y) < 1.) {
    vec4 o = eye(E[i].xy, smoothstep(0., .5, E[i].z), smoothstep(.45, 1., E[i].z)*blink(E[i].w), 1./(U*.62), wood*(.72 + .16*body + .10*fine), E[i].w); // the lid is of the same wood
    c = mix(c, o.rgb, o.a);
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 bent = vec2(.208*cos(p.y*1.3 + P*.32), .192*cos(p.x*1.2 - P*.28));
  p += .16*vec2(sin(p.y*1.3 + P*.32), sin(p.x*1.2 - P*.28)); // melting
  float r = length(p), v = atan(p.y, p.x)/TAU, u = log(max(r, .04));
  // how fast u and v change along x and y on the page, for the eyes further down
  vec2 du = vec2(p.x + p.y*bent.y, p.x*bent.x + p.y)/max(r*r, .0016), dv = vec2(p.x*bent.y - p.y, p.x - p.y*bent.x)/max(r*r, .0016)/TAU;
  du = du*(1. - .147*cos(P*.48 - 2.1*u)) + dv*.66*cos(TAU*3.*v + P*.3);
  u += .07*sin(P*.48 - 2.1*u) + .035*sin(TAU*3.*v + P*.3);
  dv += du*.056*cos(u*4. - P*.4);
  v += .014*sin(u*4. - P*.4);
  u -= P*.035;
  vec2 ga = 8.*dv - 2.1*du, gb = 13.*dv + 1.25*du;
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
    float n = 8.*id.y - 13.*id.x, far = age - .067 + P*.035; // every seventh leaf opens an eye on its way outwards
    if (mod(n + .5, 7.) < 1. && far > .25 && far < 1.5) {
      float me = rand(mod(n, 997.)), big = exp(far)*.18; vec2 w = z - vec2(-.26, .26); // from the middle of the eye, measured in leaves,
      vec2 e = vec2(gb.y*w.x - ga.y*w.y, ga.x*w.y - gb.x*w.x)/(ga.x*gb.y - ga.y*gb.x)/big; // and as it is on the page: so it stays upright
      vec4 o = eye(e, smoothstep(.25, .42, far)*smoothstep(1.5, 1.34, far), smoothstep(.38, .60, far)*smoothstep(1.38, 1.20, far)*blink(me), 1./(U*big), dim(pal(tone + .1), .72), me);
      c = mix(c, o.rgb, o.a);
    }
    c = dim(c, smoothstep(-.10, .16, -d));
    col = mix(col, c, on);
  }
  return vec4(col, 1.);
}` };
