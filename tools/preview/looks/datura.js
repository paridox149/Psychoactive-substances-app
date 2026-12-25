/* Datura. Low: dry cracked ground under a hot haze, blurred close by and sharp far off, and now and then a tree on the horizon that is not
   there: a parched mouth, blurred near vision, brief things that are not there. Medium: a pale moonlit night with trees, posts and curtains
   that look entirely real, come and go: true delirium, taken for reality. High: the ground glows as in a fever, and everything sways and
   tips over in the dark: overheating, seizures, a medical emergency.
   Sources: the guide's text for each dose; Spina 2007 (doi 10.1017/s1481803500015530), 2 teenagers: visual hallucinations, disorientation,
   dilated pupils, restraints; Ketelaars 2026 (doi 10.1007/s00210-026-06139-2), 253 cases: hallucinations and delirium with dry skin and
   mouth and high temperature. Which things appear is a choice of this guide */
LOOKS.datura = { lift: 0.4, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .22), pow(t, .75)) : c;
}
vec2 two(vec2 k) { vec3 q = fract(vec3(k.xyx)*vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return .12 + .76*fract((q.xx + q.yz)*q.zy); }
vec4 mud(vec2 w) { // dried mud: how far it is to the nearest crack, the number of the piece, and where on the piece we are
  vec2 n = floor(w), f = w - n, best = vec2(0.), id = vec2(0.); float d = 9.;
  for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) {
    vec2 g = vec2(float(i), float(j)), k = mod(n + g, 97.), r = g + two(k) - f; float e = dot(r, r);
    if (e < d) { d = e; best = r; id = k; }
  }
  float edge = 9.;
  for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) {
    vec2 g = vec2(float(i), float(j)), k = mod(n + g, 97.), r = g + two(k) - f, u = r - best;
    if (dot(u, u) > .0001) edge = min(edge, dot(.5*(best + r), normalize(u)));
  }
  return vec4(edge, hash(id + 7.7), best);
}
float tree(vec2 p, float me, float wind) { // a bare tree that grows from (0, 0), about 1.7 high
  float d = 9., s = 1., h = .54, w = .052;
  p.x += .03*sin(p.y*5. + me*9.);
  for (int j = 0; j < 6; j++) {
    float f = float(j), y = clamp(p.y, 0., h);
    d = min(d, (length(p - vec2(0., y)) - w*(1. - .34*y/h))*s);
    p.y -= h*(.86 - .10*rand(me*9. + f)); float side = p.x > 0. ? 1. : -1.; p.x = abs(p.x);
    p = rot(.36 + .20*rand(me*31. + f*2. + side) + wind*(.4 + .12*f)*side)*p; p *= 1.30; s /= 1.30; w *= .93; // rot turns the branch back upright
  }
  return d;
}
vec4 low(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.5, .64)*R)/U; float near = 1.; vec3 c;
  q.x += .035*sin(q.y*9. - P*1.7)*exp(-abs(q.y)*1.6); q.y += .022*sin(q.x*5. + P*1.3)*exp(-abs(q.y)*1.4);   // hot air
  vec3 haze = vec3(1., .74, .30), dust = vec3(.86, .36, .24);
  vec2 o = q - vec2(-.95, .72); float sun = length(o);
  vec3 sky = mix(haze, mix(vec3(.86, .40, .36), vec3(.24, .32, .56), smoothstep(.5, 2.7, q.y)), smoothstep(-.1, 1.5, q.y))*.72;
  sky += vec3(1., .86, .56)*(.55*exp(-sun*1.4) + .75*smoothstep(.42, .30, sun));
  if (q.y > 0.) {
    c = sky;
    float hill_ = .16 + .10*sin(q.x*1.1 + 1.) + .05*sin(q.x*2.9); c = mix(c, mix(dust, haze, .55)*.62, smoothstep(.03, -.03, q.y - hill_));
    for (int i = 0; i < 2; i++) { // a tree on the horizon, for a moment
      float f = float(i), T = P*.085 + f*.5, k = mod(floor(T), 50.), g = fract(T), on = smoothstep(.05, .28, g)*smoothstep(.80, .50, g), z = .55 + .25*rand(k + f*3.);
      vec2 u = (q - vec2((rand(k*1.3 + f*7.) - .5)*min(R.x/U, 7.)*.85, -.02))/z; if (on < .01 || u.y > 1.7 || abs(u.x) > 1.15) continue;
      c = mix(c, vec3(.24, .20, .16) + sky*.25, on*.9*smoothstep(.035, -.010, tree(u, k + f, .02*sin(P*.9))*z));
    }
  } else {
    float z = 2.3/(.06 - q.y), blur = smoothstep(2.0, .42, z)*(.66 + .34*sin(P*.5)); vec2 w = vec2(q.x*z, z*.62 + 1.15*log(z) + 3. + P*.030)*1.12;
    vec4 m = mud(w); float px = z*1.6/U, soft = .012 + px + .16*blur;
    float open = smoothstep(.045 + .02*blur + soft, .045 - soft*.6, m.x), rise = clamp((m.x - .045)*3.2, 0., 1.), lit = dot(m.zw, vec2(.25, -.75));   // lit from the horizon
    vec3 k = mix(vec3(.98, .50, .20), vec3(.94, .68, .24), m.y); k = mix(k, mix(K, vec3(.52, .66, .22), .6), smoothstep(.45, .95, m.y)*(.75 - .35*blur));
    k *= .60 + .34*rise*(1. - .5*blur) + .55*lit*(1. - .55*blur)*(1. - .4*rise);
    k += haze*.45*smoothstep(.12 + soft, .02, abs(m.x - .10 - .05*blur))*max(-m.w + .1, 0.)*(1. - .7*blur);       // the curled-up rims
    k *= .90 + .18*noise(w*9.)*(1. - blur);
    c = mix(k, vec3(.17, .045, .06), open*(.94 - .36*blur));
    float lake = smoothstep(.62, .75, noise(vec2(w.x*.22 + P*.03, z*.35)))*smoothstep(3.2, 9., z);                  // water that is not there either
    c = mix(c, sky*1.15 + vec3(.05, .10, .14), lake*.75);
    c = mix(c, mix(haze, dust, .25)*.74, smoothstep(2.6, 13., z));
  }
  return vec4(day(c*.90, vec3(.72, .60, .46)), 1.);
}
vec3 cloth(vec2 u, float wide, float me, out float on) { // a curtain that hangs from nowhere; u.y runs down from its rail
  float sway = .13*sin(P*.7 + me*9. - u.y*.6)*u.y*.5, x = (u.x - sway)/wide, n = x*2.3 + .34*sin(x*4.3 + me*17.) + .13*sin(u.y*1.1 + P*.6 + x*3.), f = .5 + .5*sin(n*TAU), g = .5 + .5*sin(n*TAU*2.6 + 1.), hem = 3.6 + .09*sin(n*TAU + .6) + me;
  on = smoothstep(1.02, .99, abs(x)*2.)*smoothstep(hem + .025, hem - .025, u.y);
  float lit = .22 + .62*smoothstep(0., 1., f) + .12*g*f;
  vec3 c = mix(vec3(.13, .16, .34), mix(vec3(.62, .66, .86), vec3(.86, .84, .78), me), lit)*(.80 - .30*x);
  c += vec3(.60, .74, .70)*.30*pow(max(sin(n*TAU + .7), 0.), 9.);
  return c*mix(1., .70, smoothstep(.16, .10, abs(hem - .22 - u.y)))*mix(.60, 1., smoothstep(0., 2.6, u.y));
}
vec4 mid(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.5, .42)*R)/U; float wide = min(R.x/U, 8.);
  vec2 o = q - vec2(-.10*wide, 2.5); float r = length(o);
  vec3 c = mix(vec3(.15, .24, .30), vec3(.035, .055, .15), smoothstep(0., 4.2, q.y)) + vec3(.44, .56, .54)*(.42*exp(-r*.95) + .10*exp(-r*.35));
  float disc = ink(r - .62, .012); vec2 l = o/.62;
  if (disc > 0.) c = mix(c, vec3(.90, .92, .82)*(.86 + .12*l.y - .22*smoothstep(.42, .66, fbm(l*1.7 + 4.))), disc);
  float bank = q.y*2.3 + .55*sin(q.x*.9 + P*.07) + .25*sin(q.x*2.3 - P*.05 + 1.), cloud = pow(.5 + .5*sin(bank), 3.)*(.55 + .45*sin(q.x*.8 + floor(bank/TAU + .25)*2.1 + P*.06))*smoothstep(.2, 1.4, q.y); c = mix(c, vec3(.18, .25, .32) + vec3(.40, .48, .46)*exp(-r*.8), cloud*.55);
  if (q.y < 0.) { // the ground, pale where the moon lies on it
    float z = 1.6/(.05 - q.y); vec2 w = vec2(q.x*z, z);
    c = mix(vec3(.26, .34, .32), vec3(.12, .17, .20), smoothstep(.0, 4., -q.y)) + vec3(.42, .50, .44)*.55*exp(-abs(q.x + .10*wide)*.8/(1. + .25*max(-q.y, 0.)));
    c *= .80 + .32*noise(w*vec2(2.2, 5.)); c = mix(c, vec3(.27, .36, .39), smoothstep(3., 26., z));
  } else c = mix(c, vec3(.09, .14, .19), smoothstep(.02, -.02, q.y - .22 - .12*sin(q.x*.9 + 2.) - .06*sin(q.x*2.3))*.85);
  for (int i = 0; i < 5; i++) { // trees and posts, the far ones first. Each comes, stands there for a while, and is gone
    float f = float(i), T = P*(.050 + .006*mod(f*3., 5.)) + f*.37, k = mod(floor(T), 40.), g = fract(T), on = smoothstep(.02, .14, g)*smoothstep(.92, .78, g), late = smoothstep(.06, .24, g)*smoothstep(1., .86, g);
    float z = .56 + .36*f, foot = -.10 - .40*f - .07*f*f; vec2 u = (q - vec2((fract(rand(k*3. + f) + f*.41) - .5)*wide*.98, foot))/z;
    bool under = u.y < 0.; if (under) { vec2 s = normalize(vec2(u.x*z + (q.x - u.x*z) + .10*wide, .0) + vec2(0., 3.)); u = vec2(u.x + u.y*s.x*1.6, -u.y*1.25); }   // its shadow falls away from the moon
    bool wood = mod(f + k, 3.) < 1.5;
    if (late < .01 || (!under && on < .01) || u.y > (wood ? 1.7 : 1.1) || abs(u.x) > (wood ? 1.2 : 1.4)) continue;
    float d;
    if (wood) d = tree(u, k*.31 + f, .025*sin(P*.8 + f))*z;
    else { float a = abs(mod(u.x + .45, .9) - .45), row = step(abs(u.x), 1.35); d = min(max(a - .045, u.y - .86 - .05*sin(floor((u.x + .45)/.9)*7.)), min(abs(u.y - .66 + .05*cos(u.x*6.98)), abs(u.y - .40 + .05*cos(u.x*6.98))) - .008)*z + (1. - row)*9.; }
    float e = 1.1/U; if (under) { c *= 1. - .62*late*smoothstep(.02 + .05*u.y, -.02, d)*exp(-u.y*.55); continue; }
    vec3 body = mix(vec3(.045, .065, .085), vec3(.16, .23, .25), clamp(.75 - f*.17, 0., 1.));
    body += vec3(.55, .62, .52)*.55*smoothstep(-.022*z, .0, d)*step(u.x*z + (q.x - u.x*z), 9.)*(.4 + .3*sin(u.y*9. + u.x*4.)); // moonlight on the bark
    c = mix(c, body, on*ink(d, e));
  }
  c += vec3(.30, .40, .40)*.30*exp(-pow((q.y + .15)*1.5, 2.))*(.55 + .45*sin(q.x*.7 + P*.22));             // ground mist
  for (int i = 0; i < 3; i++) {
    float f = float(i), T = P*.058 + f*.36, k = mod(floor(T), 40.), g = fract(T), on = smoothstep(.02, .16, g)*smoothstep(.94, .76, g), a, me = rand(k + f*5.), side = mod(k + f, 2.)*2. - 1.;
    vec2 u = vec2(q.x - side*wide*(.36 + .10*me), R.y/U*.58 - q.y + (f - 1.)*.7); if (on < .01 || abs(u.x) > 1.2 || u.y > 4.8) continue; vec3 m = cloth(u, 1.0 + .5*me, me, a); c = mix(c, m*.86, a*on);
  }
  return vec4(day(c, vec3(.46, .54, .66)), 1.);
}
vec4 high(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.5, .56)*R)/U; float roll = .60*sin(P*.25) + .17*sin(P*.49 + 1.), beat = .5 + .5*sin(P*1.3);
  q += .14*vec2(sin(q.y*1.7 + P*.8), sin(q.x*1.5 - P*.7)); q = rot(roll)*(q - vec2(0., .30*sin(P*.41))); // nothing stands still any more
  vec3 fire = mix(vec3(1., .36, .10), vec3(.92, .20, .34), .5 + .5*sin(P*.4 + q.x*.6)), c;
  if (q.y > 0.) {
    c = mix(vec3(.30, .085, .07), vec3(.045, .02, .055), smoothstep(-.1, 2.6, q.y));
    for (int i = 0; i < 2; i++) { float f = float(i)*2. - 1.; vec2 o = q - vec2(-.7 + f*.26*sin(P*.6), 1.9 + f*.12); c += vec3(.52, .50, .30)*(.30*smoothstep(.50, .42, length(o)) + .10*exp(-length(o)*1.2)); } // the moon, twice
    c += fire*.30*exp(-q.y*1.5);
  } else {
    float z = 2.0/(.07 - q.y); vec2 w = vec2(q.x*z, z*.62 + 1.1*log(z) + 3. + P*.08)*1.05; vec4 m = mud(w); float px = z*1.6/U;
    vec2 tip = vec2(sin(P*.9 + m.y*40.), cos(P*.77 + m.y*23.)); float lit = dot(m.zw, tip), wide = .055 + .035*tip.x;   // the pieces rock like floes
    vec3 k = mix(vec3(.10, .085, .05), vec3(.17, .16, .085), m.y)*(.75 + 1.1*lit); k += fire*.42*exp(-max(m.x - wide, 0.)*7.)*(.55 + .45*beat);
    float open = smoothstep(wide + px + .012, wide - .02, m.x);
    c = mix(k, mix(fire, vec3(1., .70, .26), smoothstep(wide, 0., m.x)*.75)*(.78 + .18*beat), open);
    c = mix(c, vec3(.34, .10, .07), smoothstep(1.6, 9., z));
  }
  for (int i = 0; i < 4; i++) { // the trees lean, fall and hang upside down
    float f = float(i), k = f*.37 + 2., z = .95 + .32*f, fall = .75*sin(P*(.37 + .05*f) + f*2.1) + (i == 2 ? 3.1416 : 0.); vec2 u = rot(fall)*(q - vec2(-1.9 + 1.25*f + .3*sin(P*.29 + f), i == 2 ? 3.0 : -.15 - .28*f))/z;
    if (abs(u.x) > 1.25 || u.y > 1.75 || u.y < -.12) continue;
    float d = tree(u, k, .10*sin(P*.9 + f))*z; c = mix(c, vec3(.022, .012, .022) + fire*.28*smoothstep(-.03, .0, d)*(.4 + .6*beat)*exp(-max(u.y, 0.)), ink(d, 1.1/U));
  }
  vec2 e = abs(gl_FragCoord.xy/R - .5)*2.; c *= 1. - .62*smoothstep(.35, 1.25, length(e));
  return vec4(day(c*(1. + .3*L), vec3(.60, .44, .44)), 1.);
}` };
