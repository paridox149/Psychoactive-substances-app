/* ===== The living backgrounds, as shaders =====
   Every look grows out of the middle of the picture of the substance. It gives a colour and how much it covers the page; what is common to
   all (making way for the text, the limit of brightness) comes after it. Lengths are in radii of the picture, so p = 1 is its edge.
   P is the time, X the strength (a rating of the guide, 0 to 1), Y a second one, E where the eyes look. */
const LOOK_HEAD = `
precision highp float;
uniform vec2 R, C, E;    // size of the canvas, middle of the picture and what the eyes look at, in pixels
uniform float S, P, X, Y, L; // radius of the picture in pixels; time; strength; second strength; 1 = light theme
uniform vec3 K, G;       // colour of the substance; colour of the page
uniform vec4 T, U;       // where text stands: left, bottom, right, top, in pixels
const float TAU = 6.2831853;
float rand(float x) { return fract(sin(x*91.17 + 3.7)*43758.547); }
float ease(float x) { return smoothstep(0., 1., x); }
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
vec3 five(float t, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e) { // a ring of five colours
  t = fract(t)*5.;
  vec3 o = mix(a, b, smoothstep(.2, .8, t));
  o = mix(o, c, smoothstep(1.2, 1.8, t));
  o = mix(o, d, smoothstep(2.2, 2.8, t));
  o = mix(o, e, smoothstep(3.2, 3.8, t));
  return mix(o, a, smoothstep(4.2, 4.8, t));
}
float lens(vec2 q, float w, float h) { // an almond, w wide and h high to each side; below 0 inside
  float a = (w*w + h*h)/(2.*h);
  return length(vec2(q.x, abs(q.y) + a - h)) - a;
}
vec3 dim(vec3 c, float k) { return mix(c*vec3(.34, .10, .46), c, clamp(k, 0., 1.)); } // shadow that stays rich instead of going grey
float ink(float d, float px) { return smoothstep(px, -px, d); }
// The inside of an eye: q from its middle, g where it looks (0 is straight ahead), wide = how large the pupil is
vec3 iris(vec2 q, vec2 g, float size, float wide, float px, vec3 a, vec3 b, vec3 white) {
  vec2 z = (q - g)/size;
  float r = length(z), v = atan(z.y, z.x), e = px/size;
  float thread = .5 + .5*sin(v*22. + 2.5*sin(v*5. + r*3.));
  vec3 c = mix(b, a, smoothstep(wide, .95, r));
  c *= .62 + .5*thread*smoothstep(wide*.8, .75, r);
  c = mix(c, a*.25, smoothstep(.8, .98, r));
  c = mix(vec3(.02, .01, .05), c, smoothstep(wide - .06 - e, wide + .06 + e, r));
  vec3 o = mix(white*(.72 + .28*smoothstep(2.6, 1., r)), c, ink(r - 1., e));
  o = mix(o, vec3(1.), ink(length(z - vec2(-.3, .34)) - .17, e)*.95);
  return mix(o, vec3(1.), ink(length(z - vec2(.3, -.32)) - .08, e)*.6);
}
`;
const LOOK_CAP = { stimulant: "1.2" }; // the thin heads of the lights may be white; everything else stays below 0.6
const LOOK_FOOT = `
float over(vec4 t, vec2 f) { // 1 where text stands, softly 0 away from it
  vec2 d = max(max(t.xy - f, f - t.zw), 0.);
  return 1. - smoothstep(0., 1., length(d)/(S*1.15));
}
void main() {
  vec2 f = gl_FragCoord.xy;
  vec4 c = look((f - C)/S);
  float text = max(over(T, f), over(U, f));
  vec3 rgb = max(c.rgb, 0.);
  float a = clamp(c.a, 0., 1.);
  if (L < .5) {
    float b = dot(rgb*rgb, vec3(.2126, .7152, .0722)), cap = mix(CAP, .05, text);
    rgb *= sqrt(cap*(1. - exp(-b/cap))/(b + 1e-4)); // never brighter than cap, the hue stays
    a *= mix(1., .62, text);
  } else a *= mix(1., .17, text);
  rgb = mix(G, rgb, a);
  rgb += (fract(52.9829*fract(dot(f, vec2(.0671106, .0058372)))) - .5)*.007;
  gl_FragColor = vec4(rgb, 1.);
}`;
const LOOKS = {
  /* LSD: rings of scales that open into eyes. The rings travel outwards, and their patterns change shape */
  lsd: `
vec3 pal(float t) { return five(t, vec3(1., .10, .52), vec3(1., .47, .05), vec3(1., .80, .10), vec3(.0, .78, .68), vec3(.36, .22, 1.)); }
void scale(inout vec3 col, inout float cover, vec2 q, float px, float ring, float id, vec2 g) {
  float edge = lens(q, .485, .245), on = ink(edge, px);
  if (on <= 0.) return;
  float k = -edge/.245, tone = ring*.2 - P*.035, me = rand(id*1.7 + ring*7.3);
  vec3 a = pal(tone), b = pal(tone + .22), c;
  if (mod(ring, 3.) < .5) {
    // an eye: closed it is a scale like the others, open it looks at you
    float blink = smoothstep(0., .035, abs(fract(P*.11 + me) - .5)),
      wave = smoothstep(-.35, .5, sin(P*.21 - ring*.55 + 1.2) + 2.6*X - 1.),
      open = max(.012, .185*blink*wave*(.72 + .28*X)), d = lens(q, .41, open);
    c = mix(dim(mix(a, b, k), .25 + .9*k), dim(a, 0.), ink(abs(lens(q, .445, open + .032)) - .004, px)*.8);
    vec3 in_ = iris(q, g*vec2(.17, .05), .15, .32 + .2*X, px, pal(tone + .6), pal(tone + .82), mix(vec3(1., .96, .90), pal(tone + .5), .1));
    c = mix(c, in_*(.5 + .5*smoothstep(0., .05, -d)), ink(d, px));
    c = mix(c, a*.1, ink(abs(d) - .006, px));
  } else {
    // nested bands that go from almond to circle to diamond and back
    float m = .5 + .5*sin(P*.33 + ring*1.3), many = 11. + 7.*X,
      n = mix(k, 1. - mix(length(q*vec2(1., 1.3)), abs(q.x)*.9 + abs(q.y)*1.7, m)*2.3, smoothstep(.05, .7, k)*.8),
      band = n*many*.24 - P*.27, f = fract(band), w = max(px*many, .05);
    c = mix(pal(tone + floor(band)*.17), pal(tone + (floor(band) - 1.)*.17), smoothstep(w, 0., f));
    c = dim(c, .55 + .45*smoothstep(0., .6, f));
  }
  col = mix(col, dim(c, smoothstep(-.35, .32, k)), on);
  cover = max(cover, on);
}
vec4 look(vec2 p) {
  float r = length(p), v = atan(p.y, p.x), N = 12., w = TAU/N, H = .355;
  float u = log(max(r, .2)) + X*(.045*sin(3.*v + P*.31) + .03*sin(5.*v - P*.23));
  float y = u/(w*H) - P*.085, base = floor(y);
  vec3 col = G;
  float cover = 0.;
  vec2 to = (E - C)/S;
  for (int i = 0; i < 3; i++) {
    float ring = base + 1. - float(i), x = v/w + .5*mod(ring, 2.), id = floor(x), at = (id + .5 - .5*mod(ring, 2.))*w;
    vec2 out_ = vec2(cos(at), sin(at)), g = to - out_*exp((ring + .5 + P*.085)*w*H);
    g /= max(length(g), 1.2);
    scale(col, cover, vec2(fract(x) - .5, (y - ring - .5)*H), .75/(S*max(r, .3)*w), ring, mod(id, N), vec2(dot(g, vec2(-out_.y, out_.x)), dot(g, out_)));
  }
  return vec4(col, cover*smoothstep(.96, 1.04, r)*(1. - .85*smoothstep(3.4, 9., r)));
}`,

  /* Psilocybin: a flower that keeps growing in two spirals, like a sunflower or a pine cone. Its petals open into the eyes of peacock
     feathers, breathe, and change between leaf and disc */
  psilocybin: `
vec3 pal(float t) { return five(t, vec3(1., .55, .08), vec3(.98, .22, .30), vec3(.72, .12, .62), vec3(.10, .42, .78), vec3(.10, .72, .48)); }
vec4 look(vec2 p) {
  float r = length(p), v = atan(p.y, p.x)/TAU, u = log(max(r, .2));
  u += X*(.055*sin(P*.55 - 1.7*u) + .03*sin(TAU*3.*v + P*.27));
  v += .012*X*sin(u*5. - P*.4);
  u -= P*.05;
  // two families of spirals, 8 and 13, cross at right angles and make the petals
  float a = 8.*v - 2.1*u, b = 13.*v + 1.25*u, px = .75*2.44/(S*max(r, .3));
  vec3 col = G;
  float cover = 0.;
  for (int i = 0; i < 6; i++) { // the petals further out lie below those further in
    vec2 near = i == 0 ? vec2(-1., 0.) : i == 1 ? vec2(0., 1.) : i == 2 ? vec2(0.) : i == 3 ? vec2(0., -1.) : i == 4 ? vec2(1., 0.) : vec2(1., -1.);
    vec2 id = floor(vec2(a, b)) + near, z = vec2(a, b) - id - .5;
    vec2 q = vec2(z.x + z.y, z.y - z.x)*.7071; // y points outwards
    float age = (8.*id.y - 13.*id.x)/37.3, tone = age*.42 + .06*sin(id.x*TAU*.375) + P*.02,
      wave = .5 + .5*sin(P*.42 + age*2.2 + id.x*TAU*.125), m = wave*(.35 + .65*X);
    q.y -= .18;
    float leaf = lens(q.yx*vec2(1., 1. + .35*q.y), 1.02, .60), disc = length(q*vec2(1., .92)) - .72, d = mix(leaf, disc, .55*m);
    float on = ink(d, px), k = clamp(-d/.6, 0., 1.);
    vec3 c = mix(pal(tone), pal(tone + .2), smoothstep(-.7, .8, q.y));
    float barb = .5 + .5*sin((abs(q.x)*26. - q.y*15.)*(1. - .25*q.y));
    c = dim(c, .35 + .35*barb + .45*smoothstep(-.5, .9, q.y));
    c = mix(c, vec3(1., .86, .45), ink(abs(q.x) - .012*(1. - q.y), px)*.6*step(q.y, .1));
    // the eye of the feather
    vec2 e = (q - vec2(0., .26))*vec2(1.12, 1.); 
    float s = .40*(.45 + .55*m)*(.6 + .4*X), l = length(e + vec2(0., .10*s*cos(clamp(e.x/s, -1., 1.)*1.6)))/s, w = px/s;
    c = mix(c, vec3(1., .78, .20), ink(l - 1., w));
    c = mix(c, pal(tone + .62)*1.05, ink(l - .84, w));
    c = mix(c, vec3(.0, .82, .80), ink(l - .62, w));
    c = mix(c, vec3(.05, .05, .32), ink(length(e/s + vec2(0., .05)) - .36, w));
    c = mix(c, vec3(1.), ink(length(e/s - vec2(-.12, .12)) - .08, w)*.9);
    c = dim(c, smoothstep(-.12, .20, k));
    col = mix(col, c, on);
    cover = max(cover, on);
  }
  return vec4(col, cover*smoothstep(.96, 1.04, r)*(1. - .85*smoothstep(3.4, 9., r)));
}`,

  /* DMT: one great eye with the picture as its pupil, in a hall of mirrors that folds and unfolds */
  dmt: `
vec3 pal(float t) { return five(t, vec3(1., .10, .36), vec3(1., .50, .08), vec3(1., .86, .20), vec3(.02, .82, .86), vec3(.55, .16, 1.)); }
vec4 look(vec2 p) {
  float r = length(p), v = atan(p.y, p.x), n = 8., w = TAU/n, px = .75/S;
  // mirrors
  float a = abs(mod(v + P*.015, w) - .5*w);
  vec2 z = r*vec2(cos(a), sin(a))*.46;
  float size = .46, near = 9., tone = 0., tag = 0.;
  z.x -= .35 + .10*sin(P*.17);
  for (int i = 0; i < 5; i++) {
    float f = float(i);
    z = abs(z) - vec2(.52 + .10*sin(P*.13 + f), .30 + .08*cos(P*.11 + f*1.7))*(.75 + .35*X);
    z = rot(.55 + .22*sin(P*.09 + f*.9))*z*1.38;
    size *= 1.38;
    float d = min(abs(z.x), abs(z.y))/size;
    near = min(near, d);
    tone += (z.x > 0. ? .13 : 0.) + (z.y > 0. ? .21 : 0.);
    tag += step(0., z.x*z.y);
  }
  vec3 c = pal(tone + r*.12 - P*.045);
  float cut = .5 + .5*sin((abs(z.x) + abs(z.y))*3. - P*.5);
  c = dim(c, .12 + .55*mod(tag, 2.) + .40*cut*cut);
  c = mix(c, vec3(1., .97, .92), ink(near - .006, px)*.85);
  c += pal(tone + .3)*exp(-near*26.)*.35;
  float cover = 1. - .85*smoothstep(3.2, 9., r);
  // the eye
  float beat = abs(fract(P*.045 + .25) - .5), open = 1.62*(.70 + .30*X)*mix(.72, 1., smoothstep(0., .05, beat)), d = lens(p, 2.75, open);
  vec3 lid = pal(.05 - P*.03 + floor(max(d, 0.)*9.)*.13); lid = dim(lid, .55 + .45*fract(max(d, 0.)*9.));
  c = mix(c, lid, ink(d - .34, px));
  c = mix(c, vec3(.03, .01, .07), ink(abs(d - .34) - .02, px));
  float thread = .5 + .5*sin(v*44. + 3.*sin(v*7. + r*4. - P*.3)), ringed = smoothstep(1., 1.5, r);
  vec3 in_ = mix(pal(.62 + .25*ringed - P*.03), pal(.95 - P*.03), ringed)*(.35 + .85*thread);
  in_ = mix(in_, vec3(.04, .01, .10), smoothstep(1.42, 1.52, r));
  in_ = mix(in_, mix(vec3(1., .95, .97), mix(vec3(.55, .80, 1.), vec3(1., .50, .78), .5 + .5*p.x/2.7), .55 + .45*smoothstep(1.4, 2.5, r)), ink(1.53 - r, px));
  in_ *= .45 + .55*smoothstep(0., .22, -d);
  c = mix(c, in_, ink(d, px));
  c = mix(c, vec3(.03, .01, .07), ink(abs(d) - .03, px));
  return vec4(c, max(cover, ink(d, px))*smoothstep(.96, 1.04, r));
}`,

  /* Stimulants: a wind tunnel. Light races past the picture on the lines that air would take round it */
  stimulant: `
vec4 look(vec2 p) {
  vec2 q = rot(.30)*p;
  float r2 = max(dot(q, q), .3), A = 1.5, bend = A/r2;
  float side = q.y*(1. - bend), way = q.x*(1. + bend), slope = sqrt(max(1. - 2.*bend*(q.x*q.x - q.y*q.y)/r2 + bend*bend, .002));
  // the beat of the heart runs outwards
  float t = fract(P*.21), ringed = exp(-pow((sqrt(r2) - 1. - 5.*t)*1.6, 2.))*(1. - t);
  side += .10*Y*ringed*sign(side)*smoothstep(0., .3, abs(side));
  vec3 cold = mix(K, vec3(.10, .35, 1.), .45), hot = mix(K, vec3(1.), .78), rose = vec3(.95, .16, .62), col = vec3(0.);
  if (L > .5) { cold = mix(K, vec3(.0, .28, .85), .6); hot = vec3(.02, .22, .72); rose = vec3(.93, .12, .56); } // on white the lights are ink
  float a = 0.;
  for (int i = 0; i < 4; i++) { // from the far lines, thin and dim, to the near ones
    float f = float(i), near = step(1.5, f), many = mix(10. - 2.2*f, 6.2 - 1.05*f, near), l = side*many + f*.37, id = floor(l), z = abs(fract(l) - .5)/(many*slope),
      me = rand(id + f*57.), long_ = .15 + .08*rand(id*1.3 + f*31.), x = way*long_ - P*(.15 + .09*me + .055*f) + me*19.,
      n = floor(x), h = fract(x), on = step(1. - (.14 + .32*X), rand(n*1.7 + id*3.1 + f*17.)),
      tail = pow(h, 4.)*smoothstep(1., .994, h)*on, thin = (.006 + .007*f)*(.5 + .5*h)*mix(1., .25, smoothstep(.97, 1., h)),
      core = smoothstep(thin + .9/S, max(thin - .9/S, 0.), z), halo = exp(-z*z*(1500. - 330.*f));
    vec3 c = mix(mix(cold, rose, step(.70, rand(id*2.3 + f*11.))), hot, smoothstep(.90, 1., h));
    float dark = mix(.30 + .06*f, .46 + .18*f, near); // only the two near layers are bright, and their lines lie apart, so that nothing flickers
    col += c*(core*(tail*1.5*dark + .05) + halo*tail*.42*dark);
    a += core*(tail*1.5*dark + .08) + halo*tail*.55*dark;
  }
  float glow = exp(-1.5*max(sqrt(r2) - 1., 0.));
  col += cold*glow*.34 + hot*ringed*.05*Y;
  a += glow*.35;
  if (L > .5) return vec4(clamp(col/max(a*.86, .001), 0., 1.), 1. - exp(-a*1.55));
  return vec4(col, smoothstep(12., 5., sqrt(r2)));
}`,

  /* Depressants: heavy silk under a pale moon. Slow folds that rise with the dose and sink over one another */
  depressant: `
vec4 look(vec2 p) {
  vec3 deep = mix(K, vec3(.02, .16, .42), .85), high = mix(K, vec3(.62, 1., .90), .5), dusk = vec3(.42, .34, .95);
  if (L > .5) { deep = vec3(.46, .66, .80); high = vec3(.86, 1., .95); dusk = vec3(.70, .66, 1.); }
  float r = length(p), rise = mix(-1.6, 1.7, X), a = .75*exp(-1.1*max(r - 1., 0.));
  vec3 col = mix(dusk, high, exp(-1.6*max(r - 1., 0.)));
  for (int i = 0; i < 7; i++) {
    float f = float(i), x = p.x*(.40 + .05*f) + f*1.7, w1 = x + P*(.16 + .015*f), w2 = x*1.9 - P*.11 + f,
      top = rise + 1. - f*.66 + .36*sin(w1) + .15*sin(w2), lean = .36*cos(w1) + .28*cos(w2), over_ = top - p.y, on = smoothstep(-.8/S, .8/S, over_), d = max(over_, 0.);
    // folds of the cloth, lit from one side
    float fold = sin(d*2.1 + 1.9*sin(x*1.2 + d*.6 - P*.09) + f*2.1 + lean*1.5), shine = pow(.5 + .5*fold, 4.), far = 1. - f/7.;
    vec3 c = mix(deep, mix(high, dusk, .5 + .5*sin(f*1.9 + x*.7 + d*.4)), clamp(.10 + .62*shine + .22*lean + .12*far, 0., 1.));
    c *= mix(.50 + .75*shine + .20*exp(-d*1.4), .84 + .24*shine + .06*exp(-d*1.4), L);
    c += high*(exp(-d*34.)*.55 + exp(-d*5.)*.12)*(.6 + .8*lean)*(1. - .5*L); // the hem catches the light
    c *= 1. - .35*X*f/7.*(1. - .4*L);
    col = mix(col, c, on);
    a = mix(a, 1., on);
  }
  return vec4(col, a);
}`
};
