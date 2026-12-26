/* San Pedro. Low: columns of the cactus cut across, green stars in the light of dawn, slowly turning. Medium: ribs run out from every star and
   meet, and between them the large white night flowers open and close. High: the Andes under a sky of cactus stars, all of it in one slow beat.
   Sources: the guide's text for each dose; the plant (6 to 8 ribs, white flowers up to 20 cm wide that open at night, the Andes at 2,000 to
   3,000 m): Wikipedia, "Echinopsis pachanoi". That the visions look like the plant and its mountains is a choice of this guide */
LOOKS.sanpedro = { pace: 1, lift: 0.45, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
// the outline of a column of the cactus that is cut across: how far p is outside of it (radius about 1), for n ribs
float star(vec2 p, float n, out float v) {
  v = atan(p.y, p.x)*n/TAU; float x = abs(fract(v) - .5)*2., r = length(p); // x is 1 on a rib and 0 in the groove
  return (r - .70 - .30*mix(x, sqrt(1. - (1. - x)*(1. - x)*.999), .42))*mix(.66, 1., x);
}
vec4 slice(vec2 q, float R_, float n, float spin, float seed) { // the cut: waxy skin, green rind, pale flesh, a ring of vessels and the pith
  float v, px = 1.2/(U*R_); q = rot(spin)*q/R_; float d = star(q, n, v), r = length(q), on = ink(d, px);
  vec2 s = q + rot(spin)*vec2(-.10, .15)/R_*.9; float v2, side = star(s, n, v2);                           // its thickness, seen from a little below
  float body = ink(side, px); vec4 o = vec4(0.);
  if (body > 0. && on < 1.) { float x = abs(fract(v2) - .5)*2.; o = vec4(mix(vec3(.02, .14, .12), vec3(.12, .48, .30), x*x)*(1. + .5*smoothstep(-.03, .0, side)), body); }
  if (on > 0.) {
    vec3 flesh = mix(vec3(.80, .96, .40), vec3(.26, .72, .30), smoothstep(-.42, -.14, d));
    vec3 c = mix(flesh, vec3(.10, .52, .26), smoothstep(-.16, -.05, d)); c = mix(c, vec3(.02, .26, .20), smoothstep(-.045, -.02, d));
    c += vec3(.75, 1., .55)*smoothstep(.022, .0, abs(d + .055))*.30;
    float ring = d + .36; vec2 g = vec2((fract(v*3.) - .5)*TAU*r/(n*3.), ring*.9);                         // the vessels stand in a ring of small loops
    c = mix(c, vec3(1., .86, .42), smoothstep(.060, .030, length(g*vec2(1.4, 1.)))*.9); c = mix(c, vec3(.40, .60, .22), smoothstep(.030, .012, length(g))*.7);
    c = mix(c, vec3(1., .96, .60), smoothstep(.30, .05, r)*.8);
    float grain = noise(q*17. + seed*9.); c *= .90 + .18*grain;
    float wet = pow(.5 + .5*sin(dot(q, rot(-spin)*vec2(2.6, 3.4)) + P*.35 + seed), 8.); c += vec3(1., .96, .80)*wet*.26*(.5 + grain*.7);
    o = vec4(mix(o.rgb, c, on), max(on, body));
  }
  float tip = abs(fract(v) - .5)*2., w = (1. - tip)*TAU*r/n*.5;                                            // a tuft of short spines on every rib
  float tuft = smoothstep(.050, .0, length(vec2(w, r - 1.0)))*.9;
  o = vec4(mix(o.rgb, vec3(1., .90, .66), tuft), max(o.a, tuft));
  return o;
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float y = s.y + .04*sin(p.x*.6 + P*.1);
  vec3 c = mix(vec3(.01, .12, .22), vec3(.10, .22, .50), smoothstep(-.1, .40, y)); c = mix(c, vec3(.74, .22, .46), smoothstep(.34, .66, y)); c = mix(c, vec3(1., .52, .30), smoothstep(.60, .86, y)); c = mix(c, vec3(1., .78, .40), smoothstep(.84, 1.1, y));
  vec2 dawn = vec2(p.x + 1., 3.6 - p.y); float ray = noise(vec2(atan(dawn.x, dawn.y)*5.5 + 9., P*.09)); c += vec3(1., .72, .38)*ray*ray*.24*smoothstep(-.2, 1., y)*smoothstep(.6, 3.6, length(dawn));
  float hush = 0.; vec4 o = vec4(0.);
  for (int i = 0; i < 8; i++) {
    float f = float(i); vec3 a = i == 0 ? vec3(-3.3, -2.05, 1.25) : i == 1 ? vec3(-.05, -4.3, 1.45) : i == 2 ? vec3(0., 0., 1.85) : i == 3 ? vec3(-3.0, 1.9, .82) : i == 4 ? vec3(-2.6, -5.2, .95) : i == 5 ? vec3(3.9, -1.5, 1.7) : i == 6 ? vec3(6.9, .7, 1.25) : vec3(6.6, -3.4, 1.4);
    a.xy += .10*vec2(sin(P*.23 + f*2.), cos(P*.19 + f*3.)); vec2 q = p - a.xy; float r = length(q); if (r > a.z*1.56 + .32) continue;
    hush = max(hush, smoothstep(1.55, .85, length(q + vec2(-.16, .24))/a.z)*.6);
    vec4 b = slice(q, a.z, i == 2 ? 7. : 6. + mod(f, 3.), (mod(f, 2.)*2. - 1.)*P*.085 + f, f);
    c = mix(c*(1. - hush*(1. - b.a)*.8), b.rgb, b.a); hush = 0.;
  }
  return vec4(day(c), .98);
}
vec4 bloom(vec2 q, float R_, float open, float seed) { // a flower that opens at night: brown-green outside, two rows of white petals, a wreath of stamens
  float r = length(q)/R_, v = atan(q.y, q.x) + seed, px = 1.3/(U*R_); vec4 o = vec4(0.); if (r > 1.25) return o;
  for (int k = 0; k < 3; k++) {
    float f = float(k), n = k == 0 ? 15. : k == 1 ? 13. : 11., len = (k == 0 ? 1.12 : k == 1 ? 1.0 : .76)*mix(k == 0 ? .52 : .40, 1., open), w = TAU/n, x = (fract(v/w + f*.37) - .5)*w*r, y = r/len, id = floor(v/w + f*.37);
    float wide = (k == 0 ? .085 : .150)*mix(.6, 1., open)*sqrt(clamp(y*1.7, 0., 1.))*(1. - pow(clamp(y, 0., 1.), 5.)), d = max(abs(x) - wide, r - len), on = ink(d, px); if (on <= 0.) continue;
    float lit = .5 + .5*cos(id*w - v + v - seed - 2.1), crease = smoothstep(.03, .0, abs(x))*.22;
    vec3 k_ = k == 0 ? mix(vec3(.50, .26, .16), vec3(.62, .66, .30), y) : mix(vec3(.60, .86, .34), vec3(1., .98, .90), smoothstep(.05, .55, y));
    float sh = clamp(.10 + .50*lit + .55*smoothstep(-wide - .001, wide + .001, x) - crease - (k == 1 ? .18 : 0.), 0., 1.); vec3 c = k == 0 ? k_*(.45 + .6*sh) : mix(k_*vec3(.46, .56, .78), k_, sh);
    o = vec4(mix(o.rgb*(1. - .45*on), c, on), max(o.a, on));
  }
  float a = fract(v*26./TAU) - .5, many = smoothstep(.34, .10, abs(a))*smoothstep(.40, .34, r/mix(.5, 1., open))*smoothstep(.06, .12, r); // stamens
  o.rgb = mix(o.rgb, vec3(.86, .86, .34), many*.7*open); float dot_ = smoothstep(.030, .012, length(vec2(a*TAU*r/26., r - .36*mix(.5, 1., open)))); o.rgb = mix(o.rgb, vec3(1., .80, .30), dot_*open);
  o.rgb = mix(o.rgb, vec3(.55, .80, .28), smoothstep(.10, .05, r)*open);
  return o;
}
vec4 mid(vec2 p) {
  p += .06*vec2(sin(p.y + P*.3), cos(p.x - P*.27)); p = rot(.22)*p; float g = 2.25; // stars in a net of triangles, flowers in the gaps
  vec2 s = vec2(g, g*1.7320508), a = mod(p + .5*s, s) - .5*s, b = mod(p, s) - .5*s, q = dot(a, a) < dot(b, b) ? a : b, id = floor((p - q)/s*2. + .5);
  float me = hash(id), n = 6. + floor(me*2.99), way = me > .5 ? 1. : -1., v, spin = way*P*.10 + me*9., R_ = .68 + .04*sin(P*.6 + me*30.);
  // the ribs run outward from every star, ridge behind ridge, until they meet those of the next
  float d = star(rot(spin)*q/R_, n, v), m = d*5.2 - P*.16, f = fract(m), k = floor(m); vec2 dir = normalize(q + 1e-4);
  float lit = .5 + .5*dot(dir, vec2(-.5, .75)), tone = .5 + .5*sin(mod(k, 60.)*.9 + me*5.);
  vec3 c = mix(vec3(.02, .22, .24), mix(vec3(.05, .52, .34), vec3(.56, .72, .22), tone), smoothstep(0., .85, f)*(.45 + .65*lit)); c = mix(c, c*vec3(.55, .60, 1.4) + vec3(.05, .0, .12), smoothstep(.55, 1.3, d));
  c += vec3(.75, 1., .60)*smoothstep(.80, .97, f)*smoothstep(1., .985, f)*.45*(.4 + lit);
  vec4 o = slice(q, R_, n, spin, me); c = mix(c*(1. - .55*smoothstep(1.35, .95, length(q)/R_)*(1. - o.a)), o.rgb, o.a);
  // the two kinds of gaps, above and below: one flower each
  for (int i = 0; i < 6; i++) {
    float t = (float(i)*60. + 30.)*TAU/360.; vec2 at = g*.57735*vec2(cos(t), sin(t)), z = q - at; if (dot(z, z) > 1.1) continue;
    vec2 w = p - z; float h = hash(floor(w/vec2(g*.5, g*.28867513) + .5)), up = smoothstep(-.55, .65, sin(P*.27 + h*TAU*3.));
    if (h < .30) continue;
    float R2 = .84, sh = smoothstep(1.25, .6, length(z + vec2(-.06, .09))/R2/mix(.6, 1., up)); vec4 fl = bloom(z, R2, up, h*20. + .05*sin(P*.4));
    c = mix(c*(1. - .5*sh*(1. - fl.a)), fl.rgb, fl.a);
  }
  return vec4(day(c), 1.);
}
vec4 high(vec2 p) {
  // the height of the screen goes from 0 to 1; everything shares one slow beat
  vec2 s = gl_FragCoord.xy/R; float beat = sin(P*.62), tall = R.y/U, y = s.y*tall, left = 1.; vec2 q = vec2(p.x, y - .36*tall); vec3 col = vec3(0.);
  // in front the columns, ribbed and dark, with a warm edge
  for (int i = 0; i < 7; i++) {
    float f = float(i), x0 = i == 0 ? -3.05 : i == 1 ? -2.35 : i == 2 ? .35 : i == 3 ? -.42 : i == 4 ? 2.6 : i == 5 ? 5.2 : 6.1; if (abs(p.x - x0) > .5) continue;
    float top = (i == 0 ? .30 : i == 1 ? .15 : i == 2 ? .24 : i == 3 ? .09 : i == 4 ? .19 : i == 5 ? .31 : .17)*tall, w = i == 1 || i == 3 || i == 6 ? .24 : .33;
    w *= 1. + .07*sin(P*.62 - y*.7); float x = p.x - x0 - .06*sin(y*.8 + f + P*.3), d = y > top - w ? length(vec2(x, y - top + w)) - w : abs(x) - w, on = ink(d, 1./U); if (on <= 0.) continue;
    float u = clamp(x/w, -1., 1.), b = asin(u)/1.5708*3.5 + .5, g = abs(fract(b) - .5)*2., lit = .5 + .5*sin(u*1.4 + 1.1);
    vec3 e = mix(vec3(.01, .09, .12), vec3(.08, .46, .30), (1. - g)*(.35 + .75*lit)) + vec3(1., .56, .34)*(smoothstep(.55, 1., u) + .5*smoothstep(.6, 1., -u))*.60;
    float sp = length(vec2((fract(b) - .5)*w*.55, (fract(y*2.6 + .5*floor(b)) - .5)*.385)); e = mix(e, vec3(1., .86, .60), smoothstep(.040, .012, sp)*.8*(1. - u*u));
    col += e*on*left; left *= 1. - on;
  }
  // ridges behind ridges, and the beat runs up through their folds
  for (int i = 4; i > -1; i--) {
    if (left < .01) return vec4(day(col), 1.);
    float f = float(i), rise = (.10 - .115*f)*tall, amp = (.62 - .05*f)*(1. + .10*beat); if (q.y > rise + amp*1.75) continue;
    float x = p.x*(.42 + .10*f) + f*7.3 + P*.012*(f + 1.), h = rise + amp*((noise(vec2(x, f)) - .5)*2.3 + (noise(vec2(x*2.6, f + 9.)) - .5)*.8 + (noise(vec2(x*7., f + 3.)) - .5)*.16), d = q.y - h, on = ink(d, 1./U); if (on <= 0.) continue;
    float down = -d, fold = noise(vec2(x*4.2 + down*.7, down*.55 + f*3.)) + .5*noise(vec2(x*9. - down*1.2, down*1.3)), m = down*2.1 + fold*1.5 + P*.20, g = fract(m);
    vec3 far = mix(vec3(.84, .22, .46), vec3(.02, .18, .24), pow(max(f/4., 0.), .7)), k = mix(vec3(1., .60, .36), vec3(.16, .80, .50), f/4.);
    vec3 e = mix(far*.50, far, smoothstep(.45, 1.0, fold)) + k*smoothstep(.0, .8, g)*smoothstep(1., .86, g)*(.26 + .10*beat)*exp(-down*.35) + k*exp(-down*16.)*.55;
    col += e*on*left; left *= 1. - on;
  }
  if (left < .01) return vec4(day(col), 1.);
  vec3 c = mix(vec3(1., .58, .34), vec3(.72, .14, .42), smoothstep(-.2, .30*tall, q.y)); c = mix(c, vec3(.16, .08, .44), smoothstep(.18*tall, .50*tall, q.y)); c = mix(c, vec3(.02, .16, .30), smoothstep(.44*tall, .70*tall, q.y));
  // the sky: every star is the cut of a cactus, with its light in rings of the same shape
  vec3 sky = vec3(0.);
  for (int i = 0; i < 9; i++) {
    float f = float(i); vec3 a = i == 0 ? vec3(0., 0., .95) : i == 1 ? vec3(-2.5, 1.5, .52) : i == 2 ? vec3(-2.75, -.95, .40) : i == 3 ? vec3(-1.45, -1.75, .26) : i == 4 ? vec3(-1.35, 2.2, .24) : i == 5 ? vec3(2.6, .9, .55) : i == 6 ? vec3(4.4, -.4, .36) : i == 7 ? vec3(5.7, 1.1, .74) : vec3(7.4, -.9, .42);
    vec2 z = p - a.xy; float r = length(z)/a.z; if (r > 3.4) continue; float n = 6. + mod(f, 3.), v, size = 1. + .11*beat;
    float d = star(rot(P*.05*(mod(f, 2.)*2. - 1.) + f)*z/a.z/size, n, v), m = d*3.1 - P*.24, g = fract(m), far = exp(-max(d, 0.)*1.25), px = 3.1/(U*a.z);
    vec3 k = mix(vec3(.55, 1., .45), vec3(1., .72, .30), smoothstep(-.3, 1.2, d + .3*sin(f)));
    float band = smoothstep(0., .5, g)*smoothstep(1., .55 - px, g);
    if (d > 0.) sky += k*(band*.62 + .16)*far*smoothstep(3.4, 2.2, r); else sky = sky*.2 + mix(vec3(.04, .56, .34), vec3(1., .92, .42), smoothstep(-.06, -.56, d))*(.85 + .25*beat)*.9;
    sky += vec3(1., .95, .7)*smoothstep(.05, .0, abs(d))*.6;
  }
  c = c*(1. - .55*clamp(dot(sky, vec3(.4)), 0., 1.)) + sky;
  return vec4(day(col + c*left), 1.);
}
` };
