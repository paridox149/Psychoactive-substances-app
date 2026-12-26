/* Morphine. It comes from the opium poppy, so the poppy carries the picture. Low: large petals, thin as paper, with warm light coming
   through them. Medium: petal after petal folds inward, as in a daydream. High: night, the buds are closed and hang; the light in them
   breathes slower and slower, and some stay dark.
   Source: the guide's text for each dose. The flower, and light as a sign of breathing, are a choice of this guide */
LOOKS.morphine = { lift: 0.5, code: `
vec4 low(vec2 p) {
  float r = length(p), v = atan(p.y, p.x);
  // light from behind the flower; every petal it passes takes some of it away, so two layers are deeper than one
  vec2 lamp = vec2(-1.2 + 1.1*sin(P*.23), -1.6 + 1.3*cos(P*.19));
  vec3 c = vec3(1., .93, .74)*(.50 + .95*exp(-sq(length(p - lamp)*.40)));
  float shine = 0., any = 0., fold = 0.;
  for (int i = 0; i < 6; i++) {
    float f = float(i), way = f*TAU*.4 + step(4.5, f)*.63 + .4 + .06*sin(P*.42 + f*1.9), a = mod(v - way + TAU*.5, TAU) - TAU*.5;
    float big = 4.7 + 1.3*rand(f + 4.) + .20*sin(P*.5 + f*2.3), w = 1.12 + .10*sin(P*.3 + f);
    if (abs(a) > w*1.33) continue;
    if (r > big + 1.2) continue;
    float wave = noise(vec2(a*3.4 + f*9., P*.10 + f)) + .17 + .10*sin(a*13. + f*5. + P*.11)*sin(a*7.3 + f*2.);
    float edge = big*pow(max(cos(a/w*1.18), 0.), .34)*(.84 + .18*wave), d = (edge - r)*clamp(1.35 - abs(a/w), .22, 1.); d = min(d, (w*1.3312 - abs(a))*r); // near the foot the two sides of a petal are straight lines
    float on = smoothstep(-1./U, 1./U, d);
    c *= 1. - .42*exp(-max(r - edge, 0.)*2.4)*(1. - on)*smoothstep(1.3, .8, abs(a/w));                     // the shadow a petal lays on the next one
    if (on < .001) continue;
    if (max(c.r, max(c.g, c.b)) < .02) continue;
    float s = r/edge, vein = noise(vec2(a*42. + f*17., r*.5 + f)), bend = .5 + .5*sin(a*5. + f*4. + 1.7*sin(r*1.5 + f*2.)), crepe = noise(vec2(a*17. + 5.*bend, r*1.5 + f*3.));
    float thick = .66 + .40*vein*(1.1 - s) + .26*crepe + .4*exp(-r*.9) - .20*smoothstep(.6, 1., s);
    vec3 skin = five(f*.31, vec3(1., .58, .20), vec3(1., .38, .30), vec3(1., .40, .52), vec3(1., .50, .24), vec3(.98, .34, .40));
    skin = mix(skin, mix(vec3(.34, .10, .38), vec3(.74, .42, .66), L), exp(-r*r*.42)*.85);             // the dark spot at the foot of the petal
    c = mix(c, c*mix(vec3(1.), skin, clamp(thick, 0., 1.15)), on);
    shine += on*(exp(-d*26.)*.42 + smoothstep(.62, .9, crepe)*.12*s);
    any = max(any, on);
  }
  c = pow(max(c, 0.), vec3(1.18))*1.12 + vec3(1., .70, .50)*shine*.7;
  c += vec3(1., .74, .40)*exp(-abs(r - .78)*9.)*(.5 + .5*sin(v*34.))*.30;
  c = mix(c, mix(vec3(.30, .09, .30), vec3(.74, .44, .64), L), exp(-r*r*3.4));                           // where all petals meet they are one dark spot
  vec3 dusk = mix(vec3(.40, .12, .30), vec3(.12, .07, .24), smoothstep(3., 6.5, r));
  return vec4(mix(dusk, c, any), 1.);
}
vec4 mid(vec2 p) {
  float t = P*.16, go = fract(t), n0 = mod(floor(t), 512.), a = 0.;
  vec3 col = vec3(0.);
  p = rot(.10*sin(P*.2))*p;
  for (int i = 0; i < 14; i++) { // from the innermost petal to the outermost, until nothing behind can be seen
    float f = float(i) + 1. - go, id = n0 + float(i), size = .20*exp(f*.262), way = id*2.39996;
    vec2 dir = vec2(cos(way), sin(way)), q = p - dir*size*.42;
    if (dot(q, q) > size*size*1.5) continue;
    float x = dot(q, vec2(-dir.y, dir.x))/size, y = dot(q, dir)/size, turn = atan(x, y);
    float rag = noise(vec2(turn*2.2 + 20., mod(id, 91.)*3.1)) - .5, r = length(vec2(x*.92, y)) + .13*rag + .05*sin(turn*3. + id);
    float d = (1. - r)*size, on = smoothstep(-.8/U, .8/U + .012*size, d)*smoothstep(0., .7, f)*smoothstep(14., 13., f);
    if (on < .001) continue;
    float rim = exp(-d/size*13.), depth = clamp(d/size*1.4, 0., 1.);
    float crepe = noise(vec2(turn*15. + mod(id, 37.)*7., r*2.6)), vein = noise(vec2(turn*36., r*1.2 + mod(id, 53.)));
    vec3 k = mix(vec3(1., .50, .30), vec3(.86, .26, .44), .5 + .5*sin(id*1.7));
    k = mix(k, vec3(.50, .20, .52), .35*smoothstep(3., 13., f));
    float lit = .5 + .5*dot(dir, normalize(vec2(-.5, .8)));
    vec3 c = dim(k, .95 - mix(.85, .42, L)*depth)*(mix(.62, .86, L) + .5*lit)*(.80 + .22*crepe + .16*vein);
    c += vec3(1., .78, .56)*rim*(.30 + .45*lit);
    c *= smoothstep(-.1, 1.6, f);
    col += c*on*(1. - a); a += on*(1. - a);
    if (a > .99) break;
  }
  col += vec3(1., .70, .40)*exp(-dot(p, p)*1.6)*.55;
  return vec4(col + vec3(.10, .04, .14)*(1. - a), 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, up = s.y/tall;
  // about a minute in which every breath is longer than the one before; then it starts again
  float w = fract(P/70.), breaths = 11.*(1. - (1. - w)*(1. - w)), fade = smoothstep(0., .06, w)*smoothstep(1., .92, w);
  vec3 mist = mix(vec3(.05, .05, .13), vec3(.20, .15, .34), smoothstep(.1, .95, up));
  vec3 c = mix(vec3(.24, .16, .36), vec3(.05, .05, .14), smoothstep(.80, 1.05, up));
  if (L > .5) { mist = mix(vec3(.46, .44, .62), vec3(.72, .66, .80), up); c = mix(vec3(.80, .70, .78), vec3(.62, .60, .76), smoothstep(.80, 1.05, up)); }
  for (int i = 0; i < 6; i++) { // rows, from the back to the front, with mist between them
    float f = float(i), z = .30*exp(f*.27), base = tall*(.90 - .178*f), gap = z*1.72, air = 1. - f/5.;
    float x = s.x + rand(f + 3.)*7. + .05*z*sin(P*.21 + f), n = floor(x/gap - .5);
    c = mix(c, mist*(1. - .10*f), .75*smoothstep(base - .1*z, base - 2.3*z, s.y + .25*z*sin(s.x*1.1 + f*2. + P*.09)));
    if (s.y > base + 1.7*z || s.y < base - 3.9*z) continue;
    for (int j = 0; j < 2; j++) {
      float id = n + float(j); if (abs(x/gap - id - .5) > .92) continue;
      float m = hash(vec2(id, f*7. + 1.)), size = z*(.86 + .3*rand(m*9.));
      vec2 q = (vec2(x, s.y) - vec2((id + .5 + .3*(m - .5))*gap, base + z*.7*(m - .5)))/size;
      q = rot(.05*sin(P*.27 + m*20.))*q;
      if (q.y > 1.3 || q.y < -3.4 || abs(q.x) > 1.3) continue;
      if (m < .5) q.x = -q.x;
      float px = .9/U/size, sink = smoothstep(-3.2, -.6, q.y);
      // the stem comes up beside the bud, bends over and lets it hang
      vec2 h = q - vec2(.26, .60); float bow = .05*sin((q.y - .6)*1.3), tube = h.y > 0. ? length(h) - .26 : q.x > .3 || q.y < 0. ? h.x - .26 + bow : 1., hook = abs(tube);
      vec3 green = mix(vec3(.10, .17, .20), mist*1.25, air*.7)*(1. + L);
      c = mix(c, green*(1. + 1.2*smoothstep(-.01, .03, tube)), smoothstep(.034 + px, .034 - px, hook)*sink);
      vec2 e = q - vec2(0., .18); float wide = .34*(1. - .34*e.y), body = length(e/vec2(wide, .50)) - 1., on = smoothstep(px*3., -px*3., body);
      float dead = smoothstep(-.014, .014, hash(vec2(id*3. + 1., f + 11.)) - .72 + .34*w), beat = .5 - .5*cos(TAU*(breaths - .12*m - .06*f)), glow = beat*fade*(1. - dead);
      float across = e.x/wide, slit = exp(-abs(e.x + .06*sin(e.y*5.))*mix(34., 10., glow)), moon = sq(clamp(.62 - .5*across + .35*e.y, 0., 1.));
      vec3 k = mix(vec3(.07, .13, .15), mist*.9, air*.6)*(.55 + .25*L) + mix(vec3(.30, .38, .52), mist*1.5, air*.5)*moon*(.55 + .4*L);
      k += (vec3(1., .52, .24)*(slit*1.15 + .30*(1. - across*across)))*glow*(1. - .35*air) + vec3(.42, .20, .34)*slit*.35;
      c = mix(c, k, on);
      c += vec3(1., .42, .22)*glow*exp(-max(body, 0.)*2.2)*.30*(1. - on)*(1. - .4*air);
    }
  }
  return vec4(c, 1.);
}` };
