/* ===== The living backgrounds, as shaders =====
   One look for each substance, and in it one picture for each dose level: low(), mid() and high(). What a picture shows follows the guide's own
   text for that dose and what studies and collected reports describe; the sources stand beside each look. Every picture returns a colour and
   how much of the page it covers. What is common to all comes after it in LOOK_FOOT: the change from one level to the next, making way for
   text and cards, and the limit of brightness.
   p is the place, in units of about 2.5 cm, from the middle of the art; P is the time in seconds. */
const LOOK_HEAD = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 R, C;       // size of the canvas and middle of the art, in pixels
uniform float U, P, L;   // pixels in one unit; time; 1 = light theme
uniform vec3 K, G;       // colour of the substance; colour of the page
uniform sampler2D M;     // where text and cards stand; second channel: where the art should hardly be seen
uniform float B;         // how soft their edges are, in pixels
uniform vec4 W;          // the change of level: a wave from (x, y) that has come z pixels far; w = how soft its front is
uniform vec2 D;          // the level inside the wave and outside of it
uniform vec3 F[8];       // the last places of a finger or the mouse, and how fresh they are
const float TAU = 6.2831853;
float rand(float x) { return fract(sin(x*91.17 + 3.7)*43758.547); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1.)), f.x), f.y);
}
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float fbm(vec2 p) { return noise(p)*.55 + noise(rot(.6)*p*2.03 + 7.1)*.29 + noise(rot(1.3)*p*4.1 + 3.7)*.16; }
vec3 five(float t, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e) { // a ring of five colours
  t = fract(t)*5.;
  vec3 o = mix(a, b, smoothstep(.1, .9, t));
  o = mix(o, c, smoothstep(1.1, 1.9, t));
  o = mix(o, d, smoothstep(2.1, 2.9, t));
  o = mix(o, e, smoothstep(3.1, 3.9, t));
  return mix(o, a, smoothstep(4.1, 4.9, t));
}
vec3 dim(vec3 c, float k) { return mix(c*vec3(.30, .08, .42), c, clamp(k, 0., 1.)); } // shadow that stays rich instead of going grey
float ink(float d, float px) { return smoothstep(px, -px, d); }
float line(float n, float w) { return smoothstep(w + fwidth(n)*1.2, w*.4, abs(fract(n + .5) - .5)); } // a line at every whole n
`;
const LOOK_CAP = { cocaine: "1.0" }; // how bright the art may be away from text; .5 where nothing is said
const LOOK_FOOT = `
vec4 level(float d, vec2 p) { return d < .5 ? low(p) : d < 1.5 ? mid(p) : high(p); }
void main() {
  vec2 f = gl_FragCoord.xy, p = (f - C)/U;
  float inside = smoothstep(W.w, -W.w, length(f - W.xy) - W.z);
  vec4 c = vec4(0.);
  if (inside > .002) c += level(D.x, p)*inside;
  if (inside < .998) c += level(D.y, p)*(1. - inside);
  c = clamp(c, 0., 4.);
  vec2 s_ = vec2(B, B*.4), m2 = (texture2D(M, f/R)*2. + texture2D(M, (f + s_)/R) + texture2D(M, (f - s_)/R) + texture2D(M, (f + s_.yx*vec2(1., -1.))/R) + texture2D(M, (f - s_.yx*vec2(1., -1.))/R)).rg/6.;
  float m = m2.x;
  vec3 rgb = c.rgb;
  float a = min(c.a, 1.);
  if (L < .5) {
    float b = dot(rgb*rgb, vec3(.2126, .7152, .0722)), cap = CAP*pow(.034/CAP, m);
    rgb *= sqrt(cap*(1. - exp(-b/cap))/(b + 1e-4)); // never brighter than cap, the hue stays
    a *= 1. - .30*m*m;
  } else {
    rgb /= max(1., max(rgb.r, max(rgb.g, rgb.b)));
    float top = max(rgb.r, max(rgb.g, rgb.b));
    rgb += (1. - top)*mix(LIFT, .95, smoothstep(.45, .02, top)); // on a light page the shadows are light too
    float y = dot(rgb*rgb, vec3(.2126, .7152, .0722));
    rgb = mix(rgb, vec3(1.), clamp((.34 - y)/(1.05 - y), 0., 1.));
    a *= mix(.88, .15, m)*(1. - .82*m*(1. - dot(rgb*rgb, vec3(.2126, .7152, .0722)))); // under text the dark colours give way first
  }
  // No saturated red (WCAG 2.3.1: 80 % or more of the light), since moving stripes of it are the riskiest for photosensitive epilepsy
  vec2 gb = rgb.gb*rgb.gb + 1e-4; float all = gb.x + gb.y;
  rgb.gb = sqrt(gb*max(1., rgb.r*rgb.r/3./all));
  if (L > .5) { // an opacity above 1 asks for colours that are all equally bright on a light page too
    float y = dot(rgb*rgb, vec3(.2126, .7152, .0722));
    rgb *= mix(1., sqrt((.42 + .2*(y - .42))/y), clamp(c.a - 1., 0., 1.));
  }
  rgb = mix(G, rgb, a*(1. - .80*m2.y));
  rgb += (fract(52.9829*fract(dot(f, vec2(.0671106, .0058372)))) - .5)*.007;
  gl_FragColor = vec4(rgb, 1.);
}`;
const LOOK_LIFT = { benzodiazepines: ".25" };
const LOOK_PACE = { lsd: 0.9, psilocybin: 0.85, dmt: 0.85 }; // how fast time runs in it: slow enough that no spot flashes (preview-test.mjs flash)
const LOOKS = {
  /* LSD. Low: colours and edges sharpen, with a faint shimmer. Medium: surfaces ripple, patterns move, trails follow what moves.
     High: the distortion takes over the whole field of view.
     Sources: the guide's text for each dose; Holze 2021 (doi 10.1038/s41386-020-00883-6), 25 to 200 micrograms: effects grow with the dose,
     the pleasant ones stop growing at 100; ripples, trails and patterns: PsychonautWiki, TripSit. At equal strength LSD and psilocybin
     hardly differ in studies (Holze 2022, doi 10.1038/s41386-022-01297-2), so their two styles are a choice of this guide */
  lsd: `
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
}`,

  /* Psilocybin. Low: colours look warmer, the mood is soft and dreamy. Medium: walls and patterns breathe and flow.
     High: the ordinary world drops away and everything grows into everything.
     Sources: the guide's text for each dose; Hirschfeld 2021 (doi 10.1177/0269881121992676): changes in perception grow with the dose;
     breathing and flowing surfaces: PsychonautWiki, TripSit */
  psilocybin: `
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
  float light = .20 + .56*pow(.35*h + .65*g, 1.5)*(1. + .22*breath);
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
}`,

  /* DMT. Low: moving geometric patterns spread over surfaces, the room is still there. Medium: fast flight through a tunnel of brightly
     coloured geometry. High: another place, vault within vault, with figures in it.
     Sources: the guide's text for each dose; Lawrence 2022 (doi 10.1038/s41598-022-11999-8), 3,778 reports: beings in 45.5 %, fractals and
     patterns in 32.6 %, vivid colours in 25.2 %, rooms in 15.4 %, a tunnel in 10.3 %, only faces or eyes in 2.4 %; Strassman 1994
     (doi 10.1001/archpsyc.1994.03950020022002): "rapidly moving, brightly colored visual display" from 0.2 mg/kg into the vein */
  dmt: `
vec3 pal(float t) { return five(t, vec3(1., .04, .42), vec3(1., .46, .02), vec3(.55, 1., .08), vec3(.0, .82, 1.), vec3(.60, .10, 1.)); }
float lens(vec2 q, float w, float h) { float a = (w*w + h*h)/(2.*h); return length(vec2(q.x, abs(q.y) + a - h)) - a; }
vec4 low(vec2 p) {
  // the "chrysanthemum": rings of petals in thin lines, turning against each other
  float r = length(p), v = atan(p.y, p.x), N = 16., w = TAU/N, H = .62, u = log(max(r, .03)), y = u/(w*H) - P*.17, ring = floor(y);
  vec3 c = vec3(0.); float px = 1.1/(U*max(r, .08)*w);
  for (int i = 0; i < 3; i++) {
    float k = ring + 1. - float(i), spin = (mod(k, 2.) - .5)*(1. + .12*P), x = v/w + spin, q = fract(x) - .5;
    vec2 z = vec2(q, (y - k - .5)*H);
    float d = lens(z.yx, .92, .47), d2 = lens(z.yx, .66, .27), e = length(z - vec2(0., .1)) - .09;
    float tone = k*.13 - P*.06;
    c += pal(tone)*(ink(abs(d) - .012, px) + .32*exp(-abs(d)*26.));
    c += pal(tone + .3)*(ink(abs(d2) - .010, px) + .25*exp(-abs(d2)*30.));
    c += pal(tone + .6)*ink(abs(e) - .010, px)*.9;
  }
  float there = smoothstep(.36, .74, noise(p*.7 + vec2(P*.12, -P*.09)) + .55*exp(-r*.55)); // it spreads in patches
  vec3 room = dim(pal(noise(p*.3 + P*.03)*1.2), .15)*.30;
  return vec4(room + c*there*.95, .42 + .6*there);
}
vec4 mid(vec2 p) {
  p += .40*vec2(sin(P*.33), cos(P*.41));
  float r = length(p), n = 6., w = TAU/n, v = atan(p.y, p.x) + .09*P;
  float wall = r*cos(mod(v, w) - .5*w)/cos(.5*w), z = 1.9/(wall + .04);            // six walls, running to one point
  v += .30*sin(z*.35 + P*.35);
  float y = z*1.05 + P*.40, x = v/w*3., ring = floor(y), id = floor(x), far = smoothstep(.05, .55, wall);
  vec2 q = vec2(fract(x) - .5, fract(y) - .5);
  float e = min(fwidth(y)*1.2, .4), tone = mod(ring, 60.)*.09 + mod(id, 3.)*.13 + P*.05;
  vec2 k = abs(q); if (k.y > k.x) k = k.yx;
  float turn = .5 + .5*sin(P*.55 + ring*.6 + id), d = mix(k.x + k.y, k.x*1.45, turn) + .10*sin(k.y*18. + P)*turn;
  float m = d*5. - P*.15, f = fract(m);
  vec3 c = mix(pal(tone + floor(m)*.19), pal(tone + floor(m)*.19 - .19), smoothstep(e*5., 0., f));
  c *= sqrt(.20/(dot(c*c, vec3(.2126, .7152, .0722)) + .05));  // all equally bright, so that the speed does not flicker
  c *= .80 + .28*f;
  float bar = min((.5 - abs(q.x))/(fwidth(x) + 1e-4), (.5 - abs(q.y))/(fwidth(y) + 1e-4));
  c = mix(mix(pal(tone + .5), vec3(1., .96, .90), .5)*.62, c, smoothstep(.6, 2.0, bar));  // the ribs between the panels
  c *= .60 + .55*smoothstep(.2, 2.4, wall);
  vec3 end = vec3(1., .74, .42)*.80 + pal(P*.06)*.22; // light at the end of it
  return vec4(mix(end, c, far) + end*exp(-r*1.4)*.35, 1. + far);
}
vec4 high(vec2 p) {
  float v0 = atan(p.y, p.x), r = max(length(p), .02), go = P*.12;
  vec3 col = mix(vec3(1., .78, .42), pal(P*.04), smoothstep(.0, .5, r))*.9;
  float base = floor(go), part = go - base;
  for (int i = 0; i < 8; i++) { // from the furthest vault to the nearest
    float near = float(i) + part, id = base - float(i), size = .16*exp(near*.62), odd = mod(id, 2.), n = 8., w = TAU/n;
    float v = v0 + (odd - .5)*P*.06 + odd*w*.5, k = floor(v/w), x = (fract(v/w) - .5)*w; // x from the middle of an arch
    float bow = 1. - .30*pow(abs(x)/(.5*w), 1.6) + .025*cos(x*n*4.);       // a pointed arch, scalloped
    float d = r/size - bow, px = 1.3/(U*size), on = ink(-d, px);
    if (r/size > 2.6) continue;                                             // hidden by the next one
    if (on <= 0.) continue;
    float tone = id*.17 + P*.03, m = d*7., f = fract(m), ring = floor(m);
    vec3 c = mix(pal(tone + ring*.16), pal(tone + ring*.16 - .16), smoothstep(px*7.*1.5, 0., f));
    c = dim(c, .48 + .55*f);
    float many = 16., bead = length(vec2((fract(x/w*many) - .5)*w/many*r/size*7., f - .5)) - .20; // jewels along every second band
    c = mix(c, dim(pal(tone + ring*.16 + .5), 1.)*1.15, ink(bead, px*7.)*step(.5, mod(ring, 2.))*.9);
    c += vec3(1., .92, .75)*smoothstep(px*2. + .02, 0., abs(d))*.9;
    // in the piers stand figures of light, their heads towards the middle
    vec2 q = vec2((.5*w - abs(x))*r/size, r/size - .80);
    float girth = .026 + .072*smoothstep(.150, .215, q.y) - .034*smoothstep(.23, .36, q.y) + .075*smoothstep(.34, .60, q.y),
      body = min(length((q - vec2(0., .085))*vec2(1.15, 1.)) - .050, max(q.x - girth, abs(q.y - .37) - .25));
    float alive = smoothstep(.35, .80, .5 + .5*sin(P*.35 + rand(mod(id, 32.))*TAU))*smoothstep(5.2, 4., near);
    float g = -body*34. - P*.45, gf = fract(g), warm = smoothstep(.60, .10, q.y);
    vec3 light = mix(pal(tone + .45 + floor(g)*.12), vec3(1., .90, .66), .25 + .45*warm)*(.50 + .65*gf);
    c = mix(c, c*vec3(.25, .12, .38), exp(-max(body, 0.)*20.)*.85*alive);
    c = mix(c, light, ink(body, px)*alive);
    c += mix(pal(tone + .45), vec3(1., .85, .55), .4)*exp(-max(body, 0.)*36.)*.55*alive;
    c = dim(c, .25 + .95*smoothstep(-.4, 1.8, near));
    col = mix(col, c, on*smoothstep(0., .9, near));
  }
  return vec4(col, 1.);
}`,

  /* Cocaine. It does not make people see patterns, so this shows what the guide describes. Low: a quick lift. Medium: everything fast,
     bright and aimed at one point. High: too much, a pounding heart, and the small "snow lights" some heavy users report.
     Sources: the guide's text for each dose; Siegel 1978 (doi 10.1176/ajp.135.3.309): 15 of 85 users had hallucinations, "snow lights"
     among them. Where in the field of view they appear is a choice of this guide */
  cocaine: `
vec3 rays(vec2 p, float many, float full, float speed, float rough, float seed, float wide) {
  float r = length(p), v = atan(p.y, p.x)/TAU;
  if (rough > 0.) { float g = r*4.2 + seed + 7.*floor(v*many), k = floor(g); v += rough*(mix(rand(k), rand(k + 1.), g - k) - .5)/many; } // bent like lightning
  float x = v*many, id = floor(x), me = rand(id + seed*57.), z = abs(fract(x) - .5)/many*TAU*r;
  float y = log(max(r, .05))*.42 - P*speed*(.7 + .6*me) + me*17., n = floor(y), h = fract(y), on = step(1. - full, rand(n*1.7 + id*3.1 + seed));
  float tail = pow(h, 3.)*smoothstep(1., .985, h)*on, thin = wide*(.35 + r*.55)*(.4 + .6*h);
  return vec3(smoothstep(thin + 1./U, max(thin - 1./U, 0.), z)*tail, exp(-z*z/(thin*thin*30.))*tail, me);
}
vec3 tint(float me, float h) { return mix(mix(K, vec3(.10, .40, 1.), .55), mix(K, vec3(1.), .8), h); }
vec4 low(vec2 p) {
  vec3 c = vec3(0.); float a = 0., r = length(p);
  for (int i = 0; i < 2; i++) {
    vec3 s = rays(p, 16. + 8.*float(i), .30, .055, 0., float(i) + 1., .010);
    c += tint(s.z, s.x)*(s.x*1.1 + s.y*.30); a += s.x + s.y*.5;
  }
  float air = exp(-r*.42);
  c += mix(K, vec3(.10, .45, 1.), .6)*air*.42;
  return vec4(c, clamp(a + air*.7, 0., 1.));
}
vec4 mid(vec2 p) {
  vec3 c = vec3(0.); float a = 0., r = length(p);
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    vec3 s = rays(p, 18. + 8.*f, .52, .15 + .03*f, 0., f + 3., .017 - .002*f);
    c += tint(s.z, s.x)*(s.x*1.5 + s.y*.50)*(1. - .12*f); a += s.x + s.y*.6;
  }
  float core = exp(-r*1.15), air = exp(-r*.30);
  c += vec3(.80, .95, 1.)*core*1.1 + mix(K, vec3(.05, .35, 1.), .55)*air*.62;
  return vec4(c, clamp(a + air + core, 0., 1.));
}
vec4 high(vec2 p) {
  // the beat: two thuds and a pause, 100 to the minute, as a pressure from the edges
  float t = fract(P*1.67*.5), thud = exp(-pow((t - .12)*9., 2.)) + .7*exp(-pow((t - .42)*9., 2.));
  vec3 c = vec3(0.); float a = 0., r = length(p);
  p += .03*vec2(noise(vec2(P*2.6, 1.)) - .5, noise(vec2(3., P*2.6)) - .5);
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    vec3 s = rays(p, 16. + 10.*f, .62, .14 + .02*f, .86, f + 9., .020 - .002*f);
    vec3 k = mix(tint(s.z, s.x), vec3(1., .14, .20), step(.45, s.z)*(1. - .6*s.x));
    c += k*(s.x*1.5 + s.y*.50)*(1. - .1*f); a += s.x + s.y*.6;
  }
  vec2 e = abs(gl_FragCoord.xy/R - .5)*2.; float edge = length(pow(e, vec2(2.2)))*.72;
  float press = smoothstep(.32 - .05*thud, 1.05, edge);
  c = mix(c, vec3(.62, .09, .11)*(.45 + .16*thud), press*.86);
  // "snow lights": small lights that glimmer
  vec2 g = gl_FragCoord.xy/U*3.6, id = floor(g), q = fract(g) - .5; float me = hash(id);
  q -= .5*(vec2(hash(id + 7.), hash(id + 13.)) - .5);
  float up = pow(max(sin(P*(1.1 + 1.6*me) + me*40.), 0.), 3.)*step(.52, me)*smoothstep(.25, .8, edge);
  float star = exp(-dot(q, q)*260.) + .5*exp(-abs(q.x*q.y)*900. - dot(q, q)*34.);
  c += vec3(.92, .97, 1.)*star*up*1.5;
  c += mix(K, vec3(.35, .30, 1.), .5)*exp(-r*.5)*.45;
  return vec4(c, clamp(a + press + star*up + exp(-r*.4), 0., 1.));
}`,

  /* Benzodiazepines. Nothing is seen that is not there either. Low: calm water. Medium: heavy, slow, and edges seen double.
     High: the eyes close over it.
     Source: the guide's text for each dose. Double edges stand for unsteadiness and poor focus */
  benzodiazepines: `
vec4 silk(vec2 p, float rise, float pace, float soft, float weight, float dusky) {
  vec3 deep = mix(K, vec3(.02, .16, .46), .80), high = mix(K, vec3(.62, 1., .92), .45), dusk = vec3(.42, .34, .98);
  high = mix(high, vec3(.62, .46, 1.), dusky); deep = mix(deep, vec3(.10, .06, .40), dusky);
  if (L > .5) { deep = mix(vec3(.50, .72, .86), vec3(.56, .46, .86), dusky); high = mix(vec3(.80, 1., .94), vec3(.84, .78, 1.), dusky); dusk = mix(vec3(.62, .86, 1.), vec3(.66, .54, 1.), dusky); }
  float a = 0., t = P*pace, px = .8/U + soft; vec3 col = vec3(0.);
  for (int i = 0; i < 6; i++) {
    float f = float(i), x = p.x*(.44 + .05*f) + f*1.7, w1 = x + t*(.16 + .015*f), w2 = x*1.9 - t*.11 + f;
    float top = rise + 1.2 - f*.62 + .36*sin(w1) + .15*sin(w2), lean = .36*cos(w1) + .28*cos(w2), over_ = top - p.y, on = smoothstep(-px, px, over_), d = max(over_, 0.);
    float fold = sin(d*2.1 + 1.9*sin(x*1.2 + d*.6 - t*.09) + f*2.1 + lean*1.5), shine = pow(.5 + .5*fold, 4.);
    vec3 c = mix(deep, mix(high, dusk, .5 + .5*sin(f*1.9 + x*.7 + d*.4)), clamp(.10 + .62*shine + .22*lean, 0., 1.));
    c *= mix(.42 + .80*shine + .20*exp(-d*1.4), .88 + .18*shine, L);
    c += high*(exp(-d/(.03 + soft))*.50 + exp(-d*5.)*.12)*(.6 + .8*lean)*(1. - .5*L);
    col = mix(col, c*weight, on); a = mix(a, 1., on);
  }
  return vec4(col, a);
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
  float crease = exp(-pow((d - .75*up)*1.3, 2.))*.10;
  return vec4(mix(c.rgb, dark + (rim + crease*vec3(.4, .5, .9))*(1. - .6*L), lid), max(c.a, lid));
}`
};
