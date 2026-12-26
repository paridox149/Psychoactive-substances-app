/* Diphenhydramine. Low: a forest in heavy fog, dull pink and green like the tablets: drowsy, duller, slower. Medium: small shadows like
   insects scurry along the edge and stand still as soon as it gets light enough to see them. High: webs and crawling insects over everything
   in a bitter green: full delirium, insects on the skin.
   Sources: the guide's text for each dose; Radovanovic 2000 (doi 10.1191/096032700671040438), 282 cases: sleepiness in the mild ones,
   confusion and hallucinations in the moderate ones, delirium, seizures and coma in the severe ones. Fog and forest are a choice of this guide */
LOOKS.diphenhydramine = { lift: 0.35, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .22), pow(max(t, 0.), .75)) : c;
}
float bug(vec2 q, float gait, float kind) { // a small animal that looks to the right, about 1 long with its legs. kind 0 a beetle, 1 a spider
  float back = length((q + vec2(.10 + .04*kind, 0.))*vec2(1., 1.55 - .45*kind)) - (.21 - .06*kind), head = length(q - vec2(.13 - .02*kind, 0.)) - (.085 - .01*kind);
  float d = smin(back, head, .05), up = q.y > 0. ? 1. : -1.; q.y = abs(q.y);
  for (int i = 0; i < 4; i++) {
    float f = float(i); if (f > 2.5 + kind) break;
    float x = .10 - f*(.10 - .02*kind), swing = .055*sin(gait + f*3.1416 + up*1.5708), a = (kind > .5 ? .95 - f*.62 : .75 - f*.75);
    vec2 hip = vec2(x*.7, .05), knee = hip + (.19 + .06*kind)*vec2(sin(a), cos(a)) + vec2(swing, 0.), foot = knee + (.15 + .11*kind)*vec2(sin(a*1.5), .55*cos(a)) + vec2(swing*1.2, 0.);
    d = min(d, min(seg(q, hip, knee) - .017, seg(q, knee, foot) - .010));
  }
  return min(d, seg(q, vec2(.18, .03), vec2(.34, .13 + .02*sin(gait*.5))) - .007 + kind);
}
vec4 low(vec2 p) {
  vec2 q = (gl_FragCoord.xy - R*.5)/U; float up = R.y/U*.5; q.y /= up/4.;
  vec3 pink = vec3(.96, .50, .60), sage = mix(K, vec3(.36, .66, .50), .5);
  vec3 c = mix(mix(sage, vec3(.62, .66, .62), .35)*.62, pink*.72, smoothstep(-1., 3.6, q.y + .5*sin(q.x*.5 + 1.))); float a = 0.; vec3 sum = vec3(0.);
  vec2 o = q - vec2(.7, 2.5); c += vec3(1., .72, .62)*.34*exp(-dot(o, o)*.5);                                // a sun that does not get through
  for (int i = 0; i < 6; i++) {                                 // from the trees in front to the ones far behind
    float f = float(i), far = f/5., s = 1.25 - .17*f, x = q.x + f*3.7 + P*.012*(6. - f), y0 = -3.9 + 1.02*f + .30*sin(x*.55 + f*2.) + .12*sin(x*1.3 + f);
    // fog lies in front of every row and slides over it
    float t = P*(.11 + .02*f), wave = .30*sin(x*.50 - t*2.1 + f*1.9) + .15*sin(x*1.15 - t*3.1 + f) + .06*sin(x*2.7 - t*4.3), top = y0 + .72 + wave, deep = top - q.y;
    float fog = smoothstep(-.16, .75, deep)*.93; vec3 white = mix(mix(sage, vec3(.80, .74, .72), .42)*.74, mix(pink, vec3(1., .84, .80), .42)*.90, smoothstep(1.7, .1, deep));
    white *= .90 + .20*sin(x*.8 - t*2.6 + deep*2.4 + f*2.)*smoothstep(0., .6, deep);
    sum += white*fog*(1. - a)*(.70 + .06*f); a += fog*(1. - a);
    float W = .66*s, v = q.y - y0 + .25, u = 0., fir = -9., ground = y0 - q.y - .12;
    for (int j = 0; j < 2; j++) { // the two nearest trees: their branches reach into each other
      float n = floor(x/W - .5) + float(j), me = hash(vec2(mod(n, 251.), f)), h = (1.35 + 1.0*me)*s, u1 = x - (n + .5 + (me - .5)*.22)*W;
      float tier = fract(v/h*7. + me), wide = max(h - v, 0.)*.155*(1.15 - .62*tier)*step(0., v) + .02*s, d = min((wide - abs(u1))*.9, h - v);
      if (d > fir) { fir = d; u = u1; }
    }
    float on = smoothstep(-.012, .012 + .012*f, max(fir, ground));
    vec3 k = mix(vec3(.025, .10, .085), mix(sage, pink, .30)*.60, pow(max(far, 0.), .85)); k *= .80 + .45*smoothstep(-.02, .10, u)*step(0., fir);
    sum += k*on*(1. - a); a += on*(1. - a); if (a > .995) break;
  }
  return vec4(day(sum + c*(1. - a), vec3(.52, .62, .60)), 1.);
}
vec4 mid(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; float T = P*.21, k = floor(T), f = fract(T), run = smoothstep(.02, .40, f), seen = smoothstep(.38, .52, f)*smoothstep(1., .86, f);
  vec2 e = q/b; float r = length(e*vec2(.95, .85) + .05*vec2(sin(P*.3), cos(P*.23)));
  // a dull light in a worn room; the walls are never quite in focus
  float two_ = .035 + .035*sin(P*.4), B = .92; vec3 wood = vec3(0.);
  vec3 pool = mix(vec3(.84, .36, .44), mix(K, vec3(.46, .70, .34), .55), smoothstep(-.7, .8, e.y + .25*sin(q.x*.8 + P*.15)));
  for (int i = 0; i < 2; i++) {                                 // boards, seen double
    float x = q.x + (float(i)*2. - 1.)*two_ + 20., n = floor(x/B), g = (fract(x/B) - .5)*B, me = hash(vec2(n, 5.)), y = q.y + me*9., grain = noise(vec2(x*9. + .5*sin(y*.9 + me*7.), y*.55));
    float gap = min(B*.5 - abs(g), abs(fract(y/3.4) - .5)*3.4);
    wood += pool*(.66 + .36*me)*(.70 + .52*grain)*(.80 + .22*smoothstep(-.4, .3, -g))*smoothstep(.0, .07, gap)*.5;
  }
  vec3 c = mix(wood*(.80 + .34*seen), wood*(.16 + .20*seen) + vec3(.016, .032, .026), smoothstep(.10, 1.08 + .16*seen, r));
  if (max(abs(e.x), abs(e.y)) > .34) for (int i = 0; i < 10; i++) { // they keep to the edge
    float n = float(i), me = fract(n*.618 + .37), way = me > .5 ? 1. : -1., pace = .10 + .13*fract(n*.381 + .2), s = mod(k, 512.) + run; // all run, all stop
    float a = n*TAU/10. + me + way*s*pace, hold = .84 + .16*sin(n*3. + s*1.3), size = .50 + .42*fract(n*.754 + .6);
    vec2 v = vec2(cos(a), sin(a)), v2 = v*v, at = b*hold*v/sqrt(sqrt(dot(v2, v2))), g = q - at; if (dot(g, g) > size*size*.30) continue;
    vec2 to = normalize(vec2(-v2.y*v.y/b.y, v2.x*v.x/b.x))*way; float turn = .35*sin(n + s*2.7), kind = mod(n, 3.) < .5 ? 0. : 1.;
    g = rot(-turn)*vec2(dot(g, to), dot(g, vec2(-to.y, to.x)))/size;
    float gait = s*pace*150., d = bug(g, gait, kind)*size, soft = .012 + .030*(1. - seen);
    c *= 1. - .45*smoothstep(.09, -.02, d);
    vec3 shell = vec3(.016, .020, .020) + (pool*.30*smoothstep(-.06*size, -.01, d) + vec3(.8, .9, .8)*.30*smoothstep(.06, .02, length((g - vec2(-.10, .06))*vec2(.7, 1.))))*seen*smoothstep(-.10, .10, g.y);
    c = mix(c, shell, smoothstep(soft, -soft*.6, d)*(.84 + .16*seen));
  }
  return vec4(day(c, vec3(.42, .50, .44)), 1.);
}
vec3 web(vec2 p, float many, float gap, float me, float wide) { // threads, dew on them, and how near the middle is
  float r = length(p), v = atan(p.y, p.x)/TAU*many; v += .22*sin(v*TAU*2./many + me) + .12*sin(v*TAU*3./many + me*2.);
  float id = floor(v), f = fract(v), arc_ = min(f, 1. - f)*r*TAU/many, own = rand(mod(id, many) + me);
  float sag = r*(1. + .085*(1. - 4.*(f - .5)*(f - .5))), n = sag/gap + own*.10, x = abs(fract(n) - .5)*gap, ring = floor(n);
  float gone = step(.16, hash(vec2(ring, mod(id, many) + me*7.))), w = wide + .7/U;
  float line_ = max(smoothstep(w*1.25, w*.35, arc_), smoothstep(w, w*.3, x)*gone*smoothstep(.14, .30, r));
  float a = f*r*TAU/many/.115, dew = length(vec2((fract(a) - .5)*.115, x)) - .020*step(.45, hash(vec2(floor(a), ring + mod(id, many)*5.)));
  return vec3(line_, smoothstep(.012, -.006, dew)*gone*step(.3, r), exp(-r*.8));
}
vec4 high(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; q += .05*vec2(sin(q.y*1.3 + P*.9), cos(q.x*1.1 - P*.8));        // the threads tremble
  vec3 gall = vec3(.64, .86, .08), murk = vec3(.03, .10, .045), rose = vec3(.86, .30, .42);
  float glow = exp(-dot(q - vec2(-.3, .6), q - vec2(-.3, .6))*.16);
  vec3 c = murk + gall*.36*glow*(.8 + .2*sin(P*.7)) + rose*.12*exp(-dot(q + vec2(.4, 3.), q + vec2(.4, 3.))*.22);
  for (int i = 0; i < 3; i++) {                                 // from the back to the front: a web, and what crawls over it
    float f = float(i), near = f/2.; vec2 o = f < .5 ? vec2(.8*b.x, -.55*b.y) : f < 1.5 ? vec2(-1.0*b.x, .55*b.y) : vec2(1.05*b.x, .92*b.y);
    vec3 w = web(rot(f + .03*sin(P*.6 + f))*(q - o), 21. - f*2., .34 + .13*f, f*2.3 + 1., .003 + .005*f);
    vec3 t = mix(gall*.50, vec3(.88, 1., .56), near)*(.40 + .60*glow + .30*near);
    c *= 1. - .25*near*smoothstep(0., 1., w.x);
    c += t*w.x*(.55 + .35*near) + vec3(.90, 1., .66)*w.y*(.30 + .45*near);
    float S = 1.25 + .42*f, a = f*2.2 + .5, sp = .16 + .07*f; vec2 g = rot(a)*q; g.x -= P*sp; float row = floor(g.y/S); g.x += rand(mod(row, 53.) + f*9.)*S*5.; vec2 id = vec2(mod(floor(g.x/S), 211.), row); float me = hash(id + f*31.);
    if (me < .46) continue;                                      // an army on the move, each on its own line
    float swerve = sin(P*.9 + me*50.), kind = step(.74, me), size = S*(.44 + .22*me)*.86; vec2 u = (fract(g/S) - .5)*S - vec2(0., .10*S*swerve); u = rot(-.30*cos(P*.9 + me*50.))*u/size;
    if (dot(u, u) > .33) continue;
    float gait = P*(5. + 3.*me), d = bug(u, gait, kind)*size, rim = smoothstep(-.050*size, -.008, d);
    c *= 1. - .5*smoothstep(.10, -.02, d + .02);
    vec3 body = mix(vec3(.012, .035, .016), vec3(.10, .15, .03), .4*near) + (gall*.55*rim + vec3(.9, 1., .7)*.35*smoothstep(.05, .02, length(u - vec2(-.10, .06))))*step(0., u.y + .02)*(.35 + .65*glow);
    c = mix(c, body, ink(d, 1.1/U));
  }
  return vec4(day(c, vec3(.44, .54, .38)), 1.);
}` };
