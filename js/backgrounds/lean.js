/* Lean. Thick violet syrup, slower at every dose. Low: wide folds of it, heavy and glossy. Medium: long threads hang down and drip very
   slowly, like the slow, nodding state it is known for. High: nearly black and so thick that the bubbles are stuck in it.
   Source: the guide's text for each dose, and its description of the drink. The syrup is a choice of this guide */
LOOKS.lean = { lift: 0.40, code: `
float folds(vec2 q, float t) {
  for (int i = 1; i < 4; i++) { float f = float(i); q += .52/f*vec2(sin(f*1.5*q.y + t + 1.3*f), cos(f*1.3*q.x - t*.8 + 2.1*f)); }
  return .5*sin(q.x*1.9 + q.y*1.1) + .30*sin(q.y*2.6 - q.x*.9 + 1.) + .14*sin(q.x*4.3 + q.y*2.);
}
vec3 gloss(vec3 n) { // a window and a long pink lamp, mirrored in something wet
  vec3 r = reflect(vec3(0., 0., -1.), n);
  float win = smoothstep(.08, .16, r.x + .62)*smoothstep(.62, .54, r.x + .62)*smoothstep(.20, .27, r.y)*smoothstep(.74, .66, r.y);
  win *= 1. - .85*smoothstep(.03, .015, abs(r.x + .30));
  float lamp = smoothstep(.16, .02, abs(r.y + .52 + .2*r.x));
  return vec3(.98, .90, 1.)*win*.62 + vec3(1., .34, .72)*lamp*.42;
}
vec4 low(vec2 p) {
  vec2 q = p*.50 + vec2(3., 1.); float t = P*.17, e = .012, h = folds(q, t);
  vec2 g = vec2(folds(q + vec2(e, 0.), t) - h, folds(q + vec2(0., e), t) - h)/e;
  vec3 n = normalize(vec3(-g*.44, 1.)); float thin = smoothstep(.55, -.75, h), lit = clamp(dot(n, normalize(vec3(-.5, .65, .6))), 0., 1.);
  vec3 c = mix(vec3(.20, .04, .42), vec3(.66, .16, .74), thin)*(.22 + .95*lit*lit) + vec3(.95, .26, .60)*sq(1. - n.z)*.42*smoothstep(-.4, .4, -n.y);
  c += K*.10*exp(-length(p)*.5);
  if (L > .5) c = mix(vec3(.64, .46, .94), vec3(.96, .66, .96), thin)*(.74 + .30*lit) + vec3(.10, .02, .05)*sq(1. - n.z);
  return vec4(c + gloss(n), 1.);
}
float drop(float y, float foot, float big, float thin, float wet) { // how thick a thread is at height y (0 = the top edge, down is less)
  if (y < foot) return sqrt(max(big*big - (y - foot)*(y - foot), 0.));
  float up = (y - foot)/(big*1.7);
  return mix(thin, big, exp(-up*up)) + wet*exp(y*1.9)*smoothstep(0., .5, y - foot);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/U, all = R/U; float top = s.y - all.y;
  vec3 c = mix(vec3(.30, .08, .36), vec3(.07, .03, .16), smoothstep(0., 5., length(p + vec2(.6, .2))));
  if (L > .5) c = mix(vec3(.96, .84, .98), vec3(.86, .82, .97), smoothstep(0., 5., length(p)));
  for (int i = 0; i < 2; i++) { // lights of the room, far out of focus
    float f = float(i); vec2 g = s*(.52 + .26*f) + vec2(P*.012*(1. + f), f*3.), id = floor(g), w = fract(g) - .5; float m = hash(id + f*17.);
    if (m < .42) continue;
    w -= .34*(vec2(hash(id + 3.), hash(id + 8.)) - .5); float r = length(w), big = .16 + .15*m;
    c += mix(vec3(.80, .24, .66), vec3(.36, .30, .95), step(.5, m))*smoothstep(big, big - .035, r)*(.55 + .45*smoothstep(0., big, r))*(.10 + .13*m)*(L > .5 ? -.35 : 1.);
  }
  for (int j = 0; j < 3; j++) { // threads, the far ones first
    float f = float(j), near = f/2., x = s.x*mix(1.5, .82, near) + 5.3*f + .3, n = floor(x - .5), y = top*mix(1.35, .92, near);
    float R1 = 0., dx = 9., px = mix(.060, .012, near), wide = 0., low_ = 0.; vec4 it = vec4(0.);
    for (int k = 0; k < 2; k++) {
      float id = n + float(k), m = hash(vec2(id, f + 2.)), m2 = hash(vec2(id + 40., f + 5.)), t = P/(17. + 9.*m) + m2*7., h = fract(t);
      // it fills at the foot, gets longer, lets one drop go and draws back
      float grow = smoothstep(0., .80, h)*smoothstep(1., .90, h), foot = -(.7 + 5.2*m*m + (1.1 + 1.1*m2)*grow), big = .10 + .11*m2 + .05*grow, thin = mix(.040, .022, grow) + .012*m;
      float cx = id + .5 + .46*(m2 - .5) + .03*sin(y*.8 + P*.23 + m*9.), o = abs(x - cx), wet = .30 + .16*m; if (o > .30 + wet*exp(y*1.9)) continue;
      float a = drop(y, foot, big, thin, wet), round_ = 0.;
      float way = fract(P*.035 + m*3.), bead = -1.7 - 3.*way; a += .05*exp(-sq((y - bead)*5.))*smoothstep(0., .14, way)*smoothstep(1., .80, way)*smoothstep(foot + .2, foot + .7, bead);
      float let_ = smoothstep(.86, .885, h), gone = foot + .20 - .35*let_ - pow(clamp((h - .87)/.13, 0., 1.), 1.6)*R.y/U*mix(1.35, .92, near), bd = (.085 + .04*m2)*let_ + .001, fall = step(.86, h)*sqrt(max(bd*bd - (y - gone)*(y - gone)*.8, 0.));
      if (fall > a) { a = fall; round_ = 1.; }
      if (a - o > R1 - dx) { R1 = a; dx = o; wide = x - cx; it = vec4(foot, big, thin, wet); low_ = round_; }
    }
    float on = smoothstep(-px, px, R1 - dx)*smoothstep(.002, .03, R1); if (on < .002) continue;
    float dR = low_ > .5 ? 0. : (drop(y + .015, it.x, it.y, it.z, it.w) - drop(y, it.x, it.y, it.z, it.w))/.015, u = clamp(wide/max(R1, .001), -1., 1.); vec3 nrm = normalize(vec3(u, clamp(-dR, -1.5, 1.5)*.8, sqrt(max(1. - u*u, 0.)) + .08));
    float lit = clamp(dot(nrm, normalize(vec3(-.55, .55, .62))), 0., 1.), back_ = pow(max(1. - abs(nrm.z), 0.), 1.6), foot_ = smoothstep(.1, -.9, nrm.y);
    vec3 k_ = mix(vec3(.24, .05, .40), vec3(.62, .16, .72), .25 + .75*lit)*(.40 + .70*lit) + vec3(.95, .30, .74)*(foot_*.42 + back_*.30);
    k_ += vec3(1., .92, 1.)*smoothstep(.13, .05, abs(u + .46))*smoothstep(-.5, .2, nrm.y)*.50*near;
    if (L > .5) k_ = mix(vec3(.58, .36, .88), vec3(.88, .60, .96), .2 + .8*lit) + vec3(.2, .1, .1)*foot_ + vec3(.3)*smoothstep(.13, .05, abs(u + .46))*near;
    c = mix(c, mix(c, k_, mix(.55, 1., near)), on);
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 q = p*.34 + vec2(1., 4.); float t = P*.055, e = .012, h = folds(q, t);
  vec2 g = vec2(folds(q + vec2(e, 0.), t) - h, folds(q + vec2(0., e), t) - h)/e;
  vec3 n = normalize(vec3(-g*.36, 1.)); float lit = clamp(dot(n, normalize(vec3(-.5, .65, .6))), 0., 1.);
  vec3 c = mix(vec3(.030, .012, .065), vec3(.16, .045, .24), lit*lit) + vec3(.32, .07, .30)*sq(1. - n.z)*.40;
  if (L > .5) c = mix(vec3(.50, .42, .68), vec3(.68, .56, .82), lit);
  vec2 s = gl_FragCoord.xy/U;
  for (int i = 0; i < 4; i++) { // bubbles, deep ones first. They push up a little and get nowhere
    float f = float(i), z = f/3., size = mix(.55, 1.55, z); vec2 w = (s + g*.02)/size + f*3.7, id = floor(w); float m = hash(mod(id, 83.) + f*5.); if (m < .34) continue;
    float m2 = hash(mod(id, 83.) + f*5. + 31.);
    vec2 b = fract(w) - .5 - .30*(vec2(m2, hash(mod(id, 83.) + 9.)) - .5) - vec2(.010*sin(P*.3 + m*20.), .035*sin(P*(.22 + .1*m2) + m*30.));
    float r = (.10 + .24*m2*m2 + .04*m)*(1. + .02*sin(P*.4 + m*9.)), l = length(b*vec2(1. + .07*sin(P*.22 + m*30.), 1.))/r, px = (1. + 3.*(1. - z))/U/size/r, on = smoothstep(1. + px, 1. - px, l);
    c *= 1. - .40*exp(-max(length(b + vec2(-.02, .05)) - r, 0.)/r*4.)*(1. - on)*(.4 + .6*z)*(1. - .7*L);
    if (on < .002) continue;
    vec2 o = b/r; float rim = smoothstep(.62, .98, l), up = dot(o, vec2(-.55, .83)), deep = mix(.30, 1., z);
    vec3 k = c*mix(1.55, .62, l*l) + mix(vec3(.46, .18, .78), vec3(.94, .42, .84), clamp(.5 - .5*up, 0., 1.))*rim*(.16 + .55*abs(up))*deep*(1. - L);
    if (L > .5) k = mix(c*mix(1.16, .96, l*l), mix(vec3(.52, .30, .80), vec3(.86, .50, .86), clamp(.5 - .5*up, 0., 1.)), rim*(.25 + .55*abs(up))*deep);
    k += vec3(.90, .84, 1.)*(smoothstep(.20, .10, length((o - vec2(-.40, .48))*mat2(.8, .6, -.6, .8)*vec2(1.7, .9)))*.62 + smoothstep(.10, .03, length(o - vec2(.38, -.50)))*.30)*deep;
    c = mix(c, k, on);
  }
  c += gloss(n)*vec3(.34, .30, .42)*mix(1., .5, L);
  return vec4(c, 1.);
}` };
