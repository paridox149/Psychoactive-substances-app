/* Methamphetamine. Low: large clear crystals grow in from the edges, cold and sharp. Medium: they cover everything, and light flashes over their
   faces. High: splinters are laid in rows by size, scattered and sorted again, over and over, while shadows pass behind them.
   Sources: the guide's text for each dose (alert and wired; capable of anything, attention locks onto repetitive tasks; picking, sorting,
   searching and the belief of being followed) and its description of the crystal: clear shards like broken glass. The shadows stay without a
   shape on purpose */
LOOKS.methamphetamine = { lift: 0.42, code: `
vec2 stage(vec2 p) { return (gl_FragCoord.xy - .5*R)/U; }
vec3 ice(float t) { // what the faces of a crystal mirror: a ring of cold colours with one pink light in it
  return five(t, vec3(.05, .16, .42), vec3(.22, .66, .95), vec3(.86, .97, 1.), vec3(.98, .30, .52), vec3(.20, .16, .55));
}
// One crystal: a runs along it from its foot, b across. Returns the colour; how far inside in w
float rim_(float a, float b, float len, float w, float tip) { return min(w*min(1., (len - a)/tip) - abs(b), a + .5); }
vec3 facets(float a, float b, float len, float w, float tip, float me, float turn) {
  float taper = clamp((len - a)/tip, 0., 1.), x = b/(w*max(taper, .02)), split = .18 + .30*(me - .5), e2 = -.62 + .2*me, px = 1.6/(w*U);
  float f1 = smoothstep(split - px, split + px, x), f2 = smoothstep(e2 - px, e2 + px, x);              // three long faces
  float at = taper < 1. ? .07 : 0.;                                                                    // and those of the tip lean differently
  float n = mix(mix(.10, .42, f2), .78, f1) + me*.9 + at + turn;
    float inner = (a*.9 + b*2.2*(f1 - .5) + me*7.)*1.5 + noise(vec2(a*1.1 + me*9., b*3.))*1.3;             // light broken inside: red, green and blue part a little
  vec3 band = .5 + .5*sin(vec3(0., .55, 1.1) + inner*4.6);
  vec3 c = ice(n)*(.34 + .62*band*band*1.6);
  float glint = pow(.5 + .5*cos((n*1.6 - turn*2.2 + a*.05)*TAU), 14.);
  c += vec3(.85, .96, 1.)*glint*.75;
  float seam = max(smoothstep(px*2.2, 0., abs(x - split)), smoothstep(px*2.2, 0., abs(x - e2)));
  c += vec3(.75, .93, 1.)*seam*.42*taper;
  float edge = min((1. - abs(x))*w*max(taper, .02), 1.);
  return c + vec3(.80, .95, 1.)*smoothstep(3./U + .008, 0., edge)*.60 + vec3(1., .35, .55)*smoothstep(.09, 0., edge)*step(0., x)*.12;
}
vec4 low(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float d0 = length(p);
  vec3 back = mix(vec3(.012, .030, .085), vec3(.03, .12, .24), smoothstep(-H.y, H.y, q.y)) + vec3(.80, .14, .30)*exp(-d0*d0*.10)*.34 + vec3(.10, .42, .62)*exp(-d0*.6)*.25;
  if (L > .5) back = mix(vec3(.86, .94, 1.), vec3(1., .88, .93), exp(-d0*d0*.12));
  vec3 c = vec3(0.); float open = 1.;
  for (int i = 0; i < 13; i++) {
    float f = float(i), age = P/30. + f*.618, k = floor(age); age -= k;
    float me = hash(vec2(f*3.7, mod(k, 89.))), you = fract(me*37.7);
    float young = 1. - min(age/.62, 1.), grown = 1. - young*young, show = smoothstep(0., .04, age)*smoothstep(1., .90, age);
    // the feet stand around the edge of the screen
    float s = fract(f*.2847 + .1*you), side = floor(s*4.), u = fract(s*4.)*2. - 1.;
    vec2 foot = side < 1. ? vec2(u, -1.08) : side < 2. ? vec2(-1.12, u) : side < 3. ? vec2(1.12, u) : vec2(u, 1.08);
    if (i < 5) foot = vec2(-1. + .47*f + .2*you, -1.06);
    vec2 to = vec2((you - .5)*.9, (me - .5)*.7) - foot; foot *= H; vec2 way = normalize(to*vec2(1., 1.25)*H + .001);
    float len = (1.15 + 2.1*me)*(.16 + .84*grown)*(.75 + .12*H.y), w = .15 + .21*you, tip = w*(1.8 + 1.4*me);
    vec2 e = q - foot; float a = dot(e, way), b = dot(e, vec2(way.y, -way.x));
    float inside = rim_(a, b, len, w, tip);
    if (inside < -.12) continue;
    float on = smoothstep(-.8/U, .8/U, inside)*show;
    vec3 col = facets(a, b, len, w, tip, me, P*.018 + .1*sin(P*.3 + f));
    if (L > .5) col = mix(vec3(.70, .86, 1.), vec3(1.), .25) + (col - .45)*.62;
    float root = smoothstep(-.4, 1.2, a); on *= .90 - .16*root;
    c += col*mix(.55 + .55*root, 1., L)*on*open; open *= 1. - on;
    if (open < .02) break;
    float sh = smoothstep(-.12, .0, inside)*.38*show; open *= 1. - sh*(1. - L*.75); // a soft shadow on what lies behind
  }
  return vec4(c + back*open, 1.);
}
vec4 mid(vec2 p) {
  vec2 q = p*.92 + vec2(P*.012, 0.); float best = -1., A = 0., B = 0., LEN = 1., W_ = 1., TIP = 1., ME = 0., deep = 0., near_ = 9., nearp = -1., IN = 0.;
  for (int k = 0; k < 3; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float layer = float(k), size = 1.42 - .24*layer; if (best > 3. - layer) continue; vec2 g = q/size + layer*3.7, id = floor(g) + vec2(float(i), float(j));
    float me = hash(id + layer*19.), pr = me + 2. - layer; if (pr < best) continue; // it lies behind the one found already
    float you = fract(me*37.7), it = fract(me*91.3);
    vec2 foot = (id + .5 + .5*(vec2(you, it) - .5) - layer*3.7)*size;
    // they stand in sheaves: neighbours lean about the same way
    float v = 1.57 + 1.6*sin(id.x*.9 + id.y*1.7 + layer*2.) + (fract(me*7.9) - .5)*1.5, len = size*(1.35 + .75*you), w = size*(.16 + .17*it), tip = w*(1.3 + 1.3*you);
    vec2 way = vec2(cos(v), sin(v)), e = q - foot + way*len*.5; float a = dot(e, way), b = dot(e, vec2(way.y, -way.x));
    float inside = min(w*min(1., min((len - a)/tip, (a + .05)/tip*.80)) - abs(b), 1.);
    if (pr > best) {
      if (inside > 0.) { best = pr; A = a; B = b; LEN = len; W_ = w; TIP = tip; ME = fract(me*7.3); deep = layer; IN = inside; if (nearp < pr) near_ = 9.; }
    }
    if (inside <= 0. && pr > best && -inside < near_) { near_ = -inside; nearp = pr; } // how close a crystal in front is: it throws a soft shadow
  }
  vec3 c = mix(vec3(.02, .05, .16), vec3(.60, .78, .95), L);
  if (best > -.5) {
    c = facets(A, B, LEN, W_, TIP, ME, P*.045 + .02*A);
    c = mix(c, c*vec3(.50, .54, .72), deep*.5*(1. - L)) * (.50 + .50*smoothstep(-.1, .7, A/LEN));
    c += vec3(.50, .66, .80)*smoothstep(3./U + .008, 0., IN)*.5; // the edge of the other point
    c *= mix(.10, 1., smoothstep(-.5/U, 4./U, IN)*(1. - L) + L*(.55 + .45*smoothstep(-.5/U, 4./U, IN)));                 // a soft dark outline, so that no edge breaks into dots
    if (L > .5) c = vec3(.74, .88, 1.) - deep*vec3(.10, .07, .03) + (c - .36)*.70;
  }
  c *= 1. - .55*smoothstep(.13, .0, near_)*(1. - .6*L);
  float sweep = dot(p, vec2(.5, .86)) - mod(P*.50, 21.) + 11.; c += vec3(.55, .85, 1.)*exp(-sweep*sweep*1.6)*.22*(1. - L); // a cold light passes over all of them
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U;
  // the wall behind: cold light, and dark, soft shadows that pass in both directions
  float s1 = q.x*.62 - P*.21 + .25*sin(q.y*.5), s2 = q.x*.48 + P*.15 + 4. + .2*sin(q.y*.7 + 1.);
  float pass = max(smoothstep(.50, .80, noise(vec2(s1, q.y*.10 + 2.))), .9*smoothstep(.53, .78, noise(vec2(s2, q.y*.12 + 9.))));
  float y0 = q.y/H.y; vec3 wall = mix(vec3(.05, .10, .24), vec3(.16, .30, .50), .5 + .5*y0) + vec3(.80, .12, .34)*exp(-dot(p, p)*.10)*.42;
  if (L > .5) wall = mix(vec3(.74, .82, .94), vec3(.93, .92, .98), .5 + .5*y0);
  wall *= 1. - .86*pass*(1. - .52*L);
  float tall = 1.50, row = floor(q.y/tall + .5), y = q.y - row*tall, gap = .335, own = rand(row + 60.);
  float x = q.x/gap + own*7., id0 = floor(x); vec3 c = wall, glass = vec3(0.); float best = -1., cover = 0., shade = 0.;
  float under = y + tall*.5; c *= 1. - .5*smoothstep(.10, 0., under)*(1. - .6*L); // the shelf each row stands on
  c += vec3(.30, .55, .75)*smoothstep(1.6/U + .006, 0., abs(under - .035))*.5*(1. - L);
  float A = 0., B = 0., LEN = 1., W_ = 1., ME = 0.;
  for (int i = -4; i <= 4; i++) {
    float id = id0 + float(i), n = mod(id, 7.), grp = floor(id/7.), me = hash(vec2(id, row + 3.)), you = hash(vec2(id, row + 31.));
    float ph = fract(P/16. + own*3.1 + hash(vec2(grp, row))*.35);                              // each group of seven has its own time
    float mess = smoothstep(.0, .09, ph)*(1. - smoothstep(0., .075, ph - .22 - n*.055));       // thrown about at once, then put back one by one
    float len = mix(.42, 1.28, n/6.), w = .100 + .045*you, v = mess*(me - .5)*3.4, tip = w*2.4;
    vec2 e = vec2(q.x - ((id + .5 - own*7.) + mess*(you - .5)*2.6)*gap, y - mix(-tall*.5 + .05 + len*.5, (me - .5)*.35, mess));
    if (dot(e, e) > (len*.5 + .30)*(len*.5 + .30)) continue;                                   // too far away
    float cs = cos(v), sn = sin(v); vec2 z = vec2(cs*e.y - sn*e.x, cs*e.x + sn*e.y);           // along, across
    float a = z.x + len*.5, inside = min(w*min(1., min((len - a)/tip, (a + w*.8)/w)) - abs(z.y), a);
    vec2 o = z - vec2(-cs*.09 - sn*.08, cs*.08 - sn*.09); float a2 = o.x + len*.5;             // and its shadow on the wall
    shade = max(shade, smoothstep(-.05, .04, min(w*min(1., (len - a2)/tip) - abs(o.y), a2))*.70);
    if (inside > 0. && me > best) { best = me; // which one lies in front never changes, so none of them jumps forward
      A = a; B = z.y; LEN = len; W_ = w; ME = me; cover = 1.; }
  }
  c *= 1. - shade*(1. - .62*L);
  if (cover > .5) {
    glass = facets(A, B, LEN, W_, W_*2.4, ME, P*.03);
    if (L > .5) glass = vec3(.76, .89, 1.) + (glass - .40)*.60; else glass *= (.72 + .40*A/LEN);
    c = glass*(1. - .62*pass*(1. - .65*L));
  }
  return vec4(c, 1.);
}` };
