/* LSA. Low: the wide flowers of the morning glory at dusk, soft at the edges, hardly moving, as with heavy lids. Medium: its flowers unwind from
   their spiral buds, stand open for a while and wind up again, as in a daydream. High: cold and dark. The flowers are shut and wound up tight,
   and the vines pull themselves tighter round them, as the blood vessels do.
   Sources: the guide's text for each dose (a sleepy reverie; images behind closed eyes under thick sedation; cold, cramped limbs from narrowed
   blood vessels) and the plants whose seeds hold LSA. Studies that describe what is seen were not found: the pictures are a choice of this guide */
LOOKS.lsa = { pace: 1, lift: 0.45, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
// a flower of morning glory from above. open: 0 a bud wound up in a spiral, 1 a flat funnel; soft: how blurred its edge is
vec4 glory(vec2 q, float open, float soft, vec3 k, vec3 k2, float seed) {
  float r = length(q), v = atan(q.y, q.x) + seed, wind = (1. - open)*(3.4 - 2.4*r), v5 = v + wind, size = mix(.30, 1., open); r /= size; if (r > 1.3) return vec4(0.);
  float x = abs(fract(v5*5./TAU) - .5)*2., edge = 1. - .055*(1. - x)*open - .035*sin(v5*10. + 1.)*open - .16*(1. - open)*(1. - x), d = r - edge, on = smoothstep(soft + 1.2/(U*size), -soft - 1.2/(U*size), d); if (on <= 0.) return vec4(0.);
  // five pale bands run from the throat to the rim, and between them the petal hangs in soft folds
  float band = smoothstep(.30 - .16*r, .02, 1. - x), fold_ = sin(v5*15. + sin(r*5.)*.6)*.5 + .5, lamp = .5 + .5*cos(v - seed - 2.2), throat = exp(-r*r*15.), bowl = smoothstep(.0, .75, r);
  vec3 c = mix(k2, k, smoothstep(.20, .95, r)); c = dim(c, .30 + .42*bowl + .36*lamp*mix(-1., 1., bowl) + .12*fold_*r + .18*(1. - bowl));
  c = mix(c, mix(k2, vec3(1., .86, 1.), .35)*(.62 + .4*lamp), band*(.70 - .30*r)); c = mix(c, vec3(1., .80, .36), throat*open*.9); c += k2*exp(-r*r*3.)*.18*open;
  float seam = abs(fract(v5*5./TAU + .5) - .5)*2.; c *= 1. - (1. - open)*.62*smoothstep(.45, .0, seam); c += (k2*.6 + .2)*(1. - open)*smoothstep(.35, .0, abs(seam - .42))*.5; // the turns of the bud
  c += (k2*.5 + .3)*smoothstep(.07 + soft, .0, abs(d + .02))*.45*(.4 + .8*lamp); return vec4(c, on);
}
vec3 petal(float i) { return i < .5 ? vec3(.36, .22, 1.) : i < 1.5 ? vec3(.16, .34, .96) : i < 2.5 ? vec3(.64, .18, .86) : vec3(.86, .26, .66); }
vec3 heart(float i) { return i < .5 ? vec3(.86, .56, 1.) : i < 1.5 ? vec3(.62, .84, 1.) : i < 2.5 ? vec3(1., .62, .90) : vec3(1., .74, .76); }
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.05, .05, .20), vec3(.20, .12, .42), smoothstep(0., .6, s.y)); c = mix(c, vec3(.74, .34, .46), smoothstep(.62, 1.08, s.y)*.75); // dusk
  p += .05*vec2(sin(p.y*.7 + P*.3), cos(p.x*.6 - P*.26));
  for (int i = 0; i < 7; i++) {
    float f = float(i); vec3 a = i == 0 ? vec3(-3.2, 1.7, 1.5) : i == 1 ? vec3(6.8, .9, 1.7) : i == 2 ? vec3(3.6, -3.4, 1.8) : i == 3 ? vec3(-3.6, -4.6, 1.7) : i == 4 ? vec3(-.1, -4.0, 2.0) : i == 5 ? vec3(-2.5, -1.5, 1.75) : vec3(.1, .05, 2.25);
    if (i == 2) a = vec3(4.1, -.9, 2.3); if (i == 3 && R.x > R.y) a = vec3(6.5, -2.9, 1.8); a.xy += .10*vec2(sin(P*.21 + f*2.), cos(P*.17 + f*3.)); float breath = 1. + .025*sin(P*.5 + f*1.7); vec2 q = (p - a.xy)/a.z/breath; float r = length(q); if (r > 1.6) continue;
    float far = i < 4 && i != 2 ? .10 : i < 5 ? .035 : .012;
    c *= 1. - .55*smoothstep(1.35, .80, length(q + vec2(-.10, .16)));
    vec4 g = glory(q, 1., far, petal(mod(f, 4.)), heart(mod(f, 4.)), f*1.3 + .05*sin(P*.16 + f)); g.rgb *= far > .05 ? .62 : 1.; c = mix(c, g.rgb, g.a);
  }
  vec2 z = p*.7 + vec2(P*.03, 0.); float mist = noise(z) * noise(z*1.7 + 4.); c = mix(c, vec3(.46, .34, .74), mist*.35);  // the lids are heavy: a veil over it
  return vec4(day(c), .98);
}
vec4 blade(vec2 q, float size, float seed) { // a heart-shaped leaf, its tip down
  q /= size; q.y += .15; float w = abs(q.x), t = clamp((.62 - q.y)/1.55, 0., 1.), wide = .80*sqrt(t)*pow(max(1. - t, 0.), .85)*1.5, cleft = .42 - .9*w, d = max(w - wide, q.y - cleft*step(w, .5) - .25), on = ink(d, 1.6/(U*size)); if (on <= 0.) return vec4(0.);
  float rib = fract((t*4.2 - w*1.6)), vein = smoothstep(.10, .0, abs(rib - .5) - .01)*.7 + smoothstep(.035, .0, w);
  vec3 c = dim(mix(vec3(.05, .34, .36), vec3(.20, .46, .30), seed), .35 + .5*smoothstep(-.6, .6, q.y - q.x) + .15*rib) + vec3(.35, .75, .62)*vein*.28; return vec4(c, on);
}
vec4 mid(vec2 p) {
  p = rot(-.12)*p + .10*vec2(sin(p.y*.6 + P*.26), cos(p.x*.5 - P*.23)); vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.02, .04, .15), vec3(.13, .06, .30), s.y);
  // tendrils that climb and curl behind the flowers
  for (int i = 0; i < 2; i++) {
    float f = float(i), gap = 2.3, x = p.x + f*1.15 + .5*sin(p.y*.9 + f*2. + P*.12), id = floor(x/gap), u = x - (id + .5)*gap, d = abs(u) - .035; vec3 g = mix(vec3(.10, .42, .34), vec3(.36, .30, .62), f);
    c = mix(c, g*(.7 + .5*smoothstep(.04, -.04, u)), ink(d, 1.2/U)); float side = mod(id + f, 2.)*2. - 1.; vec2 z = vec2(u*side - .42, mod(p.y + id*1.3 + f, 2.6) - 1.3); float r = length(z), v = atan(z.y, z.x)/TAU, turns = r*5.2 - v + P*.05*0., sp = abs(fract(turns) - .5)/5.2; 
    c = mix(c, g*1.25, smoothstep(.030, .012, sp)*smoothstep(.44, .40, r)*.9);
  }
  float g = 1.72; vec2 e = vec2(p.x + .5*g*mod(floor(p.y/g), 2.)*0., p.y), base = floor(e/g);
  for (int k = 0; k < 2; k++) for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { // first the leaves, then the flowers over them
    vec2 id = floor(e/g - .5) + vec2(float(i), float(j)), h = vec2(hash(id + 3.1), hash(id*1.3 + 17.)), at = (id + .5 + (h - .5)*.42)*g, q = p - at; float me = hash(id + 41.);
    if (k == 0) { vec4 l = blade(rot((me - .5)*1.6 + .05*sin(P*.4 + me*9.))*(q + vec2((me - .5)*1.0, .52)), .80 + .2*h.x, me); c = mix(c, l.rgb, l.a); }
    else {
      float t = P*.19 + me*TAU, open = smoothstep(-.72, .62, sin(t)), size = .92 + .24*h.y; if (length(q) > size*1.5) continue;            // they unwind, stand open for a while and wind up again
      float reach = size*mix(.30, 1., open); c *= 1. - .60*smoothstep(1.45, .75, length(q + vec2(-.08, .13))/reach);
      float kind = floor(h.x*3.99); vec4 b = glory(q/size, open, .004, petal(kind), heart(kind), me*6. + t*.12); c = mix(c, b.rgb, b.a);
    }
  }
  return vec4(day(c), 1.);
}
vec4 high(vec2 p) {
  // cold: the flowers are shut and wound up tight, the vines pull themselves tighter round them, and all that is left of the light are pale edges
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.006, .014, .055), vec3(.03, .07, .20), .5 + .5*sin(p.y*.45 + p.x*.35 + P*.12)); c += vec3(.03, .05, .13)*exp(-dot(p, p)*.18);
  for (int k = 0; k < 3; k++) { // three rows, one behind the other
    float f = float(k), sc = k == 0 ? .50 : k == 1 ? .74 : 1.12, haze = k == 0 ? .30 : k == 1 ? .58 : 1., gx = 1.42*sc, gy = 3.7*sc; vec2 z = p + vec2(f*.83 + .10*sin(p.y*.5 + P*.16 + f*2.), f*1.3); z = rot((f - 1.)*.10)*z;
    float col = floor(z.x/gx), me = hash(vec2(col, f + 3.)), y0 = z.y/gy + me*5. + mod(col, 2.)*.5, row = floor(y0), h1 = hash(vec2(col + 7., row + f*9.)), grip = .5 + .5*sin(P*.62 + me*9.);
    vec2 q = vec2(z.x - (col + .5 + .20*(me - .5))*gx, (fract(y0) - .5)*gy)/sc; float yy = z.y/sc; q.x += .05*sin(yy*2. + P*.3 + me*8.);
    float t = clamp((q.y + 1.52)/3.04, 0., 1.), body = .47*pow(max(sin(3.14159*pow(max(t, 0.), .74)), 0.), .72)*(.92 + .16*h1), way = h1 > .5 ? 1. : -1.;
    // the vine is a screw line round the flower; where it passes in front it cuts in
    float pitch = .57, th = yy*TAU/pitch*.5 + grip*2.6 + me*20., W = body + .075, sn = sin(th), cs = cos(th), xv = W*sn, dv = (q.x - xv)/sqrt(1. + sq(W*cs*TAU/pitch*.5)), vw = .062 + .010*grip;
    float near = smoothstep(0., .45, cs), cut = smoothstep(.20, .02, abs(dv))*near*(.030 + .045*grip), bw = max(body - cut, .015), d = abs(q.x) - bw, px = 1.3/(U*sc), on = ink(d*.92, px)*smoothstep(.018, .055, body);
    c *= 1. - .55*smoothstep(.34, -.05, abs(q.x - .08) - bw)*haze;
    if (cs < 0.) { float o = ink(abs(dv) - vw, px); c = mix(c, vec3(.03, .07, .17)*haze, o); }                               // the part of the vine that runs behind
    if (on > 0.) {
      float n = clamp(q.x/bw, -1., 1.), hh = sqrt(max(1. - n*n, 0.)), a = asin(n), pleat = t*3.3 - a*.42*way + h1*7. + grip*.14, w = fract(pleat), edge = smoothstep(.86, .985, w)*smoothstep(1., .99, w), lit = clamp(.55*hh - .60*n + .06, 0., 1.);
      vec3 deep = mix(vec3(.030, .030, .16), vec3(.05, .02, .15), h1), k_ = mix(vec3(.15, .20, .62), vec3(.30, .16, .60), h1), e = mix(deep, k_, lit*(.35 + .75*w)); e *= .55 + .45*smoothstep(0., .25, w);
      e += vec3(.72, .86, 1.)*edge*(.30 + .75*lit) + vec3(.50, .70, 1.)*pow(max(1. - hh, 0.), 3.)*(n < 0. ? .55 : .16); e *= .62 + .38*smoothstep(0., .5, t);
      e *= 1. - .62*smoothstep(.17, .05, abs(dv - .02))*near; c = mix(c, e*haze + vec3(.02, .04, .11)*(1. - haze), on);
    }
    if (cs >= 0.) { float o = ink(abs(dv) - vw, px); if (o > 0.) { float m = -clamp(dv/vw, -1., 1.), hh = sqrt(max(1. - m*m, 0.)), side = clamp(.50*hh + .50*m + .22*-sn + .1, 0., 1.); vec3 e = mix(vec3(.02, .06, .13), vec3(.12, .40, .52), side) + vec3(.75, .95, 1.)*pow(max(side, 0.), 5.)*.75; c = mix(c, mix(vec3(.03, .07, .17)*haze, e*haze + vec3(.02, .04, .11)*(1. - haze), near), o); } }
    if (k < 2) { vec2 m = p*vec2(.45, .7) + vec2(P*.06*(f + 1.), 3. + f*5.); c = mix(c, vec3(.07, .13, .32), .55*noise(m)*noise(m*2.1 + 3.)*1.4); }  // a cold breath between the rows
  }
  vec2 e = abs(s - .5)*2.; c *= .86 - .35*smoothstep(.6, 1.4, length(e*e));
  return vec4(day(c), 1.);
}
` };
