/* Rapé (snuff). Low: a puff of powder bursts up, hangs, and sifts down until only a thin veil drifts by; then a smaller one follows. Medium: one
   strong burst after another pushes bands of earth colours outward, first fast, then calm. High: a cold whirl of ash that tilts and sways, seen
   through a pane covered with drops like cold sweat, which gather and run down.
   Sources: the guide's text for each dose (a sharp sting, then focus and stillness; a stronger hit, intense alertness that turns into calm;
   nicotine overload with dizziness, cold sweat and trembling) and its description of the powder: pale grey and beige to green and dark brown.
   Nothing here shows the ceremonies, the tools or the designs of the peoples who make it: that is left out on purpose */
LOOKS.rape_snuff = { lift: 0.44, code: `
vec2 stage(vec2 p) { return (gl_FragCoord.xy - .5*R)/U; }
vec3 earth(float n) { // ash, sage, ochre, clay, tobacco, moss, bone
  n = fract(n)*7.;
  vec3 c = n < 1. ? mix(vec3(.46, .50, .50), vec3(.80, .82, .84), L) : n < 2. ? mix(vec3(.34, .52, .36), vec3(.66, .82, .66), L) : n < 3. ? mix(vec3(.92, .60, .20), vec3(1., .80, .44), L)
    : n < 4. ? mix(vec3(.80, .30, .16), vec3(1., .64, .50), L) : n < 5. ? mix(vec3(.30, .150, .090), vec3(.78, .58, .48), L) : n < 6. ? mix(vec3(.12, .25, .17), vec3(.52, .70, .56), L) : mix(vec3(1.05, .90, .68), vec3(1., .94, .82), L);
  return c;
}
float puffs(vec2 p) { float a = noise(p), b = noise(rot(.7)*p*2.1 + 5.), c = noise(rot(1.9)*p*4.6 + 3.); return .56*(1. - abs(2.*a - 1.)) + .29*(1. - abs(2.*b - 1.)) + .15*c; } // round heads, like powder in the air
vec4 low(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; float T = 7.6, now = P/T + .42, n0 = floor(now), ph = (now - n0)*T, small = mod(n0, 2.), // every other puff is a small one
     y0 = .5 + .5*q.y/H.y;
  vec3 c = mix(mix(vec3(.070, .155, .120), vec3(.018, .050, .058), smoothstep(.1, .95, y0)), mix(vec3(.93, .91, .74), vec3(.62, .84, .78), smoothstep(.1, 1., y0)), L);
  float beam = q.x*.80 + q.y*.42; c += mix(vec3(.16, .22, .13), vec3(.07, .05, .0), L)*exp(-(beam - .9)*(beam - .9)*.55)*smoothstep(0., .9, y0)*(.75 + .25*noise(vec2(beam*3., P*.12)));      // still light
  // motes that hang in the light, hardly moving
  for (int i = 0; i < 2; i++) {
    float z = 1.3 + .9*float(i); vec2 g = vec2(q.x + .10*sin(q.y*1.3 + P*.21 + z), q.y + P*.035)*z, id = floor(g); float m = hash(id + z*5.), y = fract(m*43.); vec2 o = fract(g) - .5 - .6*(vec2(m, y) - .5);
    c += mix(vec3(.62, .60, .40), vec3(-.10, -.12, -.16), L)*smoothstep(.055 + .03*y, .0, length(o))*exp(-(beam - .9)*(beam - .9)*.45)*(.35 + .65*y)*smoothstep(.1, .4, y0);
  }
  // the puff: round heads of powder that roll outward, thin out and sink
  float open = 1. - exp(-ph*1.6), wide = (.50 + .74*min(H.x, 2.7))*open + .10*ph*open + .02, thin = 1. - smoothstep(2.4, 7.3, ph);
  wide *= 1. - .42*small; vec2 at = vec2(small*(rand(n0*.37) < .5 ? -.42 : .42)*min(H.x, 2.6), -H.y*.62 + H.y*(.70 - .20*small)*open - .016*ph*ph), z = (q - at)/wide; float rr = length(z); vec2 s = z*2.6 + vec2(mod(n0, 97.)*3.7, -ph*.05);
  if (rr < 1.7 && thin > 0. && ph > .02) {
    float a = fbm(s), a2 = fbm(s + vec2(-.12, .17)), fluff = noise(s*3.1 + 5.)*.6 + noise(rot(1.)*s*6.7)*.4, left = 1.; vec3 dust = vec3(0.);
    for (int i = 0; i < 12; i++) { // from the front to the back
      float f = float(i), me = rand(f*3.3 + mod(n0, 97.)*7.), v = f*2.4 + me, big = .25 + .19*me; vec2 at2 = vec2(cos(v), sin(v)*.92 + .08)*(.10 + .205*sqrt(f))*vec2(1., .95), e = (z - at2)/big; if (dot(e, e) > 3.2) continue;
      float d = length(e) + (a - .5)*1.15 + (fluff - .5)*.42, on = smoothstep(1.06, .60 - .35*(1. - thin), d)*smoothstep(0., .45, thin + (fluff - .5)*.35*(1. - thin))*smoothstep(0., .15, thin); if (on*left < .01) continue;
      float lit = clamp(.52 + .34*dot(e, vec2(-.45, .80)) + (a - a2)*1.9 + (fluff - .5)*.30, 0., 1.), kind = rand(f*5.7 + mod(n0, 97.)*3.);
      vec3 k = kind < .36 ? mix(vec3(.40, .56, .34), vec3(.44, .70, .32), L) : kind < .70 ? mix(vec3(.98, .84, .60), vec3(.99, .80, .50), L) : mix(vec3(.80, .52, .24), vec3(.96, .54, .22), L);
      lit = mix(lit, .62, exp(-ph*1.1)); k *= mix(.24 + 1.10*lit, 0.58 + .52*lit, L); on *= .92; dust += k*on*left; left *= 1. - on;
    }
    c = c*left + dust*(.92 + .16*noise(q*31.));
  }
  float r = rr; // grains use it too
  // it sifts down in fine veils
  float fall = smoothstep(1.2, 3., ph)*(1. - smoothstep(5.6, 7.6, ph)), veil = noise(vec2(q.x*5.5 + .5*sin(q.y*.8), q.y*.50 + P*.42))*.6 + noise(vec2(q.x*17., q.y*1.1 + P*.8))*.4;
  c = mix(c, mix(vec3(.62, .60, .40), vec3(.86, .80, .58), L), smoothstep(.50, .86, veil)*fall*exp(-(q.x - at.x)*(q.x - at.x)*.32/(wide + .2))*smoothstep(.75, .25, y0)*.50);
  float drift = fbm(vec2(q.x*.42 - P*.10, q.y*.85 + .3*sin(q.x*.6 + P*.13)) + 20.); c = mix(c, mix(vec3(.42, .46, .30), vec3(.90, .80, .54), L), smoothstep(.36, .66, drift)*smoothstep(1.05, .35, y0)*.62); // and some of it always drifts by
  // grains thrown out by the puff: fast at first, then they hang and sink
  vec2 g = (q - at)/(.30 + open*1.15 + .10*ph)*4.6, id = floor(g); float me = hash(id + mod(n0, 97.)), you = fract(me*57.); vec2 e = fract(g) - .5 - .6*(vec2(me, you) - .5);
  float grain = smoothstep(.10 + .06*you, .03, length(e))*step(.45, fract(me*13.))*smoothstep(0., .2, ph)*(1. - smoothstep(3.6, 7.2, ph))*smoothstep(2.1, .8, r);
  c = mix(c, earth(.18 + .8*you)*mix(1., 1., L), grain*.7);
  // the bed of powder that has settled, layer on layer
  for (int i = 0; i < 4; i++) {
    float f = float(i), top = -H.y*(.60 + .115*f) + .20*sin(q.x*(.75 + .17*f) + f*2.3 + 1.) + .05*sin(q.x*2.3 + f*4.), d = top - q.y; if (d < -.02) continue;
    vec3 k = f < .5 ? earth(.22) : f < 1.5 ? earth(.93) : f < 2.5 ? earth(.36) : earth(.64); if (L > .5) k *= k; float ripple = .5 + .5*sin((d*1.6 + .10*sin(q.x*1.3 + f))*(17. - 2.*f));
    k *= mix(.34 + .50*exp(-d*3.2) + .10*ripple*exp(-d*1.2), .90 + .12*exp(-d*4.) - .06*ripple, L)*(.86 + .28*noise(q*27.));
    c = mix(c, k, smoothstep(-.8/U, .8/U, d));
  }
  return vec4(c, 1.);
}
float push(float t) { float k = floor(t/4.6), f = t/4.6 - k; return k + .72*(1. - exp(-f*5.))/(1. - exp(-5.)) + .28*f; } // a blow, and then calm
vec4 mid(vec2 p) {
  vec2 q = stage(p), H = .5*R/U, e = q + vec2(H.x*.95 + .4, H.y*1.18 + .3); float r = length(e), S = push(P)*1.15, f0 = fract(P/4.6), blow = exp(-f0*5.)*smoothstep(0., .03, f0); vec2 way = e/r; // the blow comes from below, on the left
  float a = atan(e.y, e.x)*3.2; vec2 w = vec2(a*1.25, (r - S)*.38);
  float big = noise(w*1.1 + 3.) - .5, n = puffs(w*2.3), n2 = puffs(w*2.3 + vec2(-.05, .12)), u = r*.92 - S + big*1.25 + (n - .5)*.48, k = floor(u), f = u - k;
  float me = hash(vec2(mod(k, 211.), 5.)); vec3 c = earth(k*.4286 + .07 + .08*me);                                               // every band is another earth
  float lit = clamp(.50 + (n - n2)*2.4, 0., 1.), px = .92*1.6/U;
  float grain = noise((q - way*S)*21.)*.55 + noise(rot(.8)*(q - way*S)*43.)*.45;
  c *= mix(.34 + .80*lit*smoothstep(-.1, .55, f) + .36*smoothstep(.72, .98, f), .74 + .26*lit + .10*smoothstep(.72, .98, f), L);  // the front of a band stands high and catches the light
  c *= 1. - .72*smoothstep(.34, .0, f)*(1. - .62*L);                                                                             // and throws a shadow on the next one
  c *= .78 + .44*grain;
  float edge = smoothstep(1., 1. - 2.*px, f); c = mix(c*.4, c, mix(edge, 1., .4));
  c += earth(.93)*smoothstep(.62, 1., f)*blow*.35*(1. - .6*L);
  // loose powder flies ahead of it
  for (int i = 0; i < 2; i++) {
    float z = 1. + .7*float(i); vec2 g = vec2(a*(2.6 + z), (r - S*(1.9 + .5*z) - P*.10)*1.5*z), id = floor(g); float m = hash(id + z*9.), y = fract(m*41.); vec2 o = fract(g) - .5 - .55*(vec2(m, y) - .5); o.x *= r*.30; o.y /= 1. + 1.6*blow;
    c = mix(c, earth(.02 + .95*y)*mix(1.25, 1., L), smoothstep(.085 + .05*y, .03, length(o))*step(.56, fract(m*17.))*.62);
  }
  float haze = puffs(vec2(a*.9, r*.35 - S*.8) + 9.); c = mix(c, mix(vec3(.66, .54, .38), vec3(.98, .92, .80), L), smoothstep(.45, .95, haze)*(.10 + .28*blow));
  return vec4(c, 1. + .3*L);
}
// A layer of drops on the pane. Returns how the view behind is bent, how thick the water is, and how much light it catches
vec4 drops(vec2 q, float size, float seed) {
  vec2 g = q/size; float col = floor(g.x), m0 = hash(vec2(col, seed)), run = P*(.10 + .16*m0) + .22*sin(P*(.5 + .4*m0) + m0*30.); g.y += (run + m0*7.)/size*.62; vec2 id = vec2(col, floor(g.y*.5)); // each column runs in its own time, in fits and starts
  float me = hash(id + seed*3.), you = fract(me*53.), it = fract(me*17.); if (it < .36) return vec4(0.);
  vec2 f = vec2(fract(g.x) - .5 - .34*(you - .5), (fract(g.y*.5) - .34)*2.); float r = .15 + .17*you;
  vec2 e = f; e.y *= e.y > 0. ? .66 : 1.05; float d = length(e)/r, trail = smoothstep(r*.62, r*.30, abs(f.x + .03*sin(g.y*5.)))*smoothstep(0., .15, f.y)*smoothstep(1.25, .3, f.y);
  float in_ = smoothstep(1., 1. - 5./(size*r*U), d); vec2 n = e/r;
  float shine = smoothstep(.34, .16, length(n - vec2(-.34, .42))) + .55*smoothstep(.55, .95, d)*in_*max(dot(n, vec2(.5, -.85)), 0.);
  return vec4(n*in_*d + vec2(f.x*4.*trail*(1. - in_), 0.), in_, shine*in_ + .10*trail*(1. - in_));
}
vec4 high(vec2 p) {
  vec2 q = stage(p), H = .5*R/U; vec4 a = drops(q, 1.02, 3.), b = drops(rot(.0)*q + vec2(.31, .4), .52, 11.); vec4 w = a.z > .01 ? a : b; float wet = max(a.z, b.z);
  vec2 v = q - w.xy*vec2(1.05, 1.25)*(a.z > .01 ? .95 : .55);                                                                      // through a drop everything stands on its head
  // the whirl: a tilted disc of ash. Its axis sways, and with it the ground under the feet
  float lean = .42 + .30*sin(P*.52) + .10*sin(P*.91 + 1.); vec2 e = rot(lean)*(v - vec2(.35*sin(P*.37), H.y*.10 + .25*sin(P*.43))); e.y *= 2.15 + .35*sin(P*.33); float r = length(e) + .05;
  vec2 z = rot(P*.33 + 2.3*log(r))*e, s = z*(1.15/(.55 + .30*r)); float n = fbm(s*1.15 + 4.), n2 = fbm(s*1.15 + 4. + .10*normalize(z + .001)), arm = noise(rot(1.1)*s*.8 + 11.), fine = noise(s*6.5)*.6 + noise(s*13.)*.4;
  float lit = clamp(.50 + (n - n2)*5.5, 0., 1.), ash = smoothstep(.30, .72, n + .25*(arm - .5));
  vec3 cold = mix(vec3(.030, .060, .085), vec3(.60, .72, .80), L), c = mix(cold, mix(vec3(.42, .52, .55), vec3(.90, .94, .94), L), ash*(.30 + .85*lit));
  c = mix(c, mix(vec3(.30, .44, .27), vec3(.72, .84, .68), L)*(.5 + .8*lit), smoothstep(.52, .78, arm)*.62);                       // a sickly green in it
  c = mix(c, mix(vec3(.46, .24, .13), vec3(.92, .72, .58), L)*(.45 + .8*lit), smoothstep(.40, .20, arm)*smoothstep(.35, .6, n)*.75); // and what is left of the brown powder
  c *= mix(.74 + .52*fine, .90 + .18*fine, L); c += mix(vec3(.50, .62, .62), vec3(.10), L)*exp(-r*1.1)*.50;                                                 // pale in the middle, never a hole
  c *= 1. - .45*smoothstep(1.2, 5., r)*(1. - .7*L);
  c = mix(c, c*mix(.62, .90, L) + mix(vec3(.05, .10, .12), vec3(.06, .09, .10), L), 1. - wet);                                      // the pane is dull with cold, the drops are clear
  float rimmed = wet*smoothstep(.55, 1., length(w.xy)); c *= 1. - .55*rimmed*(1. - .55*L);
  c += mix(vec3(.85, 1., 1.), vec3(.5), L)*max(a.w, b.w*(1. - a.z))*.80;
  return vec4(c, 1. + .3*L);
}` };
