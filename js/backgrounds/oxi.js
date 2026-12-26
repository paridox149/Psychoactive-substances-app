/* Oxi. Low: rust blooms in patches on brushed steel, and a film of oil in rainbow colours creeps over it. Medium: with every rush the rust eats
   another step into the metal, one thick crust below the other, and the bright steel shrinks. High: one sheet of black, pitted metal; with every
   rush its holes grow, the light behind it shines through, and flakes break off.
   Sources: the guide's text for each dose (a rush like crack, and harsher; binges in which each round takes more; fast physical decline). The rust
   is a picture for the decline and comes from the sound of the name; that it looks like this is a choice of this guide */
LOOKS.oxi = { lift: 0.40, code: `
vec2 stage(vec2 p) { return (gl_FragCoord.xy - .5*R)/U; }
vec3 film(float t) { return .5 + .5*cos(TAU*(t*vec3(1., 1.22, 1.50) + vec3(.0, .10, .28))); } // the colours of a thin film, thicker with t
float rough(vec2 p) { return noise(p)*.58 + noise(rot(.8)*p*2.3 + 5.)*.28 + noise(rot(2.1)*p*5.1 + 2.)*.14; }
vec3 rust(float n, float fine) { // n: from the dark ground to the bright bloom
  vec3 c = mix(mix(vec3(.13, .045, .035), vec3(.66, .44, .42), L), mix(vec3(.55, .17, .065), vec3(.93, .56, .38), L), smoothstep(.10, .48, n));
  c = mix(c, mix(vec3(1.12, .41, .10), vec3(1., .72, .42), L), smoothstep(.46, .80, n));
  return c*(.72 + .56*fine);
}
vec3 steel(vec2 q, float lean) { // brushed: fine lines along x, and a broad light that lies across them
  float l = noise(vec2(q.x*.9, q.y*21.))*.55 + noise(vec2(q.x*2.1 + 7., q.y*43.))*.45, b = .5 + .5*sin(q.x*.55 + q.y*.35 + lean + .5*l);
  return mix(mix(vec3(.085, .115, .17), vec3(.62, .70, .80), L), mix(vec3(.66, .76, .90), vec3(.96, .98, 1.), L), b*b*.75 + .25*b)*(.80 + .36*l);
}
vec4 low(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; mat2 lay = rot(-.42); vec2 m = lay*q;
  vec3 c = steel(m, P*.16);
  float seam = abs(m.y + .9) , px = 1./U; c *= 1. - .75*smoothstep(3.*px, 1.*px, seam); c += .22*smoothstep(3.*px, 1.*px, abs(m.y + .9 - 4.*px))*(1. - L);
  // patches of rust, each blooming from its own place
  float n = rough(q*1.7 + 3.), f1 = noise(rot(.45)*q*16.), f2 = noise(rot(1.25)*q*19. + 9.), fine = f1*.32 + f2*.32 + noise(rot(.8)*q*37.)*.36, eat = -9.;
  for (int i = 0; i < 8; i++) {
    float f = float(i), age = P/34. + f*.618, k = floor(age); age -= k; float me = rand(f*3.7 + mod(k, 97.)*5.), you = rand(f*9.1 + mod(k, 97.)*3. + 20.);
    vec2 at = vec2(fract(f*.382 + me*.25)*2. - 1., fract(f*.236 + you*.3)*2. - 1.)*H*1.02;
    float big = (.34 + .92*you)*(1. - (1. - age)*(1. - age)*(1. - age))*smoothstep(1., .82, age) - 1.05*(1. - smoothstep(0., .1, age)*smoothstep(1., .86, age));
    eat = max(eat, big - length(q - at));
  }
  eat += (n - .5)*1.5 + (fine - .5)*.12;
  float on = smoothstep(-.03, .05, eat), deep = clamp(eat*1.5, 0., 1.);
  c = mix(c, mix(vec3(.62, .40, .20), vec3(1., .90, .74), L), smoothstep(-.42, 0., eat)*.55);                          // the stain runs ahead of the rust
  vec2 g = vec2(rough(q*1.7 + 3. + vec2(.07, 0.)) - n, rough(q*1.7 + 3. + vec2(0., .07)) - n)*6. + .35*(vec2(f1, f2) - .5); // crusts and blisters, lit from above
  float lit = clamp(dot(g, vec2(.55, -.83))*1.5, -1., 1.);
  c = mix(c, rust(.70 - .20*deep + (n - .5)*2.0 + (fine - .5)*.55, fine)*(.88 + lit*mix(.75, .22, L)), on);
  // the film of oil: it creeps downhill and is thicker in some places
  vec2 o = m*.62 + vec2(P*.035, 0.); o += .55*vec2(noise(o*1.1 + P*.05), noise(o*1.1 + 8. - P*.04)); float t = noise(o*1.5 + 2.)*.62 + noise(o*3.1 + vec2(4., P*.06))*.26 + noise(o*6.3)*.12;
  float lie = noise(o*.85 + 30.) + .22*(t - .5), pool = smoothstep(.47, .60, lie), rim = smoothstep(.475, .50, lie)*smoothstep(.56, .51, lie);
  pool *= 1. - .78*on; // rust soaks it up
  vec3 f = film(t*2.1 + .4*pool), pale = mix(vec3(dot(f, vec3(.33))), f, .66); float shine = .5 + .5*sin(m.x*.8 + m.y*1.1 + P*.22 + t*5.);
  if (L < .5) c = mix(c, c*(.30 + 1.05*pale) + pale*pale*vec3(.62, .58, .78)*(.16 + .42*shine), pool) + vec3(.7, .85, 1.)*rim*.26;
  else c = mix(c, c*mix(vec3(1.), .55 + .55*pale, .9), pool) + rim*.10;
  return vec4(c, 1.);
}
// How far the rust has come at time t: it creeps, and every five seconds it leaps
float eaten(float t) { float k = floor(t/5.), f = t/5. - k; return k + .22*f + .78*smoothstep(0., .16, f); }
vec4 mid(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float v = .17, age = (H.y*1.12 - q.y)/v; vec2 m = vec2(q.x, q.y - mod(P*v, 400.));
  // new metal comes in from above and is eaten on its way down
  float e = 1.5/U, a = rough(m*.80 + 40.), ax = rough((m + vec2(e, 0.))*.80 + 40.), ay = rough((m + vec2(0., e))*.80 + 40.);
  float f1 = noise(rot(.45)*m*16.), f2 = noise(rot(1.25)*m*19. + 9.), fine = f1*.32 + f2*.32 + noise(rot(.8)*m*37.)*.36, n = rough(m*1.9 + 3.), leap = fract(P/5.);
  float k = (eaten(P) - eaten(P - age))*(5.*v/(2.*H.y))*1.0 - .02, s = k - (1. - a)*1.15 + .27 + (n - .5)*.10 + (fine - .5)*.022;    // how deep it has eaten
  float front = s + 1.8*max(k, 0.)*max(k, 0.);                                                                 // below 0: still metal; no island of it lasts long
  vec2 g = vec2(ax - a, ay - a)/e; float slope = length(g) + .001; g /= slope; slope = max(slope*1.15, .16);
  float down = clamp(.55 + .60*dot(g, normalize(vec2(.45, -.85))), .12, 1.);                                    // the light comes from above: edges that look down throw the longest shadow
  float deep = 0., dark = 0., lip = 0., on = smoothstep(-1./U, 1./U, front/slope);
  for (int i = 0; i < 4; i++) { // four thick crusts, one below the other
    float edge = i == 0 ? 0. : i == 1 ? .17 : i == 2 ? .37 : .60, d = ((i == 0 ? front : s) - edge)/slope; if (i > 0) deep += smoothstep(-1./U, 1./U, d);
    dark = max(dark, smoothstep(.34*down, 0., d)*step(0., d)*(.35 + .55*down)); lip = max(lip, smoothstep(-.17, -.015, d)*smoothstep(2./U, -1./U, d)*(i == 0 ? .0 : 1.));
  }
  vec2 b = vec2(rough(m*1.9 + 3. + vec2(.07, 0.)) - n, rough(m*1.9 + 3. + vec2(0., .07)) - n)*6. + .35*(vec2(f1, f2) - .5); // the grain of the crust, lit from above
  float lit = clamp(dot(b, vec2(.55, -.83))*1.5, -1., 1.), red = smoothstep(.34, .60, noise(m*1.5 + 60.) + .05*deep), brown = smoothstep(.50, .74, noise(m*1.1 + 21.) + .06*deep);
  vec3 c = rust(.72 - .17*deep + (n - .5)*1.7 + (fine - .5)*.55, fine)*(.90 + lit*mix(.75, .34, L));
  float v0 = dot(c, vec3(.3, .55, .15)); c = mix(c, mix(vec3(1.75, .52, .30)*(v0 + .035), c*vec3(1., .80, .76), L), red*.85); c = mix(c, mix(vec3(1.10, .66, .46)*(v0*.75 + .05), c*vec3(.78, .74, .76), L), brown*.8);                                       // rust red between the orange and the brown
  c *= 1. + lip*(.55 - .75*down)*mix(1.2, .5, L); c += mix(vec3(.34, .15, .06), vec3(.05), L)*lip*(1. - down)*.6;     // the broken edge of a crust, bright where it looks up
  c *= 1. - dark*mix(.74, .62, L);
  c += mix(vec3(1.2, .50, .14), vec3(.10, .05, 0.), L)*smoothstep(.09, .0, abs(front/slope - .03))*smoothstep(0., .08, leap)*(1. - smoothstep(.08, .5, leap))*.8; // the edge that is eating glows with each leap
  vec3 metal = steel(rot(-.42)*m, P*.2 + 1.); float near_ = clamp(1. + front*3.4, 0., 1.);
  metal = mix(metal, film(.25 + near_*1.9)*mix(.85, .5, L) + .5*L, near_*near_*.70);                                // the metal takes on colours before it gives way
  return vec4(mix(metal, max(c, vec3(.42, .22, .16)*L), on), 1. + .2*L);
}
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float v = .13, age = (H.y*1.15 - q.y)/v; vec2 m = vec2(q.x, q.y - mod(P*v, 400.));
  float leap = fract(P/5.), fresh = smoothstep(0., .08, leap)*(1. - smoothstep(.08, .5, leap)), now = eaten(P);
  // the light behind the sheet
  vec2 o = p - vec2(-.6, -.9); float haze = fbm(vec2(q.x*.5 + P*.06, q.y*.6 + P*.12)), sun = exp(-dot(o, o)*.075);
  vec3 back = mix(mix(vec3(.50, .15, .05), vec3(1.25, .56, .14), clamp(sun*1.15 + (haze - .5)*.5, 0., 1.)), mix(vec3(1., .66, .46), vec3(1., .86, .60), sun), L)*(.70 + .60*haze);
  // holes that grow as the sheet moves down, by a leap with every rush
  float a = rough(m*1.35 + 70.), h2 = noise(rot(1.)*m*7.3), d = 9.; vec2 g = vec2(0., 1.), cell = m/1.55, id0 = floor(cell);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 id = id0 + vec2(float(i), float(j)); float me = hash(id + 9.), you = fract(me*57.3), it = fract(me*21.7);
    vec2 at = (id + .5 + .52*(vec2(me, you) - .5))*1.55, e = (m - at)*vec2(.85 + .4*it, 1.15 - .3*it); float old = (H.y*1.15 - (at.y + mod(P*v, 400.)))/v;
    float big = min((now - eaten(P - max(old, 0.)))*(5.*v/(2.*H.y)), 1.)*(.33 + .62*it) - .09 + .20*(1. - step(it, .5)), l = length(e), one = l - big;
    if (one < d) { g = e/(l + .001); } d = smin(d, one, .30);
  }
  d += (a - .5)*.95 + (h2 - .5)*.15; g = normalize(g + 2.2*vec2(rough((m + vec2(.05, 0.))*1.35 + 70.) - a, rough((m + vec2(0., .05))*1.35 + 70.) - a)/.05*.5);  // d: how far the edge of the sheet is
  float on = smoothstep(-1./U, 1./U, d), thick = smoothstep(-.085, -.070, d + .055*g.y);
  float fine = noise(rot(1.1)*m*11.)*.5 + noise(rot(.6)*m*25.)*.5, h1 = noise(m*3.1 + 3.);
  vec2 dent = vec2(noise(m*3.1 + vec2(3.06, 3.)) - h1, noise(m*3.1 + vec2(3., 3.06)) - h1)*7. + vec2(noise(rot(1.)*m*7.3 + vec2(.08, 0.)) - h2, noise(rot(1.)*m*7.3 + vec2(0., .08)) - h2)*2.8;
  vec3 N = normalize(vec3(dent - g*.9*smoothstep(.18, 0., d), 1.)); float lit = dot(N, normalize(vec3(-.55, .80, .75))), glint = pow(max(dot(N, normalize(vec3(-.42, .62, 1.05))), 0.), 22.);
  vec3 c = mix(vec3(.040, .042, .058), vec3(.165, .165, .205), fine*.6 + .4*h1)*(.30 + 1.30*max(lit, 0.)) + vec3(.42, .50, .66)*glint*(.25 + .55*fine);
  if (L > .5) c = mix(vec3(.42, .40, .49), vec3(.70, .67, .74), fine*.6 + .4*h1)*(.66 + .50*max(lit, 0.)) + vec3(.22)*glint;
  c = mix(c, rust(.34 + .5*fine + (h2 - .5)*.5, fine)*(.50 + .80*max(lit, 0.)), smoothstep(.36, .04, d + .30*(h2 - .5))*.88);             // rust eats inward from every edge
  c += mix(vec3(1.1, .46, .12), vec3(.16, .06, 0.), L)*exp(-max(d, 0.)*13.)*(.30 + .5*sun + .5*fresh);                                 // the light creeps round the edge
  c += film(d*4. + a*2.)*smoothstep(.24, .06, d)*smoothstep(0., .06, d)*mix(.14, .06, L);
  vec3 side = mix(vec3(.30, .105, .045), vec3(.72, .44, .32), L)*(.5 + .9*fine);                                                       // the broken edge, seen from the side
  vec2 e2 = rot(.5)*m*9. + vec2(0., P*.8); e2 += .55*sin(e2.yx*vec2(1.9, 2.3) + 2.);                                                    // bent, so that the crumbs are not square
  float bits = smoothstep(.60, .64, (noise(e2)*.6 + .4*noise(rot(1.3)*m*17. + 4.)) + .35*(1. + d*4.5))*smoothstep(-.34, -.10, d);           // crumbs that come loose along it
  c = mix(mix(back, side, max(thick, bits*.95)), c, on);
  for (int i = 0; i < 2; i++) { // flakes break off and fall
    float z = .95 + .75*float(i); vec2 w = vec2(q.x + .10*sin(q.y*2. + z), q.y + P*(.62 - .2*float(i)))*z, id = floor(w); float me = hash(id + z*7.), you = fract(me*47.);
    vec2 u = rot(me*6.3 + P*(me - .5)*1.8)*(fract(w) - .5 - .45*(vec2(me, you) - .5)); float flip = sin(P*(.5 + you) + me*9.); u.y *= 1. + 1.6*abs(flip);
    float sh = max(max(u.x*.9 + u.y*.5, -u.x*.7 + u.y*.8), max(-u.y*1.1 - u.x*.2, -u.x*.8 - u.y*.4)) - .045 - .06*you, f = smoothstep(1.5*z/U, -1.5*z/U, sh)*step(.62, fract(me*13.));
    c = mix(c, mix(vec3(.13, .10, .12), vec3(.58, .46, .46), L) + mix(vec3(.50, .20, .08), vec3(.15, .08, .04), L)*(.5 + .5*flip), f);
  }
  return vec4(c, 1.);
}` };
