/* PCP. Low: stiff plates of brushed metal push past each other, since walking is stiff while the person feels strong. Medium: plates of the
   wrong size at the wrong distance, with interference between them, since body size, distance and time seem wrong. High: the plates have
   jammed and broken, and their edges glow: rigid muscles and rising body heat.
   Sources: the guide's text for each dose; McCarron 1981 (doi 10.1016/s0196-0644(81)80047-9), 1,000 cases: agitation 34 %, violence 35 %,
   and among the signs of movement generalized rigidity and catalepsy. PCP is not known for patterns like these: metal is a choice of this guide */
LOOKS.pcp = { lift: 0.4, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .20), pow(max(t, 0.), .75)) : c;
}
float stiff(float t) { float f = fract(t); return floor(t) + f*.15 + .85*smoothstep(.22, .78, f); } // stands, gives way, stands again
vec3 tint(float t) { return five(t, mix(K, vec3(.62, .40, 1.), .4), vec3(.30, .44, .98), vec3(.64, .66, 1.), vec3(.78, .30, .86), vec3(.42, .60, .92)); }
vec3 steel(vec2 q, vec2 b, vec2 sun, float me, vec3 k) { // q: place on a plate of half the size b, brushed lengthwise
  vec2 o = q + me*31.;
  float g = noise(vec2(o.x*.55, o.y*34.))*.6 + noise(vec2(o.x*1.1, o.y*71.))*.4;                      // the fine lines of the brush
  float w = .5 + .5*sin(q.x*1.5 + q.y*.35 + me*TAU + P*.5 + (g - .5)*.5), band = w*w*w*w;             // light lies across them
  vec3 c = k*(.20 + .10*g + .22*w) + mix(k, vec3(1.), .42)*band*(.42 + .42*g);
  vec2 e = abs(q) - b, n = e.x > e.y ? vec2(sign(q.x), 0.) : vec2(0., sign(q.y)), a = abs(q) - b + .13;
  float d = max(e.x, e.y), lit = dot(n, sun);
  c *= 1. + .55*lit*smoothstep(-.075, -.055, d);                      // the bevelled edge
  c += mix(k, vec3(1.), .5)*smoothstep(-.030, -.012, d)*(.15 + .75*max(lit, 0.));
  float r = length(a);                                                 // a rivet in each corner
  c *= 1. - .55*smoothstep(.075, .045, length(a + sign(q)*sun*.015));
  return mix(c, k*(.45 + .55*dot(a*sign(q), sun)/.05), ink(r - .042, 1./U));
}
// Rows of plates that slide lengthwise. Returns the distance to the plate, the plate's number, and the place on it
vec4 rows(vec2 q, float i, vec2 cell, float full, out vec2 at) {
  float row = floor(q.y/cell.y), way = mod(row + i, 2.)*2. - 1., me = hash(vec2(row, i + 3.));
  q.x += way*stiff(P*(.125 + .035*me) + me*7.)*cell.x*.42 + me*9.;
  float n = floor(q.x/cell.x);
  at = q - (vec2(n, row) + .5)*cell;
  float id = hash(vec2(mod(n, 97.), row + i*13.));
  return vec4(box(at, cell*.5 - vec2(.07, .06), .035) + step(full, id)*9., id, way, 0.);
}
vec4 low(vec2 p) {
  vec3 c = vec3(0.); float a = 0., dusk = 1.; vec2 s = vec2(-.55, .83);
  for (int i = 0; i < 4; i++) {
    float f = float(i), turn = (mod(f, 2.) < .5 ? -.14 : 1.43);
    vec2 cell = vec2(3.1 - .3*f, 1.25 + .2*f), q = rot(turn)*p + f*vec2(3.3, 1.7), sun = rot(turn)*s, at, u;
    vec4 o = rows(q, f, cell, f > 2.5 ? 2. : .56 + .06*f, at);
    float on = ink(o.x, .8/U);
    if (on > 0.) {
      c += steel(at, cell*.5 - vec2(.07, .06), sun, o.y, tint(o.y*1.7 + f*.2)*(1. - .13*f))*dusk*on*(1. - a);
      a += on*(1. - a);
      if (a > .995) break;
    }
    dusk *= 1. - .72*smoothstep(.10, -.10, rows(q + sun*.13, f, cell, f > 2.5 ? 2. : .56 + .06*f, u).x);
  }
  c += vec3(.03, .02, .07)*(1. - a);
  return vec4(day(c, vec3(.44, .38, .70)), 1.);
}
vec4 mid(vec2 p) {
  vec2 s = vec2(-.55, .83);
  vec3 c = vec3(0.); float a = 0., dusk = 1.;
  for (int i = 0; i < 7; i++) { // the largest is not the nearest
    float f = float(i), me = rand(f + 2.), grow = exp(.42*sin(P*.33 + f*2.4)), size = (f < .5 ? .30 : f < 1.5 ? 1.5 : f < 2.5 ? .42 : f < 3.5 ? 1.05 : f < 4.5 ? .20 : f < 5.5 ? 2.2 : .75)*grow;
    vec2 o = vec2(-1.5 + 2.1*sin(f*2.4 + P*.05), -1.5 + 3.3*sin(f*1.7 + 1. - P*.043)), b = vec2(1., .62 + .3*me)*size;
    float turn = (me - .5)*1.3 + .16*sin(P*.21 + f), z = 1. + .20*sin(P*.27 + f*1.3)*(p.x - o.x)/size*.5; // tilted: one end seems nearer
    vec2 q = rot(turn)*(p - o)/clamp(z, .5, 1.6), sun = rot(turn)*s;
    float d = box(q, b, .04*size), on = ink(d, 1./U);
    if (on > 0.) {
      vec3 k = tint(me*1.7 + f*.21);
      float r = length(q - size*vec2(2.6*me + .6, -2.4)), l = abs(fract(r/(.10 + .06*size) - P*.10) - .5);
      vec3 m = steel(q/size, b/size, sun, me, k);
      m += k*.42*smoothstep(.30, .5, l)*smoothstep(0., -.12*size, d);     // arcs engraved in it
      c += m*dusk*on*(1. - a); a += on*(1. - a);
      if (a > .995) break;
    }
    dusk *= 1. - .62*smoothstep(.22*size + .05, -.10, box(q + sun*(.10 + .16*size), b, .04));
  }
  if (a < .995) { // two sets of rings cross: where they meet a third pattern appears that is in neither
    vec2 e = p + vec2(5.6 + .5*sin(P*.11), -.6), g = p + vec2(5.0, 1.6 + .7*cos(P*.09));
    float x = length(e)*6.2 - P*.22, y = length(g)*6.2 + P*.17, w = 7./U, beat = .5 + .5*cos((x - y)*TAU*.5);
    float l = max(smoothstep(.27 + w, .27 - w, abs(fract(x) - .5)), smoothstep(.27 + w, .27 - w, abs(fract(y) - .5))*.8), both = smoothstep(.27 + w, .27 - w, abs(fract(x) - .5))*smoothstep(.27 + w, .27 - w, abs(fract(y) - .5));
    vec3 k = mix(vec3(.30, .12, .86), vec3(.05, .55, .78), beat);
    c += (k*.16 + k*l*.42 + vec3(.95, .45, .85)*both*.50)*dusk*(1. - a);
  }
  return vec4(day(c, vec3(.42, .36, .72)), 1.);
}
vec4 high(vec2 p) {
  vec2 s = vec2(-.55, .83); vec3 c = vec3(0.); float a = 0., dusk = 1.;
  float heat = .72 + .28*sin(P*.7);
  for (int i = 0; i < 6; i++) {
    float f = float(i), S = 2.9 - .16*f;
    vec2 g = rot(f*1.1 + .2)*p + vec2(f*1.9, f*2.7), id = floor(g/S), me = vec2(hash(id + f*7.), hash(id + 31. + f*3.));
    float push = stiff(P*.13 + me.x*5.) - (P*.13 + me.x*5.), turn = f*1.1 + .2 + (me.x - .5)*2.2 + push*.14, press = .5 + .5*sin(P*.31 + me.y*TAU); // it strains, gives a little, and is stuck again
    mat2 m = rot((me.x - .5)*2.2 + push*.14);
    vec2 q = m*((fract(g/S) - .5)*S), sun = rot(turn)*s, b = vec2(S*.43, S*(.20 + .06*me.y));
    // the break: a jagged line from edge to edge, its two halves pushed apart
    float y = q.y*5.5 + me.y*9., k = floor(y), zig = (mix(rand(k), rand(k + 1.), y - k) - .5)*.34 + (me.x - .5)*S*.35, half_ = sign(q.x - zig), gap = .035 + .075*press;
    vec2 u = q - half_*vec2(gap, (me.y - .5)*.22);
    float crack = abs(q.x - zig) - gap, d = max(box(u, b, .03), -crack*.8), on = ink(d, 1./U);
    if (on > 0.) {
      float hot = exp(-max(crack, 0.)*4.6)*heat, rim = exp(-max(crack, 0.)*26.);
      vec3 t = tint(me.x*1.3 + .1)*vec3(.80, .62, .92), z = steel(u, b, sun, me.x, t)*(.62 - .06*f);
      z *= mix(vec3(1.), vec3(1.1, .50, .40), hot*.8);
      z += vec3(1., .34, .06)*hot*hot*.75 + vec3(1., .74, .34)*rim*(.45 + .5*heat);   // orange hot where it tore
      c += z*dusk*on*(1. - a); a += on*(1. - a);
      if (a > .995) break;
    }
    dusk *= 1. - .66*smoothstep(.16, -.12, max(box(u + sun*.16, b, .03), -crack*.6));
  }
  c += (vec3(.10, .02, .10) + vec3(.80, .22, .05)*.42*heat)*max(dusk, .25)*(1. - a);   // and the heat below
  return vec4(day(c, vec3(.46, .34, .62)), 1.);
}` };
