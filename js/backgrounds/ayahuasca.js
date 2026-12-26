/* Ayahuasca. Low: two lianas wound round each other, as the vine of the brew grows, while small leaves open. Medium: serpents glide over and
   under each other. High: wreaths of leaves and serpents that shine from inside come out of the depth, wave after wave.
   Sources: the guide's text for each dose (visions in waves, serpents as a common theme, visions that replace the surroundings) and its drawing
   of the vine and the leaves; Riba 2001 (doi 10.1007/s002130000606), one of the guide's own sources. The jungle and the colours are a choice of
   this guide */
LOOKS.ayahuasca = { pace: 1, lift: 0.4, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
vec4 leaf(vec2 q, float len, float wide, vec3 k) { // a pointed leaf from the root up to y = len: colour and how much of it covers
  float y = q.y/len, w = wide*2.6*y*pow(max(1. - y, 0.), .75)*step(0., y)*step(y, 1.), d = abs(q.x) - w, on = ink(d, 1./U)*step(0., y)*step(y, 1.);
  if (on <= 0.) return vec4(0.);
  float rib = fract(y*7. - abs(q.x)/wide*1.1), vein = smoothstep(.16, .0, abs(rib - .5) - .02), mid_ = smoothstep(.022, .006, abs(q.x));
  vec3 c = dim(k, .35 + .45*smoothstep(-wide, wide, q.x*-1.) + .3*smoothstep(0., .5, rib)*smoothstep(1., .5, rib));
  c += (k*.5 + vec3(.30, .28, .08))*(mid_*.8 + vein*.22) + vec3(.6, .7, .3)*smoothstep(.03, .0, abs(d))*.35;
  return vec4(day(c), on);
}
// two vines wound round each other along x = 0, as the liana of the brew grows
vec4 twine(vec2 q, float seed, float t, float w) {
  vec4 o = vec4(0.); if (abs(q.x) > w*6.5) return o;
  float a = w*.92, f = q.y*1.05/w*.62 + seed*2.3, da = a*.65/w;
  for (int n = 0; n < 3; n++) { // the leaves stand in pairs behind the vines and open one after the other
    float g = 2.7*w, side = q.x < 0. ? -1. : 1., id = floor(q.y/g + side*.25) + float(n) - 2., up = smoothstep(-.8, .6, sin(P*.42 + id*1.9 + seed*3. + side*.6)), h = hash(vec2(mod(id, 50.) + seed*7., side));
    vec2 z = vec2(q.x*side, q.y - (id + .5 - side*.25)*g); if (h < .18) continue;
    z = rot(.22 + .85*up + .25*h)*(z - vec2(w*.8, 0.));
    vec4 l = leaf(z, w*(3.6 + 1.6*h)*(.55 + .45*up), w*(.35 + .95*up), mix(vec3(.16, .52, .20), vec3(.62, .60, .14), h));
    o = mix(o, vec4(l.rgb, 1.), l.a);
  }
  for (int i = 0; i < 2; i++) { // first the vine that lies behind here, then the one in front
    float z = cos(f), me = (i == 0) == (z > 0.) ? 1. : 0., turn_ = me*3.14159, x0 = a*sin(f + turn_), z0 = cos(f + turn_), slope = da*z0;
    float d = (q.x - x0)/sqrt(1. + slope*slope), u = d/w; if (abs(u) > 1.6) continue;
    if (i == 1) o.rgb *= mix(1., .28, smoothstep(1.55, .9, abs(u)));
    float on = ink(abs(d) - w, 1./U); if (on <= 0.) continue;
    float b = asin(clamp(u, -1., 1.)), l = q.y/w, bark = noise(vec2(b*4.5 + l*.9 + me*9., l*.55 - b*.4))*.6 + noise(vec2(b*11. + l*2.1, l*1.1 + me*5.))*.4;
    float lit = max(dot(vec2(u, sqrt(max(1. - u*u, 0.))), vec2(-.62, .78)), 0.), groove = smoothstep(.36, .55, bark);
    vec3 k = mix(vec3(.46, .20, .08), vec3(.86, .50, .18), groove); k = mix(k, vec3(.98, .72, .34), smoothstep(.62, .85, bark)*.7);
    vec3 c = dim(k, .10 + 1.05*lit)*(.75 + .25*z0) + vec3(1., .74, .38)*pow(max(lit, 0.), 9.)*.30*groove + vec3(.10, .42, .34)*smoothstep(.55, 1., u)*.55;
    o = mix(o, vec4(c, 1.), on);
  }
  return o;
}
vec4 low(vec2 p) {
  float r = length(p); vec3 c = mix(vec3(.05, .07, .04), vec3(.52, .24, .07), exp(-r*.55)); float a = .55 + .4*exp(-r*.5);
  if (L > .5) c = mix(vec3(.90, .88, .72), vec3(1., .80, .50), exp(-r*.5));
  for (int j = 0; j < 2; j++) {
    float f = float(j), gap = j == 0 ? 2.5 : 3.7, w = j == 0 ? .15 : .30; vec2 q = rot(j == 0 ? -.75 : .42)*p;
    q.y -= P*(j == 0 ? .05 : .09); q.x += .25*sin(q.y*.55 + f*2.) + (j == 0 ? .9 : .95);
    float id = floor(q.x/gap + .5); q.x -= id*gap; q.y += id*1.7;
    vec4 o = twine(q, mod(id, 8.) + f*4., 0., w);
    if (j == 0) o.rgb = mix(o.rgb*.42, c, .25);
    c = mix(c, o.rgb, o.a); a = max(a, o.a);
  }
  return vec4(day(c), a);
}
// the skin of a serpent: s runs along the body, b from -1 to 1 round it; flat scales that lie over each other, in the drawing of its kind
vec3 skin(float s, float b, float lit, float kind, float px) {
  vec2 g = vec2(s*7. + b*3.5, s*7. - b*3.5), id = floor(g), f = g - id; float at = (id.x + id.y + 1.)/14., ab = (id.x - id.y)/7.; // the middle of this scale
  float m = abs(fract(at*.62 + .13*sin(at*1.3)) - .5)*2. + abs(ab)*.72, dia = step(m, .60), rim = step(m, .84) - dia;
  vec3 sea = mix(vec3(.02, .50, .52), vec3(.10, .82, .66), .5 + .5*sin(at*2.1 + kind)), sun = mix(vec3(.90, .46, .08), vec3(1., .72, .24), .5 + .5*sin(at*3.7));
  vec3 k = kind < .5 ? mix(mix(sea, vec3(.10, .07, .12), rim), sun, dia) : kind < 1.5 ? mix(mix(sun, vec3(.28, .06, .10), rim), sea, dia) : mix(mix(vec3(.10, .24, .52), vec3(1., .80, .42), rim), vec3(.62, .12, .28), dia);
  k = mix(k, k*vec3(.55, .40, .60), step(m, .22));
  float tip = (f.x + f.y)*.5, edge = min(min(f.x, f.y), min(1. - f.x, 1. - f.y));
  k = dim(k, .16 + .62*lit + .42*lit*tip)*(.62 + .38*smoothstep(0., .10 + px*6., edge));
  return k + mix(vec3(.6, 1., .9), vec3(1., .9, .7), .5)*pow(max(lit, 0.), 7.)*.42*smoothstep(.2, .8, tip);
}
vec4 mid(vec2 p) {
  // bodies that glide along their own path; where they meet, one goes over the other and further on under it
  p = rot(-.30)*p; p.x += .22*sin(p.y*.5 + P*.23);
  vec3 sum = vec3(0.); float all = 1e-9, own = 1e-20, top = 0.;
  float base = floor(p.x/1.25);
  for (int i = 0; i < 6; i++) {
    float id = base + float(i) - 2.5 + .5, me = mod(id, 12.), way = mod(id, 2.)*2. - 1., t = P*.11*way;
    float A = .95 + .35*sin(me*1.9), fr = .62 + .10*sin(me*2.7), ph = me*2.2, w = .50 + .12*sin(me*4.1);
    float y = p.y, x0 = (id + .5)*1.25 + A*sin(y*fr + ph + t) + .20*sin(y*1.7 - t*1.6 + me), dx = A*fr*cos(y*fr + ph + t) + .34*cos(y*1.7 - t*1.6 + me);
    float k = inversesqrt(1. + dx*dx), u = (p.x - x0)*k/w; if (abs(u) > 1.7) continue;
    float z = sin(y*.71 + me*2.6 + 1.), h = sqrt(max(1. - u*u, 0.)), hi = z*1.6 + h*.45;
    float on = ink((abs(u) - 1.)*w, 1./U); if (on <= 0.) continue;
    float b = asin(clamp(u, -1., 1.))/1.5708, s = (y + .32*dx*(p.x - x0)*k)/(.62 + .1*sin(me)) - P*.42*way;
    float lit = clamp(dot(vec3(u*k, -u*dx*k, h), vec3(-.45, .50, .74)), 0., 1.);
    vec3 c = skin(mod(s, 226.), b, lit, mod(me, 3.), 7./(U*w));
    c += vec3(.05, .55, .50)*pow(max(1. - h, 0.), 3.)*.55;
    float wg = on*exp(min(hi, 3.)*16.);
    sum += c*wg; all += wg; own += wg; top = max(top, on);
  }
  // the shadow of the bodies above on those below. A body deep down is almost black, and on a light page black would turn white
  vec3 c = sum/(L > .5 ? own : all); float hi = log(all)/16., dark = 0.;
  for (int i = 0; i < 6; i++) {
    float id = base + float(i) - 2.5 + .5, me = mod(id, 12.), way = mod(id, 2.)*2. - 1., t = P*.11*way;
    float A = .95 + .35*sin(me*1.9), fr = .62 + .10*sin(me*2.7), ph = me*2.2, w = .50 + .12*sin(me*4.1), y = p.y + .10, x = p.x + .10;
    float dx = A*fr*cos(y*fr + ph + t) + .34*cos(y*1.7 - t*1.6 + me), u = abs(x - (id + .5)*1.25 - A*sin(y*fr + ph + t) - .20*sin(y*1.7 - t*1.6 + me))*inversesqrt(1. + dx*dx)/w;
    dark = max(dark, smoothstep(1.55, .8, u)*smoothstep(.25, .9, sin(y*.71 + me*2.6 + 1.)*1.6 + .2 - hi));
  }
  c = mix(c, c*vec3(.16, .14, .28), dark*.85);
  vec3 back = mix(vec3(.02, .07, .10), vec3(.05, .22, .20), .5 + .5*sin(p.y*.6 + P*.2)); if (L > .5) back = vec3(.55, .82, .74);
  return vec4(day(mix(back*(1. - .6*dark), c, top)), 1.);
}
vec4 high(vec2 p) {
  // wreath behind wreath of leaves and serpents: each grows out of the light in the depth, comes nearer and passes by
  p += .12*vec2(sin(p.y*1.1 + P*.37), sin(p.x*1.0 - P*.33));
  float v0 = atan(p.y, p.x), r = max(length(p), .02), go = P*.105, base = floor(go), part = go - base;
  vec3 col = vec3(0.); float left = 1.;
  for (int i = 0; i < 7; i++) { // from the nearest to the farthest
    float near = 6. - float(i) + part, id = mod(base - 6. + float(i), 60.) , size = .115*exp((near + 1.)*.60), y = r/size;
    if (y < .42) continue;
    float px = 1./(U*size), h0 = rand(id), turn_ = (mod(id, 2.) - .5)*P*.05 + h0*6., many = 7. + floor(h0*3.), w = TAU/many, v = v0 + turn_;
    float wave = .5 + .5*sin(near*1.5 - P*1.05), deep = smoothstep(6.4, 1.2, near), seen = smoothstep(7., 5.6, near)*smoothstep(0., .7, near);
    vec3 k = five(id*.23, vec3(.06, .56, .26), vec3(.02, .46, .52), vec3(.42, .54, .06), vec3(.52, .08, .40), vec3(.10, .26, .60));
    vec3 inside = five(id*.23 + .45, vec3(1., .62, .12), vec3(1., .30, .30), vec3(.16, 1., .72), vec3(.85, .30, 1.), vec3(1., .80, .30));
    if (y > 1.95 && seen > .99) { col += dim(k, .1)*.25*left; left = 0.; break; }
    vec4 o = vec4(0.);
    // a serpent winds through the wreath
    float path = 1.34 + .20*sin(3.*v + id + P*.22) + .07*sin(5.*v - P*.3), dy = .60*cos(3.*v + id + P*.22) + .35*cos(5.*v - P*.3), th = .150, u = (y - path)/th/sqrt(1. + dy*dy/(y*y));
    float over_ = sin(v*(many - 1.) + id*2.), on = ink((abs(u) - 1.)*th, px);
    if (on > 0.) {
      float b = asin(clamp(u, -1., 1.))/1.5708, hh = sqrt(max(1. - u*u, 0.)), lit = clamp(.62*hh + .5*u*sin(v0 + .8) + .12, 0., 1.);
      vec3 c = skin(mod((v/TAU + 4.)*16. + P*.16, 226.), b, lit, mod(id, 3.), .02)*(.42 + .5*deep) + inside*(1. - hh)*.35*wave;
      o = vec4(c, on);
    }
    for (int n = 0; n < 3; n++) { // leaves from the rim towards the middle, split like those of a philodendron
      if (o.a > .99 && over_ > 0.) break;
      float a = floor(v/w) + float(n) - .5, me = hash(vec2(mod(a, many), id)), lean = .40*(me - .5) + .10*sin(P*.5 + me*20. + near);
      float av = v - a*w; vec2 q = vec2(sin(av), -cos(av))*y + vec2(0., 2.05);       // the root is on the rim, the tip points inward
      q = rot(-lean)*q; q.x += .10*q.y*q.y*(me - .5);
      float len = 1.25 + .42*me, t = q.y/len; if (t <= 0. || t >= 1.) continue;
      float ax = abs(q.x), rib = t*7. - ax*4.2, cut = smoothstep(.0, .22, abs(fract(rib) - .5)*1.0 - .02), wide = 1.06*pow(max(t, 0.), .55)*pow(max(1. - t, 0.), .62)*.80;
      float d = ax - wide*mix(.50, 1., cut), o2 = ink(d, px*2.4); if (o2 <= 0.) continue;
      float vein = smoothstep(.10, .0, abs(fract(rib + .5) - .5) - .01), rim = smoothstep(.05, .0, abs(d));
      float light = .30 + .42*smoothstep(-.35, .35, q.x*cos(a*w - turn_ + 2.4)) + .30*fract(rib);
      vec3 c = dim(k*(.75 + .5*me), light)*(.35 + .75*deep);
      c += inside*(vein*.55*smoothstep(1., .3, t) + smoothstep(.035, .0, ax)*.8)*(.22 + .95*wave);     // lit from inside
      c += mix(inside, k, .4)*rim*(.18 + .5*deep + .3*wave);
      if (over_ > 0.) o = vec4(mix(c, o.rgb, o.a), max(o.a, o2)); else o = vec4(mix(o.rgb, c, o2), max(o.a, o2));
    }
    float full = smoothstep(1.75, 1.95, y); // beyond the roots there is only dark
    o = vec4(mix(o.rgb*(1. - .55*full), dim(k, .1)*.25, full*(1. - o.a)), max(o.a, full))*seen;
    col += o.rgb*left*(seen > 0. ? 1. : 0.); left *= 1. - o.a;
    if (left < .01) break;
  }
  vec3 heart = mix(vec3(1., .72, .28), vec3(1., .40, .22), smoothstep(0., .5, r))*(.75 + .25*sin(P*1.05));
  return vec4(day(col + heart*left), 1.);
}
` };
