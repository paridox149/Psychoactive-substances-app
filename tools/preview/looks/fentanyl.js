/* Fentanyl. What it does to breathing, drawn as rows of breaths, one behind the other. Low: calm, even, with a warm edge, as in a hospital
   where every breath is watched. Medium: the breaths get flat, short and far apart. High: the lines are flat and cold, and very rarely one of
   them still rises a little.
   Source: the guide's text for each dose. The shape of a breath (in, a longer out, a pause) is simplified, not a recording */
LOOKS.fentanyl = { lift: 0.40, code: `
float breath(float x, float rest) { // in, a longer way out, a pause; rest = the part of the time that is a pause
  float w = fract(x)/(1. - rest);
  return smoothstep(0., .40, w)*(1. - smoothstep(.36, 1., w));
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, gap = .46, high_ = 1.30, k0 = ceil((s.y - high_)/gap), rows = tall/gap;
  vec3 c = mix(vec3(.30, .10, .26), vec3(.12, .07, .26), s.y/tall), sun = vec3(1., .62, .40);
  c += sun*exp(-dot(p, p)*.30)*.60;
  for (int j = 0; j < 5; j++) { // the row in front hides those behind it
    float k = k0 + float(j), far = clamp(k/rows, 0., 1.), x = s.x/3.3 - P*.115 + k*.085 + .06*sin(k*.9);
    float up = breath(x, .18)*(.86 + .14*sin(k*1.7 + P*.1)), top = k*gap + high_*.92*up - .10, d = top - s.y, slope = breath(x + .02, .18) - breath(x - .02, .18);
    float on = smoothstep(-.8/U, .8/U, d);
    if (on < .001) continue;
    vec3 warm = mix(vec3(1., .42, .26), vec3(1., .78, .50), up), body = mix(vec3(.36, .10, .24), vec3(.20, .09, .30), far);
    if (L > .5) { body = mix(vec3(1., .80, .70), vec3(.96, .78, .88), far); warm = vec3(-.10, -.55, -.42); }
    float lit = exp(-d*2.1)*(.30 + .75*up)*(.75 - 5.*slope);
    vec3 in_ = body*(.55 + .45*L) + mix(mix(vec3(.90, .28, .22), vec3(.94, .42, .40), far), vec3(-.02, -.34, -.24), L)*lit;
    in_ += warm*(smoothstep(.034, .012, d) + .30*exp(-d*13.))*(.55 + .55*up) + vec3(.34, .22, .04)*exp(-length(p)*.75)*exp(-d*2.5)*up*(1. - L);
    c = mix(c, in_, on);
    if (on > .99) break;
  }
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, gap = 1.12, high_ = .74, k0 = ceil((s.y - high_)/gap), rows = tall/gap;
  vec3 c = mix(vec3(.08, .06, .18), vec3(.80, .74, .90), L);
  for (int j = 0; j < 2; j++) {
    float k = k0 + float(j), far = clamp(k/rows, 0., 1.), m = rand(mod(k, 64.) + 3.), x = s.x/4.3 - P*(.052 + .012*m) + m*.9;
    float weak = .30 + .70*rand(mod(floor(x), 97.)*1.3 + k), up = breath(x, .52)*weak, base = k*gap - .02, d = base + high_*up - s.y;
    float on = smoothstep(-.8/U, .8/U, d);
    if (on < .001) continue;
    float near = smoothstep(.02, .55, up);
    vec3 body = mix(mix(vec3(.12, .06, .20), vec3(.09, .08, .24), far), mix(vec3(.94, .84, .92), vec3(.84, .84, .97), far), L);
    vec3 cool = mix(vec3(.50, .42, .82), vec3(1., .50, .38), near);
    if (L > .5) cool = mix(vec3(.46, .38, .80), vec3(.94, .30, .32), near);
    vec3 in_ = body + (mix(vec3(.24, .16, .48), vec3(.95, .26, .24), near)*exp(-d/(.10 + .46*up))*(.34 + .55*near))*(1. - L);
    float lines = smoothstep(.034, .012, d);
    for (int e = 1; e < 6; e++) { // below it the breaths before, each a little flatter
      float g = float(e), z = abs(base + high_*up*(1. - .19*g) - .115*g - s.y);
      lines += smoothstep(.014 + .8/U, .006, z)*(.50 - .085*g);
    }
    in_ = mix(in_, cool, clamp(lines, 0., 1.)*.95);
    c = mix(c, in_, on);
    if (on > .99) break;
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  // the rows have become a flat plain that goes on to the horizon
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, sky = .90*tall, deep = sky - s.y, turn = P/11., one = mod(floor(turn), 211.), at = fract(turn);
  vec3 night = mix(vec3(.060, .080, .150), vec3(.018, .022, .050), smoothstep(0., .16*tall, -deep)), cold = vec3(.40, .52, .72);
  if (L > .5) { night = vec3(.74, .79, .88); cold = vec3(.36, .46, .62); }
  if (deep < 0.) return vec4(night, 1.);
  float many = 1.05*tall, z = many/max(deep, .02), k = floor(z);
  vec3 c = night*.8;
  float chosen = 2. + floor(rand(one)*3.), where = R.x/U*(.22 + .56*rand(one + 40.)), haze = smoothstep(2.5, 11., z);
  for (int j = 0; j < 2; j++) {
    float n = k + float(j); if (n < 1.) continue;
    float here = 1. - step(.5, abs(n - chosen)), slow = .5 + .5*sin(s.x*.60 - P*.30 + n*2.1);
    float rise = here*pow(sin(3.14159*smoothstep(.08, .80, at)), 2.)*exp(-pow((s.x - where)*(1.2 + .5*n), 2.));
    float d = sky - many/n + .62*rise/n*2. - s.y, on = smoothstep(-.8/U, .8/U, d);
    if (on < .001) continue;
    vec3 body = mix(vec3(.030, .040, .080), vec3(.70, .75, .85), L), edge = mix(cold*(.40 + .60*slow), mix(vec3(1., .58, .44), vec3(.92, .36, .32), L), min(rise*1.3, 1.));
    vec3 in_ = body + vec3(.15, .22, .38)*exp(-d*n*.7)*(.20 + .80*slow)*(1. - L) - vec3(.16, .12, .06)*exp(-d*n*.9)*(.2 + .8*slow)*L;
    in_ += vec3(.70, .22, .16)*rise*exp(-d*3.)*(1. - L);
    in_ = mix(in_, edge, clamp(smoothstep(.030, .008, d) + .15*exp(-d*10.), 0., 1.)*(1. - .8*haze));
    c = mix(c, in_, on);
    if (on > .99) break;
  }
  return vec4(mix(c, night*1.25, haze*.85), 1.);
}` };
