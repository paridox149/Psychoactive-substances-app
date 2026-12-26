/* Spice, the synthetic cannabinoids. Low: smoke like that of cannabis at first sight, but thin, creased and acid yellow, with a twitch in it:
   it comes on harder and less kindly. Medium: the same smoke in a broken pane; each shard freezes, waits and moves on by a clock of its own:
   confusion, staring, freezing in place. High: a lattice that is broken and overcharged, with light bursting from every crack: seizures,
   severe agitation, collapse; an emergency and not a stronger high.
   Sources: the guide's text for each dose; Tait 2016 (doi 10.3109/15563650.2015.1110590), a review of about 4,000 cases: a racing heart in
   37 to 77 %, agitation in 16 to 41 %, seizures, kidney injury and at least 26 deaths. Smoke, shards and lattice are a choice of this guide */
LOOKS.spice = { lift: 0.42, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .22), pow(max(t, 0.), .75)) : c;
}
float tri(float x) { return 1. - 4.*abs(fract(x/TAU + .25) - .5); } // a wave with corners
vec3 fume(vec2 q, float t, vec3 c, float many, float wide) { // sheets of creased smoke in front of c
  for (int i = 0; i < 9; i++) {
    float f = float(i); if (f >= many) break;
    float near = (f + 1.)/many, lean = fract(f*.5) > .2 ? .55 : -.40, y = q.y + 6. + lean*q.x, r = t*(1. + .07*f) + f*2.7, at = wide*(-.9 + 1.8*fract(f*.382 + .15));
    float A = y*.62 - r*1.1, B = y*1.37 - r*1.7 + f, path = at + .70*tri(A) + .24*tri(B), w = max(.03 + .26*abs(tri(y*.36 - r*.7 + f*1.7)) + .06*tri(y*.93 - r), .012), x = q.x - path;
    c += mix(K, vec3(.8, .9, .05), .6)*.10*near*exp(-abs(x)*3.2);                                          // the haze around it
    float u = x/w; if (abs(u) > 1.) continue;
    vec2 fold = fract(vec2(A, B)/TAU + .25)*2., in_ = fract(fold); float face = step(1., fold.x)*.55 + step(1., fold.y)*.45, sheen = in_.x*.6 + in_.y*.4; // how this piece is folded
    float n = u*(2. + w*13.), px = (2./w + 13.)/U, hair = smoothstep(.20 + px, .03, abs(fract(n) - .5))/(1. + px*2.), rim = smoothstep(1. - .06 - 2./(w*U), 1., abs(u));
    vec3 k = mix(mix(vec3(.46, .20, .52), vec3(.50, .62, .04), sheen), mix(vec3(.78, .86, .06), vec3(1., 1., .42), sheen*sheen), face);
    c = mix(c, k*(.35 + .75*sheen), (.16 + .30*face)*(.45 + .55*near)); c += k*(hair*.26 + rim*.55)*(.30 + .90*face)*(.35 + .65*near);
  }
  return c;
}
vec4 low(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; float beat = fract(P*.9), t = P*.20 + .05*smoothstep(0., .12, beat)*(1. - beat);
  vec2 o = q/b - vec2(-.4, .5);
  vec3 c = vec3(.050, .030, .070) + vec3(.20, .21, .02)*exp(-dot(o, o)*1.1) + vec3(.13, .03, .17)*exp(-dot(q/b - vec2(.6, -.7), q/b - vec2(.6, -.7))*.9);
  c = fume(q + vec2(.04*tri(P*5.6)*smoothstep(0., .12, beat)*(1. - beat)*(1. - beat), 0.), t, c, 9., b.x);
  return vec4(day(c, vec3(.60, .56, .62)), 1.);
}
vec4 pane(vec2 q, vec2 b, float seed, float deep) { // a pane in splinters. How far the nearest crack is, the number of the shard, its middle
  vec2 mid_ = vec2(0.), e = b*1.05; float d = 9., id = seed;
  for (int i = 0; i < 7; i++) {
    if (float(i) >= deep) break;
    float r1 = rand(id), r2 = rand(id + 11.3), tilt = (r1 < .5 ? -1. : 1.)*(.22 + .55*fract(r1*2.)); vec2 n = e.x > e.y ? vec2(cos(tilt), sin(tilt)) : vec2(-sin(tilt), cos(tilt));
    float x = dot(q - mid_, n) - (r2 - .5)*.5*min(e.x, e.y), side = x > 0. ? 1. : -1.;
    d = min(d, abs(x)); if (e.x > e.y) { e.x *= .5; mid_.x += side*e.x; } else { e.y *= .5; mid_.y += side*e.y; }
    id = mod(id*2. + (side > 0. ? 1.37 : 3.91), 211.);
  }
  return vec4(d, id, mid_);
}
vec4 mid(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; vec4 s = pane(q, b, 5., 5.);
  float me = rand(s.y), own = P*(.16 + .22*me) + me*40., go = smoothstep(.0, .10, fract(own)), k = mod(floor(own), 300.); // freezes, waits, moves on
  float was = rand(k + s.y), is_ = rand(k + 1. + s.y), at = mix(was, is_, go); vec2 g = q - s.zw;
  g = rot((at - .5)*.9)*g + s.zw + (at - .5)*vec2(.9, 1.5); float push = .5 + .5*sin(at*TAU);
  vec3 c = mix(vec3(.050, .030, .070), vec3(.38, .06, .46), push*.75) + vec3(.26, .30, .02)*smoothstep(-.6, 1., g.y/b.y + at - .5);
  c = fume(g, (floor(own) + go)*.9*(.4 + me) + 3., c, 6., b.x);
  float ice = max(smoothstep(.12, .5, fract(own)), 1. - go);                                                             // the longer it waits, the colder it gets
  c = mix(c, vec3(dot(c, vec3(.3, .5, .2)))*vec3(.86, 1.08, .86), .32*ice);
  float lit = dot(normalize(q - s.zw + 1e-3), vec2(-.6, .8)), px = 1./U;
  c *= .72 + .46*push; c += vec3(.90, .98, .60)*(.42 + .40*lit)*smoothstep(.055, .012, s.x); c += vec3(.8, .9, .4)*.10*smoothstep(.30, .0, s.x)*max(lit, 0.);
  c *= smoothstep(.004, .012 + px, s.x);
  return vec4(day(c, vec3(.56, .54, .60)), 1.);
}
vec4 high(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; q += .024*vec2(tri(P*6.), -.8*tri(P*6. + .6))*smoothstep(.35, .8, noise(vec2(P*.8, 3.)));  // it shakes in fits
  vec3 acid = vec3(.90, 1., .06), hot = vec3(1.2, 1.12, .34), bruise = vec3(.50, .07, .66), sum = vec3(0.); float a = 0.;
  for (int i = 0; i < 2; i++) {                                 // a lattice of facets and, through its holes, another one
    float f = float(i), near = 1. - f*.55, S = 1.50 - .55*f; vec2 z = q + .10*vec2(tri(q.y*7. + f), tri(q.x*6.3)) + .035*vec2(tri(q.y*19.), tri(q.x*23. + f)); // cracks with corners
    vec4 s = pane(z, b*1.1, 23. + f*17., 4.); float me = rand(s.y + f), own = P*(.26 + .36*me) + me*30., go = smoothstep(0., .14, fract(own)), k = mod(floor(own), 300.);
    float at = mix(rand(k + s.y), rand(k + 1. + s.y), go) - .5, gap = .03 + .05*me + .02*sin(P*2.1 + me*9.);
    vec2 g = rot(at*.32 + .25 + f)*(q - s.zw) + s.zw + at*vec2(.34, .24) + 9.; vec2 v = vec2(g.x - g.y*.57735, g.y*1.1547)/S, id = floor(v), w = fract(v); float up = step(1., w.x + w.y);
    vec3 m = up < .5 ? vec3(w.x, w.y, 1. - w.x - w.y) : vec3(1. - w.x, 1. - w.y, w.x + w.y - 1.);           // where in its triangle
    float d = min(m.x, min(m.y, m.z))*S*.866, h = hash(id*2. + up + 50.*f + .5), tilt = h*TAU, load = smoothstep(.55, 1., sin(P*(.7 + .8*h) + h*50.)*.5 + .5)*step(.62, h);
    float shine = clamp(.45 + .9*dot(m.xy - .33, vec2(cos(tilt), sin(tilt))), .05, 1.);
    vec3 glass = mix(mix(bruise*.60, mix(K, vec3(.50, .60, .02), .6)*.62, step(.50, h)), acid, load*.75)*(.10 + .95*shine) + hot*load*.35*shine;
    float strut = smoothstep(.060, .045, d), edge_ = smoothstep(.052, .030, abs(d - .030));                    // the rods between the facets
    vec3 rod = mix(vec3(.20, .22, .03), acid*.85, .22 + .60*edge_)*(.40 + .60*shine) + hot*load*.3;
    float on = smoothstep(gap, gap + 1.5/U, s.x)*max(strut, step(.17, h)), heat = exp(-max(s.x - gap, 0.)*10.);
    vec3 c = mix(glass*smoothstep(.02, .20, d), rod, strut)*(.30 + .70*near) + (acid*.40 + hot*.25)*heat*(.35 + .65*near)*(.4 + .6*shine);
    vec3 fire = mix(acid, hot, smoothstep(gap, gap*.2, s.x))*(.10 + .90*near*near)*step(s.x, gap + .02);              // what bursts out of the cracks
    sum += c*on*(1. - a); a += on*(1. - a); sum += fire*(1. - a); a = max(a, step(s.x, gap)); if (a > .995) break;
  }
  sum += vec3(.030, .010, .050)*(1. - a);
  return vec4(day(sum, vec3(.56, .52, .62)), 1.);
}` };
