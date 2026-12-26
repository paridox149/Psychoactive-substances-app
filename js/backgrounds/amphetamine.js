/* Amphetamine. Low: scattered needles, blue and orange like the tablets, turn until all point the same way. Medium: beads race along parallel
   lanes. High: too many lanes at once, tangled, and they cross in every direction.
   Sources: the guide's text for each dose ("less scattered rather than speeded up"; strong drive and absorbing tasks; racing thoughts that no
   longer lead anywhere) and its description of the tablets and beaded capsules. The picture is a choice of this guide: at these doses
   amphetamine shows nobody pictures */
LOOKS.amphetamine = { lift: 0.34, code: `
const vec3 BLUE = vec3(.16, .46, 1.), ORANGE = vec3(1., .47, .08), GOLD = vec3(1., .78, .30);
vec4 needles(vec2 q, float t, float seed) { // colour and cover of one layer of compass needles
  vec2 id = floor(q); id.x = floor(q.x + .5*mod(id.y, 2.)); vec2 f = vec2(fract(q.x + .5*mod(id.y, 2.)), fract(q.y)) - .5;
  float me = hash(id + seed), you = hash(id + seed + 31.);
  float ph = fract(t/18. - (id.x*.35 + id.y*.65)*.045 + me*.05);                 // the order comes as a wave from below
  float loose = (1. - smoothstep(.03, .15, ph)) + smoothstep(.72, 1., ph)*1., swing = exp(-max(ph - .10, 0.)*30.)*sin(max(ph - .10, 0.)*88.)*step(.10, ph);
  float v = 1.12 + (me - .5)*5.6*clamp(loose, 0., 1.) + .36*(you - .5)*swing*2. + .05*sin(t*1.3 + me*30.);
  float s = sin(v), c = cos(v); vec2 a = vec2(c*f.x + s*f.y, -s*f.x + c*f.y);     // x runs along the needle
  float px = 1.6/U, wide = .10*(1. - abs(a.x)/.47), d = abs(a.y) - wide;
  float on = smoothstep(px, -px, d)*step(abs(a.x), .47);
  vec2 f2 = f - vec2(.05, -.07); vec2 b = vec2(c*f2.x + s*f2.y, -s*f2.x + c*f2.y);
  float shade = smoothstep(.07, -.05, abs(b.y) - .10*(1. - abs(b.x)/.47))*step(abs(b.x), .47);
  float up = dot(vec2(-s, c)*sign(a.y), normalize(vec2(-.5, .85)));              // two flanks, one in the light
  vec3 col = mix(BLUE, ORANGE, smoothstep(-.02, .02, a.x));
  col = col*(.62 + .55*max(up, 0.)) + vec3(1., .95, .85)*(.50*pow(max(up, 0.), 3.) + .35*smoothstep(.02, .0, abs(a.y))*.6);
  col = mix(col*.42, col, .55 + .45*smoothstep(-.14, .14, up));
  float pin = length(f); col = mix(col, GOLD*1.1, smoothstep(.036 + px, .036 - px, pin));
  return vec4(col, on - shade*(1. - on)*.6);                                     // below 0: only a shadow
}
vec4 low(vec2 p) {
  vec3 top = mix(vec3(.035, .07, .20), vec3(.86, .91, 1.), L), foot = mix(vec3(.10, .055, .10), vec3(1., .93, .84), L);
  vec3 c = mix(foot, top, smoothstep(-5.5, 2.5, p.y)) + vec3(.9, .45, .12)*exp(-dot(p, p)*.13)*.22*(1. - L);
  vec4 n = needles(p*1.45 + vec2(3.3, P*.05), P - 4., 50.);                       // a second layer further down
  c = mix(c, mix(n.rgb*.34 + c*.4, mix(c, n.rgb, .30), L), max(n.a, 0.)); c *= 1. + min(n.a, 0.)*.35;
  n = needles(p*.84 + vec2(.1, P*.09), P, 0.);
  c *= 1. + min(n.a, 0.)*(.9 - .55*L);
  return vec4(mix(c, n.rgb, max(n.a, 0.)), 1.);
}
vec3 bead(vec2 q, float r, vec3 tone, out float on) { // a glossy bead, lit from the upper left
  float d = length(q)/r; vec3 n = vec3(q/r, sqrt(max(1. - d*d, 0.)));
  float l = clamp(dot(n, normalize(vec3(-.5, .65, .62))), 0., 1.);                // never above 1, also far away from the bead: the power below would overflow
  on = smoothstep(1. + 1.5/(r*U), 1. - 1.5/(r*U), d);
  tone = mix(tone, vec3(1.), .22*L);                                             // on a light page paler and flatter, so that a passing bead does not flicker
  return tone*mix(.40 + .72*l, .88 + .14*l, L) + vec3(1.)*pow(max(l, 0.), 28.)*mix(.8, .22, L) + tone*pow(max(1. - n.z, 0.), 3.)*.35*(1. - L);
}
vec4 mid(vec2 p) {
  vec2 q = rot(-1.12)*p;                                                        // the lanes run the way the needles point
  float g0 = .5 + .5*sin(q.y*.42 + .6), px = 1./U;
  vec3 c = mix(mix(vec3(.05, .05, .16), vec3(.02, .035, .12), g0), mix(vec3(.70, .85, 1.), vec3(1., .86, .72), smoothstep(.2, .8, g0)), L);
  for (int i = 1; i < 4; i++) { // first the lanes, from the far ones to the near ones
    float f = float(i), wide = .34 + .15*f, y = q.y/wide + f*.37, h = (fract(y) - .5)*wide, me = rand(floor(y) + f*17.);
    vec3 own = me < .5 ? BLUE : me < .85 ? ORANGE : GOLD;
    float rail = smoothstep(wide*.5 - .035, wide*.5 - .004, abs(h)), groove = sq(clamp(1. - abs(h + .10*wide)/(wide*.42), 0., 1.)), rim = smoothstep(2.4*px, .3*px, abs(abs(h) - wide*.5 + 2.*px));
    c = mix(c*(1. - .22*rail) + own*(groove*.060 + rim*.10)*(.4 + .3*f), mix(c, own, groove*.10 + rim*.14), L);
  }
  for (int i = 0; i < 4; i++) { // then the beads, so that no line ever crosses one
    float f = float(i), wide = .34 + .15*f, y = q.y/wide + f*.37, id = floor(y), h = (fract(y) - .5)*wide, me = rand(id + f*17.), r = wide*.27;
    float pace = (0.88 + .36*f)*(.85 + .30*me), gap = 5.8 + 2.3*f, x = (q.x - P*pace)/gap + me*9., n = floor(x), along = (fract(x) - .78)*gap;
    float kind = rand(mod(n, 211.) + id*7.3 + f*3.), far = .34 + .22*f, here = step(fract(kind*17.3), i == 0 ? .60 : i == 1 ? .28 : .38); if (here < .5) continue;
    vec3 tone = kind < .42 ? BLUE : kind < .86 ? ORANGE : GOLD;
    float tail = step(along, 0.)*exp(along*(1.5 - .1*f))*smoothstep(r*(1. + max(along, -3.6)*.22), r*(.2 + max(along, -3.6)*.05), abs(h));  // the light it draws behind it
    c = mix(c + tone*tail*.55*far, mix(c, tone, tail*.55*far), L);
    float on; vec3 b = bead(vec2(along, h), r, tone, on);
    c = mix(c, mix(b*(.45 + .55*far*1.3), b, L), i == 0 ? on*mix(.55, .32, L) : on);                                   // the farthest are pale, so that beads passing at once do not flicker
  }
  return vec4(c, 1. + .25*L);
}
vec4 high(vec2 p) {
  vec3 c = vec3(0.); float open = 1.;
  mat2 turn = rot(.5), more = rot(2.4);
  for (int i = 0; i < 6; i++) { // from the front to the back, until nothing more can be seen behind
    float f = float(i), wide = 1.08 - .05*f;
    vec2 q = turn*(p + vec2(f*1.7, -f*.9)); turn = more*turn;
    float w1 = q.x*.95 + P*.23 + f*2., w2 = q.x*2.15 - P*.19 + f, y = (q.y + .46*sin(w1) + .17*sin(w2))/wide, slope = .437*cos(w1) + .366*cos(w2);
    float id = floor(y), me = hash(vec2(id, f*7.)), st = sqrt(1. + slope*slope), h = (fract(y) - .5)*wide/st, r = .034, dark = 1. - .12*f*(1. - L);
    vec3 tone = me < .34 ? BLUE : me < .66 ? ORANGE : me < .80 ? vec3(1., .14, .32) : me < .90 ? GOLD : vec3(.52, .24, 1.);
    float way = fract(me*13.7) > .5 ? 1. : -1., gap = 3.4, x = q.x*way/gap - P*(.24 + .13*me) + me*5., n = floor(x), dx = (fract(x) - .80)*gap, along = dx*st, br = .135 + .05*fract(me*7.3 + n*.618);
    if (abs(h) < .36) {
      float on; vec3 b = bead(vec2(dx*way, h*st - slope*dx*way), br, tone, on);
      c += mix(b, b*.8 + .2, L)*on*open*dark; open *= 1. - on;
      float tail = step(along, 0.)*exp(along*1.5)*smoothstep(br*(1. + max(along, -2.)*.35), br*.15, abs(h))*.70;
      c += mix(tone*1.05, tone, L)*tail*open*dark; open *= 1. - tail;
      float wire = smoothstep(r + 1.2/U, r - 1.2/U, abs(h)), lit = .5 + .5*clamp(h/r, -1., 1.);
      c += mix(tone, vec3(.75, .8, 1.), .25)*mix(.20 + .42*lit, .8 + .2*lit, L)*wire*open*dark; open *= 1. - wire;
    }
    vec2 s = vec2(dx*way - .04, h*st - slope*dx*way + .08); float shade = max(smoothstep(.13, .02, abs(h + .06))*.45, smoothstep(br*1.7, br*.6, length(s))*.6);
    c += mix(vec3(.010, .008, .03), vec3(.62, .60, .82), L)*shade*open*(1. - .5*L); open *= 1. - shade*(1. - .5*L);
    if (open < .02) break;
  }
  c += mix(vec3(.055, .03, .13), vec3(.90, .90, 1.), L)*open;
  return vec4(c, 1. + .7*L);
}` };
