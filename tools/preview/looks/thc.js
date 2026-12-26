/* THC. Low: veils of smoke that turn and curl, warm green and gold, in no hurry: muscles loosen, the senses feel fuller. Medium: ribbons like
   endless serrated leaves, stretched here and squeezed there, and a leaf that drags its own echoes behind it: time stretches, thoughts wander,
   the middle of a sentence is lost. High: a picture inside the same picture, turning, again and again, and paler each time: thoughts loop,
   time barely moves, people turn pale ("greening out").
   Sources: the guide's text for each dose; Sewell 2013 (doi 10.1007/s00213-012-2915-6), 44 people: time seemed longer after THC, at every
   dose and hardly more with a bigger one, and less so in frequent users. Smoke, ribbons and pictures are a choice of this guide */
LOOKS.thc = { lift: 0.4, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .22), pow(max(t, 0.), .75)) : c;
}
vec3 leaf(vec2 q) { // seven serrated fingers, the longest one 1 long and straight up. How far, the veins, the lit side of each finger
  float v = atan(q.x, q.y), m = abs(v), n = m < .27 ? 0. : m < .82 ? 1. : m < 1.42 ? 2. : 3., at = n*.55 + step(2.5, n)*.12, len = n < .5 ? 1. : n < 1.5 ? .90 : n < 2.5 ? .66 : .36;
  q.x = abs(q.x); q = rot(at)*q; q = n < .5 && v < 0. ? vec2(-q.x, q.y) : q;
  float s = q.y/len, y = abs(q.x), h = len*.13*max(s*(1. - s*s)*2.6, 0.), k = s*10. - y*9./len, edge = h*(.74 + .40*fract(k));
  float d = max((y - edge)*.8, -q.y), vein = max(smoothstep(.012, .004, y), .6*smoothstep(.10, .03, abs(fract(k + .06) - .06))*step(y, edge*.86));
  return vec3(s > 1. ? length(vec2(y, q.y - len)) : d, vein*step(s, .96), smoothstep(-.01, .01, q.x*(v < 0. ? -1. : 1.)));
}
vec4 low(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; float T = P*.16;
  vec3 gold = vec3(1., .70, .16), green = mix(K, vec3(.38, .74, .22), .55), moss = vec3(.045, .095, .035);
  vec2 o = q/b - vec2(.35, .75); float lamp = exp(-dot(o, o)*.75);
  vec3 c = mix(moss, vec3(.30, .28, .06), lamp) + gold*.16*lamp*lamp;
  for (int i = 0; i < 6; i++) {                                 // from the far veils to the near ones
    float f = float(i), near = f/5., t = T*(.8 + .12*f) + f*3.1; vec2 g = q;
    vec2 e = g - vec2(1.5*sin(f*2.3 + t*.5), mod(f*2.5 + t*1.5, 2.*b.y + 6.4) - b.y - 3.2);                 // a slow whirl that rises with it
    g = g - e + rot(1.5*(f*.5 - floor(f*.5) > .2 ? 1. : -1.)*exp(-dot(e, e)*.55))*e;
    float y = g.y + b.y, path = b.x*(-.72 + 1.45*fract(f*.382 + .1)) + (.35 + .05*y)*sin(y*.52 - t*1.3 + f) + .22*sin(y*1.15 - t*2.1 + f*2.);
    float w = .38 + .075*y + (.20 + .04*y)*sin(y*.80 - t*1.7 + f*1.7), u = (g.x - path)/w; if (abs(u) > 1.) continue;
    float s = acos(u), turn = y*.75 - t*1.9 + 1.2*sin(y*.45 - t + f), edge = 1./sqrt(1. - u*u + .05), fade = smoothstep(1., .90, abs(u));
    for (int j = 0; j < 2; j++) {                               // a veil on a tube, seen through: its back and its front
      float side = float(j)*2. - 1., v = side*s - turn, on = smoothstep(-.55, .85, cos(v));
      float silk = .62 + .38*sin(v*13. + 2.*sin(y*.9 - t + f)) + .16*sin(v*31. + y);
      vec3 k = mix(green*.70, mix(gold, vec3(1., .88, .56), .35), smoothstep(-.7, .9, sin(v + .6) + lamp*.7 - .25));
      float a = on*silk*fade*min(edge, 3.)*(.13 + .11*near); c = mix(c, k*(.55 + .60*lamp + .25*near), clamp(a, 0., .85));
    }
  }
  return vec4(day(c, vec3(.52, .60, .36)), 1.);
}
vec4 mid(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b; float T = P*.30 + .5*sin(P*.21), a = 0., dusk = 1.; vec3 sum = vec3(0.);
  vec3 lit = vec3(1., .82, .34);
  for (int i = 0; i < 6; i++) {                                 // one leaf and where it was a moment ago
    float f = float(i), t = T*.55 - f*.17; vec2 at = b*vec2(.50*sin(t*1.1 + .6), .42 + .42*sin(t*.73 + 1.)), g = q - at; float size = 1.75 + .16*f; if (dot(g, g) > size*size*1.1) continue;
    vec3 l = leaf(rot(.9*sin(t*.9) + .5)*g/size); float on = ink(l.x*size, 1.2/U)*(f < .5 ? 1. : .62 - .09*f);
    vec3 k = five(f*.16 + .02, vec3(.52, .80, .16), vec3(.94, .74, .10), vec3(.96, .42, .10), vec3(.70, .14, .36), vec3(.12, .42, .22))*(.62 + .38*l.z) + lit*.35*l.y;
    sum += k*on*(1. - a)*dusk; a += on*(1. - a); dusk *= 1. - .30*smoothstep(.10, -.02, l.x*size);
  }
  vec2 g = rot(1.02)*q; float S = 1.05, base = .75*sin(g.x*.40 - T*.5), n0 = floor((g.y - base)/S + .5);
  for (int i = 0; i < 5; i++) {                                 // ribbons like endless leaves, each a little later than the one before
    if (a > .995) break;
    float n = n0 + 2. - float(i), t = T*.8 - n*.34, me = hash(vec2(mod(n, 97.), 3.));
    float path = n*S + base + .30*sin(g.x*.62 - t*1.2) + .16*sin(g.x*1.3 + t), slope = .30*cos(g.x*.40 - T*.5) + .186*cos(g.x*.62 - t*1.2) + .208*cos(g.x*1.3 + t);
    float v = (g.y - path)/sqrt(1. + slope*slope), w = S*(.74 + .20*sin(g.x*.45 + n*1.9 - t)), y = abs(v);
    float k = g.x*1.9 + 2.3*sin(g.x*.42 - t*.8 + n) - P*.10, tooth = fract(k - y*1.5), edge = w*(.80 + .24*tooth), d = y - edge; // long teeth here, short ones there
    float on = ink(d*.8, 1.2/U), vein = max(smoothstep(.035, .010, y), .55*smoothstep(.075, .02, abs(fract(k - y*1.5 + .05) - .05)));
    vec3 hue = five(n*.21 + g.x*.035 + P*.012, vec3(.34, .66, .12), vec3(.90, .72, .10), vec3(.92, .36, .10), vec3(.58, .10, .36), vec3(.05, .34, .22));
    vec3 col = hue*(v > 0. ? .92 : .60)*(.62 + .38*smoothstep(w, 0., y))*(.80 + .20*sin(g.x*.7 - t*1.5 + v)) + lit*vein*.26;
    sum += col*on*(1. - a)*dusk; a += on*(1. - a); dusk *= 1. - .55*smoothstep(.34, -.05, d);
  }
  sum += vec3(.10, .05, .09)*(1. - a)*dusk;
  return vec4(day(sum, vec3(.50, .54, .36)), 1.);
}
vec4 high(vec2 p) {
  vec2 b = R/U*.5, q = gl_FragCoord.xy/U - b*vec2(1.10, 1.25), H = vec2(1.50, 2.05), o = vec2(.10, -.16); float s = .62, Z = P*.085, f = fract(Z), turn = .27 + .10*sin(P*.11);
  q = rot(-turn*(f + 2.6))*q*pow(max(s, 0.), f)*1.05/length(b)*.94; float px = pow(max(s, 0.), f)/U/length(b), a = 0., dusk = 1.; vec3 sum = vec3(0.);
  vec3 lime = vec3(.40, .62, .16), pale = vec3(.74, .84, .72), wood = vec3(.40, .24, .07), gilt = vec3(.96, .78, .34);
  for (int i = 0; i < 12; i++) {                                // from the picture in front to the ones deep inside
    float n = float(i) - f, far = clamp(n*.13 + .06 + .10*sin(P*.4 - n*.8), 0., 1.), blur_ = 1.4*px; vec2 g = q - o;
    for (int j = 0; j < 2; j++) {                               // leaves that hang into the picture
      float e = float(j)*2. - 1.; vec2 l = g*e + H*vec2(.93, .95); l = rot(.62 + .09*sin(P*.5 + float(j)*2. - n))*l/1.15; if (dot(l, l) > 1.1 || l.y < -.2) continue;
      vec3 m = leaf(l); float on = ink(m.x*1.15, blur_);
      vec3 k = mix(mix(vec3(.05, .20, .05), lime, .35 + .65*m.z), pale*(.70 + .25*m.z), far*.85) + mix(gilt, pale, far)*m.y*.25;
      sum += k*on*(1. - a)*dusk; a += on*(1. - a); dusk *= 1. - .42*smoothstep(.12, -.02, m.x);
    }
    float d = box(g, H, .04), rim = -d; vec2 z = rot(turn)*q/s; float next = box(z - o, H, .04)*s;
    float ring = ink(rim - .15, blur_);                         // the frame: a slope outside, a groove, a slope inside
    vec2 m = abs(g) - H; float side = m.x > m.y ? sign(g.x) : sign(g.y)*.55, slope = rim < .055 ? 1. : rim < .085 ? -.3 : -1.;
    vec3 k = mix(mix(wood, gilt, .42 + .42*side*slope), mix(vec3(.46, .56, .47), vec3(.86, .92, .80), .5 + .45*side*slope), far)*(.72 + .28*smoothstep(0., .02, abs(rim - .07)));
    sum += k*ring*(1. - a)*dusk; a += ring*(1. - a);
    float wall = ink(-next, blur_), in_ = smoothstep(.15, .50, rim), h = g.y/H.y;   // the wall behind, with the shadow of the frame and of the next one
    vec3 c = mix(mix(vec3(.08, .26, .12), vec3(.86, .70, .16), smoothstep(-1.1, 1.1, h + .3*g.x)), mix(vec3(.58, .74, .62), vec3(.90, .96, .82), smoothstep(-1., 1., h)), far);
    c *= mix((.45 + .55*in_)*(.38 + .62*smoothstep(-.02, .30, box(z - o + vec2(-.10, .16), H, .04)*s)), 1., .25*far)*(.95 + .05*sin(g.x*26.));
    sum += c*wall*(1. - a)*dusk; a += wall*(1. - a); if (a > .995) break;
    q = z; px /= s;
  }
  return vec4(day(sum + pale*.6*(1. - a), vec3(.52, .58, .46)), 1.);
}` };
