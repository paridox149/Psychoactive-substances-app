/* Ibogaine. Low: a root in the dark earth, and rings of gold that hum around it: sounds that hum, no visions yet. Medium: strips of film pass
   slowly, and in each frame lies another small landscape that is awake: hours of scenes, looked at like a film. High: roots fill the night, and
   one golden line runs through them like the line of a heart monitor. It pauses, stumbles and races: the danger of this dose is the heart.
   Sources: the guide's text for each dose (humming sounds, waking-dream scenes seen like a film, the most unstable heart rhythm); Brown and
   others 2019, 10.1080/02791072.2019.1598603 (44 people: scenes as in a dream, one after the other); 2025, 10.1371/journal.pone.0333296 */
LOOKS.ibogaine = { pace: 1, lift: 0.4, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
vec4 low(vec2 p) {
  vec2 soil = p; float plant = floor((p.x + 1.45)/6. + .5); p -= vec2(plant*6. - 1.45, plant*1.7); p.x *= 1. - 2.*mod(plant, 2.); float x0 = .22*sin(p.y*.55 + 1.) + .08*sin(p.y*1.7), wide = .34 + .055*(p.y + 2.) + .05*noise(vec2(p.y*1.6, 3.)) , x = p.x - x0;
  vec3 c = mix(vec3(.05, .022, .035), vec3(.13, .055, .05), noise(soil*.55 + 3.)); c += vec3(.34, .17, .03)*exp(-abs(x)*.62)*smoothstep(3., 1.8, abs(p.x))*(.6 + .4*sin(P*.35 + p.y*.4));
  float grit = noise(rot(.6)*soil*8.)*.5 + noise(rot(1.7)*soil*17.)*.5; c *= .78 + .44*grit;                                     // earth
  // root hairs: from both sides of the root, thin, hanging, each with a length of its own
  float side = x < 0. ? 0. : 1., ax = abs(x) - wide;
  for (int k = 0; k < 3; k++) {
    float g = float(k), n = k == 0 ? 8.5 : k == 1 ? 3.6 : 1.35, reach = k == 0 ? .55 : k == 1 ? 1.5 : 2.6, warp = .22*sin(ax*1.5 + g*5. + p.y*1.1 + side*4.) + .12*sin(ax*3.1 - p.y*1.9 + g*2. + side*9.);
    float drop = ax*(1.25 - .15*ax ) + 1.5*warp*min(ax, 1.3) + .05*sin(ax*4. + P*.3 + p.y), v = (p.y + drop)*n + side*37.4, id = floor(v), me = rand(id + 3. + g*11.), len = reach*(.25 + .75*me), at = .5 + .56*(rand(id + 9.) - .5);
    float d = abs(v - id - at)/n*.66, t = clamp(ax/len, 0., 1.), w = (k == 2 ? .085 : .026)*(1. - .85*t); if (ax < -.1 || ax > len) continue;
    vec3 k3 = k == 2 ? mix(vec3(.30, .13, .06), vec3(.86, .52, .18), smoothstep(w, -w, (v - id - at)/n)) : vec3(.88, .60, .26)*(k == 0 ? .55 : .70)*(1. - .5*t); c = mix(c, k3, smoothstep(w + .010, w*.5, d));
  }
  // rings of gold around it, half in front and half behind. They hum: a wave stands on each of them
  vec3 front = vec3(0.), back = vec3(0.);
  for (int i = 0; i < 8; i++) {
    float f = float(i), y = mod(f*1.32 + P*.055, 10.56) - 6.9; if (abs(p.y - y) > 1.25) continue; float near = smoothstep(-6.9, -5.9, y)*smoothstep(3.6, 2.6, y)*smoothstep(3., 2.8, abs(p.x)), a = .95 + 1.6*rand(f + 2. + plant*3.) + .10*sin(P*.4 + f), b = a*(.24 + .02*sin(P*.3 + f*2.));
    vec2 q = p - vec2(.22*sin(y*.55 + 1.) + .08*sin(y*1.7), y); q = rot(.09*sin(P*.17 + f*1.9))*q; if (abs(q.y) > b*1.3 + .35) continue;
    vec2 e = q/vec2(a, b); float r = length(e), far = r/max(length(e/vec2(a, b)), .001); if (r < .6 || (r - 1.4)*far > .4) continue;
    float v = atan(e.y, e.x), hum = .5 + .5*sin(P*.55 + f*2.4), wave = .020*hum*sin(v*(16. + 2.*mod(f, 4.)))*cos(P*5. + f);
    for (int k = 0; k < 3; k++) {
      float d = abs(r - 1. - wave - float(k)*.13*(.7 + .5*hum))*far;
      float g = (smoothstep(.030, .010, d)*1.15 + .26*exp(-d*9.))*(k == 0 ? 1. : k == 1 ? .42 : .20)*near*(.45 + .55*hum); vec3 k3 = mix(vec3(1., .60, .10), vec3(1., .74, .24), .5 + .5*sin(v + P*.3 + f))*g;
      if (q.y > 0.) back = max(back, k3*.62); else front = max(front, k3);
    }
  }
  c = L > .5 ? mix(c, vec3(1., .80, .30), clamp(max(back.r, 0.), 0., 1.)) : max(c, back) + back*.3;
  // the root: a round body with bark that runs along it
  float t = x/wide, on = ink(abs(x) - wide, 1.5/U); if (on > 0.) {
    float z = sqrt(max(1. - t*t, 0.)), bark = fbm(vec2(asin(clamp(t, -1., 1.))*3.6 + noise(p*1.3)*1.6, p.y*.55 + 9.)*vec2(2.2, 1.6)), crack = smoothstep(.34, .52, bark), lamp = clamp(-.55*t + .75*z, 0., 1.);
    vec3 k = mix(vec3(.16, .06, .04), mix(vec3(.62, .30, .10), vec3(.96, .62, .22), lamp), .18 + .82*lamp*crack); k += vec3(1., .66, .20)*sq(1. - z)*.30;
    c = mix(c, k, on);
  }
  c = L > .5 ? mix(c, vec3(1., .80, .30), clamp(front.r, 0., 1.)) : max(c, front) + front*.35;
  if (L > .5) c = c*1.5 + .02;
  return vec4(day(c), 1.);
}
float ridge(float x, float n, float seed) { return .5*sin(x*n + seed) + .27*sin(x*n*2.3 + seed*2.) + .10*sin(x*n*6.1 + seed*3.); } // the line of a chain of hills
vec3 scene(vec2 q, float id, float dusk) { // one frame of the film: a small landscape, awake. q.x -1 to 1, q.y -.72 to .72
  float kind = floor(rand(id*1.7 + 4.)*5.), me = rand(id + 8.); q /= 1. + .10*sin(P*.21 + id); q.x += .05*sin(P*.17 + id*2.);
  vec3 up = me < .4 ? vec3(.03, .30, .42) : me < .7 ? vec3(.34, .10, .46) : vec3(.10, .17, .52), glow = mix(vec3(1., .66, .14), vec3(1., .40, .30), rand(id + 5.)), k; float sea = -.12;
  vec2 sun = vec2(-.45 + .9*rand(id + 2.), .16 + .20*rand(id + 6.)); float ds = length(q - sun), sky = smoothstep(-.25, .80, q.y);
  k = mix(glow*1.15, up, sqrt(sky)); k += glow*exp(-ds*3.0)*.9; k = mix(k, vec3(1., .90, .62), smoothstep(.125, .105, ds)); k = mix(k, k*.62 + glow*.25, smoothstep(.45, .7, noise(q*vec2(1.7, 7.) + vec2(P*.05 + id*3., id)))*.6*sky);  // evening sky with thin clouds
  vec3 far = mix(glow, up, .62), mid_ = mix(glow, up, .85)*.55, near = up*.20 + vec3(.03, .012, .01);
  float h1 = .10 + .13*ridge(q.x, 2.1, id*3.), h2 = -.06 + .10*ridge(q.x, 3.2, id*5.), h3 = -.38 + .09*ridge(q.x, 2.4, id*7.);
  k = mix(k, far, smoothstep(.012, -.012, q.y - h1));
  if (kind < .5) { // a sea, and the path of the sun on it
    float w = step(q.y, sea), depth = max(sea - q.y, .001), wave = sin(depth*70./(depth + .35) + 3.*noise(vec2(q.x*7., depth*30. - P*.5))); vec3 water = mix(glow*.55, up*.7, smoothstep(0., .5, depth));
    water += vec3(1., .78, .36)*smoothstep(.05 + depth*.55, 0., abs(q.x - sun.x + .04*wave))*smoothstep(-.1, .9, wave)*.9; k = mix(k, water, w);
    float boat = max(abs(q.x - .42 + .06*sin(P*.1)) - .10 + max(-(q.y + .165), 0.)*1.2, abs(q.y + .165) - .02), sail = max(abs(q.x - .43 + .06*sin(P*.1) + (q.y + .1)*.12) - .065 + (q.y + .14)*.28, abs(q.y - .01) - .15); k = mix(k, near, smoothstep(.010, -.004, min(boat, sail)));
  } else {
    k = mix(k, mid_, smoothstep(.010, -.010, q.y - h2)); float d = 9.;
    if (kind < 1.5) { // one large tree on a hill
      h3 = -.34 + .16*cos(q.x*1.7 - .3); vec2 z = q - vec2(.12, -.20); float bend = z.x - .05*sin(z.y*5.); d = max(abs(bend) - .030 - .05*exp(-max(z.y, 0.)*9.), abs(z.y - .12) - .20); vec2 y = z - vec2(.02, .40); y.x *= .82; d = min(d, smin(smin(length(y - vec2(-.13, -.02)) - .17, length(y - vec2(.13, .0)) - .16, .06), length(y - vec2(.01, .13)) - .18, .06) - .11*(noise(y*13. + .3*sin(P*.4)) - .4) - .05*noise(y*31.));
    } else if (kind < 2.5) { // a house with a light in its window
      vec2 z = q - vec2(-.10, -.17); d = min(max(abs(z.x) - .20, abs(z.y) - .16), max(abs(z.x)*.72 + z.y - .36, .13 - z.y)); d = min(d, max(abs(z.x - .11) - .026, abs(z.y - .27) - .08)); h3 = -.30 + .05*ridge(q.x, 2., id);
      k = mix(k, near, smoothstep(.008, -.008, d)); vec2 y = abs(abs(z - vec2(-.02, .0)) - vec2(.032, .034)) - vec2(.024, .026); k = mix(k, vec3(1., .80, .30), smoothstep(.008, -.004, max(y.x, y.y))*(.8 + .2*sin(P*.7 + id))); d = 9.;
    } else if (kind < 3.5) { // a road that runs to the horizon
      h3 = -.10; float z = max(-.10 - q.y, .001), side = q.x + .07*sin(z*6. + id*2.) - .06; near = mix(mid_*.9, near, smoothstep(.0, .5, z)); vec3 road = mix(glow*.72, glow*.34, smoothstep(0., .55, z));
      near = mix(near, road, smoothstep(.46*z + .012, .46*z, abs(side))); near = mix(near, vec3(1., .82, .46)*.9, smoothstep(.030*z + .002, .012*z, abs(side))*step(.5, fract(1.1/(z + .13) + P*.12)));
    } else { // trunks of a wood with the light between them
      for (int i = 0; i < 6; i++) { float f = float(i), x = -.95 + .38*f + .14*rand(f + id), w = .035 + .045*rand(f*3. + id); d = min(d, abs(q.x - x - .02*sin(q.y*4. + f)) - w - .05*exp(-(q.y + .62)*7.)); } h3 = -.50 + .05*ridge(q.x, 3., id); k += glow*.22*smoothstep(.5, 1., noise(vec2(q.x*5. + q.y*1.6, id + P*.07)));
    }
    k = mix(k, near, smoothstep(.008, -.008, d)); k = mix(k, near, smoothstep(.010, -.010, q.y - h3));
  }
  return mix(k, dot(k, vec3(.35, .45, .2))*vec3(1.25, .86, .42), .22)*(1. - .30*dusk);  // old film: gold and brown on top of its own colours
}
vec4 reel(vec2 q, float way, float seed, float blur) { // a strip of film along y, 2 wide. Returns its colour and where it is
  float a = abs(q.x), px = 1.5/U + blur; float on = smoothstep(1.12 + px, 1.12 - px, a); if (on <= 0.) return vec4(0.);
  q.y += way*P*.17 + seed*3.1; float n = floor(q.y/1.34), y = (fract(q.y/1.34) - .5)*1.34; vec3 c = vec3(.060, .028, .022) + vec3(.16, .08, .03)*smoothstep(.75, 1.12, a);
  vec2 f = vec2(q.x/.84, y/.84); float frame = box(vec2(q.x, y), vec2(.82, .60), .07), hole = box(vec2(a - .975, (fract(q.y/.268) - .5)*.268), vec2(.062, .070), .025);
  if (frame < px) { vec3 k = scene(f, mod(n, 40.) + seed*17., 0.); k *= 1. - .45*smoothstep(-.32, .02, frame); c = mix(c, k, smoothstep(px, -px, frame)); }
  c = mix(c, vec3(1., .72, .28)*.55, smoothstep(px, -px, abs(frame - .035) - .006)*.5); return vec4(c, on*(1. - smoothstep(px, -px, hole)*.92));
}
vec4 mid(vec2 p) {
  // light of a projector in the dark, and the strips pass in front of it, one near and sharp, the others far
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.05, .025, .05), vec3(.30, .14, .05), smoothstep(-.2, 1.1, s.y - .3*s.x + .25*noise(p*.5 + P*.06))); p.x += .5;
  vec2 q = rot(-1.02)*(p - vec2(2.6, .4)); q.x += .16*sin(q.y*.5 + P*.11); q /= .74; float lane = floor(q.x/3.3 + .5); vec4 k = reel(vec2(q.x - lane*3.3, q.y), mod(lane, 2.)*2. - 1., lane*1.3 + 5., .045); c = mix(c, k.rgb*.62 + vec3(.05, .02, .01), k.a);
  q = rot(.62)*(p - vec2(-.35, -.6)); q.x += .20*sin(q.y*.42 - P*.13); lane = floor(q.x/5.4 + .5); q.x -= lane*5.4; q /= 1.32 + .05*sin(q.y*.8 + P*.2);
  c *= 1. - .65*smoothstep(1.45, .95, abs(q.x + .10)); k = reel(q, lane > .5 || lane < -.5 ? -.8 : .8, lane*2.3 + 1., 0.); k.rgb *= 1. + .16*sin(q.x*1.6 + 1.); k.rgb += vec3(1., .74, .36)*.10*smoothstep(.35, .0, abs(q.x - .55 + .15*sin(q.y*.4 + P*.1))); c = mix(c, k.rgb, k.a);
  return vec4(day(c), 1.);
}
float beat(float t) { // the line of a heart monitor at time t: beats that come too late, fall out, come twice, and at times race
  float v = .012*sin(t*9.) , n = floor(t/1.25);
  for (int i = -1; i < 2; i++) {
    float m = n + float(i), me = rand(m + 2.), d = t - (m + .5 + .42*(rand(m + 7.) - .5))*1.25; if (me > .74) continue;                                 // this beat falls out
    v += .10*exp(-(d + .24)*(d + .24)*260.) - .14*exp(-(d + .065)*(d + .065)*1500.) + (.62 + .42*rand(m + 5.))*exp(-d*d*1100.) - .30*exp(-(d - .075)*(d - .075)*1100.) + .20*exp(-(d - .52)*(d - .52)*46.);
    if (me < .22) { d -= .36; v += .55*exp(-d*d*900.) - .34*exp(-(d - .085)*(d - .085)*700.); }                                                         // this one comes twice
  }
  float race = smoothstep(.60, .74, sin(t*.41 + 1.)); return mix(v, .55*sin(t*12.5)*sin(t*1.9), race);
}
vec4 high(vec2 p) {
  float t = p.x*.98 + P*.30, base = -1.95 + .10*sin(p.x*.5 + P*.1), e = .026, d = 9., alive = .85*smoothstep(.55, .70, sin(t*.41 + 1.)), n = floor(t/1.25); // the golden line. It moves to the left, the newest comes from the right
  if (abs(p.y - base) < 1.25) { float a = base + beat(t - e), m = base + beat(t), g = base + beat(t + e); d = min(seg(p, vec2(p.x - e, a), vec2(p.x, m)), seg(p, vec2(p.x, m), vec2(p.x + e, g))); }
  for (int i = -1; i < 2; i++) { float m = n + float(i), b = t - (m + .5 + .42*(rand(m + 7.) - .5))*1.25; alive += step(rand(m + 2.), .74)*exp(-b*b*9.); }
  alive = min(alive, 1.); float lit = exp(-abs(p.y - base)*.62)*(.24 + .76*alive), left = 1.; vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) { // roots, from near to far
    float f = float(i), z = 1.05 - .19*f; vec2 q = p/z + vec2(f*3.7 + .10*sin(P*.09 + f), f*5.1 + P*.030*(1. + f*.3)); float n = .46 + .10*f, cx = q.x*n + .15*sin(q.y*.61 + f*7.) + .14*sin(q.y*1.3 + f), id = floor(cx), ax = (fract(cx) - .5)/n;
    float r = .23 + .10*sin(q.y*.7 + id*2.) + .03*sin(q.y*2.9 + q.x*2. + f), depth = 1. - .21*f, s = ax/r, o = ink(abs(ax) - r, 1.6/(U*z)), on = 0.; vec3 bark = mix(vec3(.31, .16, .085), vec3(.17, .10, .18), f*.33)*depth*depth, k = vec3(0.);
    if (o < .99) for (int j = 0; j < 2; j++) { // branches that leave the stem and hang down to the next one
      float g = float(j), way = ax < 0. ? 0. : 1., x = abs(ax), m = j == 0 ? .85 : 2.1, drop = x*(1.5 + .7*g) + (.32*sin(x*3.3 + g*4. + id*3. + q.y*.9 + way*5.) + .17*sin(x*6.1 - q.y*2.1 + id + g*2.))*min(x, .8)*1.3, u = (q.y + drop)*m + way*31.4 + id*7.3, w = floor(u);
      float y = (u - w - .5 - .4*(rand(w + 3.) - .5))/m*.58, rr = (j == 0 ? .105 : .040)*(1. - .55*clamp(x*n*2., 0., 1.)), oo = ink(abs(y) - rr, 1.6/(U*z))*(1. - on); if (oo < .01) continue;
      float v = y/rr, h = sqrt(max(1. - v*v, 0.)); k += oo*(bark*(.18 + .85*clamp(.6*v + .7*h, 0., 1.)) + vec3(1., .58, .14)*lit*depth*(.10 + .55*(1. - h)*sqrt(1. - h) + .25*clamp(.6*v, 0., 1.))); on += oo;
    }
    if (o > .01) { float h = sqrt(max(1. - s*s, 0.)), crack = smoothstep(.30, .52, noise(vec2(asin(clamp(s, -1., 1.))*3.4 + 2.*noise(q*1.1), q.y*1.5))); vec3 b = bark*(.16 + .95*clamp(-.55*s + .75*h, 0., 1.)*crack) + vec3(1., .58, .14)*lit*depth*(.06 + .30*crack*h + .55*(1. - h)*sqrt(1. - h)); k = mix(k, b, o); on = max(on, o); }
    c += left*k; left *= 1. - on; if (left < .02) break;
  }
  c += left*(vec3(.035, .015, .045) + vec3(.30, .13, .03)*lit*.6);
  if (L > .5) c = c*2.6 + vec3(.05, .03, .04);
  float line_ = smoothstep(.040, .014, d), halo = exp(-d*7.)*.55 + exp(-d*2.2)*.16; vec3 gold = vec3(1., .72, .16);
  c = L > .5 ? mix(c, gold, clamp(line_ + halo*.5, 0., 1.)) : c + gold*halo*(.5 + .5*alive) + mix(gold, vec3(1., .94, .66), .5)*line_*1.6;
  return vec4(day(c), 1.);
}
` };
