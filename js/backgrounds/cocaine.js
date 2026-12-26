/* Cocaine. It does not make people see patterns, so this shows what the guide describes. Low: a quick lift. Medium: everything fast,
   bright and aimed at one point. High: too much, a pounding heart, and the small "snow lights" some heavy users report.
   Sources: the guide's text for each dose; Siegel 1978 (doi 10.1176/ajp.135.3.309): 15 of 85 users had hallucinations, "snow lights"
   among them. Where in the field of view they appear is a choice of this guide */
LOOKS.cocaine = { code: `
vec3 rays(vec2 p, float many, float full, float speed, float rough, float seed, float wide) {
  float r = length(p), x = atan(p.y, p.x)/TAU*many, id = floor(x), in_ = fract(x), me = rand(id + seed*57.); // each ray keeps to its own sector
  if (rough > 0.) { float g = r*4.2 + seed + 7.*id, k = floor(g); x += rough*(mix(rand(k), rand(k + 1.), g - k) - .5); } // bent like lightning
  float z = abs(x - id - .5)/many*TAU*r;
  float y = log(max(r, .05))*.42 - P*speed*(.7 + .6*me) + me*17., n = floor(y), h = fract(y), on = step(1. - full, rand(n*1.7 + id*3.1 + seed));
  on *= smoothstep(.02, .16, r);                                                                             // in the very middle the rays are finer than a pixel
  float tail = pow(max(h, 0.), 3.)*smoothstep(1., .985, h)*on, thin = wide*(.35 + r*.55)*(.4 + .6*h);
  float tip = (1. - h)*r/.42, back = max(thin*9. - tip, 0.);                                                  // the glow ends round before the tip and fades at the rim of the sector
  float glow = exp(-(z*z + back*back)/(thin*thin*30.))*smoothstep(0., thin*2., tip)*smoothstep(0., .16, in_)*smoothstep(1., .84, in_);
  return vec3(smoothstep(thin + 1./U, max(thin - 1./U, 0.), z)*tail, glow*pow(max(h, 0.), 3.)*on, me);
}
vec3 tint(float me, float h) { return mix(mix(K, vec3(.10, .40, 1.), .55), mix(K, vec3(1.), .8), h); }
vec4 low(vec2 p) {
  vec3 c = vec3(0.); float a = 0., r = length(p);
  for (int i = 0; i < 2; i++) {
    vec3 s = rays(p, 16. + 8.*float(i), .30, .055, 0., float(i) + 1., .010);
    c += tint(s.z, s.x)*(s.x*1.1 + s.y*.30); a += s.x + s.y*.5;
  }
  float air = exp(-r*.42);
  c += mix(K, vec3(.10, .45, 1.), .6)*air*.42;
  return vec4(c, clamp(a + air*.7, 0., 1.));
}
vec4 mid(vec2 p) {
  vec3 c = vec3(0.); float a = 0., r = length(p);
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    vec3 s = rays(p, 18. + 8.*f, .52, .15 + .03*f, 0., f + 3., .017 - .002*f);
    c += tint(s.z, s.x)*(s.x*1.5 + s.y*.50)*(1. - .12*f); a += s.x + s.y*.6;
  }
  float core = exp(-r*1.15), air = exp(-r*.30);
  c += vec3(.80, .95, 1.)*core*1.1 + mix(K, vec3(.05, .35, 1.), .55)*air*.62;
  return vec4(c, clamp(a + air + core, 0., 1.));
}
vec4 high(vec2 p) {
  // the beat: two thuds and a pause, 100 to the minute, as a pressure from the edges
  float t = fract(P*1.67*.5), thud = exp(-sq((t - .12)*9.)) + exp(-sq((t - 1.12)*9.)) + .7*exp(-sq((t - .42)*9.));
  vec3 c = vec3(0.); float a = 0., r = length(p);
  p += .03*vec2(noise(vec2(P*2.6, 1.)) - .5, noise(vec2(3., P*2.6)) - .5);
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    vec3 s = rays(p, 16. + 10.*f, .62, .14 + .02*f, .68, f + 9., .020 - .002*f);
    vec3 k = mix(tint(s.z, s.x), vec3(1., .14, .20), step(.45, s.z)*(1. - .6*s.x));
    c += k*(s.x*1.5 + s.y*.50)*(1. - .1*f); a += s.x + s.y*.6;
  }
  vec2 e = abs(gl_FragCoord.xy/R - .5)*2.; float edge = length(pow(max(e, 0.), vec2(2.2)))*.72;
  float press = smoothstep(.32 - .05*thud, 1.05, edge);
  c = mix(c, vec3(.62, .09, .11)*(.45 + .16*thud), press*.86);
  // "snow lights": small lights that glimmer
  vec2 g = gl_FragCoord.xy/U*3.6, id = floor(g), q = fract(g) - .5; float me = hash(id);
  q -= .5*(vec2(hash(id + 7.), hash(id + 13.)) - .5);
  float up = pow(max(sin(P*(1.1 + 1.6*me) + me*40.), 0.), 3.)*step(.52, me)*smoothstep(.25, .8, edge);
  float star = exp(-dot(q, q)*260.) + .5*exp(-abs(q.x*q.y)*900. - dot(q, q)*34.);
  c += vec3(.92, .97, 1.)*star*up*1.5;
  c += mix(K, vec3(.35, .30, 1.), .5)*exp(-r*.5)*.45 + vec3(.80, .86, 1.)*exp(-r*r*40.)*.7;
  return vec4(c, clamp(a + press + star*up + exp(-r*.4), 0., 1.));
}` };
