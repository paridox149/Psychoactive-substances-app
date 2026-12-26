/* Lanca-perfume (ethyl chloride, the "perfume lance" of the old Brazilian Carnival). Low: confetti and a cold fine spray, over quickly.
   Medium: paper streamers stagger and swing, and every movement comes back as an echo. High: the colours freeze over, and the beat of the
   light turns uneven and stops now and then.
   Sources: the guide's text for each dose (sudden giddiness, sounds that ring and echo; a drunken rush, legs that give way; near anaesthesia,
   blackout, a heart that can lose its rhythm) and its look, a clear and very cold liquid in small spray tubes; Broussard 2000 (PubMed
   10641945): a death after ethyl chloride was inhaled. That Carnival stands for the rush and frost for the danger is a choice of this guide */
LOOKS.lanca = { lift: 0.60, code: `
vec3 party(float h) { return five(h, vec3(1., .24, .52), vec3(1., .76, .10), vec3(.10, .80, .62), vec3(.16, .58, 1.), vec3(.68, .34, 1.)); }
vec2 field(vec2 p) { vec2 s = gl_FragCoord.xy/R; return vec2((s.x - .5)*R.x, (s.y - .5)*R.y)/U; }
vec4 low(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; float px = 1.3/U;
  vec3 c = mix(mix(vec3(.10, .05, .20), vec3(.93, .95, 1.), L), mix(vec3(.04, .16, .26), vec3(.88, .97, 1.), L), smoothstep(-half_.y, half_.y, q.y + .8*sin(q.x*.5 + P*.1)));
  // the spray: a cone of fine cold mist out of one corner, in short puffs
  vec2 from = vec2(-half_.x - .3, half_.y*.10), z = q - from; z = rot(-.42)*z; float r = length(z), v = atan(z.y, z.x), when = mod(P, 7.), puff = smoothstep(0., .5, when)*exp(-max(when - 1.0, 0.)*.62);
  float reach = 1.2 + 6.5*(1. - exp(-when*.9)), cone = smoothstep(.42, .05, abs(v))*smoothstep(reach, reach*.35, r);
  float mist = cone*(.35 + .9*fbm(vec2(v*7., r*1.3 - P*1.7)))*puff*1.5/(.7 + r*.30);
  c = mix(c, mix(vec3(.66, .90, 1.), vec3(.42, .74, .98), L), clamp(mist, 0., .85));
  for (int i = 0; i < 2; i++) { // single drops that glitter in it
    float f = float(i), n = 60. + 26.*f; vec2 g = vec2(v*n*.42, log(r + .2)*(7. + 3.*f) - P*(1.5 + .5*f)); vec2 id = floor(g); float h = hash(id + f*31.); vec2 e = fract(g) - .5 - .5*(vec2(h, hash(id + 5.)) - .5);
    c += vec3(.85, .97, 1.)*smoothstep(.20, .04, length(e))*step(.45, h)*cone*puff*(1. - .3*L)*.8;
  }
  for (int i = 0; i < 4; i++) { // confetti, from far to near: round and square bits of paper that turn over as they fall
    float f = float(i), k = 2.15 - .40*f, fall = .24 + .08*f; vec2 g = q*k; g.y += mod(P*fall*k, 211.); g.x += .35*sin(P*.4 + g.y*.35 + f*2.) + f*3.7; vec2 id = floor(g); vec2 me = vec2(id.x, mod(id.y, 211.)); float h = hash(me + f*19.), h2 = hash(me + 7.3 + f);
    if (h2 < .62 - .07*f) continue;
    vec2 e = fract(g) - .5 - .42*(vec2(hash(me + 2.1), hash(me + 4.7)) - .5); float turn = P*(.7 + .8*h) + h*40., tilt = cos(turn); e = rot(h*6.3 + .5*sin(P*.7 + h*20.))*e; e.y /= max(abs(tilt), .10);
    float size = .20 + .06*h2, e2 = px*k*(1. + (3. - f)*.9), d = h2 > .80 ? length(e) - size : box(e, vec2(size*.92), .03), on = ink(d, e2/max(abs(tilt), .35));
    vec3 k3 = party(h*1.7 + f*.13); k3 = mix(k3, vec3(1.), .26*L); k3 *= mix(mix(.62, .86, L) + .10*tilt, .80 + .30*tilt, smoothstep(-.14, .14, tilt)); k3 += vec3(1.)*pow(max(tilt, 0.), 14.)*.22;
    float far = 1. - f/3.; c *= 1. - .28*smoothstep(.10, -.06, (h2 > .80 ? length(e + vec2(.0, -.05)) - size : box(e + vec2(0., -.05), vec2(size), .03)))*(1. - L)*(1. - far);
    c = mix(c, mix(k3, c, far*.45), on);
  }
  return vec4(c, 1.);
}
// A paper streamer wound into a spiral, hanging from the upper edge. x: from its axis, y: length below the edge
vec4 curl(vec2 q, float wide, float rise, float turn, float px, vec3 tone) {
  float a = q.y*rise + turn, edge_ = 0.; vec4 o = vec4(0.); float pitch = TAU/rise, th = pitch*.27;
  for (int j = 0; j < 2; j++) { // the half in front, then the half behind
    float s = j == 0 ? 1. : -1., x = clamp(q.x/wide, -1., 1.), bow = s*sqrt(max(1. - x*x, 0.))*pitch*.17, y = q.y + bow - asin(x)*s/rise - (j == 0 ? 0. : pitch*.5);
    float m = (y + turn/rise)/pitch, d = abs(fract(m) - .5)*pitch, on = ink(d - th, px)*ink(abs(q.x) - wide, px); on *= 1.;
    vec3 k = tone*(j == 0 ? .62 + .42*(1. - x*x) + .18*x : .30 + .16*(1. - x*x)); if (L > .5) k = mix(tone, vec3(1.), j == 0 ? .10 + .30*(1. - x*x) : .0)*(j == 0 ? 1. : .80);
    k *= 1. - .20*smoothstep(th*.55, th, d); o.rgb += k*on*(1. - o.a); o.a += on*(1. - o.a);
  }
  return o;
}
vec4 mid(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; float px = 1.3/U, more = clamp(half_.x/2.05, 1., 2.6), lurch = sin(P*.75) + .6*sin(P*1.22 + 1.); // the ground tips
  vec3 c = mix(mix(vec3(.16, .03, .20), vec3(1., .92, .95), L), mix(vec3(.05, .08, .28), vec3(.90, .94, 1.), L), smoothstep(-half_.y, half_.y, q.y));
  q = rot(.10*lurch)*q;
  vec2 o1 = vec2(-half_.x*1.15, -half_.y*.9); float wave = 0.; // rings of an echo run through the picture and shake what they touch
  for (int i = 0; i < 2; i++) { float f = float(i), r = length(q - (i == 0 ? o1 : vec2(half_.x*1.2, half_.y*1.1))), n = r*.62 - P*.36 + f*.4, e = fract(n) - .5; wave += exp(-e*e*70.)*exp(-r*.12); }
  c += mix(vec3(.24, .16, .42), vec3(-.05, -.04, .0), L)*wave*.8;
  for (int i = 0; i < 3; i++) { // back to front: the late pale echo, the nearer one, the streamers themselves
    float back = 2. - float(i), t = P*.86 - back*.42;
    for (int j = 0; j < 5; j++) {
      float f = float(j), h = fract(f*.382 + .37), lean = .15*sin(t*.75 + f*1.7) + .10*sin(t*1.22 + f*2.9 + 1.), y = half_.y*1.12 - q.y, len = half_.y*(1.05 + .85*fract(f*.618 + .2));
      float x0 = half_.x*2.2*((f + .5)/5. - .5) + .15*sin(f*5.), x = q.x - x0 - lean*y*(.35 + .13*y) - .16*sin(y*1.6 - t*1.4 + f*2.)*smoothstep(0., 2., y) - wave*.05*sin(P*1.7);
      if (y > len + .3) continue;
      float w = (.25 + .11*h)*min(more, 1.4)*mix(1., .40, smoothstep(len*.45, len, y)); if (abs(x) > w + .05) continue; vec3 tone = party(f*.2 + .03);
      vec4 k = curl(vec2(x, y), w, 7.4 - 2.2*h, t*(.36 + .22*h)*(h > .5 ? 1. : -1.), px*(1. + back*2.5), tone); k *= smoothstep(len + .02, len - .55, y);
      c = mix(c, back > .5 ? mix(c, k.rgb/max(k.a, .01), .55) : k.rgb/max(k.a, .01), k.a*(back > 1.5 ? .28 : back > .5 ? .46 : 1.)*(back > .5 ? 1. - .60*L : 1.));
    }
  }
  return vec4(c, 1.);
}
// One fern of frost along +y: a stem, needles at 60 degrees on both sides, and finer needles on those. Gives how much ice is there
float fern(vec2 q, float long_, float grow, float px, float seed) {
  q.x += .16*sin(q.y*1.5/long_ + seed)*q.y; float left = step(q.x, 0.); q.x = abs(q.x);
  float gap = .20, y0 = q.y - q.x*.577 + left*gap*.5, k = floor(y0/gap + .5), h = hash(vec2(k + 40., seed + left)), u = q.x*1.1547, w = (y0 - k*gap)*.866; // u: along the needle, w: across it
  float at = k*gap/long_, reach = long_*.52*(1. - at*.92)*smoothstep(-.02, .12, at)*(.62 + .55*h)*grow; reach *= step(at, 1.)*step(0., k);
  float on = ink(q.x - .020*(1. - q.y/long_/1.05), px)*step(0., q.y)*step(q.y, long_*grow);
  on = max(on, ink(abs(w) - .012*(1. - u/max(reach, .01)) - .002, px)*step(u, reach));
  float g2 = .062, side = step(w, 0.), v = abs(w), u0 = u - v*.577 + side*g2*.5, m = floor(u0/g2 + .5), a2 = (u0 - m*g2)*.866, l2 = min(gap*.46, (reach - m*g2)*.45)*(.6 + .5*hash(vec2(m + 9.*k, seed + side)));
  on = max(on, ink(abs(a2) - .0065, px)*step(v*1.1547, l2)*step(.0, m)*.80);
  return on;
}
vec4 high(vec2 p) {
  vec2 q = field(p), half_ = R/U*.5; float px = 1.1/U, more = clamp(half_.x/2.05, 1., 1.9);
  // a beat that is late, comes weaker, or does not come at all
  float t = P*.92, n = mod(floor(t), 512.), f = fract(t), h = rand(n*1.7 + 3.), miss = step(.30, h)*step(.17, rand(floor(n/5.) + 40.)), late = .30*rand(n + 9.), b = max(f - late, 0.), beat = miss*smoothstep(0., .20, b)*exp(-max(b - .20, 0.)*3.4)*(.45 + .55*rand(n + 5.))*smoothstep(1., .82, f);
  vec3 cold = mix(vec3(.035, .07, .15), vec3(.88, .93, .98), L), c = cold; float out_ = 0.;
  for (int i = 0; i < 9; i++) { // the confetti hangs still behind the ice, out of focus, and loses its colour
    float g = float(i), r = (.34 + .34*fract(g*.618 + .4))*more; vec2 z = q - half_*vec2(1.6*(fract(g*.755 + .2) - .5), 1.6*(fract(g*.570 + .4) - .5)); if (dot(z, z) > r*r*2.2) continue;
    z = rot(g*1.3 + .06*sin(P*.21 + g))*(z + .05*vec2(sin(P*.19 + g), cos(P*.17 + g*2.))); float o = mod(g, 2.) < .5 ? length(z) - r : box(z, vec2(r*.88), r*.25), on = smoothstep(r*.12, -r*.24, o); vec3 k = party(g*.2 + .04); float grey = dot(k, vec3(.30, .50, .20)), left = .5 + .5*sin(P*.13 + g*2.3); k = mix(vec3(grey), k, .22 + .55*left);
    if (L < .5) c += k*on*(.16 + .34*beat); else c = mix(c, mix(k, vec3(1.), .30), on*(.30 + .34*beat));
  }
  float edge = min(half_.x - abs(q.x), half_.y - abs(q.y)), film = smoothstep(1.5*more, .0, edge + .9*(fbm(q*1.1 + 5.) - .45)), ice = 0.;
  c = mix(c, mix(vec3(.22, .36, .54), vec3(.66, .80, .93), L), film*.72*(.80 + .10*noise(rot(.6)*q*9.) + .10*noise(rot(2.0)*q*8.)));
  vec2 dir = vec2(.983, .185);
  for (int i = 0; i < 12; i++) { // ferns of frost, grown in from all sides
    float g = float(i); dir = mat2(.8660, .5, -.5, .8660)*dir; vec2 at = dir/max(abs(dir.x), abs(dir.y))*(half_ + .08), z = q - at; float long_ = (1.5 + 1.0*fract(g*.618 + .15))*more; if (dot(z, z) > long_*long_*1.15) continue; // too far away
    vec2 to = normalize(-at*vec2(1., .55) + vec2(sin(g*5.), cos(g*3.7))*1.5); z = vec2(z.x*to.y - z.y*to.x, dot(z, to)); if (z.y < -.25 || z.y > long_*1.02 || abs(z.x) > long_*.30 + .10) continue;
    float grow = .80 + .16*sin(P*.11 + g*1.9), k = fern(z/more, long_/more, grow, px/more, g)*smoothstep(1.15, .35, z.y/long_)*(.75 + .35*fract(g*.382)); ice = max(ice, k);
  }
  c = mix(c, mix(vec3(.70, .88, 1.)*(.80 + .20*beat), vec3(.38, .62, .86), L), clamp(ice, 0., 1.)*mix(.80, .70, L));
  if (L < .5) c *= .80 + .20*beat;
  return vec4(c, 1.);
}` };
