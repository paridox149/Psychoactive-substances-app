/* Crack. Low: out of black ash one steep, white-hot flare shoots up, sparks fly, and within seconds it is gone; then only the ash waits. Medium:
   steep spires of fire surge side by side and fall just as steeply. High: the spires have burnt out and stand as tall, brittle columns of ash. The
   fire hunts from one to the next, reaches less high every time, and smoke closes in.
   Sources: the guide's text for each dose (an instant rush that is gone in about ten minutes; the fast drop and the craving after it; the pleasure
   that shrinks with each round). That the rush looks like fire is a choice of this guide */
LOOKS.crack = { lift: 0.44, code: `
vec2 stage(vec2 p) { return (gl_FragCoord.xy - .5*R)/U; }
vec3 heat(float t) { // from ash over ember and flame to white
  t = clamp(t, 0., 1.)*5.;
  vec3 c = mix(mix(vec3(0.), vec3(.93, .88, .90), L), mix(vec3(.44, .10, .10), vec3(1., .74, .70), L), smoothstep(0., 1.2, t));
  c = mix(c, mix(vec3(1.10, .26, .05), vec3(1., .50, .30), L), smoothstep(1.1, 2.4, t));
  c = mix(c, mix(vec3(1.7, .90, .20), vec3(1., .72, .22), L), smoothstep(2.2, 3.5, t));
  c = mix(c, mix(vec3(3.0, 2.25, .95), vec3(1., .87, .42), L), smoothstep(3.3, 4.2, t));
  return mix(c, mix(vec3(4., 3.55, 2.75), vec3(1., .97, .84), L), smoothstep(4.2, 5., t));
}
// The ground under a camera that looks at the horizon hor (on the screen); spot = where the fire stands on it, fire = its light, glow = heat of the embers
const float FAR = 5.6;
vec2 floor_(vec2 q, float hor) { float l = sqrt(FAR*FAR + hor*hor), s = hor/l, c = FAR/l; return vec2(q.x, FAR*c + q.y*s)*1.5/max(FAR*s - q.y*c, .03); }
vec3 ground(vec2 q, float hor, vec2 spot, float fire, float glow, vec2 ring, vec3 sky) { // ring: a wave of heat that runs outward, how far and how strong
  vec2 g = floor_(q, hor); float D = 1.5*FAR/max((hor - q.y)*FAR/sqrt(FAR*FAR + hor*hor), .03), fp = D*D/(1.5*FAR*U), away = length(g), far = length(spot - g); // fp: size of one pixel out there
  float sharp = clamp(1.1 - fp*9., 0., 1.), hump = noise(g*1.1 + 3.), a = noise(g*3.1), up = noise(g*3.1 + vec2(0., .09)), fine = noise(rot(.7)*g*9.)*.55 + noise(rot(1.9)*g*23.)*.45;
  float lit = clamp((a - up)*4. + (fine - .5)*.8, -1., 1.)*sharp, heap = hump*.5 + a*.3 + fine*.2;
  vec3 c = mix(vec3(.028, .027, .038), vec3(.185, .180, .215), heap*(.6 + .4*fine))*(1. + lit*.7);
  if (L > .5) c = mix(vec3(.66, .62, .70), vec3(.93, .90, .92), heap)*(1. + lit*.12);
  c += heat(.50)*fire/(1. + far*far*.8)*(.10 + .30*max(-lit, 0.) + .10*heap)*mix(1., .35, L);                       // the fire shines on the slopes that face it
  float g2 = min(glow + ring.y*exp(-(far - ring.x)*(far - ring.x)*2.), 1.1)*(.55 + .6*noise(g*.8 + P*.14)), e = noise(rot(.4)*g*2.7 + 20.)*.62 + fine*.38, hot = smoothstep(.66, .80, e)*sharp;
  c = mix(c, heat(mix(.18, .36, L) + .62*g2), clamp(hot*g2*1.8, 0., 1.)) + heat(.42)*smoothstep(.50, .74, e)*g2*.30*(1. - L);  // a few embers still glow under it
  return mix(c, sky, 1. - exp(-away*away*.012));
}
// One steep flame standing at the origin, h high and w wide: its heat, 0 to 1
float flame(vec2 e, float h, float w, float me) {
  float v = e.y/h, t = P*mix(1., .82, L) + me*7.; if (v < -.06 || v > 1.1 || abs(e.x) > w*2.) return 0.;
  float x = (e.x + (noise(vec2(e.y*.75 - t*.95, me*9.)) - .5)*w*.75*smoothstep(0., .7, v))/w, s = .5/w;
  float n = noise(vec2(x*2.4 + me*5., e.y*.50*s - t*1.15))*.58 + noise(vec2(x*5.4 + 3., e.y*.95*s - t*1.5))*.42;
  float d = smoothstep(-.06, .10, v)*pow(max(1. - v, 0.), .9)*1.08 - abs(x);
  return smoothstep(-.20, 1.12, d + (n - .52)*(.75 + .55*v))*smoothstep(-.06, .02, v)*smoothstep(1.06, .80, v);
}
float sparks(vec2 q, vec2 foot, float age, float high) { // sparks thrown up by a flare that began age seconds ago
  float s = 0.;
  for (int i = 0; i < 17; i++) {
    float f = float(i), me = rand(f*7.3), you = rand(f*3.1 + 50.), t = age - me*1.9; if (t < 0.) continue;
    float up = high*(.45 + .75*you)*(1. - exp(-t*1.25)) + .10*t, life = 4.0 + 3.0*me;
    vec2 at = foot + vec2((you*7.1 - floor(you*7.1) - .5)*(.7 + 2.1*(1. - exp(-t*.8))) + .10*sin(t*3. + f), up);
    vec2 e = q - at; e.y *= .55; s += exp(-dot(e, e)*2600.*(1. + me))*1.05*smoothstep(life, life*.5, t)*smoothstep(0., .15, t) + exp(-dot(e, e)*160.)*.16*smoothstep(life, life*.5, t)*smoothstep(0., .15, t);
  }
  return s;
}
vec4 low(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float ph = mod(P + 1.2, 9.), hor = -.30*H.y;
  float on = smoothstep(0., .6, ph)*(1. - smoothstep(2.5, 4.3, ph)), after = smoothstep(1.5, 4., ph)*(1. - smoothstep(6.5, 9., ph));
  vec2 foot = vec2(0., hor - .70), spot = floor_(foot, hor); float y0 = (q.y - hor)/(H.y - hor);
  vec3 sky = mix(mix(vec3(.075, .034, .050), vec3(.014, .015, .032), smoothstep(0., .8, y0)), mix(vec3(.98, .90, .88), vec3(.90, .91, .96), smoothstep(0., .9, y0)), L), c = sky;
  float up = q.y - foot.y, sway = q.x + .45*sin(up*.8 - P*.35)*smoothstep(0., 4., up), broad = .35 + .32*up;                     // smoke over the place where it burned
  float smoke = fbm(vec2(sway*1.1, q.y*.62 - P*.24)), plume = exp(-sway*sway/(broad*broad))*smoothstep(-.1, .8, up);
  c += mix(vec3(.20, .17, .25), vec3(-.16, -.16, -.12), L)*smoothstep(.36, .80, smoke)*(.22 + plume*(.45 + .85*after));
  c += mix(vec3(.95, .30, .12), vec3(0., -.20, -.24), L)*(on*exp(-abs(q.x)*1.2)*exp(-abs(up - 1.4)*.30)*.40 + .10*exp(-dot(q - foot, q - foot)*.35));
  if (q.y < hor) c = mix(c, ground(q, hor, spot, on*2.6, .40 + .45*on + .05*sin(P*.9), vec2(ph*1.7, .5*(1. - smoothstep(1., 5., ph))), c), smoothstep(0., .30, hor - q.y));
  vec2 e = q - foot; float f = 0., h = (H.y - hor + .7)*1.12*on + .02;
  if (on > .004) {
    f = flame(e, h, .56*(.6 + .4*on), .3);
    f = max(f, flame(e + vec2(.22, 0.), h*.60, .36, .7)); f = max(f, flame(e - vec2(.25, 0.), h*.46, .33, 1.9));
    f *= smoothstep(0., .2, on);
  }
  c = mix(c, heat(.31 + .80*f), smoothstep(.02, .34, f));
  c += heat(.72)*exp(-dot(e, e*vec2(1., 6.))*7.)*(.20 + .7*on)*mix(.8, 0., L);
  float s = sparks(q, foot, ph, H.y*1.15); c = mix(c, heat(.80), clamp(s, 0., 1.));
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float y = q.y + H.y*1.02, y0 = y/(2.*H.y);
  vec3 c = mix(mix(vec3(.17, .055, .060), vec3(.016, .014, .034), smoothstep(0., .8, y0)), mix(vec3(1., .90, .86), vec3(.91, .91, .96), smoothstep(0., .9, y0)), L);
  c += mix(vec3(.20, .12, .17), vec3(-.10, -.12, -.07), L)*smoothstep(.40, .85, fbm(vec2(q.x*.7, q.y*.45 - P*.25)));
  for (int k = 0; k < 3; k++) { // three rows of spires, the darkest at the back
    float f = float(k), gap = 1.12 + .22*f, x = q.x/gap + f*.37, id0 = floor(x), t = 0., halo = 0.;
    for (int i = -1; i <= 1; i++) {
      float id = id0 + float(i), me = hash(vec2(id, f*5. + 2.)), you = fract(me*41.7);
      float ph = fract(P/(5.2 + 1.6*you) + .5*mod(id, 2.) + .3*f + .25*me), env = smoothstep(0., .12, ph)*(1. - smoothstep(.38, .55, ph));   // up at once, and down as fast
      float A = 2.*H.y*(.13 + (.50 + .33*you)*env)*(1.10 - .10*f), dx = q.x - (id + .5 + (you - .5)*.45 - f*.37)*gap;
      t = max(t, flame(vec2(dx, y), A, (.31 + .12*me + .06*f)*(.66 + .34*env), me*3. + f)); halo += exp(-abs(dx)*3.)*env*smoothstep(A*1.2, A*.2, y);
    }
    vec3 fire = heat(.26 + t*(.52 + .14*f)); if (L < .5) fire *= f < .5 ? vec3(.50, .32, .46) : f < 1.5 ? vec3(.78, .66, .66) : vec3(1.);
    c += mix(vec3(.85, .24, .10), vec3(0., -.18, -.20), L)*halo*(.10 + .07*f);
    c = mix(c, fire, smoothstep(.02, .32, t));
  }
  // sparks rise between them, each at its own height and of its own size
  vec2 g = vec2(q.x*1.7, q.y*.62 - P*.55), id = floor(g); float me = hash(id + 3.), big = fract(me*31.);
  vec2 e = (fract(g) - .5 - vec2(.55*(me - .5) + .16*sin(P*1.3 + me*20. + q.y), .4*(fract(me*17.) - .5)))/vec2(1.7, .62)*vec2(1., .42);
  float r = dot(e, e); c = mix(c, heat(.66 + .2*big), clamp(exp(-r*mix(5200., 1500., big))*1.5 + exp(-r*160.)*.14, 0., 1.)*step(.42, fract(me*7.7))*smoothstep(1., .3, y0));
  float ash_ = .22 + .30*noise(vec2(q.x*1.6, 3.)) + .09*noise(vec2(q.x*6., 8.)) - y, on = smoothstep(-1.2/U, 1.2/U, ash_); // black ash in front
  c = mix(c, mix(vec3(.018, .014, .026), vec3(.80, .77, .82), L) + heat(.45)*smoothstep(.09, 0., ash_)*.7*(1. - L), on);
  return vec4(c, mix(.87, 1.3, L)); // a little of the dark page stays, for the small texts
}
vec2 round_(float n) { return vec2((n < .5 ? -.42 : n < 1.5 ? .56 : n < 2.5 ? -.08 : n < 3.5 ? .80 : n < 4.5 ? -.74 : .24), n < .5 ? 1. : n < 1.5 ? .76 : n < 2.5 ? .55 : n < 3.5 ? .38 : n < 4.5 ? .24 : .13); } // where each flare stands, how high it gets
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float T = 2.2, now = P/T + 4., y = q.y + H.y*1.02, y0 = y/(2.*H.y), span = min(H.x, 2.6);
  float smoke = fbm(vec2(q.x*.75 + .4*sin(y*.7 + P*.3), q.y*.50 - P*.34)), side = smoothstep(.30, 1.15, abs(q.x)/H.x + (smoke - .5)*.9);
  vec3 c = mix(mix(vec3(.62, .165, .075), vec3(.085, .040, .115), smoothstep(-.05, .80, y0 + .25*(smoke - .5))), mix(vec3(1., .36, .24), vec3(.56, .43, .84), smoothstep(-.05, .85, y0 + .25*(smoke - .5))), L);
  c += mix(vec3(.22, .13, .26), vec3(-.10, -.12, -.04), L)*smoothstep(.35, .85, smoke);
  // two flares at a time: the one that burns and the one that dies. Each is smaller than the last, then it starts over
  vec4 X = vec4(0.); // x and strength of both
  float f = 0., glow = 0.;
  for (int i = 0; i < 2; i++) {
    float n = floor(now) - float(i), ph = (now - n)*T; vec2 r = round_(mod(n, 6.)); float on = smoothstep(0., .40, ph)*(1. - smoothstep(1.2, 3.6, ph)), x = r.x*span, h = H.y*1.95*r.y*(.25 + .75*on), w = .22 + .38*r.y;
    if (i == 0) X.xy = vec2(x, on*(.35 + .65*r.y)); else X.zw = vec2(x, on*(.35 + .65*r.y));
    if (on < .01) continue;
    vec2 e = vec2(q.x - x, y - .12); float one = max(flame(e, h, w, n*.37 + .2), max(flame(e + vec2(w*.55, 0.), h*.66, w*.7, n*.37 + .9), flame(e - vec2(w*.6, 0.), h*.5, w*.62, n*.37 + 1.7)));
    f = max(f, one*smoothstep(0., .3, on)); glow += on*exp(-abs(e.x)*1.3)*smoothstep(h*1.3, h*.2, y)*(.4 + .6*r.y);
  }
  c += mix(vec3(.95, .30, .12), vec3(.10, -.12, -.16), L)*glow*.45;
  for (int k = 0; k < 3; k++) { // what the fire has left of the spires: tall, grey, brittle, three rows deep
    float z = float(k), gap = .82 + .20*z, x = q.x/gap + z*.43 + 7., id0 = floor(x);
    if (k == 2) c = mix(c, heat(.30 + .78*f), smoothstep(.02, .34, f));                                                       // the fire burns in front of two rows and behind the third
    for (int i = -1; i <= 1; i++) {
      float id = id0 + float(i), me = hash(vec2(id, z*5. + 3.)), you = fract(me*47.3), A = 2.*H.y*(z < .5 ? .62 + .34*you : z < 1.5 ? .42 + .40*you : .12 + .20*you), v = y/A;
      float dx = q.x - (id + .5 + (me - .5)*.5 - z*.43 - 7.)*gap + .10*sin(y*(.7 + you) + me*20.)*v, w = gap*(.30 + .16*you)*(1.04 - .66*v*sqrt(max(v, 0.)));
      if (abs(dx) > w*1.15 + .01 || y > A) continue;
      float rag = noise(vec2(y*4.5 + me*40., sign(dx)*3. + id)), rag2 = noise(vec2(y*13. + me*40., sign(dx)*3. + id)); w *= .72 + .40*rag + .16*rag2;
      float end = A - y - (.10 + .22*you)*A*abs(dx)/w - .55*noise(vec2(dx*11. + me*30., 2.))*min(1., A*.4), d = min(w - abs(dx), end), on = smoothstep(-.8/U, .8/U, d); if (on < .01) continue;
      float nx = clamp(dx/w, -1., 1.), skin = noise(rot(.5)*vec2(dx*6. + me*30., y*2.4))*.5 + noise(rot(1.2)*vec2(dx*13. + me*9., y*6.))*.3 + noise(rot(2.)*vec2(dx*31., y*17.))*.2, crack_ = smoothstep(.045, .0, abs(skin - .47))*smoothstep(.3, .6, rag);
      vec3 a = mix(vec3(.175, .165, .200), vec3(.780, .745, .810), skin*skin*1.5)*(.22 + .78*max(1. - (nx + .35)*(nx + .35)*.75, 0.))*(.74 + .06*z); if (L > .5) a = mix(vec3(.30, .24, .38), vec3(.98, .94, .96), skin)*(.42 + .62*max(1. - (nx + .35)*(nx + .35)*.75, 0.));
      a *= 1. - .45*crack_*(1. - .6*L);
      vec2 to = vec2(X.x, X.z) - q.x, st = vec2(X.y, X.w)*exp(-abs(to)*.95), face = clamp(.35 + .8*nx*clamp(to*3., -1., 1.), 0., 1.);                                  // light of both flares from their side
      float near_ = dot(st, face)*smoothstep(1.15, .1, y0), ember = dot(st, vec2(1.))*crack_*smoothstep(.75, .1, y0);
      a += heat(.55)*near_*(.45 + .85*skin)*mix(1., .32, L); a = mix(a, heat(.34 + .5*ember), clamp(ember*1.5, 0., 1.)*.9);
      a += heat(.44)*smoothstep(.045, 0., d)*(.30 + 1.2*near_)*smoothstep(1., .2, y0)*mix(.8, .15, L);                                                          // a thin glowing rim where it still smoulders
      c = mix(c, a, on);
    }
    c = mix(c, mix(vec3(.085, .045, .10), vec3(.80, .72, .88), L), (.24 - .10*z)*smoothstep(.0, .9, smoke)*(1. - .6*glow));       // haze between the rows
  }
  c = mix(c, mix(vec3(.150, .085, .175), vec3(.60, .46, .84), L)*(.55 + .75*smoke), side*.74);                                    // smoke closes in from both sides
  for (int k = 0; k < 3; k++) { // pieces crumble off and come down
    float z = 1.05 + .55*float(k); vec2 g = vec2(q.x + .20*sin(q.y*1.1 + P*.7 + z*2.), q.y + P*(.95 - .15*float(k)))*z, id = floor(g); float me = hash(id + z*3.), you = fract(me*37.);
    vec2 a = rot(me*6. + P*(me - .5)*2.4)*(fract(g) - .5 - .5*(vec2(me, you) - .5)); a.y *= 1.5 + sin(P*(1. + you) + me*9.)*.8;
    float d = max(max(a.x*.8 + a.y*.6, -a.x*.9 + a.y*.3), max(-a.y - a.x*.3, a.x*.5 - a.y*.9)) - .022 - .050*you*you;
    c = mix(c, mix(vec3(.36, .34, .39), vec3(.56, .50, .62), L) + heat(.6)*step(you, .16)*mix(.9, .1, L), smoothstep(1.4*z/U, -1.4*z/U, d)*step(.42, fract(me*13.)));
  }
  return vec4(c, 1. + .3*L);
}` };
