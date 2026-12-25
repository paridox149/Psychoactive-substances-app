/* Alcohol. Low: golden bubbles rise through a lit amber drink. Medium: the drink sloshes through the whole screen, the lamps behind it and
   its edge are seen double. High: the room turns, its lamps are drawn out into arcs over a dark sea, and pieces of the picture are missing.
   Sources: the guide's text for each dose; Brandt 1990 (doi 10.1016/0022-510x(90)90113-2): alcohol makes parts of the balance organ lighter
   than the fluid around them, which is why the room seems to turn; Miller 2018 (doi 10.1111/acer.13850): memory is lost in pieces or as a
   whole. That the lamps become arcs and the gaps pieces of rings is a choice of this guide */
LOOKS.alcohol = { lift: 0.40, code: `
vec2 page(vec2 f) { return (f - .5*R)/U; }
vec3 amber(float t) { // from the bottom of the glass to the light
  vec3 c = mix(mix(vec3(.20, .03, .02), vec3(.84, .38, .12), L), mix(vec3(.78, .26, .02), vec3(.98, .56, .14), L), smoothstep(.0, .50, t));
  return mix(c, mix(vec3(1.05, .64, .10), vec3(1.05, .80, .34), L), smoothstep(.45, 1.05, t));
}
void beads(inout vec3 c, vec2 q, float size, float seed, float go, float soft, vec3 lit) { // one layer of bubbles, each column at its own speed
  q /= size;
  float col = floor(q.x), me = rand(col*1.3 + seed);
  q.y -= mod(P*go*(.75 + .5*me)/size, 89.) - me*31.;
  float row = mod(floor(q.y), 89.);
  vec2 id = vec2(mod(col, 61.) + seed*7., row);
  float k = hash(id), r = .13 + .30*k*k;
  if (hash(id + 31.) < .30) return;
  vec2 z = fract(q) - .5;
  z.x -= (.47 - r)*sin(P*(.7 + .5*k) + k*40. + q.y*.5)*.9; z.y -= (.47 - r)*(hash(id + 11.) - .5)*1.8;
  z /= r;
  float d = length(z), e = 1./(U*size*r) + soft, on = ink(d - 1. + soft*.5, e);
  if (on <= 0.) return;
  float up = dot(z, vec2(.50, .866)), rim = smoothstep(.45, 1., d);
  vec3 b = c*(1.12 - .62*rim*smoothstep(-.35, .8, up)) + lit*(.10 + .95*rim*rim*smoothstep(.15, -.95, up));
  b += vec3(1., .93, .74)*(exp(-dot(z - vec2(.34, .50), z - vec2(.34, .50))*(26. - 60.*min(soft, .3)))*1.1 + .55*exp(-pow((d - .93)*13., 2.))*smoothstep(.1, 1., up));
  c = mix(c, b, on*(1. - 1.2*soft));
}
vec4 low(vec2 p) {
  vec2 q = page(gl_FragCoord.xy); float h = gl_FragCoord.y/R.y;
  float beam = noise(vec2(q.x*.9 - q.y*.42 + P*.05, 3.))*.6 + noise(vec2(q.x*2.1 - q.y*.9 - P*.07, 8.))*.4;
  vec3 lit = vec3(1., .74, .26), c = amber(.08 + .60*h + .34*(beam - .4)*(.35 + h) + .42*exp(-dot(p, p)*.16));
  c += vec3(1., .56, .10)*.55*smoothstep(.52, .80, beam)*h*h;
  beads(c, q + vec2(.2, 0.), .52, 1., .16, .30, lit*.7);
  beads(c, q, .80, 2., .30, .10, lit*.9);
  beads(c, q + vec2(.37, 0.), 1.45, 3., .46, .0, lit*1.1);
  return vec4(c, .96);
}
vec3 glass(vec2 q) { // the drink seen from the side: lamps above, a foam edge that tips over, bubbles below
  float up = R.y/U*.5, w = R.x/U*.5, tip = .62*sin(P*.80) + .16*sin(P*1.27 + 1.);
  float x = q.x/max(w, 2.), top = .30*up + tip*x*1.15 + .17*sin(q.x*1.5 - P*1.5)*cos(P*.40) + .07*sin(q.x*3.4 + P*1.9), d = top - q.y;
  vec3 c = mix(mix(vec3(.15, .04, .07), vec3(.98, .84, .78), L), mix(vec3(.34, .12, .06), vec3(.98, .74, .56), L), smoothstep(up, .1*up, q.y));
  for (int i = 0; i < 6; i++) { // the lamps
    float f = float(i), r = .26 + .30*rand(f + 2.); vec2 at = vec2((rand(f + 9.) - .5)*2.2*w, up*(.40 + .58*rand(f*3. + 4.)));
    float g = length(q - at)/r, m = mod(f, 3.); vec3 l = m < .5 ? vec3(1., .60, .14) : m < 1.5 ? vec3(1., .20, .34) : vec3(.25, .72, .80);
    float lamp = smoothstep(1.06, .94, g)*(.40 + .42*smoothstep(.5, 1., g));
    c = mix(c + l*(lamp + .20*exp(-g*.9)), mix(c, l, lamp), L);
  }
  if (d > -.4) {
    float deep = clamp(1. - d/(1.45*up), 0., 1.), swing = sin(q.x*.9 + d*1.3 + P*.8)*.5 + sin(q.x*1.7 - d*.8 - P*.6)*.5;
    vec3 b = amber(.10 + .66*deep*deep + .24*swing*deep + .12*sin(P*.80)*x);
    beads(b, q + vec2(.3*tip, 0.), .95, 5., .34, .06, vec3(1., .72, .24)*.9);
    float thick = .34 + .07*sin(q.x*2.1 + P*.6), foam = smoothstep(thick + .05, thick - .05, d + .07*sin(q.x*7. + P*.5));
    vec2 z = vec2(q.x - .25*tip, d)*5.6; z.x += .5*mod(floor(z.y), 2.); vec2 k = fract(z) - .5; // froth
    vec3 f = mix(vec3(.96, .60, .24), vec3(1.1, .92, .66), smoothstep(.42, .0, d))*(.74 + .34*smoothstep(.50, .15, length(k)));
    b = mix(b, f, foam);
    b += vec3(1., .80, .40)*.5*exp(-pow((d - thick)*9., 2.));
    c = mix(c, b, smoothstep(-1.2/U, 1.2/U, d));
  }
  return c;
}
vec4 mid(vec2 p) {
  vec2 q = page(gl_FragCoord.xy), off = vec2(.24 + .10*sin(P*.53), .07*sin(P*.41)); // two pictures that do not come together
  q = rot(.10*sin(P*.80 - .6))*q;
  return vec4(mix(glass(q + off), glass(q - off), .46), 1.);
}
float gap(float v, float ring) {
  float s = sin(v*2. + ring*2.4 + P*.11) + .8*sin(v*3. - ring*1.7 - P*.17) + .5*sin(v*5. + ring*4.1);
  return smoothstep(.62, .74, s);
}
vec4 high(vec2 p) {
  vec2 q = (gl_FragCoord.xy - R*(R.x > R.y ? vec2(1.02, -.04) : vec2(-.10, .26)))/U; // the whirl turns round a place outside the screen, so no round middle is seen
  q += .16*vec2(sin(P*.31), cos(P*.27)); q = rot(-.35)*q; q.y *= 1.35;
  float r = sqrt(dot(q, q) + .30), v = atan(q.y, q.x), turn = P*.20 + .10*sin(P*.9), l = log(r);
  float a = v*3. + l*4.6 + turn*3., b = v*2. + l*8.5 + turn*2. + 1.3, wave = sin(a) + .45*sin(b), lean = cos(a) + .5*cos(b);
  float crest = smoothstep(.55, 1.40, wave), light = .5 + .5*sin(v - .9);
  vec3 sea = mix(vec3(.010, .030, .10), mix(K, vec3(.06, .22, .52), .72), .20 + .30*wave*.7 + .26*lean*light);
  sea = max(sea, vec3(.006, .014, .05)); sea += mix(K, vec3(.35, .62, .95), .4)*crest*crest*.40*(.35 + light);
  vec3 c = sea;
  for (int i = 0; i < 2; i++) { // the lamps of the room, drawn out
    float f = float(i), y = l*3.9 + f*.5, ring = floor(y), me = rand(ring*3.1 + f*17.), t = fract(v/TAU + turn/TAU*(.75 + .5*me)*(1. + f*.3) + me*7.);
    float len = .22 + .40*rand(ring + 4.), tail = smoothstep(len, 0., t)*smoothstep(.0, .012, t), z = (fract(y) - .5);
    vec3 k = mix(vec3(1., .50, .05), rand(ring*1.7 + 2.) < .3 ? vec3(1., .16, .28) : vec3(1., .74, .24), .55);
    c += k*tail*(exp(-z*z*90.)*1.15 + exp(-z*z*14.)*.22)*step(.30, me)*smoothstep(.75, 1.3, r);
  }
  float part = l*2.3 + 40., far = floor(part), z = fract(part), next = z < .5 ? -1. : 1., at = v + turn*.5; // what is not remembered
  float gone = mix(gap(at, far), gap(at, far + next), .5*smoothstep(.022/r + .01, 0., min(z, 1. - z)));
  c = mix(c, vec3(.006, .007, .020), gone*.96);

  return vec4(c, 1.);
}` };
