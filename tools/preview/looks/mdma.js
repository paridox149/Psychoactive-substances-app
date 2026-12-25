/* MDMA. Low: soft balls of light drift towards each other and join. Medium: waves of warm light in one rhythm carry them all. High: the same
   light jitters and is seen double in shimmering heat, and the balls stay apart.
   Sources: the guide's text for each dose (closeness at a low dose; at a high one no more of it, but heat, strain and vision that blurs or
   jitters); Downey 2012 (doi 10.1016/j.forsciint.2012.02.025): 22 % failed the tests of balance and gaze four hours after 100 mg. Closeness
   shown as light that joins is a choice of this guide */
LOOKS.mdma = { lift: 0.55, code: `
vec3 warm(float t) { return five(t, vec3(1., .22, .40), vec3(1., .42, .24), vec3(1., .70, .20), vec3(1., .46, .52), vec3(.86, .22, .62)); }
vec2 field(vec2 p) { vec2 s = gl_FragCoord.xy/R; return vec2((s.x - .5)*R.x, (s.y - .5)*R.y)/U; }
vec4 low(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; float more = clamp(half_.x/2.05, 1., 1.6);
  vec3 c = mix(mix(vec3(.13, .03, .13), vec3(1., .90, .86), L), mix(vec3(.24, .06, .12), vec3(1., .94, .84), L), .5 + .5*sin(q.y*.5 + P*.1));
  float d = 9., sum = 0., halo = 0.; vec3 tone = vec3(0.), air = vec3(0.);
  for (int i = 0; i < 5; i++) { // five pairs: each two come together, stay for a while and part again
    float f = float(i), h = rand(f*2.7 + 1.), a = f*2.4 + P*.10*(h > .5 ? 1. : -1.), close = .5 + .5*cos(P*.36 + f*1.9); close = smoothstep(0., 1., close);
    vec2 mid_ = half_*vec2(1.5*(fract(f*.618 + .2) - .5)*1.25, 1.55*(f/4. - .5)) + .30*vec2(sin(P*.17 + f*3.), cos(P*.15 + f*2.));
    vec2 way = vec2(cos(a), sin(a))*mix(1.65, .42, close)*more;
    for (int j = 0; j < 2; j++) {
      float g = float(j), r = (.40 + .28*rand(f*5. + g*3.))*more*(1. + .10*close); vec2 z = q - mid_ - way*(g*2. - 1.)*.62; float o = length(z), e = o - r;
      vec3 k = warm(f*.23 + g*.37 + P*.012); float w = exp(-max(e, -.3)*5.);
      tone += k*w; sum += w; d = smin(d, e, .62*more);
      air += k*exp(-o*o/(r*r)*.42)*(.40 + .35*close); halo += exp(-max(e, 0.)*2.2)*.35;
    }
  }
  tone /= sum + 1e-4; float in_ = ink(d - .02, .09), deep = clamp(-d*1.7, 0., 1.);
  if (L < .5) {
    c += air*.62;
    vec3 ball = tone*(.62 + .30*deep) + mix(vec3(1., .80, .50), vec3(1., .93, .84), deep)*deep*deep*.75 + tone*exp(-abs(d + .05)*16.)*.55;
    c = mix(c, ball, in_*.92);
    return vec4(c, .55 + .45*clamp(halo + in_, 0., 1.));
  }
  c = mix(c, mix(tone, vec3(1.), .45), clamp(halo*.55, 0., .7)); c = mix(c, mix(tone, vec3(1., .96, .82), deep*.85), in_*.95);
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; q = rot(.16)*q;
  float beat = .5 + .5*sin(P*2.2), t = P*.9, more = clamp(half_.x/2.05, 1., 1.5);
  vec3 c = mix(mix(vec3(.17, .02, .12), vec3(.30, .06, .04), smoothstep(-4., 4., q.y)), mix(vec3(1., .84, .84), vec3(1., .92, .78), smoothstep(-4., 4., q.y)), L);
  float a = 0.;
  for (int i = 0; i < 8; i++) { // sheets of light, one behind the other, all moving to the same beat
    float f = float(i), y0 = half_.y*1.18*(1. - f/3.5), k = q.x*.80/more + f*.20;
    float amp = .42 + .13*beat, wave = amp*sin(k*1.25 - t) + .24*sin(k*2.1 - t*1.0 + .8) , y = y0 + wave*1.25, slope = cos(k*1.25 - t);
    float d = y - q.y; vec3 tone = warm(f*.115 + .05*q.x + .02*P), high_ = mix(tone, vec3(1., .88, .62), .62);
    float sheet = smoothstep(-.02, .02, d)*exp(-max(d, 0.)*(1.05 - .25*slope)), rim = exp(-d*d*620.) , near = exp(-abs(d)*5.);
    float fold = .5 + .5*sin(q.x*5.2/more + f*1.3 + 1.2*sin(q.x*1.7 + t*.5) - t*.6); // threads hang in it, like in a curtain
    if (L < .5) c = mix(c, tone*(.46 + .34*fold + .10*beat), sheet*.62) + high_*(rim*.62 + near*.22)*(.80 + .20*beat);
    else c = mix(mix(c, mix(tone, vec3(1.), .30 + .22*fold), sheet*.66), vec3(1., .97, .84), clamp(rim*.8 + near*.25, 0., 1.));
    // the balls ride on the waves, side by side
    float gap = 1.45*more, n = q.x/gap + .5*mod(f, 2.) - P*.05, j = floor(n), x = (j + .5 - .5*mod(f, 2.) + P*.05)*gap, kx = x*.80/more + f*.20;
    float by = y0 + 1.25*(amp*sin(kx*1.25 - t) + .24*sin(kx*2.1 - t + .8)) + .10, r = (.15 + .12*rand(mod(j, 97.) + f*9.))*more*(.92 + .16*beat), o = length(q - vec2(x, by));
    vec3 ball = mix(vec3(1., .93, .74), tone, smoothstep(.2, 1., o/r)*.8);
    if (L < .5) c += ball*exp(-o*o/(r*r)*.75)*.34; c = mix(c, ball*(L > .5 ? 1. : 1.05), ink(o - r, .035));
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; float more = clamp(half_.x/2.05, 1., 1.5);
  // heat: the air trembles and rises
  float h1 = noise(vec2(q.x*1.3, q.y*1.1 - P*1.1)), h2 = noise(vec2(q.x*3.1 + 7., q.y*2.3 - P*1.9));
  q += vec2((h1 - .5)*.34 + (h2 - .5)*.15, (h2 - .5)*.10);
  float burst = smoothstep(.1, .8, sin(P*.83) + .4*sin(P*1.91)), shake = .045*sin(P*15.)*burst, two = .19 + .08*sin(P*.7); // quick small jerks of the eyes, in bursts
  vec3 c = mix(mix(vec3(.17, .015, .03), vec3(1., .84, .72), L), mix(vec3(.46, .10, .02), vec3(1., .72, .46), L), smoothstep(half_.y, -half_.y, q.y + (h1 - .5)*2.));
  for (int k = 0; k < 2; k++) { // everything twice
    float s = float(k)*2. - 1.; vec2 z = q + vec2(s*two + shake, s*.05); vec3 cast = k == 0 ? vec3(1., .30, .10) : vec3(1., .66, .22);
    for (int i = 0; i < 4; i++) { // the waves have lost their common beat
      float f = float(i), y = half_.y*(.85 - .56*f) + .40*sin(z.x*(1.1 + .23*f) - P*(.6 + .23*f) + f*2.) + .13*sin(z.x*4.3 + P*(1.1 - .3*f) + f), d = abs(z.y - y);
      vec3 l = mix(cast, vec3(1., .88, .70), exp(-d*20.));
      if (L < .5) c += l*(exp(-d*d*260.)*.50 + exp(-d*3.6)*.15); else c = mix(c, mix(cast, vec3(1., .96, .86), .35), exp(-d*d*200.)*.55 + exp(-d*3.4)*.14);
    }
    for (int i = 0; i < 5; i++) { // the balls keep their distance
      float f = float(i), r = (.34 + .24*rand(f + 3.))*more; vec2 at = half_*vec2(1.7*(fract(f*.618 + .35) - .5), 1.6*(f/4. - .5)) + .22*vec2(sin(P*.5 + f*2.), cos(P*.43 + f*3.));
      float o = length(z - at) - r, in_ = ink(o, .03);
      vec3 ball = mix(cast*.75, vec3(1., .84, .58), smoothstep(-.02, -r, o)*.9);
      c = mix(c, ball, in_*.46); c += (L < .5 ? 1. : -.12)*cast*(exp(-o*o*420.)*.42 + exp(-max(o, 0.)*3.)*.12*(1. - in_));
    }
  }
  float edge = length((gl_FragCoord.xy/R - .5)*vec2(1.5, 1.35)); c *= 1. - .62*smoothstep(.42, 1.0, edge)*(1. - .8*L);
  return vec4(c, 1.);
}` };
