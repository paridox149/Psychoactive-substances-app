/* Crack. Low: out of black ash one steep, white-hot flare shoots up, sparks fly, and within seconds it is gone; then only the ash waits. Medium:
   steep spires of fire surge side by side and fall just as steeply. High: a wide field of cooling ash with glowing cracks; the flame in it comes
   back again and again, and every time it is smaller.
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
// Broken plates of ash. Returns how far g is from the nearest gap, the way to it, and the number of the plate
vec4 plates(vec2 g) {
  vec2 i = floor(g), f = fract(g), near_ = vec2(0.), to = vec2(0.); float d = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = vec2(float(x), float(y)), n = i + c; float me = hash(n); vec2 r = c + .12 + .76*vec2(me, fract(me*57.3)) - f; float l = dot(r, r);
    if (l < d) { d = l; near_ = c; to = r; }
  }
  float e = 9.; vec2 way = vec2(1., 0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = near_ + vec2(float(x), float(y)), n = i + c; float me = hash(n); vec2 r = c + .12 + .76*vec2(me, fract(me*57.3)) - f, a = r - to;
    float l = dot(a, a); if (l > .0001) { a /= sqrt(l); float k = dot(.5*(r + to), a); if (k < e) { e = k; way = a; } }
  }
  return vec4(e, way, hash(i + near_ + 40.));
}
// The ground under a camera that looks at the horizon hor (on the screen); spot = where the fire stands on it, fire = its light, glow = heat in the gaps
const float FAR = 5.6;
vec2 floor_(vec2 q, float hor) { float l = sqrt(FAR*FAR + hor*hor), s = hor/l, c = FAR/l; return vec2(q.x, FAR*c + q.y*s)*1.5/max(FAR*s - q.y*c, .03); }
vec3 ground(vec2 q, float hor, float size, vec2 spot, float fire, float glow, vec2 ring, vec3 sky) { // ring: a wave of heat that runs outward, how far and how strong
  vec2 g = floor_(q, hor); float D = 1.5*FAR/max((hor - q.y)*FAR/sqrt(FAR*FAR + hor*hor), .03), fp = D*D/(1.5*FAR*U), away = length(g);   // fp: size of one pixel out there
  vec2 to = spot - g; float far = length(to); to /= far + .01; g += .10*vec2(noise(g*2.3), noise(g*2.3 + 9.));
  vec4 v = plates(g*size); float d = v.x/size, lit = 1./(1. + far*far*.8), sharp = clamp(1.15 - fp*16., 0., 1.);
  float fine = noise(g*7.)*.40 + noise(rot(.7)*g*17.)*.34 + noise(rot(1.9)*g*37.)*.26, edge = smoothstep(.20, .03, d), side = max(dot(v.yz, to), 0.), g2 = min((glow*(.30 + .95*exp(-far*.42)) + ring.y*exp(-(far - ring.x)*(far - ring.x)*2.2))*(.45 + .80*noise(g*.9 + P*.10)), 1.15);
  vec3 c = mix(vec3(.030, .029, .040), vec3(.165, .162, .200), v.w*.5 + fine*.5*sharp);
  c += vec3(.20, .21, .27)*smoothstep(.16, .05, d + .07*fine)*(.35 + .65*fine)*sharp + vec3(.10, .10, .13)*(fine - .4)*sharp;                                               // pale flakes along the broken edges
  if (L > .5) c = mix(vec3(.72, .69, .74), vec3(.92, .90, .92), v.w*.45 + fine*.55) - .14*smoothstep(.16, .05, d + .07*fine);
  c += heat(.56)*lit*fire*(.12 + .75*edge*side*(.4 + fine))*mix(1., .4, L);
  float w = .018 + .016*g2, gap = smoothstep(w + fp*1.3, w*.3, d), halo = exp(-max(d - w, 0.)*(17. - 7.*g2));
  if (L < .5) c = mix(c, heat(.18 + .74*g2), gap*(1. - .4*(1. - sharp))) + heat(.14 + .42*g2)*halo*(1. - gap)*(.25 + .75*g2)*.6;
  else c = mix(c, heat(.32 + .5*g2), clamp(gap + halo*.5, 0., 1.)*(.35 + .65*min(g2, 1.)));
  return mix(c, sky, 1. - exp(-away*away*.012));
}
// One steep flame standing at the origin, h high and w wide: its heat, 0 to 1
float flame(vec2 e, float h, float w, float me) {
  float v = e.y/h, t = P*1.05 + me*7.; if (v < -.06 || v > 1.1 || abs(e.x) > w*2.) return 0.;
  float x = (e.x + (noise(vec2(e.y*.75 - t*.95, me*9.)) - .5)*w*.75*smoothstep(0., .7, v))/w, s = .5/w;
  float n = noise(vec2(x*2.4 + me*5., e.y*.50*s - t*1.15))*.58 + noise(vec2(x*5.4 + 3., e.y*.95*s - t*1.5))*.42;
  float d = smoothstep(-.06, .10, v)*pow(max(1. - v, 0.), .9)*1.08 - abs(x);
  return smoothstep(-.20, 1.12, d + (n - .52)*(.75 + .55*v))*smoothstep(-.06, .02, v)*smoothstep(1.06, .80, v);
}
float sparks(vec2 q, vec2 foot, float age, float high) { // sparks thrown up by a flare that began age seconds ago
  float s = 0.;
  for (int i = 0; i < 17; i++) {
    float f = float(i), me = rand(f*7.3), you = rand(f*3.1 + 50.), t = age - me*.9; if (t < 0.) continue;
    float up = high*(.45 + .75*you)*(1. - exp(-t*1.25)) + .10*t, life = 4.0 + 3.0*me;
    vec2 at = foot + vec2((you*7.1 - floor(you*7.1) - .5)*(.5 + 1.7*(1. - exp(-t*.8))) + .10*sin(t*3. + f), up);
    vec2 e = q - at; e.y *= .55; s += exp(-dot(e, e)*2600.*(1. + me))*1.4*smoothstep(life, life*.5, t) + exp(-dot(e, e)*160.)*.16*smoothstep(life, life*.5, t);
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
  if (q.y < hor) c = mix(c, ground(q, hor, 1.25, spot, on*2.6, .40 + .45*on + .05*sin(P*.9), vec2(ph*1.7, .5*(1. - smoothstep(1., 5., ph))), c), smoothstep(0., .30, hor - q.y));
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
  return vec4(c, 1. + .3*L);
}
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float T = 4.6, n = mod(floor(P/T), 6.), ph = fract(P/T)*T, hor = H.y*1.04;
  float size = n < .5 ? 1. : n < 1.5 ? .70 : n < 2.5 ? .47 : n < 3.5 ? .30 : n < 4.5 ? .17 : .08;                          // every flame is smaller than the last
  float on = smoothstep(0., .7, ph)*(1. - smoothstep(1.9, 3.8, ph)), fire = on*size;
  vec2 foot = vec2(0., H.y*-.10), spot = floor_(foot, hor);
  vec3 sky = mix(vec3(.050, .044, .072), vec3(.88, .86, .91), L), c = ground(q, hor, 1.75, spot, .10 + 3.2*fire, .24 + .42*fire, vec2(ph*1.15, size*1.1*smoothstep(0., .4, ph)*(1. - smoothstep(1.5, 4.4, ph))), sky);
  float smoke = fbm(vec2(q.x*.42 + P*.05, q.y*.55 - P*.09)); c = mix(c, mix(vec3(.17, .16, .22), vec3(.80, .78, .85), L), smoothstep(.45, .95, smoke)*.55);
  vec2 e = q - foot; c += mix(vec3(.80, .26, .12), vec3(0., -.12, -.16), L)*exp(-length(e*vec2(1., .8))*1.1)*fire*.45;
  float f = 0., h = H.y*1.02*size*on + .02, w = .12 + .36*size;
  if (on > .004) { f = flame(e, h, w, .3 + n); f = max(f, flame(e + vec2(.42*w, 0.), h*.60, w*.68, .8 + n)); f = max(f, flame(e - vec2(.46*w, 0.), h*.46, w*.6, 1.7 + n)); f *= smoothstep(0., .25, on); }
  c = mix(c, heat(.31 + .80*f), smoothstep(.02, .34, f));
  c += heat(.66)*exp(-dot(e, e*vec2(1., 5.))*7.)*(.18 + .6*fire)*mix(.8, 0., L);
  for (int k = 0; k < 2; k++) { // flakes of ash come down
    float z = 1.0 + .6*float(k); vec2 g = vec2(q.x + .16*sin(q.y*1.3 + P*.5 + z), q.y + P*.26/z)*z, id = floor(g); float me = hash(id + z);
    vec2 a = rot(me*6. + P*.5*(me - .5))*(fract(g) - .5 - .5*(vec2(me, fract(me*31.)) - .5)); a.y *= 2.2; float d = length(a) - .018*sin(a.x*90. + me*9.);
    c = mix(c, mix(vec3(.42, .41, .48), vec3(.64, .61, .70), L)*(1. + fire*.5), smoothstep(.060, .042, d)*step(.45, fract(me*13.))*.8);
  }
  return vec4(c, 1.);
}` };
