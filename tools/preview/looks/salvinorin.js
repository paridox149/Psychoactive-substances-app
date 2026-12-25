/* Salvinorin A. Low: stripes tilt and are all pulled to one side, since the world tilts, folds or pulls to one side rather than filling with
   colour. Medium: the world opens like a zipper, and behind it lies another one: being dropped into another scene. High: everything is a
   part of one great turning wheel of ribbons: total replacement of reality.
   Sources: the guide's text for each dose; Johnson 2011 (doi 10.1016/j.drugalcdep.2010.11.005), 4 people, up to 21 micrograms per kilogram:
   changed orientation in space, pressure on the body, cartoon-like imagery; MacLean 2013 (doi 10.1007/s00213-012-2912-9): unlike other
   drugs, strongest after two minutes. The zipper and the wheel come from accounts of users that are widely told; no study counts them */
LOOKS.salvinorin = { lift: 0.45, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .20), pow(t, .75)) : c;
}
vec3 pal(float n) { // flat colours, as in an old cartoon
  n = mod(n, 5.);
  return n < 1. ? mix(K, vec3(.50, .22, .98), .5) : n < 2. ? vec3(1., .70, .12) : n < 3. ? vec3(.24, .60, .30) : n < 4. ? vec3(1., .34, .56) : vec3(.74, .72, 1.);
}
vec3 band(float n, float w, float lit) { // one stripe: a ribbon with a round back, lit from one side, its neighbour's shadow on it
  float f = fract(n), k = floor(n); vec3 c = pal(k);
  c *= .34 + .62*sin(f*3.14159)*(.75 + .35*lit) + .22*smoothstep(.55, .1, f);
  c += vec3(1., .96, .90)*.30*smoothstep(.10, .0, abs(f - .24))*(.4 + .6*lit);
  c *= .30 + .70*smoothstep(0., .16, f);
  return c*mix(.55, 1., smoothstep(0., w, min(f, 1. - f)));
}
vec4 low(vec2 p) {
  float right = (R.x - C.x)/U, pull = .5 + .5*sin(P*.55), heave = pull*pull*(3. - 2.*pull);
  vec2 s = vec2(right + .75, -1.1 + 1.0*sin(P*.17)), o = p - s; float r = length(o), v = atan(o.y, -o.x);
  p += .10*vec2(sin(p.y*1.4 + P*.5), sin(p.x*1.2 - P*.4));
  // still stripes that hang down, and a place at the side that draws them all in
  float n = p.x*(.95 + .10*heave) + p.y*(.16 + .34*heave) + v*(1.15 + 1.05*heave) - P*.10, w = fwidth(n)*1.4;
  float along = r + .9*v, fold = .5 + .5*sin(along*2.3 + n*.8 + P*.9);      // creases that run towards it
  vec3 c = band(n, w, .25 + .75*fold)*(.70 + .42*fold);
  c *= mix(1., .28, exp(-r*.85));                                 // it gets dark where they vanish
  return vec4(day(c*.95, vec3(.46, .38, .74)), .96);
}
vec3 world(float id, vec2 q, float px) { // one world is as flat and as real as the next
  float a = rand(id)*3.1 + .1*sin(P*.2 + id), kind = mod(id, 4.); q = rot(a)*q;
  vec3 A = pal(id*2. + 1.), B = pal(id*2. + 3.), D = pal(id*2.);
  if (kind < .5) { float n = q.x*1.15 + .16*sin(q.y*1.6 + P*.5) - P*.08; return band(mod(floor(n), 2.)*2. + id*2. + 1. + fract(n), px*2., .7); }
  if (kind < 1.5) { vec2 g = q*.95 + vec2(P*.05, 0.), k = floor(g), f = fract(g) - .5; float d = box(f, vec2(.44), .10), odd = mod(k.x + k.y, 2.);
    return mix(A*.16, mix(A, B, odd)*(.62 + .5*(f.y - f.x*.5) + .30*smoothstep(-.09, -.02, d)*step(0., f.y - f.x)), ink(d, px)); }
  if (kind < 2.5) { // the leaves of the plant, in rows
    float y = q.y*.80 - P*.05, k = floor(y); vec2 g = vec2(fract(q.x*1.05 + mod(k, 2.)*.5) - .5, fract(y) - .5)*vec2(.952, 1.25); float t = clamp(g.y/1.16 + .5, 0., 1.), wide = .40*pow(sin(3.14159*pow(t, .8)), .8), d = (abs(g.x) - wide)*.8;
    float vein = min(abs(g.x)*1.4, abs(fract((g.y - abs(g.x)*.75)*5.5) - .5)/5.5 + .012), half_ = step(0., g.x);
    vec3 m = mix(vec3(.16, .48, .22), vec3(.34, .70, .28), .5 + .5*sin(id + k))*(.62 + .36*half_ + .25*t); m += vec3(.60, .85, .45)*.45*smoothstep(.022 + px, .006, vein);
    return mix(D*.34*(1. - .5*smoothstep(.14, -.02, d)), m, ink(d, px)); }
  float n = q.y*1.25 + abs(fract(q.x*.55 + .5) - .5)*1.5 - P*.08, side = step(.5, fract(q.x*.55 + .5)); return band(n + id, px*2., .5)*mix(.72, 1.1, side); // folded paper
}
vec4 mid(vec2 p) {
  vec2 e = (gl_FragCoord.xy - R*.5)/U, b = R/U*.5; float T = P*.072, base = floor(T), part = T - base, dusk = 1., px = 1.2/U; vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) {                                 // the world in front is nearly gone, the one behind it opens, and so on
    float g = part + 2. - float(i), id = mod(base + float(i), 60.), a = id*2.4 + .5; vec2 u = vec2(cos(a), sin(a)), q = vec2(e.x*u.y - e.y*u.x, dot(e, u)); // q.y runs along the zipper
    float H = abs(u.x)*b.x + abs(u.y)*b.y; q.x += .22*sin(q.y*.7 + id) + .5*b.x*(rand(id + 9.) - .5);
    float tip = H + .6 - (2.*H + .6)*g*.80, d = q.y - tip, open = g < 0. ? 0. : (.16 + .22*g + .45*g*g)*max(d, 0.)*smoothstep(0., 1.2, d + .3);
    float x = abs(q.x) - open, side = sign(q.x);
    if (x < -.10 && d > .0) { dusk *= 1. - .70*exp((x + .10)*(3.2 - .8*min(g, 2.))); continue; }    // open: the next world shows, in the shadow of this one
    vec2 at = vec2(q.x - side*open, q.y); float curl = open > .001 ? exp(-max(x, 0.)*2.6)*smoothstep(0., .5, open) : 0.;
    vec3 m = world(id, at*(1. + .16*curl), px); m *= 1. - .55*curl*smoothstep(.0, .55, x) + .35*curl*side*-.6; m = mix(m, m*.4 + vec3(1., .95, .86)*.30, curl*smoothstep(.30, .05, x)*.6);
    if (g > -.02 && x < .5) { // the zipper itself
      float tape = ink(x - .13, px), y = q.y/.17, tooth = abs(fract(y + side*.25) - .5), metal = ink(max(abs(x + .02) - .085, (tooth - .29)*.17), px*.8);
      m = mix(m*(1. - .5*smoothstep(.30, .12, x)), pal(id*2.)*.42*(.8 + .3*step(.5, fract(q.y*9.))), tape);
      m = mix(m, mix(vec3(.62, .50, .30), vec3(.95, .82, .58), .5 + .5*side*sin(fract(y)*TAU))*(.50 + .4*smoothstep(-.10, .06, x)), metal);
      vec2 z = vec2(q.x, d + .06); float s = min(box(z, vec2(.17 + .10*smoothstep(-.2, .2, z.y), .20), .08), box(z + vec2(.10*sin(P*2.), .42), vec2(.075, .24), .07)), hole = box(z + vec2(.10*sin(P*2.), .54), vec2(.03, .07), .03);
      m *= 1. - .5*smoothstep(.16, -.05, s); m = mix(m, vec3(1., .86, .52)*(.55 + .55*smoothstep(-.10, .0, s)*step(0., z.y*.6 - z.x) + .25*sin(z.x*12. + 1.)), ink(max(s, -hole), px));
    } else if (x < 0.) { dusk *= .8; continue; }
    c = m*dusk; break;
  }
  return vec4(day(c*.95, vec3(.44, .38, .72)), 1.);
}
vec4 high(vec2 p) {
  vec2 o = (gl_FragCoord.xy - vec2(-.24, .34)*R)/U; o = rot(.35)*o; o.y *= 1.12; o = rot(-.35)*o; float px = 1.2/U; vec3 c = vec3(.05, .02, .12);
  float r = length(o), v = atan(o.y, o.x)/TAU, a = 0.; vec3 sum = vec3(0.); float dusk = 1.;
  for (int w = 0; w < 2; w++) {                                 // one wheel in front, one behind it
    float back = float(w), S = 1.30 + .35*back, y = r/S + .35*back, k = floor(y), m = (fract(y) - .5)*S, turns = floor((k + .5)*S*.82) + 1.;
    float phase = (v*turns - P*(.032 - .010*back)*turns*3.2/(k + 2.2))*TAU + k*2.3, best = -9., shade_ = 9.; vec3 t = vec3(0.);
    for (int j = 0; j < 2; j++) {                               // in each ring two ribbons are twisted round each other
      float h = phase + float(j)*1.5708, half_ = S*.56*cos(h), x = m/(abs(half_) + 1e-3)*sign(half_), z = x*sin(h), d = abs(m) - abs(half_);
      shade_ = min(shade_, d);
      if (d > 0. || z < best) continue;
      best = z; float n = (x*.5 + .5)*3., f = fract(n), face = cos(h) > 0. ? 0. : 2., w_ = 3.*px/(abs(half_) + .02);
      float lit = .5 + .5*sin(h*1. + .9);
      t = pal(floor(n) + face + k + float(j)*3. + back*2.)*(.30 + .78*lit*lit + .16*z);
      t *= .55 + .45*smoothstep(0., w_ + .03, min(f, 1. - f)); t += vec3(1., .95, .88)*smoothstep(.93, 1., abs(x))*(.18 + .40*lit);
      t *= smoothstep(0., px*1.5, -d)*.4 + .6;
    }
    if (best > -8.) { sum += t*dusk*(1. - .55*back)*(1. - a); a = 1.; break; }
    dusk *= 1. - .75*exp(-max(shade_, 0.)*5.);
  }
  c = mix(c*dusk, sum, a);
  c *= .55 + .45*smoothstep(13., 6., r);
  return vec4(day(c, vec3(.42, .34, .70)), 1.);
}` };
