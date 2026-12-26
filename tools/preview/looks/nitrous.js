/* Nitrous oxide. Low: silver bubbles rise, and each one rings: tingling, laughter, sounds that throb and echo. Medium: echo rings from several
   places cross and come back in a loop: pulsing sound and looping thoughts. High: the rings slow down, the colour drains to blue-grey and
   the dark closes in: close to anaesthesia, with too little oxygen.
   Sources: the guide's text for each dose; Block 1990 (PubMed 2097905), 32 volunteers breathing 30 %: happier mood, changed awareness of the
   body, changed sense of time, a dreamy, detached state. Rings for the echo are a choice of this guide */
LOOKS.nitrous = { lift: 0.5, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .24), pow(max(t, 0.), .75)) : c;
}
vec3 film(float t) { return five(t, vec3(.45, .92, 1.), vec3(.70, .66, 1.), vec3(1., .66, .86), vec3(1., .92, .72), vec3(.55, 1., .86)); } // silver with a breath of every colour
vec4 low(vec2 p) {
  float up = clamp((p.y + 5.5)/8., 0., 1.);
  vec3 c = mix(vec3(.02, .07, .22), mix(K, vec3(.10, .42, .78), .65)*.62, up*up); float a = 0.;
  c += mix(K, vec3(.4, .8, 1.), .5)*.16*pow(.5 + .5*sin(p.x*1.1 + p.y*.45 + P*.16), 5.)*up;       // slow shafts of light from above
  for (int i = 0; i < 3; i++) {                                 // from the bubbles far behind to those in front
    float l = float(i), S = 1.15 + .75*l, lean = l*2.3;
    vec2 q = p + vec2(lean, lean*1.7), id; q.y -= P*(.15 + .07*l); float col = floor(q.x/S); q.y += rand(mod(col, 71.) + l*9.)*S*3.;
    id = vec2(col, floor(q.y/S)); id.y = mod(id.y, 512.);
    float me = hash(id + l*17.), r0 = S*(.16 + .20*hash(id + 5. + l));
    if (me < .34) continue;
    vec2 g = (fract(q/S) - .5)*S - vec2(.10*S*sin(P*1.1 + me*40.), 0.);
    float wob = 1. + .05*sin(P*2.2 + me*30.), d = length(g*vec2(wob, 2. - wob)) , e = d/r0, w = 1./U;
    // the ring: every few seconds it sends circles outwards
    float T = P*.34 + me*9., n = fract(T), far = r0 + n*(S*.5 - r0)*1.02, ring = smoothstep(.020 + w, .006, abs(d - far)) + .6*smoothstep(.014 + w, .004, abs(d - mix(r0, far, .55)));
    c += film(me*3. + n)*ring*(1. - n)*(1. - n)*(.30 + .22*l)*smoothstep(.0, .12, n);
    float on = ink(d - r0, w);
    if (on > 0.) {
      vec2 u = g/r0; float rim = smoothstep(.62, 1., e), v = atan(u.y, u.x), lit = dot(u, vec2(-.55, .83));
      vec3 b = c*(.80 + .10*lit) + film(v/TAU + e*.8 + me + P*.05)*(.10 + .62*pow(max(rim, 0.), 2.4))*(.55 + .45*abs(lit));
      b += vec3(.95, 1., 1.)*(smoothstep(.17, .08, length((u - vec2(-.40, .48))*vec2(1., 1.5)))*(.80 - .3*L) + smoothstep(.10, .03, length(u - vec2(.38, -.50)))*.30);
      b += vec3(.9, .97, 1.)*smoothstep(w/r0*2.2, 0., abs(e - .975))*.65;
      c = mix(c, b, on*(.45 + .275*l));
    }
  }
  return vec4(day(c, vec3(.52, .66, .88)), .95);
}
vec4 mid(vec2 p) {
  // five places ring at once. Each ring drags two echoes behind it, and where two rings cross it gets brighter
  vec3 c = mix(vec3(.02, .06, .27), vec3(.03, .22, .50), .5 + .5*sin(p.x*.45 + p.y*.6 + P*.13)), sum = vec3(0.); float all = 0., cross_ = 0., w = 1./U;
  for (int i = 0; i < 5; i++) {
    float f = float(i);
    vec2 o = p - (f < .5 ? vec2(1.0, 1.2) : f < 1.5 ? vec2(-3.5, -4.7) : f < 2.5 ? vec2(-3.7, 1.7) : f < 3.5 ? vec2(1.3, -4.2) : vec2(-1.7, 3.5)) - .16*vec2(sin(P*.21 + f), cos(P*.17 + f*2.));
    float r = length(o), gap = 1.42 - .08*f, x = (r - P*.31)/gap + f*.37, k = mod(floor(x), 8.), g = fract(x), lit = .60 + .40*dot(o/(r + .01), vec2(-.55, .83));
    float loud = (.45 + .55*sq(.5 + .5*cos(k*TAU/8. + f*1.3)))*exp(-r*.17)*smoothstep(.25, 1.5, r);        // every eighth ring is the same again
    float d = (1. - g)*gap, body = pow(max(g, 0.), 4.)*smoothstep(0., w*1.6, d), front = smoothstep(.055, .018, abs(d - .045));
    float echo = smoothstep(.030, .006, abs(d - .24))*.55 + smoothstep(.024, .006, abs(d - .40))*.30;
    vec3 t = film(f*.21 + k*.125 + P*.01);
    sum += (t*(body*.46 + echo*.75) + mix(t, vec3(1.), .45)*front*1.05)*loud*lit;
    float edge = (body*.4 + front)*loud; cross_ += all*edge; all += edge;
  }
  c = c*(1. - .35*min(all, 1.)) + sum + vec3(.85, .95, 1.)*min(cross_, 1.)*.55;
  return vec4(day(c, vec3(.40, .56, .90)), 1.);
}
float arc(vec2 o, float gap, float speed, float seed, out float lit) { // a wide ring that hardly moves on, worn away in places
  float r = length(o), x = (r - P*speed)/gap, k = mod(floor(x), 64.), d = (fract(x) - .5)*gap; vec2 n = o/r;
  float worn = smoothstep(.30, .62, noise(n*2.6 + vec2(k*3.7, seed + P*.03)));
  lit = .5 + .5*dot(n, vec2(-.55, .83))*sign(d)*smoothstep(0., .05, abs(d));
  return (smoothstep(.115, .02, abs(d)) + .22*exp(-abs(d)*5.))*worn;
}
vec4 high(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.46, .52)*R)/U, b = R/U*.5; float breath = .5 + .5*sin(P*.42), span = 2.*b.y + 1.4, l1, l2;   // slower than anyone should breathe
  vec3 silver = mix(K, vec3(.40, .52, .66), .82), c = mix(vec3(.030, .050, .105), vec3(.075, .125, .20), .5 + .5*sin(q.x*.8 - q.y*.6 + P*.15));
  float one = arc(q + vec2(min(b.x, 3.)*1.05, b.y*.50), 1.02, .10, 3., l1), two = arc(q - vec2(min(b.x, 3.)*1.25, b.y*.75), 1.45, .065, 11., l2);   // the last echoes, from outside
  c += silver*two*(.12 + .40*l2); c = mix(c, silver*(.16 + 1.25*l1*l1), min(one, 1.)*.90);
  c += mix(K, vec3(.35, .55, .75), .5)*.10*breath*exp(-dot(q, q)*.35);        // a rest of colour
  for (int i = 0; i < 4; i++) {                                 // the bubbles no longer rise
    float f = float(i), r0 = .24 + .22*rand(f + 2.); vec2 g = q - vec2(min(b.x, 3.)*.85*sin(f*2.3 + P*.03), mod(f*span*.29 + 2. - P*.07, span) - span*.5); float d = length(g), l = dot(g/r0, vec2(-.55, .83));
    c = mix(c, c*.75 + silver*(.06 + .75*smoothstep(.028, .004, abs(d - r0))*(.35 + .65*max(l, 0.))) + silver*smoothstep(.16, .06, length(g/r0 - vec2(-.38, .46)))*.7, ink(d - r0 - .015, 1./U)*.9);
  }
  // and the dark comes in from every side
  vec2 k = abs(q + .18*vec2(sin(q.y*1.3 + P*.13), cos(q.x*1.6 - P*.11)))/(vec2(min(b.x, 3.4), b.y)*(.90 + .20*breath)); float edge = pow(max(pow(max(k.x, 0.), 3.) + pow(max(k.y, 0.), 3.), 0.), .3333), see = smoothstep(1.12, .30, edge);
  c = mix(vec3(.006, .010, .026), c, see);
  return vec4(day(c*(1. + 1.1*L), vec3(.30, .37, .54)), 1.);
}` };
