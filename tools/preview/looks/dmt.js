/* DMT. Low: moving geometric patterns spread over surfaces, the room is still there. Medium: fast flight through a tunnel of brightly
   coloured geometry. High: another place, vault within vault, with figures in it.
   Sources: the guide's text for each dose; Lawrence 2022 (doi 10.1038/s41598-022-11999-8), 3,778 reports: beings in 45.5 %, fractals and
   patterns in 32.6 %, vivid colours in 25.2 %, rooms in 15.4 %, a tunnel in 10.3 %, only faces or eyes in 2.4 %; Strassman 1994
   (doi 10.1001/archpsyc.1994.03950020022002): "rapidly moving, brightly colored visual display" from 0.2 mg/kg into the vein */
LOOKS.dmt = { pace: 0.85, code: `
vec3 pal(float t) { return five(t, vec3(1., .04, .42), vec3(1., .46, .02), vec3(.55, 1., .08), vec3(.0, .82, 1.), vec3(.60, .10, 1.)); }
float lens(vec2 q, float w, float h) { float a = (w*w + h*h)/(2.*h); return length(vec2(q.x, abs(q.y) + a - h)) - a; }
vec4 low(vec2 p) {
  // the "chrysanthemum": rings of petals in thin lines, turning against each other
  float r = length(p), v = atan(p.y, p.x), N = 16., w = TAU/N, H = .62, u = log(max(r, .03)), y = u/(w*H) - P*.17, ring = floor(y);
  vec3 c = vec3(0.); float px = 1.1/(U*max(r, .08)*w);
  for (int i = 0; i < 3; i++) {
    float k = ring + 1. - float(i), spin = (mod(k, 2.) - .5)*(1. + .12*P), x = v/w + spin, q = fract(x) - .5;
    vec2 z = vec2(q, (y - k - .5)*H);
    float d = lens(z.yx, .92, .47), d2 = lens(z.yx, .66, .27), e = length(z - vec2(0., .1)) - .09;
    float tone = k*.13 - P*.06;
    c += pal(tone)*(ink(abs(d) - .012, px) + .32*exp(-abs(d)*26.));
    c += pal(tone + .3)*(ink(abs(d2) - .010, px) + .25*exp(-abs(d2)*30.));
    c += pal(tone + .6)*ink(abs(e) - .010, px)*.9;
  }
  float there = smoothstep(.36, .74, noise(p*.7 + vec2(P*.12, -P*.09)) + .55*exp(-r*.55)); // it spreads in patches
  vec3 room = dim(pal(noise(p*.3 + P*.03)*1.2), .15)*.30;
  return vec4(room + c*there*.95, .42 + .6*there);
}
vec4 mid(vec2 p) {
  p += .40*vec2(sin(P*.33), cos(P*.41));
  float r = length(p), n = 6., w = TAU/n, v = atan(p.y, p.x) + .09*P;
  float wall = r*cos(mod(v, w) - .5*w)/cos(.5*w), z = 1.9/(wall + .04);            // six walls, running to one point
  float twist = .30*sin(z*.35 + P*.35);
  v += twist;
  float y = z*1.05 + P*.40, x = v/w*3., ring = floor(y), id = floor(x), far = smoothstep(.05, .55, wall);
  vec2 q = vec2(fract(x) - .5, fract(y) - .5);
  float ex = 3./w*(1./(r*U) + fwidth(twist)), e = min(max(fwidth(y), ex)*1.2, .4), // not fwidth(x): where atan starts over, that draws a flickering line
    tone = mod(ring, 60.)*.09 + mod(id, 3.)*.13 + P*.05;
  vec2 k = abs(q); if (k.y > k.x) k = k.yx;
  float turn = .5 + .5*sin(P*.55 + ring*.6 + mod(id, 18.)), d = mix(k.x + k.y, k.x*1.45, turn) + .10*sin(k.y*18. + P)*turn;
  float m = d*5. - P*.15, f = fract(m);
  vec3 c = mix(pal(tone + floor(m)*.19), pal(tone + floor(m)*.19 - .19), smoothstep(e*5., 0., f));
  c *= sqrt(.20/(dot(c*c, vec3(.2126, .7152, .0722)) + .05));  // all equally bright, so that the speed does not flicker
  c *= .80 + .28*f;
  float bar = min((.5 - abs(q.x))/(ex + 1e-4), (.5 - abs(q.y))/(fwidth(y) + 1e-4));
  c = mix(mix(pal(tone + .5), vec3(1., .96, .90), .5)*.62, c, smoothstep(.6, 2.0, bar));  // the ribs between the panels
  c *= .60 + .55*smoothstep(.2, 2.4, wall);
  vec3 end = vec3(1., .74, .42)*.80 + pal(P*.06)*.22; // light at the end of it
  return vec4(mix(end, c, far) + end*exp(-r*1.4)*.35, 1. + far);
}
vec4 high(vec2 p) {
  float v0 = atan(p.y, p.x), r = max(length(p), .02), go = P*.12;
  vec3 col = mix(vec3(1., .78, .42), pal(P*.04), smoothstep(.0, .5, r))*.9;
  float base = floor(go), part = go - base;
  for (int i = 0; i < 8; i++) { // from the furthest vault to the nearest
    float near = float(i) + part, id = base - float(i), size = .16*exp(near*.62), odd = mod(id, 2.), n = 8., w = TAU/n;
    float v = v0 + (odd - .5)*P*.06 + odd*w*.5, k = floor(v/w), x = (fract(v/w) - .5)*w; // x from the middle of an arch
    float bow = 1. - .30*pow(max(abs(x)/(.5*w) + 1e-4, 0.), 1.6) + .025*cos(x*n*4.);       // a pointed arch, scalloped
    float d = r/size - bow, px = 1.3/(U*size), on = ink(-d, px);
    if (r/size > 2.6) continue;                                             // hidden by the next one
    if (on <= 0.) continue;
    float tone = id*.17 + P*.03, m = d*7., f = fract(m), ring = floor(m), soft = min(px*7.*1.5, .6);
    vec3 c = mix(pal(tone + ring*.16), pal(tone + ring*.16 - .16), smoothstep(soft, 0., f));
    c = dim(c, .48 + .55*mix(f, 1., smoothstep(soft, 0., f)));                  // the step from one band to the next is as soft as a pixel
    float many = 16., bead = length(vec2((fract(x/w*many) - .5)*w/many*r/size*7., f - .5)) - .20; // jewels along every second band
    c = mix(c, dim(pal(tone + ring*.16 + .5), 1.)*1.15, ink(bead, px*7.)*step(.5, mod(ring, 2.))*.9);
    c += vec3(1., .92, .75)*smoothstep(px*2. + .02, 0., abs(d))*.9;
    // in the piers stand figures of light, their heads towards the middle
    vec2 q = vec2((.5*w - abs(x))*r/size, r/size - .80);
    float girth = .026 + .072*smoothstep(.150, .215, q.y) - .034*smoothstep(.23, .36, q.y) + .075*smoothstep(.34, .60, q.y),
      body = min(length((q - vec2(0., .085))*vec2(1.15, 1.)) - .050, max(q.x - girth, abs(q.y - .37) - .25));
    float alive = smoothstep(.35, .80, .5 + .5*sin(P*.35 + rand(mod(id, 32.))*TAU))*smoothstep(5.2, 4., near);
    float g = -body*34. - P*.45, gf = fract(g), up = mix(gf, 1., smoothstep(min(px*50., .8), 0., gf)), warm = smoothstep(.60, .10, q.y);
    vec3 light = mix(pal(tone + .45 + (g - up)*.12), vec3(1., .90, .66), .25 + .45*warm)*(.50 + .65*up);
    c = mix(c, c*vec3(.25, .12, .38), exp(-max(body, 0.)*20.)*.85*alive);
    c = mix(c, light, ink(body, px)*alive);
    c += mix(pal(tone + .45), vec3(1., .85, .55), .4)*exp(-max(body, 0.)*36.)*.55*alive;
    c = dim(c, .25 + .95*smoothstep(-.4, 1.8, near));
    col = mix(col, c, on*smoothstep(0., .9, near));
  }
  return vec4(col, 1.);
}` };
