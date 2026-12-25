/* Mescaline. Low: one cut stone, whose facets take the light in turn; colours a little richer, edges a little sharper, no patterns yet.
   Medium: the honeycomb and lattice that Heinrich Kluever wrote down from his own mescaline experiments, breathing. High: his other forms as
   well, tunnel, spiral and cobweb, stacked in depth.
   Sources: the guide's text for each dose; Bressloff 2002 (doi 10.1162/089976602317250861): the four groups of Kluever's form constants;
   Klaiber 2024 (doi 10.1038/s41398-024-03116-2), 100 to 800 mg: effects grow with the dose. The gems and their colours are a choice of
   this guide */
LOOKS.mescaline = { pace: 1, lift: 0.5, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
float ngon(vec2 p, float n, float odd) { // how large the polygon through p is; odd = 1 turns it by half a side
  float w = TAU/n, v = atan(p.y, p.x) + odd*.5*w; return length(p)*cos(mod(v, w) - .5*w)/cos(.5*w);
}
vec4 low(vec2 p) {
  // the crown of a round cut: polygon in polygon, each turned by half a side, with triangles between them
  p = rot(P*.012)*p; float N = 12., w = TAU/N, G = log(1.36), r0 = .74;
  float a = log(ngon(p, N, 0.)/r0)/G, b = log(ngon(p, N, 1.)/r0)/G, k = max(2.*floor(a*.5), 2.*floor((b - 1.)*.5) + 1.);
  if (max(a, 0.) <= 0. && k < 0.) k = -1.;
  float odd = mod(k, 2.), v = atan(p.y, p.x) + odd*.5*w, near_ = floor(v/w + .5), av = v - near_*w; vec2 q = length(p)*vec2(cos(av), abs(sin(av)));
  float R0 = r0*exp(k*G), R1 = R0*1.36; vec2 A = vec2(R0, 0.), B = R1*vec2(cos(.5*w), sin(.5*w)), C = R0*vec2(cos(w), sin(w));
  vec2 e = normalize(B - A); float s = e.x*(q.y - A.y) - e.y*(q.x - A.x), up = step(s, 0.); // on which side of the slanting edge
  float cell = up > .5 ? near_ : floor(v/w), type = up + 2.*k;
  float d1 = abs(s), d2 = up > .5 ? R1*cos(.5*w) - q.x : dot(q, vec2(cos(.5*w), sin(.5*w))) - R0*cos(.5*w), edge = min(d1, abs(d2));
  if (k < 0.) { cell = 0.; type = -7.; edge = r0*cos(.5*w) - ngon(p, N, 0.)*cos(.5*w); }
  float me = hash(vec2(mod(cell, N) + 3., type + 40.)), dir = (cell + (up > .5 ? 0. : .5) - odd*.5)*w;
  // each facet is a small mirror: it looks outward and a little to one side, and lights up when the lamp comes round
  vec2 tilt = vec2(cos(dir), sin(dir))*(.42 + .30*up) + .34*(vec2(me, hash(vec2(me*91., 5.))) - .5);
  vec2 lamp = vec2(cos(P*.33), sin(P*.27)), lamp2 = vec2(cos(-P*.21 + 2.), sin(P*.24 + 2.6));
  float l = clamp(.5 + .95*dot(tilt, lamp), 0., 1.), l2 = clamp(.5 + .95*dot(tilt, lamp2), 0., 1.);
  // deeper in the stone the facets of its other side can be seen, broken into splinters, each with a light of its own
  vec2 z = rot(dir)*p/(.55 + .11*R1) + me*17. + .30*lamp; vec3 id3 = floor(vec3(z.x, dot(z, vec2(-.5, .866)), dot(z, vec2(-.5, -.866))) + vec3(0., .33, .71));
  float h3 = hash(id3.xy*1.7 + id3.z*5.3), sh = .5 + .5*sin(P*(.5 + .5*h3) + h3*40.); sh = sh*sh*(3. - 2.*sh);
  float tone = smoothstep(.25, .75, .5 + .5*sin(dir*2. + k*1.7 + P*.04) + .5*(me - .5));
  vec3 lo = mix(vec3(.55, .20, .04), vec3(.42, .03, .22), tone), hi = mix(vec3(1., .58, .10), vec3(1., .22, .42), tone), top = mix(vec3(1., .86, .48), vec3(1., .70, .74), tone);
  float slope = dot(q - A, e)/length(B - A), b1 = clamp(-.04 + .50*l + .42*(sh - .30)*(.4 + l2) + .34*(slope - .4)*(me > .5 ? 1. : -1.) + .10*l2, 0., 1.);
  vec3 c = mix(lo*.30, lo, smoothstep(0., .20, b1)); c = mix(c, hi, smoothstep(.16, .54, b1)); c = mix(c, top, smoothstep(.50, .86, b1));
  c += top*(smoothstep(.012 + 1./U, .002, edge)*(.16 + .60*max(l, l2)) + smoothstep(.10, .0, edge)*.16*l);
  // where edges meet, a glint opens now and then
  vec2 c0 = q.y > .5*B.y*length(p)/R1 && distance(q, B) < distance(q, A) ? B : A; vec2 g = abs(q - c0); float t = P*.23 + hash(vec2(c0.x*3., near_)), on = pow(max(sin(fract(t)*3.14159), 0.), 6.)*step(.74, hash(vec2(mod(near_, N) + 7.*k, floor(mod(t, 64.)))));
  c += vec3(1., .95, .85)*(exp(-g.x*60. - g.y*7.) + exp(-g.y*60. - g.x*7.) + exp(-dot(g, g)*160.))*on*.8;
  return vec4(day(c), .96);
}
vec3 jewel(float t) { return five(t, vec3(.95, .06, .20), vec3(.06, .22, .95), vec3(.02, .72, .36), vec3(1., .66, .10), vec3(.56, .10, .82)); }
vec4 hexa(vec2 p) { // the honeycomb: place in the cell and number of the cell
  vec2 s = vec2(1., 1.7320508), a = mod(p, s) - .5*s, b = mod(p - .5*s, s) - .5*s, g = dot(a, a) < dot(b, b) ? a : b; return vec4(g, p - g);
}
float hexd(vec2 g) { g = abs(g); return max(g.x, dot(g, vec2(.5, .8660254))); } // .5 at the edge
vec4 mid(vec2 p) {
  float r = length(p + vec2(.9, 1.)), breath = sin(P*.55 - r*.55);
  vec2 c0 = p; p *= 1. + .07*breath; p += .10*vec2(sin(p.y*.8 + P*.3), cos(p.x*.7 - P*.26)); p = rot(.14 + .03*sin(P*.1))*p*.80;
  vec4 h = hexa(p); vec2 g = h.xy, id = floor(h.zw*2. + .5); float d = hexd(g), me = hash(id), px = .8/U, open = .385 + .045*sin(P*.55 - r*.55 + me*2.2);
  vec3 k = jewel(me*.98 + .1*sin(P*.12 + id.x*.4));
  // each cell is a shaft: hexagons inside hexagons that sink away from the reader, and at its end a stone
  vec2 sink = clamp((c0 + vec2(1.2, 1.4))*-.030, -.12, .12); vec3 c = vec3(0.);
  float level_ = 0., dd = d; vec2 gg = g;
  for (int i = 1; i < 5; i++) { float f = float(i), o = open*(1. - .17*f); vec2 z = g - sink*f*.55; float e = hexd(z); if (e < o) { level_ = f; dd = e/o; gg = z/o; } }
  if (d < open + px*2.) {
    float v = atan(gg.y, gg.x), side = floor(v/TAU*6. + .5), lit = .5 + .5*cos(side*TAU/6. - 2.1);
    if (level_ < 4.) { float edge = level_ < 1. ? d/open : dd; c = dim(jewel(me*.98 + .1*sin(P*.12 + id.x*.4) - .035*level_), .20 + .62*lit + .10*level_*(1. - lit))*(1.08 - .13*level_); c += mix(k, vec3(1., .85, .6), .6)*smoothstep(.93, 1., edge)*.7*(.4 + .6*lit); }
    else { // the stone: a table and six facets that shimmer
      float fac = floor(v/TAU*12. + .5), sh = .5 + .5*sin(fac*2.4 + P*.9 + me*30.), tab = step(dd, .52);
      c = mix(dim(k, .62 + .45*sh), dim(k*.6 + .45, .75 + .3*sin(P*.6 + me*40. + (gg.x + gg.y)*3.)), tab) + vec3(1., .95, .85)*pow(sh, 8.)*.35*(1. - tab);
      c += vec3(1., .9, .7)*smoothstep(.07, .0, abs(dd - .52))*.35;
    }
  }
  // the walls are gold wire with a bright ridge, and the lattice of triangles runs over them
  float wall = smoothstep(open - px, open + px, d), ridge = (d - open)/(.5 - open); vec2 n = normalize(g + 1e-4); float v2 = floor(atan(g.y, g.x)/TAU*6. + .5)*TAU/6., light = .5 + .5*cos(v2 - 2.1);
  vec3 gold = mix(vec3(.30, .09, .02), vec3(1., .72, .26), smoothstep(0., .9, ridge*(.35 + .65*light) + .10)); gold += vec3(1., .92, .7)*smoothstep(.80, 1., ridge)*.35;
  c = mix(c, gold, wall);
  c *= mix(1., .55, smoothstep(open - .06, open, d)*(1. - wall)*(1. - light));
  float corner = length(vec2(abs(g.x) - .5*step(.2, abs(g.x)), abs(g.y) - mix(.5773, .2887, step(.2, abs(g.x))))); // a bead where three walls meet
  float bead = ink(corner - .075, px*1.5); vec3 pearl = mix(vec3(.75, .10, .20), vec3(1., .85, .70), smoothstep(.10, .0, length(vec2(corner))*1.0));
  c = mix(c, pearl, bead);
  return vec4(day(c), 1.);
}
vec4 high(vec2 p) {
  p += .14*vec2(sin(p.y*.9 + P*.31), cos(p.x*.8 - P*.27)); float r = max(length(p), .03), v = atan(p.y, p.x)/TAU, u = log(r), px = 1./(U*r);
  // 1. at the back the tunnel, lined with jewels, that runs away into the depth
  float t1 = u*1.9 - P*.085, x1 = (v + .05*sin(u*1.4 + P*.12))*14. + .35*u, j1 = floor(t1), j2 = floor(x1); vec2 f1 = vec2(fract(x1), fract(t1)) - .5;
  float tone1 = hash(vec2(mod(j1, 40.), mod(j2, 14.))), e1 = max(abs(f1.x), abs(f1.y)), m1 = abs(f1.x) + abs(f1.y), w1 = px*2.4;
  vec3 k1 = jewel(tone1 + .02*P), c = dim(k1, .20 + .42*step(f1.x, f1.y) + .32*step(-f1.x, f1.y));                     // four slopes
  c = mix(c, dim(jewel(tone1 + .3), .75 + .3*sin(P*.7 + tone1*30.)), smoothstep(.30 + w1, .30 - w1, m1));
  c = mix(vec3(.05, .01, .06), c, smoothstep(.49, .49 - w1*1.4 - .02, e1))*(.30 + .75*smoothstep(-2.6, 1.2, u));
  // 2. over it two spirals of ribbon that cross and weave a lattice
  float a = 9.*v + 1.15*u + P*.035, b = 9.*v - 1.35*u + P*.028 + 40., ia = floor(a), ib = floor(b), fa = abs(fract(a) - .5), fb = abs(fract(b) - .5), over_ = mod(ia + ib, 2.);
  float wa = .150 + .035*sin(u*2. - P*.5), wb = .135 + .035*sin(u*2.3 + P*.45), ga = px*2.6, sa = smoothstep(wa + .16, wa, fa), sb = smoothstep(wb + .16, wb, fb);
  c *= 1. - .72*max(sa, sb);
  for (int i = 0; i < 2; i++) {
    bool first = (i == 0) == (over_ > .5); float f = first ? fa : fb, w = first ? wa : wb, s = (first ? fract(a) : fract(b)) - .5, along = first ? b : a, on = smoothstep(w + ga, w - ga, f); if (on <= 0.) { if (i == 0) c *= 1. - .5*(first ? sa : sb)*(first ? smoothstep(wb + ga, wb - ga, fb) : smoothstep(wa + ga, wa - ga, fa)); continue; }
    vec3 k = first ? mix(vec3(.92, .05, .22), vec3(1., .42, .12), .5 + .5*sin(ia*2. + u)) : mix(vec3(.05, .20, .95), vec3(.02, .70, .72), .5 + .5*sin(ib*2. + u));
    vec3 q = dim(k, .38 + .75*smoothstep(-w, w, s)) + k*.35*smoothstep(.25, .0, abs(fract(along*2.) - .5)); q += vec3(1., .78, .36)*smoothstep(w - .05, w - .015, f)*.65;
    if (i == 0) q *= 1. - .75*smoothstep(.16, .02, (first ? fb : fa) - (first ? wb : wa));                                                     // dives under the other one
    c = mix(c, q, on);
  }
  // 3. in front of everything the cobweb, hung with drops
  float N = 11., x3 = (v - .012*sin(P*.4 + u))*N - P*.012, s3 = fract(x3) - .5, y3 = u*2.05 + P*.055 + 1.5*s3*s3 + 40., z3 = fract(y3) - .5;
  float dr = (.5 - abs(s3))*TAU/N*r, dc = (.5 - abs(z3))/2.05*r, fine = .016 + .006*r, thread = max(smoothstep(fine + 1./U, fine*.3, dr), smoothstep(fine + 1./U, fine*.3, dc));
  float shade_ = max(smoothstep(.11, .0, dr), smoothstep(.11, .0, dc)); c *= 1. - .5*shade_;
  c = mix(c, vec3(1., .86, .56)*(.62 + .38*sin(u*3. - P*.8)), thread);
  float z4 = fract(u*2.05 + P*.055 + 40.375) - .5; vec2 q3 = -vec2((.5 - abs(s3))*sign(s3)*TAU/N, (.5 - abs(z4))*sign(z4)/2.05)*r; float dd = length(q3), R3 = .040 + .020*r; vec2 hl = q3 - vec2(-.3, .3)*R3;
  vec3 drop = mix(vec3(1., .72, .28), vec3(.95, .10, .30), smoothstep(R3*.2, R3, dd)) + vec3(1.)*exp(-dot(hl, hl)/(R3*R3*.10))*.8;
  c = mix(c, drop, ink(dd - R3, 1./U));
  c = mix(c, vec3(1., .72, .40), exp(-r*3.2)*.8);
  return vec4(day(c), 1.);
}
` };
