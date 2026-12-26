/* Kanna (Sceletium tortuosum), a low succulent plant with pale flowers of very many thin petals. Low: tight pairs of leaves loosen one after
   the other. Medium: the flower opens, petal ring by petal ring, to pink and gold. High: the leaves hang low at dusk, heavy and slow.
   Sources: the guide's text for each dose (tension goes; a lift in mood and nothing psychedelic; then sedation and heavy limbs, no visions at
   any dose) and its look; Terburg 2013 (doi 10.1038/npp.2013.183): 25 mg of an extract lowered the reaction of the amygdala to fearful faces
   in 16 healthy people. That the calm is shown as leaves and a flower is a choice of this guide */
LOOKS.kanna = { lift: 0.55, code: `
float slow(float x) { return x*x*(3. - 2.*x); }
// One thick leaf along +y from 0 to 1, w = half its width. Gives the distance to its edge
float leaf(vec2 q, float w) { float y = clamp(q.y, 0., 1.); return (abs(q.x) - w*pow(max(sin((y*.87 + .13)*3.1416), 0.), .66))*.8 + max(q.y - 1., 0.) + max(-q.y, 0.); }
vec4 plant(vec2 q, float t, float open, float px, float who) { // seen from above: pairs of leaves, each across the pair below it; the front ones are small and closed
  vec4 o = vec4(0.); float far = length(q);
  for (int i = 0; i < 11; i++) { // from the front to the back
    float f = float(i), age = f/10., gate = clamp(open*2.2 - (1. - age)*1.2, 0., 1.); gate = slow(gate);
    float len = mix(.24, 1.72, age)*mix(.66, 1.08, gate); if (far > len + .32) continue; if (o.a > .985) break;
    float a = f*1.76 + who*2. + .05*sin(t*.35 + f), w = mix(.62, .30, gate)*mix(1.05, .80, age);
    vec2 z = rot(a)*q; float side = step(0., z.y); z.y = abs(z.y); if (abs(z.x) > w*len + .32) continue;
    vec2 u = z/len; u.x += .10*sin(u.y*2. + f)*u.y*(side*2. - 1.); float d = leaf(vec2(u.x, u.y), w)*len, on = ink(d, px); if (d > .32) continue;
    if (on > .004) {
    float deep = clamp(-d/(w*len*.8), 0., 1.), round_ = sqrt(clamp(1. - sq(u.x/w)*.9, 0., 1.)), tip = smoothstep(.55, 1., u.y);
    vec2 n = rot(-a)*vec2(u.x/w, (side*2. - 1.)*(.25 + .5*tip)); float lit = clamp(.52 + .42*dot(n, normalize(vec2(-.55, .8))) , 0., 1.);
    vec3 green = mix(vec3(.10, .36, .30), vec3(.52, .78, .46), lit), pink = mix(vec3(.86, .22, .42), vec3(1., .58, .56), lit);
    if (L > .5) { green = mix(vec3(.42, .72, .58), vec3(.76, .93, .68), lit); pink = mix(vec3(.96, .48, .60), vec3(1., .74, .70), lit); }
    vec3 k = mix(green, pink, clamp(tip*.75 + (1. - smoothstep(.0, .22, deep))*.70, 0., 1.));
    k *= mix(.26, 1., smoothstep(.02, .55, u.y + .12*gate))*mix(1., .80, age*(1. - L)); // dark where the pair grows together
    float dots = hash(floor(z*17./(.6 + .4*len) + f*7.)); vec2 g = fract(z*17./(.6 + .4*len) + f*7.) - .5; k += mix(vec3(.9, 1., .8), vec3(1.), .5)*smoothstep(.22, .10, length(g))*step(.72, dots)*.10*round_;
    k += vec3(1., .92, .80)*sq(clamp(1. - abs(u.x/w + .38)*2.4, 0., 1.))*smoothstep(.25, .6, u.y)*smoothstep(1., .75, u.y)*.16; // a soft shine
    o.rgb += k*on*(1. - o.a); o.a += on*(1. - o.a); if (on > .99) continue;
    }
    float sh = exp(-max(d, 0.)*9.)*smoothstep(.32, .12, d)*.55*(1. - o.a); o.a += sh*(1. - .45*L); o.rgb += vec3(.42, .56, .58)*sh*.55*L; // the shadow it throws on the pair below
  }
  return o;
}
vec4 low(vec2 p) {
  float wide = step(R.y, R.x), px = 1.3/U; vec2 s = gl_FragCoord.xy/R;
  vec3 c = mix(mix(vec3(.05, .12, .12), vec3(.86, .95, .88), L), mix(vec3(.24, .13, .16), vec3(1., .90, .84), L), smoothstep(-.1, 1.1, s.y + .25*sin(s.x*2. + P*.12)));
  c += mix(vec3(.16, .09, .07), vec3(-.05), L)*(fbm(p*.9 + 3.) - .4); // soft ground, out of focus
  for (int i = 0; i < 4; i++) { // the plants breathe out one after the other
    float f = float(i), t = P*.30 - f*1.35; vec2 at = i == 0 ? vec2(-1.35, -2.0) : i == 1 ? vec2(-3.25, .75) : i == 2 ? vec2(-3.0, -4.7) : vec2(.55, -4.6);
    at += wide*(i == 0 ? vec2(4.6, .9) : i == 1 ? vec2(4.0, .4) : i == 2 ? vec2(4.4, 1.5) : vec2(6.6, 1.0));
    float big = i == 0 ? 1.12 : i == 1 ? .82 : i == 2 ? .92 : .84, open = .5 + .5*sin(t); vec2 q = (p - at)/big; if (dot(q, q) > 4.6) continue;
    vec4 k = plant(rot(f*.9)*q, P, open, px/big, f); c = c*(1. - k.a) + k.rgb;
  }
  return vec4(c, 1.);
}
vec4 ring(float r, float angle, float n, float len, float w, float gate, float seed, float px, vec3 root, vec3 body, vec3 tip) { // a ring of thin petals, all from one middle
  float grown = mix(.40, 1., gate); if (r > len*grown*1.04 || r < .02) return vec4(0.);
  float v = angle*n + seed; vec4 o = vec4(0.);
  for (int j = 0; j < 2; j++) { // two that overlap
    float k = floor(v + .5*float(j)), h = hash(vec2(mod(k, n), seed)), x = v - (k + .5 - .5*float(j)) + .28*(h - .5);
    float l = len*(.72 + .28*h)*grown, y = r/l; if (y > 1.05) continue; float half_ = w*sqrt(max(sin(clamp(y*.93 + .07, 0., 1.)*3.1415), 0.))*(.8 + .35*y)*mix(.7, 1., gate);
    float across = (x + .10*sin(y*3. + h*9.)*y)*TAU/n*r; if (abs(across) > half_ + .22) continue; float d = max(abs(across) - half_, (r - l)*.6), on = ink(d, px); o.a += exp(-max(d, 0.)*16.)*.42*(1. - o.a)*(1. - on)*(1. - .55*L)*smoothstep(l*1.03, l*.80, r); if (on < .004) continue;
    float u = across/max(half_, .001), lit = .60 + .28*u*(h > .5 ? 1. : -1.) + .20*sin(h*40.); vec3 c = mix(mix(root, body, smoothstep(.10, .48, y)), tip, smoothstep(.55, 1., y));
    c *= (.60 + .60*lit)*mix(.62, 1., smoothstep(.02, .34, y)); c *= 1. - .14*smoothstep(.30, .0, abs(u)); c += .10*tip*smoothstep(.45, .95, abs(u))*on;
    o.rgb += c*on*(1. - o.a); o.a += on*(1. - o.a);

  }
  return o;
}
vec4 mid(vec2 p) {
  float wide = step(R.y, R.x), px = 1.3/U; vec2 s = gl_FragCoord.xy/R; vec4 o = vec4(0.);
  vec3 back = mix(mix(vec3(.16, .04, .16), vec3(1., .90, .90), L), mix(vec3(.05, .13, .14), vec3(.90, .97, .92), L), smoothstep(.1, .9, s.y + .2*sin(s.x*2.4 + P*.15)));
  for (int i = 0; i < 3; i++) { // three flowers, the largest in front
    float f = float(i); vec2 at = i == 0 ? vec2(-1.9, -2.7) : i == 1 ? vec2(-2.95, 1.25) : vec2(.55, -5.2); at += wide*(i == 0 ? vec2(5.4, 1.0) : i == 1 ? vec2(3.0, -.1) : vec2(6.9, 1.6));
    float big = i == 0 ? 1. : i == 1 ? .56 : .62; vec2 q = (p - at)/big; q = rot(.10*sin(P*.17 + f) + P*.015)*q; q.y *= 1.06; if (dot(q, q) > 9.2) continue;
    float t = P*.42 - f*1.3, r = length(q), angle = atan(q.y, q.x)/TAU;
    if (r < .60) { // the stamens: many thin golden threads with a grain of pollen each, bunched in the middle
      for (int j = 0; j < 3; j++) {
        float g = float(j), n = 9. + 7.*g, v = angle*n + g*.37 + .15*sin(P*.4 + g), a = (floor(v) + .5 - g*.37)/n*TAU, h = hash(vec2(mod(floor(v), n), g + f*5.)); vec2 to = vec2(cos(a), sin(a))*(.07 + .16*g + .07*h);
        float dot_ = length(q - to), grain = ink(dot_ - .052, px/big*1.3), thread = ink(seg(q, vec2(0.), to) - .014, px/big);
        vec3 k = mix(vec3(1., .62, .12), vec3(1., .90, .42), smoothstep(.06, -.04, dot(q - to, vec2(.6, -.8)))); float on = max(grain, thread*.9);
        o.rgb += k*mix(.80, 1., grain)*on*(1. - o.a); o.a += on*(1. - o.a);
      }
      float sh = smoothstep(.55, .1, r)*.30*(1. - o.a); o.rgb += vec3(.85, .46, .08)*sh; o.a += sh;
    }
    vec3 gold = vec3(1., .74, .22), pink = i == 1 ? vec3(1., .46, .42) : vec3(1., .30, .55), pale = mix(vec3(1., .66, .74), vec3(1., .88, .91), L); pink = mix(pink, vec3(1.), .28*L);
    for (int j = 0; j < 5; j++) { // from the inner ring to the outer one
      float g = float(j), gate = slow(clamp(.62 + .52*sin(t - g*.55), 0., 1.)); if (o.a > .985) break; if (r > (.85 + .52*g)*mix(.40, 1., gate)*1.02) continue;
      vec4 k = ring(r, angle, j < 2 ? 26. : 34., .85 + .52*g, .070 + .012*g, gate, g + 3. + f*7., px/big, gold, mix(mix(gold, pink, .55), pink, min(g*.45, 1.)), mix(pale, pink, .18*g));
      o.rgb += k.rgb*(1. - o.a); o.a += k.a*(1. - o.a);
    }
  }
  vec3 c = back*(1. - o.a) + o.rgb;
  for (int i = 0; i < 7; i++) { // pollen in the light
    float f = float(i), h = rand(f*5.3), y = mod(P*(.12 + .12*h) + h*30., 1.2) - .1; vec2 at = vec2(fract(h*7.7) + .05*sin(P*.4 + f), y)*R/U; float d = length(gl_FragCoord.xy/U - at), r = .035 + .05*fract(h*13.); if (d > .4) continue;
    c += vec3(1., .78, .36)*(smoothstep(r, r*.3, d) + .25*exp(-d*d*40.))*.55*smoothstep(-.1, .1, y)*smoothstep(1.1, .8, y)*(1. - .75*L);
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float w = R.x/U, up = R.y/U, px = 1.3/U; vec2 q = vec2((s.x - .5)*w, (s.y - 1.)*up); // from the upper edge
  vec3 c = mix(mix(vec3(.30, .12, .12), vec3(1., .86, .78), L), mix(vec3(.06, .04, .13), vec3(.84, .80, .92), L), smoothstep(.0, .75, s.y));
  c += mix(vec3(.55, .20, .10), vec3(.0), L)*exp(-sq((s.y - .06 + .02*sin(P*.1))*4.2))*.55; // the last light, far below
  for (int i = 0; i < 3; i++) { // three rows of hanging stems, one behind the other
    float f = float(i), gap = i == 0 ? 1.25 : i == 1 ? 1.75 : 2.15, far = 1. - f*.5, sway = .10*sin(P*.27 + f*2.1);
    float x0 = q.x + (i == 1 ? .5 : .1)*gap, id = floor((x0 - sway*q.y*q.y*.10)/gap) - 1.;
    for (int j = 0; j < 3; j++) {
      float n = id + float(j), h = hash(vec2(n + 31., f)), long_ = up*(.46 + .34*h)*(1. - .16*f) + .22*sin(P*.21 + h*20.); // it sinks a little and comes back
      float y = -q.y, bend = (sway + .16*(h - .5))*y*y*.10, x = x0 - (n + .5 + .3*(h - .5))*gap - bend; if (y > long_ + 1.6 || abs(x) > 1.5 - .42*far) continue;
      float step_ = 1.18 - .28*far, big = (1.02 + .22*h)*(1. - .40*far);
      vec3 stem = mix(vec3(.30, .13, .16), vec3(.80, .62, .64), L), dusk = mix(vec3(.12, .08, .16), vec3(.90, .84, .92), L);
      float on = ink(abs(x) - (.045 + .015*sin(y*5.))*smoothstep(long_, long_ - .35, y), px*1.5)*step(y, long_); c = mix(c, mix(stem, dusk, far*.7), on); // it ends in a point
      float m = floor((y + .1)/step_);
      for (int k = -1; k <= 1; k++) { // a pair of leaves at each knot; they hang down from it
        float a = m + float(k), top = a*step_ + .1*h; float sprout = smoothstep(.05, .30, long_ - top); if (top < -.5 || sprout < .03) continue;
        float grow = (.72 + .35*smoothstep(0., 3., a))*sprout, droop = .66 + .14*sin(P*.27 - a*.35 + h*9.) - .06*a; vec2 z = vec2(x, y - top); float side = z.x < 0. ? -1. : 1.; z.x = abs(z.x);
        z = rot(max(droop, .24))*z/(big*grow); vec2 u = vec2(z.x + .10*z.y*z.y, z.y); if (u.y < -.35 || u.y > 1.4) continue;
        float wd = .20, d = leaf(u, wd)*big*grow, cover = ink(d, px*(1.4 + 2.*far)); if (d > .33) continue;
        c *= 1. - .35*sprout*exp(-max(d, 0.)*7.)*smoothstep(.33, .10, d)*(1. - .7*L)*(1. - cover); if (cover < .004) continue;
        float lit = clamp(.5 + .5*side*(-.5) + .45*u.x/wd*-side, 0., 1.), low_ = smoothstep(.35, 1., u.y);
        vec3 g = mix(vec3(.10, .15, .17), vec3(.26, .36, .30), lit), r = mix(vec3(.42, .13, .20), vec3(.86, .40, .34), .35 + .65*lit); if (L > .5) { g = mix(vec3(.40, .58, .56), vec3(.62, .78, .64), lit); r = mix(vec3(.80, .42, .50), vec3(.96, .62, .58), lit); }
        vec3 col = mix(g, r, low_*.75 + .35*smoothstep(-.05, .0, d)); col *= mix(.45, 1., smoothstep(-.05, .4, u.y)); col += mix(vec3(.80, .34, .20), vec3(.1), L)*smoothstep(-.07, -.01, d)*low_*.5; // a rim of the last light

        c = mix(c, mix(col, dusk, far*.62), cover);
      }
    }
  }
  float edge = smoothstep(.55, 1.05, length((s - vec2(.5, .42))*vec2(1.2, 1.25))); c *= 1. - .45*edge*(1. - L);
  return vec4(c, 1.);
}` };
