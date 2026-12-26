/* Methadone. It leaves the body so slowly that each day adds to the one before. Low: one layer of coloured glass, calm and even, with a fine
   grain. Medium: day after day another sheet slides over the last one, which has not gone and still shows through. High: the pile, seen from
   the side, has filled the view, and an uneven pulse runs through it, for the irregular heart rhythm.
   Source: the guide's text for each dose. Green, yellow and red are the colours it gives for the liquid; the two blues and the
   glass are a choice of this guide */
LOOKS.methadone = { lift: 0.40, code: `
vec3 glass(float id) { return five(id*.2 + .02, vec3(.16, .66, .44), vec3(.96, .66, .22), vec3(.86, .34, .22), vec3(.10, .54, .58), vec3(.20, .38, .78)); }
float weave(vec2 q) { return noise(q*vec2(20., 6.) + 3.)*.6 + noise(q*vec2(46., 13.))*.4; } // the fine grain of the glass
vec4 low(vec2 p) {
  vec2 q = rot(-.20)*(gl_FragCoord.xy - .5*R)/U;
  // light through it makes folds that wander, and here and there a bright line where they meet
  vec2 w = q*.62; for (int i = 1; i < 4; i++) { float f = float(i); w += .42/f*vec2(sin(f*1.7*w.y + P*.24 + f), cos(f*1.5*w.x - P*.21 + 2.*f)); }
  float fold = .5 + .5*sin(w.x*2.2 + w.y*1.4), net = pow(max(1. - abs(sin(w.x*1.3 - w.y*1.1)), 0.), 6.), grain = weave(q) - .5, r = length(p);
  vec3 k = mix(vec3(.05, .34, .28), vec3(.50, .74, .34), .12 + .60*fold)*(.52 + .34*fold + .15*grain)*(.72 + .55*exp(-r*.30));
  k += vec3(.90, .90, .46)*net*.32*(.55 + .6*exp(-r*.25)) + vec3(.80, .66, .26)*exp(-r*.75)*.24;
  if (L > .5) k = mix(vec3(.36, .80, .62), vec3(.80, .94, .58), .2 + .6*fold) + .12*net + .06*grain;
  return vec4(k, 1.);
}
vec4 mid(vec2 p) {
  vec2 s = (gl_FragCoord.xy - .5*R)/U, half_ = R/U*.5; float day = P/7.5, go = fract(day), n0 = mod(floor(day), 500.), grain = weave(rot(.2)*s) - .5, px = .8/U;
  vec3 c = mix(mix(vec3(.50, .34, .20), vec3(.16, .13, .14), smoothstep(0., 4.6, length(p + vec2(.9, .9)))), vec3(.97, .91, .82), L);
  for (int i = 0; i < 7; i++) { // from the oldest sheet to the newest, which is still sliding over the others
    float f = float(i), age = 6. - f + go, id = n0 - (6. - f), m = rand(id + 3.), m2 = rand(id + 51.), land = 1. - smoothstep(0., .50, age), here = smoothstep(7., 5.6, age);
    float way = id*2.39996 + .5; vec2 dir = vec2(cos(way), sin(way)); // the side it comes from: another one every day
    float reach = dot(abs(dir), half_), along = dot(s, vec2(-dir.y, dir.x)), far = dot(s, dir) - reach*(.42*m - .22) - land*land*reach*2.1;
    float d = far + .34*sin(along*.85 + m*20. + P*.11) + .13*sin(along*2.1 + m2*20. - P*.17) + .04*sin(along*4.6 + m*50.);
    if (d < -1.6) continue;
    c *= 1. - mix(.58, .24, L)*exp(-max(-d, 0.)*3.6)*here;           // the shadow of its edge
    float on = smoothstep(-px, px, d)*here; if (on < .002) continue;
    vec3 k = glass(mod(id, 5.)); float sheen = .5 + .5*sin(d*1.5 - along*.35 + m*9. + P*.24), lit = .5 + .5*dot(dir, vec2(.5, -.8));
    // glass: colours what is below it and adds some light of its own
    vec3 through = c*(k*1.75 + .10), own = k*(.36 + .52*sheen + .16*grain);
    if (L > .5) { through = c*mix(vec3(1.), k + .25, .55); own = mix(k, vec3(1.), .25)*(.92 + .08*sheen + .06*grain); }
    vec3 g = mix(through, own, .54);
    g += mix(k, vec3(1., .96, .82), .35 + .45*lit)*(smoothstep(.055, .016, d)*(.26 + .40*lit) + exp(-d*5.)*.20)*(1. - .55*L);
    c = mix(c, g, on);
  }
  return vec4(c, 1.);
}
float thud(float t, float at) { return exp(-sq((t - at)*2.6)); }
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
