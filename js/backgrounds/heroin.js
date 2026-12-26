/* Heroin. Warmth, drawn as embers. Low: one slow wave of them, wide and soft. Medium: the glow hangs in heavy veils that sink, catch
   themselves and sink again, like someone who nods off. High: what is left are coals under ash, grey and blue; the last light in them goes out, and hardly anything moves.
   Source: the guide's text for each dose ("a wave of warmth"; "people nod"; "pale, grey or blue", breathing that stops) */
LOOKS.heroin = { lift: 0.42, code: `
vec3 heat(float h) { // from dark crust to gold
  vec3 c = mix(vec3(.16, .03, .07), vec3(.72, .16, .08), smoothstep(.0, .40, h));
  c = mix(c, vec3(1., .48, .10), smoothstep(.32, .70, h));
  return mix(c, vec3(1., .86, .48), smoothstep(.68, 1.05, h));
}
float grains(vec2 q, float seed, float size, float blur) { // embers strewn over a plane, one in every cell
  vec2 id = floor(q), f = fract(q) - .5; float m = hash(mod(id, 289.) + seed);
  f -= .56*(vec2(hash(mod(id, 289.) + seed + 5.), hash(mod(id, 289.) + seed + 9.)) - .5);
  float big = size*(.35 + .65*m*m);
  return smoothstep(big*(1. + blur), big*(1. - blur), length(f))*(.55 + .45*sin(P*.9 + m*40.));
}
vec4 low(vec2 p) {
  p = rot(-mix(.96, .30, smoothstep(.7, 1.5, R.x/R.y)))*(gl_FragCoord.xy - vec2(.5, .48)*R)/U*.82; // the wave runs across the screen, from corner to corner
  vec3 c = mix(vec3(.26, .07, .11), vec3(.11, .03, .11), smoothstep(0., 4.5, length(p)));
  if (L > .5) c = mix(vec3(1., .74, .52), vec3(.98, .80, .74), smoothstep(0., 4.5, length(p)));
  for (int i = 0; i < 4; i++) {
    float f = float(i), near = f/3., x = p.x*(1.05 - .16*f) + f*1.7;
    float mid_ = .85*sin(x*.62 - P*.34 + f*.5) + .26*sin(x*1.37 - P*.21 + f) + (f - 1.5)*.62;
    float wide = .30 + (1.15 + .1*f)*sqrt(.012 + .988*sq(cos(x*.42 - P*.13 + f*.8))), y = (p.y - mid_)/wide, k = abs(y);
    float veil = smoothstep(1.03, .94, k)*(.20 + .60*pow(max(k, 0.), 5.) + .25*(.5 + .5*sin(y*9. + x*1.6 + f*2.)))/(.55 + .55*wide);
    float glow = exp(-k*k*1.4);
    vec3 tone = mix(vec3(1., .40, .10), vec3(1., .66, .22), .5 + .5*sin(x*.8 + f*2.1 - P*.2));
    tone = mix(tone, vec3(.92, .26, .30), smoothstep(-.2, 1., y)*.6);
    c += tone*(veil*.62 + glow*.085);
    vec2 g = vec2(p.x*(1.7 - .30*f) + P*(.20 + .09*f), y*(1.8 + .2*wide));
    float e = grains(g*(1. + .25*f) + f*11., f*3., .20 + .05*f, .22 + .5*near*near)*exp(-k*k*1.1);
    c += mix(vec3(1., .62, .20), vec3(1., .88, .56), e)*e*(.95 - .35*near);
  }
  return vec4(c, 1.);
}
vec3 coal(vec2 q, float r, float seed, float hot, float ash, out float on) {
  q /= r; float l = length(q*vec2(1. + .16*sin(seed*5.), 1.))*(1. + .34*(noise(q*1.25 + seed*3.) - .42) + .03*sin(q.x*6. + seed*5.)*sin(q.y*7. + seed)), z = sqrt(max(1. - l*l, 0.)), px = .9/U/r;
  on = smoothstep(1. + px, 1. - px*2., l);
  if (on < .001) return vec3(0.);
  vec2 s = q*(1.5 - .5*z)*2.1 + seed*7.;
  float n = noise(s)*.62 + noise(rot(.6)*s*2.3 + 7.1)*.38, crust = smoothstep(.30, .72, n), crack = exp(-abs(n - .56)*34.), flick = noise(s*.5 + P*.22);
  float h = hot*(.06 + .30*crack + 1.02*pow(max(1. - crust, 0.), 1.25)*(.40 + .85*flick) + .20*(1. - z)*(1. - .5*q.y));
  vec3 cold = mix(vec3(.10, .12, .19), vec3(.52, .58, .74), ash*(.25 + .75*crust))*(.20 + .85*clamp(dot(vec3(q, z), vec3(-.42, .62, .55)), 0., 1.));
  return heat(h)*(.22 + 1.05*h) + cold*ash + vec3(1., .40, .12)*pow(max(l, 0.), 6.)*hot*.34;
}
float nod(float t) { t = fract(t); return t < .68 ? smoothstep(0., .68, t) : 1. - smoothstep(.68, 1., t); } // sinks slowly, catches itself quickly
vec4 mid(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, up = s.y/tall;
  vec3 c = mix(vec3(.40, .09, .11), vec3(.11, .03, .12), smoothstep(-.1, .9, up));
  if (L > .5) c = mix(vec3(1., .68, .50), vec3(.98, .84, .78), up);
  for (int i = 0; i < 7; i++) { // heavy veils of glow hang from top to bottom, and the weight pulls each of them down
    float f = float(i), low_ = nod(P/9.6 - .045*f), q = (s.x - R.x/U*.40 - .9*sin(f*2.2) - .15*sin(P*.17 + f))/5.0, h_ = .5 + .5*cos(q*TAU), hang = h_*(.55 + .45*h_);
    float open = .16 + hang*(.62 + .20*low_), y0 = tall*1.10 - (tall*.155)*f - hang*(.75 + 1.25*low_) + .10*sin(s.x*1.4 + f*3. + P*.22);
    float v = (s.y - y0)/open, k = abs(v);
    if (v > 1.5 || v < -2.3) continue;
    float fold = .5 + .5*sin(v*7. + sin(q*TAU)*3.5 + f*1.9), veil = smoothstep(1.04, .95, k), s_ = clamp(-v, 0., 1.), s2 = s_*s_, seam = s2*s2*s2*s_;
    vec3 tone = mix(vec3(.82, .16, .20), vec3(1., .52, .12), clamp(.30 + .5*fold - .45*v, 0., 1.));
    c = mix(c, c*mix(.45, .90, L) + tone*(.16 + .42*fold*fold + .34*hang), veil*(.62 + .2*hang));
    c += (vec3(1., .66, .26)*seam*veil*(.35 + .75*hang) + vec3(1., .40, .14)*exp(-max(-v - .9, 0.)*2.4)*step(v, -.9)*.20*hang)*(1. - .4*L);
    vec2 g = vec2(s.x*2.0 + f*5.3, v*1.2 + f*2.1);
    if (k > 1.5) continue;
    float e = grains(g, f*3. + 1., .17, .35)*exp(-v*v*.9)*(.35 + .65*hang);
    c += mix(vec3(1., .58, .20), vec3(1., .86, .54), e)*e*.95;
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/U; float tall = R.y/U, up = s.y/tall;
  vec3 c = mix(vec3(.10, .12, .20), vec3(.030, .035, .075), smoothstep(.0, .75, up));
  if (L > .5) c = mix(vec3(.52, .57, .70), vec3(.68, .72, .82), up);
  float w = s.x - R.x/U*.42 + .22*sin(s.y*.7 - P*.16) + .12*sin(s.y*1.9 - P*.27);  // the last thread of smoke
  c += vec3(.30, .36, .50)*(exp(-w*w*260./(1. + s.y*4.)) + .35*exp(-w*w*3.))*smoothstep(.12*tall, .45*tall, s.y)*smoothstep(1.05, .4, up)*.42;
  for (int i = 0; i < 11; i++) { // the coals lie where they fell, from the back to the front
    float f = float(i), z = f/10., r = .30 + .62*z*(.6 + .6*rand(f + 5.)), x = fract(f*.618 + .21)*(R.x/U + .9) - .45, y = tall*(.60 - .60*z) + .1*rand(f);
    vec2 q = s - vec2(x, y);
    if (dot(q, q) > r*r*6.) continue;
    vec2 w_ = q*vec2(.8, 1.7) + vec2(0., r*1.1); c *= 1. - .45*exp(-dot(w_, w_)/(r*r)*1.2)*(1. - .7*L);
    if (abs(q.x) > r*1.35 || abs(q.y) > r*1.35) continue;
    float last = pow(.5 + .5*sin(P*.23 + f*2.4), 6.)*step(.45, rand(f + 21.))*.62, on;
    vec3 k = coal(q, r, f*1.7 + 3., last, .52 + .38*L + .12*z, on);
    c = mix(c, k, on);
  }
  float haze = noise(vec2(s.x*.5 + P*.16, s.y*1.1 - P*.05))*smoothstep(.95, .1, up);
  return vec4(mix(c, mix(vec3(.20, .24, .36), vec3(.80, .84, .92), L), haze*.34), 1.);
}` };
