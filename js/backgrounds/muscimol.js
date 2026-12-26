/* Muscimol, from the fly agaric. Low: one large red cap with white flecks swells and sinks slowly in a dusky wood. Medium: caps far too big
   stand next to caps far too small and change sizes with them. High: the same caps again and again in a dim spiral, a dream that starts over.
   Sources: the guide's text for each dose (things look far too big or too small, acts repeat, deep delirium, then sleep) and its look;
   Lukasik-Glebocka 2011 (PubMed 22010435): hallucinations, restlessness and a slowed-down nervous system in people treated for poisoning.
   That sizes and repeats are shown with the mushroom itself is a choice of this guide */
LOOKS.muscimol = { lift: 0.40, code: `
// The cap: half a ball, seen from a little above (tilt). q is the place, with the middle of the rim at 0 and the radius 1. Gives colour and cover
vec4 cap(vec2 q, float tilt, float px, float seed, vec3 red, vec3 rim, vec3 fleck) {
  float r = length(q); if (r > 1.02) return vec4(0.);
  float z = sqrt(max(1. - r*r, 0.)), s = sin(tilt), c = cos(tilt), h = q.y*c + z*s, on = ink(r - 1., px)*smoothstep(-px*.6, px*.6, h); // h: height over the rim
  if (on <= 0.) return vec4(0.);
  vec2 u = vec2(q.x, z*c - q.y*s)/(1. + max(h, 0.)); float far = length(u);                                   // the cap laid flat, its top in the middle
  vec3 lamp = normalize(vec3(.45, .70, .55)), n = vec3(q, z); float lit = clamp(dot(n, lamp), 0., 1.), e = px*1.1/(.25 + z)*1.6;
  vec3 k = mix(red*.22, red, smoothstep(.0, .75, lit)); k = mix(k, rim, smoothstep(.76, 1., far)*(.20 + .55*lit));
  k *= 1. - .12*smoothstep(.80, .98, far)*(.5 + .5*sin(atan(u.x, u.y)*70.))*smoothstep(.030, .004, px);        // fine furrows at the rim

  vec2 g = u*3.3 + seed*3.7 + .5, id = floor(g), f = g - id;
  for (int j = -1; j < 1; j++) for (int i = -1; i < 1; i++) { // the flecks, each a small raised crumb with its shadow
    vec2 b = vec2(float(i), float(j)) + step(.5, f), me = id + b; float w = hash(me + seed*13.), a = hash(me + 7. + seed);
    vec2 d = b + .5 + .46*(vec2(a, hash(me + 19.)) - .5) - f; float big = .17 + .17*w, flat_ = max(1. - 1.*smoothstep(.70, 1., length((me + .5 - seed*3.7 - .5)/3.3)), .0);
    if (flat_ <= 0. || w < .12) continue;
    float v = atan(d.y, d.x), edge = big*flat_*(1. + .10*sin(v*2. + a*40.) + .06*sin(v*3. + w*50.) + .025*sin(v*5. + a*90.)), o = length(d) - edge, sh = length(d + vec2(-.05, .10)) - edge;
    k *= 1. - .62*smoothstep(.11, -.06, sh);
    vec2 up_ = -d/edge; float dome = sqrt(clamp(1. - dot(up_, up_)*.86, 0., 1.)), sun = clamp(.34 + .50*dome + .46*dot(up_, vec2(.42, .80)), 0., 1.15); // a raised wart: bright above, shaded below
    vec3 crumb = fleck*mix(mix(vec3(.16, .10, .15), vec3(.60, .50, .54), L), vec3(1.06), sun*sun)*(.46 + .60*lit);
    k = mix(k, crumb, ink(o, e*3.3));
  }
  float gloss = clamp(dot(n, normalize(vec3(.30, .62, .72))), 0., 1.); k += vec3(1., .80, .70)*(pow(max(gloss, 0.), 80.)*.95 + pow(max(gloss, 0.), 12.)*.14); // wet and shiny
  return vec4(k, on);
}
vec4 stalk(vec2 q, float px, vec3 pale, vec3 shade) { // below the cap, with a skirt and a thick foot
  if (q.y > .2 || abs(q.x) > .7 || q.y < -2.4) return vec4(0.);
  float w = .19 + .05*smoothstep(-.4, -1.7, q.y) + .15*exp(-sq((q.y + 2.05)*3.4)), x = q.x/w, on = ink(abs(q.x) - w, px)*ink(-2.30 - q.y + .10*x*x, px);
  vec3 k = mix(shade, pale, smoothstep(-1.0, .8, x + .1))*(1. - .55*smoothstep(-.75, .0, q.y)); k *= 1. - mix(.08, .03, L)*(1. - sin(q.x*70.)*smoothstep(.02, .005, px));
  k *= 1. - .22*smoothstep(.5, 1., sin(q.y*16.))*smoothstep(-1.75, -2.0, q.y);
  float y = q.y + .52, ws = mix(.20, .43, smoothstep(.16, -.14, y)), skirt = max(abs(q.x) - ws, abs(y) - .15 + .03*sin(q.x*38.)), so = ink(skirt, px);
  k = mix(k*(1. - .45*smoothstep(.22, .0, skirt)), mix(shade, pale, .55 + .45*smoothstep(-.4, .4, q.x))*(1. - mix(.20, .07, L)*(1. - sin(q.x*46.)*smoothstep(.02, .005, px))), so);
  return vec4(k, max(on, so));
}
vec3 wood(vec2 p, float t, vec3 a, vec3 b, vec3 glow) { // dusk between trees, out of focus
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(a, b, smoothstep(-.05, 1., s.y));
  c += glow*exp(-dot(p, p)*.10)*.55;
  float w = R.x/U, x = s.x*w, tree = smoothstep(.40, 1., noise(vec2(x*1.1 + .1*sin(s.y*3.), 4.)))*.7 + smoothstep(.45, 1., noise(vec2(x*2.3, 9.)))*.4;
  c = mix(c, a*.8, tree*smoothstep(.25, .6, s.y)*.75);
  for (int i = 0; i < 2; i++) { // spores that drift
    float f = float(i); vec2 z = p*(.9 + .7*f) + vec2(.4*sin(t*.15 + p.y*.6 + f), 0.); z.y -= mod(t*(.10 + .05*f), 83.); vec2 id = floor(z); id.y = mod(id.y, 83.); float h = hash(id + f*17.);
    float o = length(fract(z) - .5 - .5*(vec2(h, hash(id + 3.)) - .5)), r = .05 + .09*h;
    c += glow*smoothstep(r, r*.55, o)*step(.55, h)*(.28 + .16*sin(t*.7 + h*50.));
  }
  return c;
}
vec4 low(vec2 p) {
  float wide = step(R.y, R.x), px = 1.2/U, breath = sin(P*.55);
  vec3 c = wood(p, P, mix(vec3(.02, .09, .10), vec3(.70, .86, .80), L), mix(vec3(.05, .16, .22), vec3(.86, .94, .92), L), mix(vec3(.95, .62, .30), vec3(1., .84, .60), L));
  vec3 red = mix(K, vec3(.94, .08, .11), .75), rim = vec3(1., .42, .10), pale = vec3(1., .95, .84), shade = mix(vec3(.42, .32, .34), vec3(.80, .68, .66), L);
  for (int i = 0; i < 3; i++) { // two small ones further back, and the large one that breathes
    float f = float(i), big = i == 0 ? .82 : i == 1 ? .62 : 2.45, b = i == 2 ? breath : sin(P*.55 - 1.2 - f); big *= 1. + (i == 2 ? .13 : .09)*b;
    vec2 q = p - (i == 0 ? vec2(.0, -2.1) : i == 1 ? vec2(-3.0, -1.0) : vec2(-1.45, -4.1)) - wide*vec2(i == 0 ? 6.2 : i == 1 ? 1.6 : 5.2, i == 0 ? .8 : i == 1 ? -.6 : 1.3);
    q /= big; q = rot(.05*sin(P*.37 + f*2.))*q; vec2 z = vec2(q.x, q.y*(1.22 - .10*b)); float e = px/big;
    vec4 s = stalk(q*vec2(1., 1.), e, pale, shade), k = cap(z, .50 + .06*b, e, f + 1., red, rim, pale);
    c *= 1. - .40*exp(-max(length(z) - 1., 0.)*4.)*smoothstep(1.4, -.4, z.y)*(1. - .7*L);
    c = mix(c, s.rgb*(i == 2 ? 1. : .8), s.a); c = mix(c, k.rgb*(i == 2 ? 1. : .82), k.a);
  }
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float w = R.x/U, up = R.y/U, px = 1.2/U, more = clamp(min(w/4.1, up/6.2), 1., 1.7);
  vec2 q = vec2((s.x - .5)*w, (s.y - .5)*up);
  float tip = .05*sin(P*.31); q = rot(tip)*q;
  vec3 c = wood(p, P, mix(vec3(.10, .05, .17), vec3(.94, .82, .90), L), mix(vec3(.05, .22, .26), vec3(.80, .95, .92), L), mix(vec3(1., .46, .36), vec3(1., .78, .62), L));
  vec3 red = mix(K, vec3(.98, .08, .12), .75), rim = vec3(1., .46, .10), pale = vec3(1., .94, .82), shade = mix(vec3(.40, .28, .44), vec3(.80, .68, .78), L);
  vec3 air = mix(mix(vec3(.10, .05, .17), vec3(.94, .82, .90), L), mix(vec3(.05, .22, .26), vec3(.80, .95, .92), L), s.y); // the haze in front of the ones behind
  for (int i = 0; i < 7; i++) { // from the back to the front
    float f = float(i), h = rand(f*3.3 + 1.), swell = sin(P*.145 + f*2.45), big = more*.62*exp(1.05*swell);
    float foot = up*(.18 - .105*f), x = w*(fract(f*.382 + .12) - .5)*1.05 + .30*sin(P*.13 + f*1.9);
    vec2 z = (q - vec2(x, foot))/big; z = rot(.10*sin(P*.27 + f*2.)*(1. - .5*swell))*z; z.y -= 2.28;
    if (abs(z.x) > 1.6 || z.y > 1.6 || z.y < -2.45) continue;
    float e = px/big; vec4 a = stalk(z, e, pale, shade), k = cap(z*vec2(1., 1.25), .34 + .10*sin(P*.23 + f), e, f + 2., mix(red, vec3(1., .24, .08), .35*h), rim, pale);
    c *= 1. - .30*exp(-max(length(z) - .95, 0.)*7.)*smoothstep(1.6, 1.2, length(z))*(1. - .6*L);
    float back = .62 + .38*f/6.; c = mix(c, mix(air, a.rgb, back*.6 + .4), a.a); c = mix(c, mix(air, k.rgb, back*.5 + .5), k.a);
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 q = p + (R.x > R.y ? vec2(-3.2, .6) : vec2(1.45, 1.9)); q += .18*vec2(sin(P*.23), cos(P*.19));
  float r = max(length(q), .03), v = atan(q.y, q.x), l = log(r) + .10*sin(P*.31) + mod(P*.072, TAU*34.); // the spiral runs inward and never arrives
  vec2 m = vec2(5.*v - 4.*l, 4.*v + 5.*l)/TAU, id = floor(m), f = fract(m) - .5;
  float size = r*TAU/6.4, px = 1.2/(U*size), far = smoothstep(.25, 2.4, r), one = mod(5.*id.y - 4.*id.x, 1394.);           // its number along the spiral
  vec3 dark = mix(vec3(.020, .024, .045), vec3(.70, .70, .78), L), c = mix(dark, mix(vec3(.05, .10, .10), vec3(.76, .82, .80), L), .5 + .5*sin(v*2. + l*3.));
  float turn = 2.246 + .16*sin(P*.4 + one*.7); vec2 z = rot(-turn)*f*2.15; z = vec2(z.x, z.y);
  float again = sin(l*1.3 - P*.42), wake = smoothstep(-.9, .5, again);                      // a wave of falling asleep and starting over
  float grow = .84 + .16*wake; z = (z - vec2(0., .16))/grow; float e = px*2.15/grow;
  vec3 red = mix(mix(K, vec3(.60, .05, .10), .6), mix(K, vec3(.88, .60, .62), .75), L), rim = vec3(.72, .34, .20), pale = mix(vec3(.72, .72, .66), vec3(.96), L), shade = mix(vec3(.16, .14, .24), vec3(.70, .68, .78), L);
  vec4 a = stalk(z*vec2(1.3, 1.9), e*1.6, pale*.8, shade), k = cap(z*vec2(1.06, 1.36) , .42, e, 3., red, rim, pale);
  c *= 1. - .4*exp(-max(length(z) - .9, 0.)*6.)*(1. - .6*L)*smoothstep(0., .16, .5 - max(abs(f.x), abs(f.y))); // the shadow ends before the next one begins
  c = mix(c, a.rgb, a.a); c = mix(c, k.rgb, k.a);
  c = mix(dark, c, (.74 + .30*wake)*(.62 + .38*far)*mix(1., 1.15, L));
  return vec4(c, 1.);
}` };
