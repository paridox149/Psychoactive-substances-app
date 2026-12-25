/* Methadone. It leaves the body so slowly that each day adds to the one before. Low: one sheet of coloured glass, calm and even, with a fine
   grain. Medium: day after day another sheet is laid on the last one, which has not gone. High: the pile has filled the view, and an uneven
   pulse runs through it, for the irregular heart rhythm.
   Source: the guide's text for each dose. The colours are those of the liquid that clinics hand out: green, amber and red */
LOOKS.methadone = { lift: 0.40, code: `
vec3 glass(float id) { return five(id*.2 + .02, vec3(.16, .66, .44), vec3(.96, .66, .22), vec3(.86, .34, .22), vec3(.10, .54, .58), vec3(.20, .38, .78)); }
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/U, mid_ = R/U*vec2(.5, .5), q = rot(-.20 + .025*sin(P*.21))*(s - mid_ - vec2(.12, .10)*sin(P*vec2(.23, .31)));
  vec2 big = vec2(min(R.x/U*.5, 4.2) + .25, R.y/U*.36);
  float d = box(q, big, .55), px = .8/U, on = smoothstep(px, -px, d);
  vec3 table = mix(vec3(.17, .10, .13), vec3(.08, .06, .12), smoothstep(0., 6., length(p)));
  if (L > .5) table = mix(vec3(.96, .88, .80), vec3(.88, .84, .88), smoothstep(0., 6., length(p)));
  // light through the glass draws moving folds on what lies below
  vec2 w = q*.75; for (int i = 1; i < 4; i++) { float f = float(i); w += .42/f*vec2(sin(f*1.7*w.y + P*.30 + f), cos(f*1.5*w.x - P*.26 + 2.*f)); }
  float fold = .5 + .5*sin(w.x*2.2 + w.y*1.4), net = pow(1. - abs(sin(w.x*1.3 - w.y*1.1)), 5.);
  float grain = noise(q*vec2(26., 8.) + 3.)*.6 + noise(q*vec2(60., 17.))*.4;
  vec3 a = vec3(.10, .52, .38), b = vec3(.62, .82, .40), k = mix(a, b, .20 + .55*fold)*(.60 + .28*fold + .16*(grain - .5));
  k += vec3(.98, .86, .46)*net*.34 + vec3(.95, .70, .30)*exp(-length(p)*.8)*.30;
  if (L > .5) k = mix(vec3(.36, .80, .62), vec3(.80, .94, .58), .2 + .6*fold) + .10*net + .06*(grain - .5);
  float edge = exp(d*9.), lit = clamp(.5 + .5*dot(normalize(q/big), vec2(-.5, .8)), 0., 1.);
  k += mix(vec3(.30, .95, .66), vec3(.95, 1., .80), lit)*(smoothstep(-.055, -.02, d)*.55 + edge*.25)*(1. - .6*L);
  table *= 1. - .50*exp(-max(box(q - vec2(.10, -.16), big, .55), 0.)*3.6)*(1. - .5*L);
  table += vec3(.12, .50, .34)*exp(-max(box(q - vec2(.25, -.42), big, .7), 0.)*2.2)*.40*(1. - .8*L);
  return vec4(mix(table, k, on), 1.);
}
vec4 mid(vec2 p) {
  const float many = 7.; vec2 s = gl_FragCoord.xy/U, mid_ = R/U*.5; float day = P/7., go = fract(day), n0 = mod(floor(day), 500.), px = .8/U;
  vec3 c = mix(mix(vec3(.62, .40, .24), vec3(.20, .11, .17), smoothstep(0., 4.6, length(p + vec2(.9, .9)))), vec3(.97, .91, .86), L);
  float wide = min(R.x/U, 9.), grain = noise(rot(.12)*s*vec2(24., 7.));
  for (int i = 0; i < 7; i++) { // from the lowest sheet to the newest, which is still coming down
    float f = float(i), age = many - 1. - f + go, id = n0 - (many - 1. - f), m = rand(id + 3.), m2 = rand(id + 51.), land = 1. - smoothstep(0., .42, age), old = smoothstep(many - 2., many, age);
    vec2 at = vec2((m - .5)*wide*.62, (fract(id*.618) - .5)*R.y/U*.80) + land*vec2(.5, 1.1), to = s - mid_ - at;
    if (dot(to, to) > 20.) continue;
    mat2 turn = rot((m2 - .5)*.9 + land*.16); vec2 q = turn*to*(1. - .10*land), big = vec2(1.45 + .9*m2, 1.35 + 1.1*m);
    float d = box(q, big, .38); if (d > 2.4) continue;
    float lift = .05 + .55*land, shown = (1. - land*land)*(1. - old);
    float dark = exp(-max(box(q - turn*vec2(.5, -.8)*lift, big, .38), 0.)*mix(7., 2., land));
    c *= 1. - mix(.46, .22, L)*dark*shown;
    float on = smoothstep(px, -px, d)*shown; if (on < .001) continue;
    vec3 k = glass(mod(id, 5.)); 
    float sheen = .5 + .5*sin(q.x*1.1 + q.y*.8 + m*9. + P*.25), lit = clamp(.5 + .5*dot(normalize(q/big), vec2(-.5, .8)), 0., 1.);
    // glass: colours what is below it and adds some light of its own
    vec3 through = c*(k*1.75 + .10), own = k*(.44 + .52*sheen + .14*(grain - .5));
    if (L > .5) { through = c*mix(vec3(1.), k + .25, .55); own = mix(k, vec3(1.), .25)*(.9 + .1*sheen); }
    vec3 g = mix(through, own, .56);
    g += mix(k, vec3(1., .96, .82), .35 + .5*lit)*(smoothstep(-.05, -.018, d)*(.22 + .40*lit) + exp(d*7.)*.12)*(1. - .55*L);
    c = mix(c, g, on);
  }
  return vec4(c, 1.);
}
float thud(float t, float at) { return exp(-pow((t - at)*2.6, 2.)); }
vec4 high(vec2 p) {
  // the same pile from the side: sheet upon sheet, up to the top. Beats that come too early, too late or not at all, four in eleven seconds
  float r = length(p), t = mod(P - r*.30, 11.), beat = thud(t, 1.2) + .75*thud(t, 3.6) + .45*thud(t, 5.1) + thud(t, 8.6);
  vec2 q = rot(.20)*(gl_FragCoord.xy/U); q.y += .16*sin(q.x*.55 + 1.) + .05*sin(q.x*1.7 + P*.13) + beat*.10*exp(-r*.10) + P*.012;
  float y = q.y*2.9 + .62*sin(q.y*1.9) + .34*sin(q.y*4.3 + 1.), n = floor(y), f = fract(y), w = fwidth(y), m = rand(mod(n, 311.) + 1.);
  vec3 k = glass(floor(m*5.)), near = mix(k, vec3(.10, .16, .30), .30);
  float streak = noise(vec2(q.x*.8 + n*7., f*5. + n)), light = exp(-r*.42), slow = .5 + .5*sin(q.x*.7 + m*20. + P*.22);
  // each sheet: a bright upper edge, a clear body, a dark joint
  vec3 c = near*(.10 + .30*streak*f + .16*slow*f*f)*(1. + 1.1*light + .8*beat*exp(-r*.35));
  float top = smoothstep(1. - w*1.5 - .10, 1. - w*.8 - .03, f)*smoothstep(1., 1. - w*.7, f), joint = smoothstep(w + .05, 0., f);
  if (L > .5) c = mix(k, vec3(.76, .80, .92), .52 - .20*streak)*(.94 + .06*f);
  c += mix(k, vec3(.90, .96, .90), .25)*top*(.22 + .30*slow + .55*light + .45*beat*exp(-r*.30))*(1. - .5*L);
  c *= 1. - joint*mix(.85, .32, L);
  // now and then a thicker one, that has been there longest
  float wide = smoothstep(.10, .0, abs(fract(y/7. + .3) - .5) - .07); c = mix(c, c*vec3(.55, .60, .80), wide*.5*(1. - L));
  return vec4(c, 1.);
}` };
