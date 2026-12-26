/* Codeine. Low: amber dunes with fine ripples of wind, as mild as the effect. Medium: restless dots run over the sand, like the itching
   that comes with the warmth, and the sand flushes. High: the same flood reaches every channel differently, one stays dry and the next
   overflows, because livers turn codeine into morphine very unevenly.
   Source: the guide's text for each dose. Dunes and channels are a choice of this guide */
LOOKS.codeine = { lift: 0.40, code: `
float dune(vec2 q) { // a long gentle side towards the wind, a sharp crest and a steep side behind it
  float u = q.x*.21 + q.y*.17 + .36*sin(q.y*.36 + .7*sin(q.x*.23)) + .10*sin(q.x*.9 + q.y*.5) - P*.006, w = fract(u);
  float h = w < .64 ? sin(w/.64*1.5708) : 1. - smoothstep(0., 1., (w - .64)/.36);
  return h*(.95 + .38*sin(q.x*.31 + q.y*.17 + 1.)) + .22*sin(q.x*.5 + 2.)*sin(q.y*.23);
}
vec4 sand(vec2 p, float mood) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U; s = (s - vec2(R.x/U*.5, tall*mix(.90, .97, mood)));
  float tilt = mix(.155, .175, mood); vec3 at = vec3(P*.03, mix(3.6, 4.6, mood), P*.10), way = normalize(vec3(s.x*tilt, s.y*tilt + .02, 1.));
  vec3 sun = normalize(vec3(-.86, .44, mix(-.04, .20, mood))), sky = mix(vec3(1., .60, .30), vec3(.40, .24, .56), smoothstep(-.1, 1.1, s.y));
  sky = mix(sky, mix(vec3(1., .52, .44), vec3(.50, .26, .56), smoothstep(-.2, 1.2, s.y)), mood);
  if (L > .5) sky = mix(sky, vec3(1.), .35);
  float t = way.y < 0. ? (at.y - 1.6)/-way.y : 60.;
  float t0 = t, d0 = 1.;
  if (t < 40.) for (int i = 0; i < 13; i++) { // long steps, and once under the sand back to where the ray went in
    vec3 q = at + way*t; float d = q.y - dune(q.xz);
    if (d < 0.) { t = mix(t0, t, d0/(d0 - d)); break; }
    t0 = t; d0 = d; t += d*.92 + .006*t; if (t > 40.) break;
  }
  if (t >= 40.) return vec4(sky*.92, 1.);
  vec3 q = at + way*t; float e = .02 + .004*t, h = dune(q.xz);
  vec3 n = normalize(vec3(h - dune(q.xz + vec2(e, 0.)), e, h - dune(q.xz + vec2(0., e))));
  // ripples of wind across the gentle side, and none on the steep one
  float smooth_ = smoothstep(.70, .90, n.y), r = (q.z*.9 + q.x*.55 + .5*sin(q.x*.9 + q.z*.4) + .10*sin(q.x*3.1 - q.z*1.7))*13. - P*.8, soft = smoothstep(12., 3.5, t);
  float rip = sin(r); n = normalize(n + vec3(.55, 0., .9)*(cos(r) + .35*cos(r*2. + 1.))*.24*soft*smooth_);
  float lit = max(dot(n, sun), 0.), side = smoothstep(.16, .78, lit);
  vec3 gold = mix(vec3(1., .66, .26), vec3(1., .50, .34), mood), dark = mix(vec3(.30, .12, .24), vec3(.34, .09, .26), mood);
  if (L > .5) dark = mix(vec3(.80, .52, .56), vec3(.82, .46, .60), mood);
  vec3 c = mix(dark, gold, side)*(.52 + .62*lit + .06*rip*soft) + vec3(1., .82, .52)*pow(max(lit, 0.), 6.)*.30;
  c += mix(vec3(.10, .06, .16), vec3(.14, .05, .12), mood)*(1. - side);
  if (mood > .5) { // dots that run in swarms, stop short and turn
    for (int i = 0; i < 2; i++) {
      float f = float(i); vec2 g = q.xz*(3.5 + 1.9*f); g += vec2(.8 + .5*f, -.6 + 1.1*f)*(P*.60 + .45*sin(P*1.1 + g.y*.4)) + .35*vec2(sin(g.y*1.3 + P*.7), cos(g.x*1.1 - P*.6));
      vec2 id = floor(g), w = fract(g) - .5; float m = hash(mod(id, 251.) + 3.*f);
      w -= .5*(vec2(hash(mod(id, 251.) + 7.), hash(mod(id, 251.) + 13.)) - .5);
      float crowd = smoothstep(.38, .60, .5 + .27*sin(q.x*1.1 + 1.3*sin(q.z*.7 + P*.13) + f*3. + P*.17) + .23*sin(q.z*.9 - q.x*.4 - P*.11 + f*2.)); if (crowd*step(.25, m) < .01) continue;
      float big = .08 + .11*m, d = length(w) - big, px = fwidth(g.x) + .02;
      c = mix(c, c*.42, smoothstep(.10, -.05, length(w - vec2(.05, .06)) - big)*crowd*.7);
      c = mix(c, mix(vec3(1., .86, .66), vec3(1., .34, .36), step(.62, m))*(.75 + .35*lit), smoothstep(px, -px, d)*crowd*step(.25, m));
    }
  }
  return vec4(mix(c, sky, smoothstep(7., 34., t)*.80), 1.);
}
vec4 low(vec2 p) { return sand(p, 0.); }
vec4 mid(vec2 p) { return sand(p, 1.); }
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, bend = .34*sin(s.y*.62 + 1.) + .15*sin(s.y*1.45 + 4.), x = (s.x + bend)/1.32 + .30, n = floor(x), f = fract(x) - .5;
  float wet = 0., deep = 0., d0 = 9., shade = 0.;
  for (int j = -1; j < 2; j++) {
    float id = n + float(j), m = rand(mod(id, 61.) + 11.), kind = mod(id, 3.);     // 0 = dry, 1 = a little, 2 = far too much
    float t = P/(26. + 7.*m) + m, w = fract(t), fill = kind < .5 ? 0. : smoothstep(0., .45, w)*smoothstep(1., .80, w);
    float head = tall*(1.15 - 1.5*smoothstep(.0, .42, w)), here = smoothstep(-.15, 1.6, s.y - head);
    float half_ = sqrt(clamp((s.y - head)*1.6, 0., 1.))*(kind < 1.5 ? .10 : .20 + .62*fill*(.72 + .28*sin(s.y*1.1 + id*2. + P*.12)))*step(.5, kind)*smoothstep(1., .84, w); // it runs dry before the next flood
    float u = f - float(j), edge = half_ + .035*sin(s.y*3.3 + id*4.)*here*min(half_*8., 1.) - .013*smoothstep(.06, 0., half_) - abs(u);
    if (half_ > .001) { deep = max(deep, smoothstep(0., .30, edge)); wet = max(wet, smoothstep(-.012, .012, edge)); d0 = min(d0, abs(edge)); shade = max(shade, exp(-max(-edge, 0.)*9.)*min(here*3., 1.)*smoothstep(0., .08, half_)); }
  }
  float cut = smoothstep(.30, .05, abs(f)), slope = f*smoothstep(.40, .12, abs(f))*2.6;
  float grain = noise(vec2(s.x*3. + bend*3., s.y*9.)), rip = sin((s.y*2.2 + .6*sin(x*TAU) + grain*.5)*5.);
  float dry = 1. - step(.5, mod(n, 3.));
  vec3 sandy = mix(vec3(.30, .13, .17), vec3(.80, .46, .22), clamp(.42 - slope*.9 + .10*rip*(1. - cut), 0., 1.))*(1. - .45*cut);
  if (L > .5) sandy = mix(vec3(.80, .58, .54), vec3(1., .82, .60), clamp(.55 - slope*.8 + .10*rip*(1. - cut), 0., 1.));
  if (dry*cut > .01) { // the bed of the dry one has cracked
    vec2 g = vec2(f*5.2, s.y*3.6), gi = floor(g), gf = fract(g); float a = 9., b = 9.;
    for (int k = 0; k < 9; k++) {
      vec2 o = vec2(mod(float(k), 3.) - 1., floor(float(k)/3.) - 1.), h = o + .15 + .7*vec2(hash(gi + o + 5.), hash(gi + o + 41.)) - gf; float d = dot(h, h);
      if (d < a) { b = a; a = d; } else b = min(b, d);
    }
    float gapd = sqrt(b) - sqrt(a);
    sandy *= 1. + dry*cut*(.42*smoothstep(.02, .30, gapd) - .62*smoothstep(.13, .03, gapd));
  }
  float flow = noise(vec2(x*5., s.y*.9 + P*.55)), flow2 = noise(vec2(x*11. + 3., s.y*1.6 + P*.80));
  vec3 juice = mix(vec3(.06, .42, .44), vec3(.01, .10, .20), deep) + vec3(.05, .46, .52)*pow(max(flow, 0.), 3.)*.8;
  if (L > .5) juice = mix(vec3(.30, .74, .76), vec3(.14, .52, .66), deep) + vec3(.05, .15, .15)*flow;
  juice += vec3(1., .84, .58)*(smoothstep(.62, .80, flow*.6 + flow2*.4)*.75 + smoothstep(.07, .0, abs(d0 - .055))*.45);
  sandy *= 1. - .45*shade;
  return vec4(mix(sandy, juice, wet), 1.);
}` };
