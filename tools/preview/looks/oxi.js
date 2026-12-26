/* Oxi. Low: rust blooms in patches on brushed steel, and a film of oil in rainbow colours creeps over it. Medium: with every rush the rust eats
   another step into the metal, terrace below terrace, and the bright steel shrinks. High: black, pitted metal with little left of it; what is left
   breaks off in flakes.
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
  float n = rough(q*1.7 + 3.), fine = noise(q*17.)*.6 + noise(rot(.6)*q*37.)*.4, eat = -9.;
  for (int i = 0; i < 8; i++) {
    float f = float(i), age = P/34. + f*.618, k = floor(age); age -= k; float me = rand(f*3.7 + mod(k, 97.)*5.), you = rand(f*9.1 + mod(k, 97.)*3. + 20.);
    vec2 at = vec2(fract(f*.382 + me*.25)*2. - 1., fract(f*.236 + you*.3)*2. - 1.)*H*1.02;
    float big = (.34 + .92*you)*(1. - (1. - age)*(1. - age)*(1. - age))*smoothstep(1., .82, age) - .25*(1. - smoothstep(0., .1, age));
    eat = max(eat, big - length(q - at));
  }
  eat += (n - .5)*1.5 + (fine - .5)*.12;
  float on = smoothstep(-.03, .05, eat), deep = clamp(eat*1.5, 0., 1.);
  c = mix(c, mix(vec3(.62, .40, .20), vec3(1., .90, .74), L), smoothstep(-.42, 0., eat)*.55);                          // the stain runs ahead of the rust
  vec2 g = vec2(rough(q*1.7 + 3. + vec2(.07, 0.)) - n, rough(q*1.7 + 3. + vec2(0., .07)) - n)*6. + .35*(vec2(fine, noise(q*17. + 9.)) - .5); // crusts and blisters, lit from above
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
  vec2 q = stage(p), H = .5*R/U; float v = .17, age = (H.y*1.12 - q.y)/v; vec2 m = vec2(q.x, q.y - 0.) ; m.y += P*v*-1.; m.y = q.y + mod(P*v, 400.)*-1.;
  // new metal comes in from above and is eaten on its way down
  float e = .5/U, a = rough(m*.85 + 40.), ax = rough((m + vec2(3.*e, 0.))*.85 + 40.), ay = rough((m + vec2(0., 3.*e))*.85 + 40.), fine = noise(m*15.)*.6 + noise(rot(.6)*m*33.)*.4;
  float leap = fract(P/5.), k = (eaten(P) - eaten(P - age))*(5.*v/(2.*H.y))*1.05 - .02, s = k - (1. - a)*1.15 + .25;               // below 0: still metal
  vec2 g = vec2(ax - a, ay - a)/(3.*e); float slope = length(g) + .001; g /= slope;
  float step_ = s*9., stair = floor(step_), in_ = step_ - stair, wide = 9.*1.15*slope*1.4/U, wall = smoothstep(.34 + wide, .10, in_);                           // terraces: a wall and a floor each
  float lit = dot(g, normalize(vec2(-.55, .83)));
  vec3 metal = steel(rot(-.42)*m, P*.2 + 1.); float near_ = clamp(1. + s*3.4, 0., 1.); metal = mix(metal, film(.25 + near_*1.9)*mix(.85, .5, L) + .5*L, near_*near_*.80);  // the metal takes on colours before it gives way
  float depth = clamp(stair/6., 0., 1.); vec3 c = rust(.88 - .80*depth + (fine - .5)*.45 + (a - .5)*.3, fine);
  c *= 1. + (wall*(lit*1.15 - .25)*mix(1., .60, L)) - .30*smoothstep(.85, 1., in_)*(1. - .5*L);
  c += mix(vec3(1.3, .62, .18), vec3(.10, .05, 0.), L)*smoothstep(.10, .0, abs(s - .035))*(.25 + .9*(1. - smoothstep(0., .5, leap)));        // the edge that is eating glows with each leap
  c = mix(metal, c, smoothstep(-1., 1., s*U/(1.15*slope*1.2 + .01)*.5));
  return vec4(c, 1. + .3*L);
}
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float v = .13, age = (H.y*1.12 - q.y)/v; vec2 m = vec2(q.x, q.y - mod(P*v, 400.));
  float haze = fbm(vec2(q.x*.45 + P*.05, q.y*.5 + P*.11)), y0 = .5 + .5*q.y/H.y, k = (eaten(P) - eaten(P - age))*(5.*v/(2.*H.y)), leap = fract(P/5.), fresh = 1. - smoothstep(0., .5, leap);
  vec3 back = mix(mix(vec3(.24, .075, .045), vec3(.055, .035, .055), y0), mix(vec3(1., .82, .70), vec3(.93, .88, .90), y0), L)*(.45 + 1.1*haze);
  back += mix(vec3(.95, .43, .16), vec3(.06, .02, -.04), L)*exp(-dot(p - vec2(-.6, -1.2), p - vec2(-.6, -1.2))*.13)*(.35 + .9*haze);
  float b2 = rough(m*1.05 + vec2(9., P*.02)) - .40 - .26*k; back = mix(back, back*mix(vec3(.30, .26, .34), vec3(.84), L), smoothstep(-.03, .03, b2)); // a second sheet far behind
  vec2 n = m*.62 + 70.; n += .05*vec2(noise(m*3.7), noise(m*3.7 + 9.));
  float e = 1.5/U, a = rough(n), ax = rough(n + vec2(e*.62, 0.)), ay = rough(n + vec2(0., e*.62)), lim = .33 + .34*k; vec2 g = vec2(ax - a, ay - a)/e; float slope = length(g) + .001;
  float d = (a - lim)/slope, on = smoothstep(-1./U, 1./U, d), thick = smoothstep(-.012, .012, rough(n + vec2(-.030, .050)) - lim); g /= slope;           // d: how far the edge of what is left is
  float fine = noise(m*11.)*.5 + noise(rot(.6)*m*25.)*.5, h1 = noise(m*3.1 + 3.), h2 = noise(rot(1.)*m*7.3);
  vec2 dent = vec2(noise(m*3.1 + vec2(3.06, 3.)) - h1, noise(m*3.1 + vec2(3., 3.06)) - h1)*7. + vec2(noise(rot(1.)*m*7.3 + vec2(.08, 0.)) - h2, noise(rot(1.)*m*7.3 + vec2(0., .08)) - h2)*2.6;
  vec3 N = normalize(vec3(dent + g*.9*smoothstep(.16, 0., d), 1.)); float lit = dot(N, normalize(vec3(-.55, -.80, .75))), glint = pow(max(dot(N, normalize(vec3(-.42, -.62, 1.05))), 0.), 22.);
  vec3 c = mix(vec3(.040, .042, .058), vec3(.150, .150, .185), fine*.6 + .4*h1)*(.35 + 1.25*max(lit, 0.)) + vec3(.42, .50, .66)*glint*(.25 + .55*fine);
  if (L > .5) c = mix(vec3(.52, .50, .58), vec3(.72, .69, .75), fine*.6 + .4*h1)*(.72 + .42*max(lit, 0.)) + vec3(.22)*glint;
  c = mix(c, rust(.30 + .5*fine, fine)*(.55 + .7*max(lit, 0.)), smoothstep(.34, .04, d + .22*(h2 - .5))*.85);
  c += film(d*4. + a*2.)*smoothstep(.22, .05, d)*smoothstep(0., .05, d)*mix(.20, .08, L);
  vec3 side = mix(vec3(.62, .24, .09), vec3(.80, .50, .36), L)*(.5 + .8*fine) + mix(vec3(.9, .42, .12), vec3(.1, .05, 0.), L)*fresh*.7;                      // the broken edge, seen from the side
  c = mix(mix(back, side, thick), c, on);
  for (int i = 0; i < 2; i++) { // flakes break off and fall
    float z = .95 + .75*float(i); vec2 w = vec2(q.x + .10*sin(q.y*2. + z), q.y + P*(.62 - .2*float(i)))*z, id = floor(w); float me = hash(id + z*7.), you = fract(me*47.);
    vec2 o = rot(me*6.3 + P*(me - .5)*1.8)*(fract(w) - .5 - .45*(vec2(me, you) - .5)); float flip = sin(P*(.5 + you) + me*9.); o.y *= 1. + 1.6*abs(flip);
    float sh = max(max(o.x*.9 + o.y*.5, -o.x*.7 + o.y*.8), max(-o.y*1.1 - o.x*.2, -o.x*.8 - o.y*.4)) - .045 - .06*you, f = smoothstep(1.5*z/U, -1.5*z/U, sh)*step(.62, fract(me*13.));
    c = mix(c, mix(vec3(.13, .10, .12), vec3(.66, .54, .54), L) + mix(vec3(.50, .20, .08), vec3(.15, .08, .04), L)*(.5 + .5*flip), f);
  }
  return vec4(c, 1.);
}` };
