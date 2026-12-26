/* Ketamine. Low: a soft landscape in layers that floats up and down, since the body feels light and the ground springy. Medium: an enormous
   room that recedes and bends like rubber, with one small lit door far away. High, the "K-hole": body and room are gone. What is left is a
   vast dark space, one far light, and hardly any movement.
   Sources: the guide's text for each dose (floating, springy steps; rooms seem huge or far away, made of rubber; vast spaces); Martial 2019
   (doi 10.1016/j.concog.2019.01.011): of 165 substances, reports about ketamine are the most like near-death experiences, among whose features
   are leaving the body and travelling through a tunnel. The door that becomes the far light is a choice of this guide */
LOOKS.ketamine = { lift: 0.5, code: `
float hill(vec2 q) { return noise(q*.52 + vec2(3.1, P*.018))*.74 + noise(rot(.8)*q*1.15 + vec2(P*.02, 9.))*.26; }
vec3 ice(float h) { // from the valley to the top
  vec3 c = mix(vec3(.05, .06, .30), vec3(.04, .24, .60), smoothstep(.0, .30, h));
  c = mix(c, mix(K, vec3(.02, .60, .82), .7), smoothstep(.25, .52, h));
  c = mix(c, vec3(.42, .86, 1.), smoothstep(.5, .76, h));
  return mix(c, vec3(.66, .64, 1.), smoothstep(.74, 1., h));
}
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .22), pow(max(t, 0.), .75)) : c;
}
vec4 low(vec2 p) {
  vec2 s = vec2(-.62, .78);                                    // the light comes from the upper left
  vec3 c = vec3(0.); float a = 0., dusk = 1., w = .8/U;
  for (int i = 0; i < 8; i++) {                                // from the top layer down, until nothing more can be seen below
    float f = 7. - float(i), at = .26 + .072*f, lag = sin(P*.75 - f*.55);
    vec2 q = p + vec2(5.6, 1.3) - vec2(.05*sin(P*.4 - f*.4), (.045 + .022*f)*lag); // every layer floats by itself, the high ones most
    float h = hill(q) - at, under = hill(q + s*(.14 + .05*lag)) - at, on = smoothstep(-w, w, h);
    if (on > 0.) {
      float lit = clamp((h - under)*11., -1., 1.);
      vec3 k = ice((f + 1.)/8.)*(.62 + .30*lit + .30*smoothstep(.16, .0, h));
      k += ice(min(1., (f + 3.)/8.))*smoothstep(.40, .5, abs(fract(h*38.) - .5))*.13;  // the lines of a map
      k += vec3(.75, .95, 1.)*smoothstep(3.2*w, .8*w, h)*(.45 + .35*lit);
      c += k*dusk*on*(1. - a); a += on*(1. - a);
      if (a > .995) break;
    }
    dusk *= 1. - .58*smoothstep(-.075, .035, under);            // the shadow it throws on the layers below
  }
  c += ice(0.)*.8*dusk*(1. - a);
  return vec4(day(c, vec3(.36, .46, .78)), .96);
}
vec2 bend(float z) { return vec2(2.1*sin(z*.15 + P*.42), 1.5*sin(z*.12 - P*.34 + 1.))*smoothstep(1., 16., z); }
float room(vec2 q, float z) { // over 1: behind a wall
  vec2 v = abs(q*z*.36 - bend(z))/(vec2(3.4, 2.7)*(1. + .16*sin(z*.33 - P*.7)));
  return max(v.x, v.y);
}
vec4 mid(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.40, .60)*R)/U;
  q = rot(.12*sin(P*.21))*q;
  float end = 27. + 9.*sin(P*.17), z = .9, a = .9;              // the far wall keeps moving away
  for (int i = 0; i < 28; i++) { a = z; z *= 1.145; if (z > end || room(q, z) > 1.) break; }
  z = min(z, end);
  for (int i = 0; i < 6; i++) { float m = (a + z)*.5; if (room(q, m) > 1.) z = m; else a = m; }
  vec2 v = q*z*.36 - bend(z), size = vec2(3.4, 2.7)*(1. + .16*sin(z*.33 - P*.7));
  float px = z*.36/U, haze = exp(-z*.052);
  vec3 deep = vec3(.10, .09, .34), glow = mix(K, vec3(.35, .85, 1.), .5), c;
  if (z > end - .05) {
    vec2 d = v - vec2(-.4, -size.y + 1.05);
    float door = box(d, vec2(.52, 1.05), .02), pane = max(abs(fract(v.x) - .5), abs(fract(v.y) - .5));
    c = deep*.55 + glow*.10*smoothstep(.44, .5, pane) + vec3(1., .72, .48)*.55*exp(-max(door, 0.)*1.3);
    c = mix(c, vec3(1., .90, .74)*1.25, ink(door, px*1.2));
  } else {
    bool side = abs(v.x)/size.x > abs(v.y)/size.y;
    vec2 g = side ? vec2(v.y/size.y*3., z*.62) : vec2(v.x/size.x*3., z*.62);
    vec2 w = vec2(px*1.6*3./(side ? size.y : size.x), px*1.6*z*.62/(.5*size.x + .5*size.y)) + .012, f = abs(fract(g + .5) - .5), l = smoothstep(w + .015, w*.35, f), t = fract(g);
    float up = v.y > 0. ? 1. : 0., tone = side ? .55 : mix(1., .30, up);
    vec3 wall = mix(vec3(.07, .15, .46), vec3(.30, .16, .56), side ? .15 : .85*(1. - up));
    c = wall*(.35 + .75*tone)*(.55 + .75*t.x*t.y + .25*mod(floor(g.x) + floor(g.y), 2.));
    float run = pow(.5 + .5*sin(z*.42 + P*.8), 6.);              // light that travels away along the lines
    c += (glow*(.55 + .9*run) + vec3(.12, .02, .20))*max(l.x, l.y)*.95 + glow*.16*exp(-min(f.x/(w.x + .05), f.y/(w.y + .05)));
    if (!side && up < .5) c += vec3(1., .72, .48)*.75*exp(-abs(v.x + .4)*1.5)*smoothstep(end*.30, end, z);   // the floor mirrors the door
    c = mix(deep*.55, c, haze);
  }
  return vec4(day(c, vec3(.52, .52, .84)), 1.);
}
vec4 high(vec2 p) {
  vec2 q = (gl_FragCoord.xy - vec2(.36, .52)*R)/U + .14*vec2(sin(P*.13), cos(P*.10));
  float r = length(q), breath = .5 + .5*sin(P*.55), go = P*.014, base = floor(go), part = go - base;
  vec3 far = mix(K, vec3(.10, .36, 1.), .72), c = vec3(.010, .012, .045) + far*(.26*exp(-r*1.5) + .17*exp(-r*.50))*(.72 + .42*breath);
  float star = exp(-r*r*560.) + .34*exp(-r*9.) + .10*exp(-r*2.6)*(.7 + .5*breath);
  c += vec3(1., .90, .74)*star*1.4;
  // slabs of darkness, larger than anything can be, drift past; only their edges catch the light
  for (int i = 0; i < 8; i++) {
    float near = float(i) + part, id = mod(base - float(i), 64.), size = .20*exp(near*.50), side = mod(id, 2.)*2. - 1., u = rand(id), w = rand(id + 70.);
    vec2 b = vec2(.38 + .5*u, 1.2 + 1.6*w), o = vec2(side*(.95 + .55*w + b.x), (u - .5)*2.2), z = rot((w - .5)*.5 + .02*sin(P*.2 + id))*(q/size - o);
    float e = box(z, b, .01), d = min(e, 0.), on = ink(e, 1.2/(U*size))*smoothstep(0., 1., near), t = length(q/size), lit = smoothstep(.4, -.6, dot(normalize(o), z/b));
    vec3 k = far*mix(.050, .004, clamp(near/6., 0., 1.)) + far*exp(d*2.6)*lit*.42*exp(-near*.24)*(.75 + .4*breath) + vec3(.55, .80, 1.)*exp(d*size*26.)*lit*.42*exp(-near*.18);
    c = mix(c, k, on);
    c += far*.012*exp(-r*.4)*(1. - on);
  }
  // a little dust, almost at rest
  for (int i = 0; i < 2; i++) {
    float k = float(i), s = 1.5 - .6*k;
    vec2 g = q*s + vec2(k*7.3 + P*.012, k*3.1 + P*.02), id = floor(g), u = fract(g) - .5 - .7*(vec2(hash(id + k), hash(id + 9. + k)) - .5);
    float b = smoothstep(.045 + .02*k, .0, length(u))*step(.62, hash(id + 4.));
    c += vec3(.45, .75, 1.)*b*(.10 + .5*exp(-r*.6));
  }
  if (L > .5) c = mix(mix(vec3(.38, .42, .70), vec3(.62, .80, 1.), clamp(dot(c, vec3(1.1)), 0., 1.)), vec3(1., .98, .92), clamp(star*1.6, 0., 1.));
  return vec4(c, 1.);
}` };
