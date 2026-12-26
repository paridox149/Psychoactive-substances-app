/* GHB. It looks just like water, so the pictures are clear water. Low: nets of sunlight wander over the sand on its floor. Medium: the nets
   get brighter, warmer and wilder, and split into colours. High: sinking. The surface goes away above, its light goes out within seconds,
   and much later it is back.
   Sources: the guide's text for each dose and for its look; Van Sassenbroeck 2007 (doi 10.1080/15563650701365818): deep coma for a median
   of 90 minutes, then awake again within about 30. The order dark, long, light is theirs, the seconds here are not */
LOOKS.ghb = { lift: 0.45, code: `
// Sunlight under waves. Each ray is bent by the slope of the water; where neighbouring rays meet on the floor it is bright.
// Gives how much the rays spread: 0 is a bright line. deep: how far the floor is, one value for each colour, since they are bent differently
vec3 spread(vec2 at, float t, vec3 deep) {
  vec2 x = at; vec3 h = vec3(0.);
  for (int n = 0; n < 3; n++) { // looks for the spot of the surface whose light falls here
    vec2 g = vec2(0.), k = vec2(1.9, .5); h = vec3(0.); float a = .19;
    for (int i = 0; i < 5; i++) {
      float w = dot(k, x) + t*(.75 + .14*float(i)) + float(i)*2.3, s = sin(w), c = cos(w);
      g += a*k*c; h -= a*s*vec3(k.x*k.x, k.y*k.y, k.x*k.y);
      k = mat2(.32, 1.06, -1.06, .32)*k; a *= .80;
    }
    x = at - deep.g*g*.8;
  }
  return abs((1. + deep*h.x)*(1. + deep*h.y) - deep*deep*h.z*h.z);
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float z = 1./(1.24 - s.y), far = smoothstep(1.3, 4.0, z); // the floor runs away from the viewer
  vec2 q = vec2((s.x - .5)*R.x/U*.46*z, z*2.3);
  float dune = q.y*6.5 + 1.1*sin(q.x*1.1 + .6) + .5*sin(q.x*2.9 + q.y*1.3), ripple = .5 + .5*sin(dune), crest = pow(max(ripple, 0.), 4.);
  vec3 sand = mix(mix(vec3(.05, .27, .34), vec3(.66, .62, .42), ripple*.60 + .30*crest), mix(vec3(.70, .92, .90), vec3(1., .94, .80), ripple), L);
  vec3 blue = mix(mix(K, vec3(.02, .42, .52), .55), mix(K, vec3(.58, .94, .96), .7), L);
  vec2 w = q*2.1 + vec2(P*.08, .06*sin(dune));
  float d = spread(w, P*.95, vec3(1.0)).g, d2 = spread(w*.62 + 5., P*.8, vec3(.85)).g, e = .07 + .16*far, n = min(e*2.0/(d + e), 1.6), n2 = .16/(d2 + .16);
  vec3 c = sand*(.70 + .22*L + .25*n2);
  c += mix(vec3(1., .97, .72), vec3(1.), L)*(n*n*(.30 + .16*ripple) + n2*n2*.22)*mix(1., .55, L);
  c = mix(c, blue*(1. + .35*n), far*.86);
  float beam = noise(vec2(s.x*4. + s.y*1.6 + P*.06, 4.))*noise(vec2(s.x*9. + s.y*3.4 - P*.08, 9.));
  c += mix(K, vec3(.8, 1., .9), .4)*smoothstep(.20, .70, beam)*s.y*.55*mix(1., .4, L);
  return vec4(c, 1.);
}
vec4 mid(vec2 p) {
  vec2 q = p*1.55 + .30*vec2(sin(p.y*.7 + P*.5), cos(p.x*.6 - P*.45)) + vec2(P*.12, -P*.07);
  float warm = smoothstep(-.9, .9, sin(p.x*.55 - p.y*.42 + P*.22) + .35*sin(p.y*1.1 - P*.3));
  float deep = .95 + .22*sin(P*.4);
  vec3 d = spread(q, P*1.25, vec3(deep*.93, deep, deep*1.08)), e = vec3(.075), n = min(e*2.4/(d + e), 1.9), w = .30/(d + .30);
  float b = spread(q*.58 + 4., P*.9, vec3(1.)).g; b = .14/(b + .14);
  if (L < .5) {
    vec3 c = mix(vec3(.01, .26, .34), vec3(.44, .10, .20), warm), glow = mix(vec3(.10, .82, .72), vec3(1., .44, .20), warm);
    c += glow*b*.62 + glow*w*.36 + n*n*mix(vec3(.42, .62, .48), vec3(.66, .44, .22), warm);
    return vec4(c, 1.);
  }
  vec3 c = mix(vec3(.60, .92, .90), vec3(1., .72, .62), warm);
  c = mix(c, mix(vec3(.76, 1., .92), vec3(1., .86, .56), warm), clamp(b*.6 + w.g*.5, 0., 1.));
  return vec4(mix(c, vec3(1., .99, .90), clamp(n*n*.45, 0., 1.)), 1.);
}
vec4 high(vec2 p) {
  // one round takes 48 seconds: sinking, dark, and back
  float t = mod(P + 44., 48.), light = .36 + .64*(smoothstep(28., 22., t) + smoothstep(34., 45., t)), sink = smoothstep(0., 27., t)*(1. - smoothstep(33., 48., t));
  vec2 q = p + vec2(R.x > R.y ? -1.6 : 1.2, mix(.5, -.35, sink)) + .10*vec2(sin(P*.3), cos(P*.25)); q.y *= 1.32;
  float r = length(q), size = mix(2.7, .85, sink); // the window of light above, smaller and smaller
  // the waves of the surface pull its edge about: soft crescents of light that swim off and melt back
  vec2 u = q/size; float n1 = noise(u*1.7 + vec2(P*.20, -P*.12)), n2 = noise(rot(.8)*u*2.9 + vec2(-P*.22, P*.17)), d = r/size - 1. - .34*(n1 - .5) - .12*sin(r/size*17. - P*1.1 + 8.*n1 + 5.*n2)*smoothstep(.5, 1., r/size);
  vec3 deep = mix(vec3(.003, .028, .058), vec3(.44, .60, .70), L), blue = mix(mix(K, vec3(.0, .30, .48), .78), mix(K, vec3(.62, .86, .92), .6), L);
  vec3 c = mix(deep, blue, exp(-max(d, 0.)*1.5)*(.10 + .72*light)*(.70 + .30*smoothstep(-6., 2., p.y)));
  float in_ = smoothstep(.10, -.16, d), swell = noise(u*vec2(1.5, 2.3) + vec2(P*.12, P*.17) + 1.2*vec2(n1, n2)); // slow swells inside, without any line
  vec2 sun = u - vec2(-.22, .20) - .30*vec2(n1 - .5, n2 - .5); // the sun, spread out by the waves
  vec3 sky = mix(mix(K, vec3(.04, .50, .66), .60), vec3(.86, 1., .96), clamp(exp(-dot(sun, sun)*2.2)*.85 + .55*(swell - .25)*in_, 0., 1.));
  c = mix(c, sky*mix(.06 + .98*light, 1., L), in_*mix(.15 + .85*light, light, L));
  float fan = atan(q.x, 1.2*size + max(-q.y, -size))*7., ray = pow(.5 + .5*sin(fan*2.3 + 1.8*sin(fan + P*.14) + P*.12), 2.2)*smoothstep(.1, -1.6, q.y)*exp(min(q.y, 0.)*.16)*exp(-abs(q.x)/(size*1.1));
  c += mix(blue, vec3(.50, .95, .95), .35)*ray*.62*light*smoothstep(-.1, .5, d)*mix(1., .5, L); // its light falls down in beams
  for (int i = 0; i < 2; i++) { // specks in the water rise past, since the viewer sinks
    float f = float(i); vec2 z = p*(1.1 + .7*f) + vec2(.2*sin(P*.2 + p.y), 0.); z.y -= mod(P*(.55 - .1*f), 97.); vec2 id = floor(z); id.y = mod(id.y, 97.); float h = hash(id + f*31.);
    vec2 e = fract(z) - .5 - .6*(vec2(h, hash(id + 5.)) - .5); float o = length(e), big = .03 + .05*h;
    c += mix(K, vec3(.7, 1., 1.), .5)*smoothstep(big, big*.2, o)*step(.45, h)*(.13 + .40*light)*mix(1., .4, L);
  }
  return vec4(c, 1.);
}` };
