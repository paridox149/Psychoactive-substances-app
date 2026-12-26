/* Zolpidem. Low: pillows of cloud in moonlight. Medium: the pattern of a wallpaper, lit by a bedside lamp, starts to wander by itself. High:
   doors, steps and corridors in the dark, walked as if asleep, with parts of the way missing.
   Sources: the guide's text for each dose (shapes and patterns that move, sleep-walking, dense memory loss); Markowitz 1996
   (doi 10.3109/10401239609148806): hallucinations in case reports, seemingly tied to the dose. Bedroom, wallpaper and corridor are choices
   of this guide */
LOOKS.zolpidem = { lift: 0.42, code: `
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R, q = (gl_FragCoord.xy - .5*R)/U; float up = R.y/U, r = length(p);
  vec3 moon = mix(vec3(1., .95, .80), vec3(1., .97, .90), L), c = mix(mix(vec3(.03, .04, .15), vec3(.08, .10, .30), s.y), vec3(.86, .89, 1.), L);
  c += mix(moon*(exp(-r*.9)*1.1 + exp(-r*.40)*.20) + vec3(.22, .24, .60)*exp(-r*.32)*.5, moon*exp(-r*.7)*.14, L);
  vec3 col = vec3(0.); float a = 0.;
  for (int i = 0; i < 5; i++) { // from the nearest bank of cloud to the furthest, which is the highest, smallest and slowest
    float f = float(i), size = 2.5 - .34*f, x = q.x*(1. + .02*f) + mod(P*(.075 - .011*f), 73.*size) + f*3.7, y = q.y - up*(-.47 + .185*f) - .09*sin(P*.33 + f*1.7) - (.40 - .03*f)*sin(x*.62 + f*2.6);
    if (y > size*1.1) continue;
    float d = 9., open = 1., px = 1.3/U + .008*f; vec2 at = vec2(0., -.9);
    for (int k = 0; k < 6; k++) { // small pillows behind, large ones over them, each throwing a soft shadow on the ones below
      float m = float(k), small = step(m, 2.5), j = small > .5 ? m - 1. : m - 4., g = floor(x/size) + j; if (small > .5) g = floor(x/size*2.) + j;
      float id = mod(g, small > .5 ? 146. : 73.), h = rand(id*1.7 + f*7. + small*31.), h2 = rand(id*2.9 + f*3. + 50.);
      float big = size*(small > .5 ? .24 + .13*h : .50 + .17*h), up_ = size*(small > .5 ? .30 + .30*h2 : .02 + .20*h2), wide = small > .5 ? .5 : 1.;
      vec2 z = vec2(x - (g + .5 + .24*(h2 - .5))*wide*size, y - up_ - .03*size*sin(P*.45 + h*20.)); z.y *= 1.08;
      float o = length(z) - big - .040*size*sin(z.x*6.5/size + h*30.)*sin(z.y*6./size + h*9. + P*.15), in_ = ink(o, px);
      d = min(d, o); at = mix(at, z/big, in_); open = mix(open*(1. - .55*exp(-max(o, 0.)*9./size)), 1., in_);
    }
    float full = y < 0. ? min(d, y) : d, on = ink(full, px);
    if (on <= 0.) continue;
    vec3 nn = vec3(at, sqrt(clamp(1. - dot(at, at), 0., 1.))); vec2 to = -p/(r + .6);
    vec3 lamp = normalize(vec3(to*vec2(.8, .5) + vec2(0., .55), .42)); float lit = smoothstep(-.35, 1., dot(nn, lamp)), seam = open, deep = exp(-max(-y - .1*size, 0.)*1.15);
    vec3 dark = mix(mix(vec3(.10, .09, .30), vec3(.13, .15, .40), f/4.), vec3(.60, .66, .95), L), half_ = mix(mix(K, vec3(.26, .30, .78), .70)*.86, vec3(.80, .84, 1.), L), high_ = mix(mix(vec3(.80, .78, .98), vec3(1., .86, .84), exp(-r*.35)), vec3(1., .97, .95), L);
    lit = mix(lit, smoothstep(-.55*size, .75*size, y), .42);                                    // soft like cotton, not hard like a stone
    vec3 b = mix(dark, half_, lit*(.40 + .60*seam)*(.20 + .80*deep));
    b = mix(b, mix(high_, vec3(.98, .70, .78), .55*(1. - lit)), pow(max(lit, 0.), 4.)*(.55 + .45*seam)*deep*mix(.34 + .85*exp(-r*.30), .85, L));
    b += moon*exp(-(1. - length(at))*(7. + f))*open*smoothstep(-.1, .9, dot(at, normalize(to + vec2(0., .6))))*(.16 + .75*exp(-r*.30))*mix(1., .3, L); // moonlight along the edge
    col += b*on*(1. - a); a += on*(1. - a);
    if (a > .99) break;
  }
  return vec4(col + c*(1. - a), 1.);
}
float petal(vec2 q, float w, float h) { q.y -= h*.5; float a = (w*w + h*h*.25)/(2.*w); return length(vec2(abs(q.x) + a - w, q.y)) - a; } // a pointed leaf standing on 0
vec4 mid(vec2 p) {
  vec2 q = p*.95; float t = P*.55;
  // the longer one looks, the more it moves: in slow patches, the lines swim and the motifs turn and leave their place
  float awake = smoothstep(.30, .72, noise(p*.42 + vec2(P*.09, -P*.07)) + .12*sin(P*.23));
  q += awake*(.20*vec2(sin(q.y*1.9 + t), cos(q.x*1.7 - t*.9)) + .07*vec2(sin(q.y*4.3 - t*1.3), cos(q.x*4.1 + t)));
  vec2 g = vec2(1.45, 2.1), a = mod(q, g) - .5*g, b = mod(q + .5*g, g) - .5*g; // two grids, one between the other
  float px = 1.4/U;
  vec3 wall = mix(mix(vec3(.06, .10, .24), K*.42, .35), mix(K, vec3(.90, .94, 1.), .72), L), gold = mix(vec3(1., .72, .34), vec3(.80, .58, .26), L), leaf = mix(mix(K, vec3(.38, .62, .92), .5), vec3(.42, .56, .84), L), rose = mix(vec3(.96, .56, .62), vec3(.92, .50, .60), L);
  float lamp = exp(-length((gl_FragCoord.xy/R - vec2(R.x > R.y ? .80 : .12, .30))*vec2(R.x/U*.30, R.y/U*.22)));
  vec3 c = wall*(.88 + .12*sin(q.x*TAU/1.45*4.)*(1. - awake));
  float x = q.x/g.x*TAU, y = q.y/g.y*TAU, og = abs(cos(x*.5)*1. + cos(y*.5)*.0 - .0); // the net of curved bands
  float o1 = abs(mod(q.x + .36*sin(y) + .5*g.x, g.x) - .5*g.x), o2 = abs(mod(q.x - .36*sin(y) + .5*g.x, g.x) - .5*g.x), band = min(o1, o2);
  c = mix(c, c*.55, exp(-max(band - .05, 0.)*14.)*.55*(1. - .6*L));
  c = mix(c, gold*(.62 + .38*sin(y*3. + 1.)), ink(abs(band - .012) - .022, px)); c = mix(c, leaf*.8, ink(abs(band - .085) - .008, px)*.8);
  vec2 m = vec2(0.); float who = 0.;
  { vec2 a2 = mod(q + vec2(0., .5*g.y), g) - .5*g, b2 = mod(q + vec2(.5*g.x, 0.), g) - .5*g; bool first = dot(a2, a2) < dot(b2, b2); m = first ? a2 : b2; vec2 id = first ? floor((q + vec2(0., .5*g.y))/g) : floor((q + vec2(.5*g.x, 0.))/g) + .5; who = hash(mod(id, 64.) + 3.); }
  m -= awake*.16*vec2(sin(t*.9 + who*30.), cos(t*.7 + who*50.));
  m = rot(awake*(1.5*sin(t*.42 + who*TAU)))*m; m *= 1. - awake*.22*sin(t*.8 + who*9.);
  // the motif: a fan of leaves on a stem, a bud in the middle
  vec2 u = vec2(abs(m.x), m.y + .30); float sh = 1., d1 = 9.;
  for (int i = 0; i < 4; i++) { float f = float(i), an = .30 + .56*f; vec2 l = rot(an)*u; float d = petal(l, .085 + .012*f, .56 - .09*f); if (d < d1) { d1 = d; sh = l.x; } }
  float d0 = petal(u, .125, .66), dot_ = length(m - vec2(0., -.36)) - .055, stem = box(m + vec2(0., .50), vec2(.014, .16), .01);
  c = mix(c, c*.45, smoothstep(.10, .0, min(d1, min(d0, stem)))*.6*(1. - .6*L));
  c = mix(c, leaf*(sh > 0. ? .72 : 1.05), ink(d1, px)); c = mix(c, mix(leaf, vec3(1.), .5), ink(abs(sh) - .006, px)*ink(d1 + .02, px)*.6);
  c = mix(c, rose*(m.x > 0. ? .74 : 1.05), ink(d0, px)); c = mix(c, gold, ink(abs(d0 + .035) - .007, px)*.9);
  c = mix(c, gold, max(ink(dot_, px), ink(stem, px)));
  vec3 warm = mix(vec3(.34, .36, .62), vec3(1.50, 1.12, .72), min(lamp*1.5, 1.)); // the lamp by the bed
  if (L < .5) c *= warm*1.15; else c = mix(c, c*vec3(1.04, .97, .86), lamp);
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  // a corridor, walked slowly: the steps rock the view from side to side
  vec2 s = gl_FragCoord.xy/R, q = (gl_FragCoord.xy - vec2(.5, .56)*R)/U; float walk = P*.35;
  float wide = R.x > R.y ? 1.35 : .82; q /= wide*2.0; q = rot(.055*sin(walk*1.57) + .05*sin(P*.17))*q; q.y += .020*cos(walk*3.14);
  q.x += .10*sin(P*.21);
  vec3 dir = vec3(q, .62); float side = .62, top = .92, down = .86;
  float tx = side/max(abs(dir.x), 1e-3), ty = (dir.y > 0. ? top : down)/max(abs(dir.y), 1e-3), tt = min(tx, ty); vec3 at = dir*tt; float z = at.z + walk, fade = exp(-at.z*.30);
  float room = 2.4, n = z/room, id = mod(floor(n), 64.), f = (n - floor(n))*room, me = rand(id*2.3 + 1.), px = at.z*.9/U + fwidth(z)*.7;
  px = min(px, .4);
  vec3 cold = mix(vec3(.10, .15, .34), K, .30), warm = vec3(1., .66, .30), c;
  float sideDoor = step(.35, me), left = step(.5, rand(id + 9.)), here = (dir.x < 0. ? left : 1. - left)*sideDoor;
  float open = .5 + .5*sin(P*.25 + me*20.);
  if (tx < ty) { // a wall, with panelling, and in some places a door that stands ajar
    float y = at.y; vec2 w = vec2(f - room*.5, y + .16);
    c = cold*(.62 + .25*smoothstep(-.9, .9, y)); c = mix(c, c*.55, ink(abs(y + .28) - .016, px)); c *= .86 + .14*smoothstep(px*2., 0., abs(mod(f, .4) - .2) - .19);
    float door = box(w, vec2(.40, .70), .01), frame = abs(door) - .035;
    c = mix(c, vec3(.05, .06, .14), ink(door, px)*here);
    float slit = ink(abs(w.x + .33*(1. - open)) - .06 - .26*open, px)*ink(door + .02, px)*here;
    c = mix(c, warm*1.25, slit); c = mix(c, cold*1.6 + warm*.25*open, ink(frame, px)*here);
    c += warm*exp(-max(door, 0.)*5.)*.30*here*(.4 + open);
  } else if (dir.y < 0.) { // the floor: every second stretch goes down in steps, with light from the doors on it
    float x = at.x, steps = step(.5, rand(id + 5.)), k = fract(f/.30), rise = smoothstep(.0, px/.30 + .02, k)*smoothstep(1., .55, k);
    c = mix(cold*(.50 + .10*step(.5, fract(f*1.25 + step(0., x)*.5))), cold*(.30 + .95*rise), steps);
    c = mix(c, vec3(.34, .10, .16)*(.7 + .8*mix(1., rise, steps)), ink(abs(x) - .26, px)); c = mix(c, warm*.55, ink(abs(abs(x) - .235) - .010, px)*.8);
    float fall = exp(-sq((f - room*.5)*2.2))*sideDoor*smoothstep(-side, side, left > .5 ? -x : x);
    c += warm*fall*.55*(.3 + open);
  } else { // the ceiling, with a dim lamp in each room
    c = cold*.36 + warm*exp(-dot(vec2(at.x, f - room*.5), vec2(at.x, f - room*.5))*9.)*.75*step(.45, rand(id + 3.));
  }
  float arch = abs(f - .06) - .06; c = mix(c, cold*1.25, ink(arch, px)*.8); c *= 1. - .5*exp(-max(f - .12, 0.)*7.)*step(.12, f);
  // what is missing: whole stretches of the way are not there
  float gone = smoothstep(.60, .66, rand(id + 21.)), hole = noise(vec2(at.x*2. + at.y*1.6 + id*7., f*2.2 + at.y*1.5)), lost = max(gone*smoothstep(.0, .25, f)*smoothstep(room, room - .25, f)*smoothstep(.48, .58, hole + .06), 0.);
  c = mix(c, vec3(.006, .008, .020), lost);
  vec3 end = mix(cold*.9, warm, .30)*.42;
  c = mix(end, c, fade); c *= smoothstep(-.02, .35, at.z);
  if (L > .5) c = mix(vec3(.86, .89, .98), c*1.5 + .26, .88);
  return vec4(c, 1.);
}` };
