/* Clonazepam. Low: jagged ridges run in from one side, in the pale orange of the 0.5 mg tablet, and calm down into flat blue water. Medium:
   very long tides, seen from above, slide over one another and leave a slow edge of foam. High: the same tides under fog, with strips of
   them missing; after each gap the picture goes on at another moment.
   Sources: the guide's text for each dose; Chouinard 2004 (PubMed 15078112): works against panic, impairs memory. Long half-life stands
   behind the very slow tides. Ridges, tides and gaps are pictures chosen for this guide, nobody reports seeing them */
LOOKS.clonazepam = { lift: 0.45, code: `
float peaks(float x, float seed) { // jagged: straight lines from one random height to the next
  float i = floor(x), f = x - i; i = mod(i, 211.);
  return mix(rand(i + seed), rand(mod(i + 1., 211.) + seed), f);
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float up = R.y/U, w = R.x/U, x = s.x*w, y = s.y*up;
  float sun = length(p*vec2(1., 1.1));
  vec3 calm = mix(K, vec3(.10, .42, .86), .55), warm = vec3(1., .60, .22), rose = vec3(1., .30, .30), pale = mix(K, vec3(.86, .97, 1.), .6);
  vec3 c = mix(mix(vec3(.20, .07, .20), vec3(.05, .13, .30), smoothstep(.0, .8, s.x)), mix(vec3(1., .72, .52), pale, .55), exp(-sun*.75)*.85);
  if (L > .5) c = mix(mix(vec3(1., .84, .78), vec3(.80, .92, 1.), smoothstep(.0, .8, s.x)), vec3(1., .95, .86), exp(-sun*.7));
  vec3 sky = c; float a = 0.; c = vec3(0.);
  for (int i = 0; i < 8; i++) { // from the nearest ridge to the furthest
    float f = 7. - float(i), near = f/7., go = P*(.10 + .035*f), big = .55 + .75*near;
    float rough = smoothstep(.74 + .10*sin(f*2.3 + P*.12), .02, s.x + .06*sin(f*4.));
    float j = .42; if (rough > .001) j = peaks((x - go)*2.6/big + f*31., f)*.62 + peaks((x - go*1.25)*6.1/big + f*17., f + 5.)*.30 + peaks((x - go*1.4)*13./big, f + 9.)*.12;
    float flat_ = .05*sin(x*.9 + f*1.7 + P*.35)*(1. - rough), top = up*(.80 - .84*near*near*.55 - .40*near) + (j - .42)*2.3*big*rough*rough + flat_;
    float d = top - y, on = ink(-d, 1.2/U);
    if (on <= 0.) continue;
    vec3 body = mix(mix(calm, vec3(.06, .20, .56), near), mix(rose, vec3(.42, .06, .36), near), smoothstep(.12, .95, rough));
    float deep = exp(-d*(1.1 - .5*near));
    body = mix(body*mix(.30, .80, L), body, deep);
    vec3 edge = mix(pale, warm, smoothstep(.05, .75, rough));
    body += edge*(exp(-d*d*2600.)*.75 + exp(-d*9.)*.34)*mix(1., .5, L);
    body += pale*(1. - rough)*.20*smoothstep(.75, 1., sin(d*13. - P*.5 + f + .6*sin(x*2. + f)))*exp(-d*1.8);  // light on still water
    c += body*on*(1. - a); a += on*(1. - a);
    if (a > .99) break;
  }
  return vec4(c + sky*(1. - a), 1.);
}
float bow(vec2 q, float f, float t) { // where the edge of one tide lies
  return .50*sin(q.x*.62 + f*2.1 + t*.10) + .22*sin(q.x*1.37 - f*1.3 - t*.07) + .07*sin(q.x*3.1 + f*4. + t*.12);
}
vec3 tide(vec2 q, float t, float blur) {
  float up = R.y/U; q = rot(-.42)*q;
  vec3 sand = mix(vec3(.96, .74, .54), vec3(1., .84, .66), .5 + .5*sin(q.y*2.)), c = sand*mix(.70, 1., L);
  c *= .93 + .10*noise(q*vec2(1.2, 9.) + 3.);
  float px = 1.3/U + blur;
  for (int i = 0; i < 6; i++) {
    float f = float(i), swell = sin(t*.24 - f*.75), top = up*.44 - f*.23*up + .55*swell - .10*up;
    float d = top + bow(q, f, t) - q.y, thin = .035 + .028*sin(q.x*4.3 + f*3. + t*.2)*sin(q.x*1.9 - f);
    c *= 1. - .42*exp(-max(-d, 0.)*5.)*step(d, 0.)*(1. - .5*L);                                  // the shadow it throws on the one below
    float on = ink(-d, px); if (on <= 0.) continue;
    vec3 a = mix(vec3(.46, .86, .88), mix(K, vec3(.03, .22, .62), .22*f + .10), smoothstep(-.5, 2., f)), b = mix(K, vec3(.02, .10, .44), min(.35 + .15*f, 1.));
    if (L > .5) { a = mix(a, vec3(.86, .97, 1.), .30); b = mix(b, vec3(.42, .70, .96), .55); }
    vec3 w = mix(a, b, smoothstep(.0, 1.5, d));
    w *= .90 + .16*smoothstep(.2, 1., sin(q.y*2.2 + 1.2*sin(q.x*.8 + f) + f*2. - t*.16));
    float foam = ink(d - thin, px*1.2) + .55*ink(abs(d - .17 - thin*1.5) - .010 - thin*.12, px*1.2);
    w = mix(w, vec3(.95, 1., 1.), min(foam, 1.)*(.92 - .07*f));
    c = mix(c, w, on);
  }
  return c;
}
vec4 mid(vec2 p) {
  vec2 q = (gl_FragCoord.xy - .5*R)/U;
  return vec4(tide(q, P, 0.), 1.);
}
vec4 high(vec2 p) {
  vec2 q = (gl_FragCoord.xy - .5*R)/U; float up = R.y/U;
  float y = q.y + .10*q.x + .06*sin(q.x*.8 + P*.1) + mod(P*.03, 211.2), n = y/2.2, id = floor(n), f = fract(n); id = mod(id, 96.);
  float a0 = .02 + .16*rand(id*3.7 + 1.), a1 = .42 + .22*rand(id*1.9 + 7.), a2 = a1 + .07 + .10*rand(id + 5.); // two pieces of unequal height, two gaps
  float one = min(f - a0, a1 - f), two = min(f - a2, .985 - f), edge = max(one, two)*2.2, on = smoothstep(.0, .05, edge), part = id*2. + step(a2 - .03, f);
  vec2 z = q*.90 + vec2(2.2*(rand(part) - .5), .9*(rand(part + 9.) - .5));
  vec3 c = on > .0 ? tide(z, P*.7 + 60.*rand(part + 4.), .035) : vec3(0.);
  vec3 mist = mix(vec3(.20, .34, .52), vec3(.84, .91, .97), L), void_ = mix(vec3(.010, .016, .042), vec3(.93, .94, .98), L);
  c = mix(c*mix(vec3(.30, .36, .52), vec3(1.), L), mist*mix(.8, 1., L), .16);
  c = mix(void_, c, on);
  float a = noise(q*vec2(.34, .80) + vec2(P*.09, -P*.02)), b = noise(q*vec2(.7, 1.5) + vec2(-P*.06, P*.03) + 9.), fog = smoothstep(.42, .90, a*.70 + b*.40);
  c = mix(c, mist*mix(1.05, 1.05, L), fog*.66);
  return vec4(c, 1.);
}` };
