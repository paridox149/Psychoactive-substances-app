/* Oxycodone. Low: a warm room, sunlight falls through the slats of a blind onto a wall. Medium: the light gets thick and runs down the
   blind like honey, warm, heavy and in no hurry. High: the slats shut one after the other, and the room goes dark and cold.
   Source: the guide's text for each dose. The blind is a choice of this guide */
LOOKS.oxycodone = { lift: 0.42, code: `
float tanh_(float x) { return x/sqrt(1. + x*x); }
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, sway = .10*sin(P*.31) + .04*sin(P*.73);
  vec2 q = s - vec2(R.x/U*.5, tall*.5);
  float y = q.y + q.x*(.46 + .05*sway) + .16*sin(P*.17), gap = .74, n = floor(y/gap), f = fract(y/gap), far = .5 + .5*tanh_(q.x*.5);
  float soft = mix(.05, .30, far), open = .58 + .10*sway + .03*sin(n*1.7);
  float bar = smoothstep(.0, soft, f)*smoothstep(open + soft, open, f);
  float cord = smoothstep(.030, .012, abs(q.x + 1.05 + q.y*.10)) + smoothstep(.030, .012, abs(q.x - 1.25 + q.y*.10));
  // the shadow of a plant in the window moves over the wall
  float leaf = 0.;
  for (int i = 0; i < 7; i++) {
    float g = float(i); vec2 w = rot(.55 + g*.40 + .07*sin(P*.6 + g) + sway)*(q - vec2(1.9, -tall*.36) - .1*sway);
    w.x -= 1.75 + .5*rand(g); w.y += .10*w.x*w.x; float z = clamp(1. - w.x*w.x/3.2, 0., 1.), body = abs(w.y) - .30*z*sqrt(z)*(1. + .25*w.x);
    leaf = max(leaf, smoothstep(.09, -.05, body)*step(abs(w.x), 1.78));
  }
  float wall = .5 + (noise(q*vec2(7., 9.)) - .5)*(1. - .8*L), light = bar*(1. - .75*cord)*(1. - .82*leaf);
  float pool = exp(-dot(p*vec2(.8, .5), p*vec2(.8, .5))*.10);
  vec3 dark = mix(vec3(.10, .12, .27), vec3(.23, .17, .30), pool), sun = mix(vec3(1., .56, .14), vec3(1., .82, .38), pool*.7 + .3*bar);
  if (L > .5) { dark = mix(vec3(.66, .70, .90), vec3(.80, .72, .86), pool); sun = mix(vec3(1., .86, .66), vec3(1., .93, .70), pool); }
  vec3 c = dark*(.86 + .22*wall); c = mix(c + sun*light*(.42 + .62*pool)*(.90 + .16*wall), mix(c, sun, light), L);
  c += vec3(1., .46, .20)*(.10 + .06*sin(y*TAU/gap))*pool*(1. - L);
  // dust in the beams
  for (int i = 0; i < 2; i++) {
    float g = float(i); vec2 w = q*(1.5 + .7*g) + vec2(P*.05 + .2*sin(P*.2 + g), -P*.06), id = floor(w), z = fract(w) - .5; float m = hash(mod(id, 199.) + g*9.);
    z -= .6*(vec2(hash(id + 3.), hash(id + 8.)) - .5);
    c += vec3(1., .82, .52)*smoothstep(.05 + .05*m, .0, length(z))*bar*(.35 + .35*sin(P*.6 + m*30.))*(1. - .6*L);
  }
  return vec4(c, 1.);
}
float honey(vec2 q) { // how thick it is: long tongues that run down slowly and swallow each other. Under 0 the blind is bare
  q.x += .14*sin(q.y*.62 + 1.) + .05*sin(q.y*1.5 - P*.2);
  float a = noise(vec2(q.x*1.12 + 4., q.y*.17 + P*.052)), b = noise(vec2(q.x*2.1 + 7., q.y*.34 + P*.105));
  return a*.84 + b*.44 - .655;
}
vec3 blind(vec2 q, float glow) {
  float y = q.y/1.12 + .10*sin(P*.17), n = floor(y), f = fract(y), slat = smoothstep(.40, .46, f)*smoothstep(1., .94, f), u = clamp((f - .43)/.57, 0., 1.);
  vec3 light = mix(vec3(1., .66, .36), vec3(1., .88, .62), min(f*2.3, 1.)*smoothstep(1., .94, f))*(.60 + .60*glow), wood = mix(vec3(.08, .09, .20), vec3(.26, .22, .36), u*u*.8 + .2*noise(vec2(q.x*.8 + n*9., f*20.)))*(.66 + .60*glow);
  if (L > .5) { light = vec3(1., .94, .76); wood = mix(vec3(.66, .70, .88), vec3(.82, .82, .94), u); }
  return mix(light, wood, slat) + vec3(1., .50, .20)*(exp(-u*18.)*.26 + exp(-(1. - u)*18.)*.34)*slat*(1. - L);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float e = .025, h = honey(s), glow = exp(-length(p)*.30), px = 1.2/U;
  vec2 g = vec2(honey(s + vec2(e, 0.)) - h, honey(s + vec2(0., e)) - h)/e;
  float steep = length(g) + .05, d = h/steep, on = smoothstep(-px, px, d);                    // d: about how far it is to its edge
  vec3 bare = blind(s, glow);
  bare *= 1. - .50*exp(-max(-honey(s + vec2(-.05, .09)), 0.)/steep*7.)*(1. - .55*L);
  if (on < .001) return vec4(bare, 1.);
  float t = clamp(h/.40, 0., 1.), z = sqrt(t*(2. - t));                                        // a round edge, a flat back
  vec3 nrm = normalize(vec3(-g*(1. - t)/max(z, .22)*1.1 - g*.35, 1.));
  vec3 seen = blind(s - nrm.xy*.20 - vec2(0., .10*z), glow);                                   // the slats shine through it, bent
  seen = mix(seen, vec3(.86, .74, .52)*(.60 + .60*glow), .52);
  vec3 c = seen*exp(-(.35 + 1.1*h + .4*z)*vec3(.03, .46, 2.2)) + vec3(.86, .46, .03)*(.24 + .24*glow)*z;
  float side = dot(nrm.xy, vec2(-.78, .62));
  c += vec3(1., .68, .14)*smoothstep(.0, -.75, side)*.58;                                      // light gathers on the far side
  c *= 1. - .38*smoothstep(.05, .7, side);
  c += vec3(1., .90, .66)*exp(-sq((side - .46)*9.))*.62;                                  // and one clear reflection of the window
  if (L > .5) c = mix(vec3(1., .80, .34), vec3(1., .66, .18), h*1.3)*mix(vec3(1.), seen, .30) - .14*smoothstep(.05, .7, side)*vec3(.2, 1., 1.) + vec3(.0, .14, .30)*exp(-sq((side - .46)*9.)) + vec3(.0, .10, .06)*smoothstep(.0, -.75, side);
  return vec4(mix(bare, c, on), 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, rows = floor(tall/.84), gap = tall/rows, y = s.y/gap, n = floor(y), f = fract(y);
  // from the top down, one after the other; at the end it opens again slowly, and starts over
  float w = fract(P/52.), back_ = smoothstep(.90, 1., w), wave = smoothstep(0., .52, w)*(rows + 1.5) - (rows - 1. - n), shut = smoothstep(0., 1.5, wave)*(1. - back_);
  float all = smoothstep(.0, .46, w)*(1. - back_), half_ = mix(.085, .488 - .012*rand(n + 2.), shut), z = (f - .5)/half_, d = (abs(f - .5) - half_)*gap;
  // outside: the last of the sun, then night
  float sun = exp(-dot(p, p)*.16); vec3 out_ = mix(vec3(.62, .16, .28), vec3(1., .56, .26), clamp(sun*1.1 + .15*sin(s.y*.6), 0., 1.))*(.50 + .55*sun);
  out_ = mix(out_, vec3(.20, .28, .54)*(.45 + .5*sun), all);
  if (L > .5) out_ = mix(mix(vec3(1., .74, .60), vec3(1., .88, .66), sun), vec3(.70, .79, .96), all);
  float on = smoothstep(.8/U, -.8/U, d), curve = sqrt(max(1. - z*z, 0.)), fine = noise(vec2(s.x*1.1 + n*7., f*34.));
  vec3 board = mix(vec3(.030, .030, .075), vec3(.13, .13, .27), curve*.35 + .65*smoothstep(-.6, 1., z)*curve)*(.70 + .20*fine + .50*sun);
  if (L > .5) board = mix(vec3(.50, .54, .72), vec3(.76, .79, .90), curve*.4 + .6*smoothstep(-.6, 1., z));
  board += out_*(exp(-(1. - abs(z))*mix(5., 16., shut))*mix(.75, .55, shut))*(1. - .6*L);
  vec3 c = mix(out_*(1. - .30*exp(-max(d, 0.)*16.)*(1. - L)), board, on);
  float cord = min(abs(s.x - R.x/U*.20), abs(s.x - R.x/U*.84));
  c = mix(c, mix(vec3(.09, .08, .17), vec3(.62, .64, .78), L) + out_*.25*(1. - L), smoothstep(.030 + .8/U, .030 - .8/U, cord)*.9);
  c += vec3(.10, .13, .26)*noise(vec2(s.x*.5 + P*.14, s.y*.7 - P*.07))*.30*all*(1. - L);
  return vec4(c, 1.);
}` };
