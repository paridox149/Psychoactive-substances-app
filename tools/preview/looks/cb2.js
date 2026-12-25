/* 2C-B. Low: discs of soap film in pearly colours, adrift. Medium: soft sweets that pull towards each other, melt together and part again.
   High: they swell and shrink out of all proportion, leave no room between them, and a pounding beat runs through everything.
   Sources: the guide's text for each dose (colours look richer; patterns that change, a keen sense of touch; objects that change size, a
   pounding heart); Gonzalez 2015 (doi 10.1155/2015/643878), 20 people, 20 mg: euphoria and changed perception, only slight hallucinations.
   The sweets are a choice of this guide, after the coloured tablets */
LOOKS.cb2 = { pace: 1, lift: 0.55, code: `
vec3 day(vec3 c) { float m = max(c.r, max(c.g, c.b)); return L > .5 ? c*mix(.42, 1., min(m, 1.))/max(m, .04) : c; } // on a light page shadows stay deep colours instead of going white
vec3 film(float t) { // the colours of a soap film: pink, cream, mint, sky, lilac
  return five(t, vec3(1., .42, .72), vec3(1., .78, .60), vec3(.42, 1., .76), vec3(.40, .74, 1.), vec3(.78, .50, 1.));
}
vec4 low(vec2 p) {
  vec2 s = gl_FragCoord.xy/R; float air = .5 + .5*sin(p.x*.5 - p.y*.35 + P*.12);
  vec3 c = mix(vec3(.08, .03, .20), vec3(.34, .07, .34), smoothstep(.0, 1., s.y*.7 + .3*air)); c = mix(c, vec3(.05, .24, .34), smoothstep(.55, .0, s.y)*(.45 + .4*air)); if (L > .5) c = mix(vec3(1., .86, .94), vec3(.80, .98, .94), s.y*.6 + .4*air);
  for (int i = 0; i < 12; i++) {
    float f = float(i), me = rand(f*3.1 + 2.), size = i < 3 ? 1.25 + .35*me : .34 + .62*me*me, wide = R.x/U + 3.4, tall = R.y/U + 3.4;
    vec2 at = vec2(mod(rand(f*7.7)*wide + P*(.045 + .05*me)*(me > .5 ? 1. : -1.) + 60., wide) - 1.7, mod(rand(f*5.3 + 1.)*tall + P*(.05 + .07*me) + .2*sin(P*.4 + f*2.), tall) - 1.7);
    vec2 z = gl_FragCoord.xy/U - at; z += .035*size*vec2(sin(z.y*3./size + P*1.1 + f), cos(z.x*3./size - P*.9 + f)); float r = length(z)/size; if (r > 1.25) continue;
    float px = 1.3/(U*size), on = ink(r - 1., px), h = sqrt(max(1. - r*r, 0.)), v = atan(z.y, z.x);
    vec2 n = z/size; float flow = .55*sin(n.x*2.3 + n.y*1.7 + P*.5 + f) + .35*sin(n.y*4.1 - n.x*2. - P*.42 + f*2.);  // the film is thicker below, and swirls
    vec3 k = film(.55*n.y + .30*flow + .9*pow(r, 3.) + f*.21 + P*.03);
    float rim = pow(r, 7.), body = .20 + .12*(1. - h) + .62*rim;
    c = mix(c, k, on*body); c += k*on*(rim*.55 + .10)*(1. - .8*L); c = mix(c, k*vec3(1., .82, .92), L*on*rim*.7);
    vec2 g = n - vec2(-.42, .50); float win = smoothstep(.20, .12, length(rot(.75)*g*vec2(1., 2.1)))*.75 + .5*smoothstep(.09, .04, length(n - vec2(.50, -.52)));  // light of a window on it, and its return from the back
    c += vec3(1., .97, 1.)*win*on*(1. - .4*L); c += vec3(1., .85, .97)*smoothstep(.030 + px, .0, abs(r - .985))*.55;
    c += k*exp(-max(r - 1., 0.)*16.)*(1. - on)*.16*(1. - L);
  }
  return vec4(day(c), .97);
}
vec3 sweet(float t) { return five(t, vec3(1., .16, .52), vec3(1., .50, .10), vec3(.18, .90, .62), vec3(.62, .26, 1.), vec3(1., .80, .14)); }
vec4 mid(vec2 p) {
  // one body of soft sweets: round drops that pull towards each other, join and let go again
  float sum = 0., all = 1e-4; vec2 slope = vec2(0.); vec3 k = vec3(0.);
  for (int i = 0; i < 14; i++) {
    float f = float(i), me = rand(f*2.3 + 4.); vec2 at = i < 8 ? vec2(-2.7 + 2.3*mod(f, 2.), 1.7 - 2.05*floor(f*.5)) : vec2(2.7 + 2.4*mod(f - 8., 3.), .9 - 3.*floor((f - 8.)/3.));
    float t = P*(.26 + .12*me) + f*2.1; at += vec2(.95*sin(t) + .35*sin(t*1.9 + f), .95*cos(t*.83 + f) + .35*sin(t*1.7)); vec2 z = p - at; float dd = dot(z, z) + .10; if (dd > 11.) continue;
    float size = .74 + .42*me + .16*sin(t*1.3), q = size*size*(1./dd - .0909), w = q*q*q; sum += q; slope -= 2.*z*size*size/(dd*dd); all += w; k += sweet(f*.4 + .05*sin(P*.2))*w;
  }
  k /= all; float px = 1.5*length(slope)/U + .002, d = sum - 1.55, on = smoothstep(-px, px, d);
  // the ground they lie on: a pale, cool shine with their soft shadow
  vec2 s = gl_FragCoord.xy/R; vec3 c = mix(vec3(.10, .03, .26), vec3(.02, .24, .32), .5 + .5*sin(p.x*.6 + p.y*.5 + P*.15)); c = mix(c, vec3(.36, .06, .36), smoothstep(.3, 1.2, s.y)*.7); if (L > .5) c = mix(vec3(.86, .98, .95), vec3(1., .90, .96), s.y);
  c *= 1. - .5*smoothstep(.55, 1.5, sum); c += k*.35*smoothstep(.7, 1.55, sum)*(1. - L);
  if (on > 0.) {
    float dx = max(d, 0.), h = sqrt(1. - exp(-1.5*dx) + .002); vec3 N = normalize(vec3(-slope*exp(-1.5*dx)/h*.75, 1.));  // the hill the drops make together
    vec3 lamp = normalize(vec3(-.50, .68, .62)); float lit = clamp(dot(N, lamp), 0., 1.), back = clamp(dot(N, normalize(vec3(.6, -.7, .25))), 0., 1.);
    vec3 e = dim(k, .24 + .80*lit) + k*back*.38 + k*pow(1. - h, 2.)*.18;
    float shine = pow(clamp(dot(reflect(-lamp, N), vec3(0., 0., 1.)), 0., 1.), 26.), soft = pow(clamp(dot(N, normalize(vec3(-.35, .62, .7))), 0., 1.), 5.);
    e += vec3(1., .96, .98)*(smoothstep(.25, .75, shine)*.85 + soft*.16); e += vec3(.7, .95, 1.)*smoothstep(.72, .98, back)*.28;
    c = mix(c, e, on);
  }
  return vec4(day(c), 1.);
}
vec4 high(vec2 p) {
  // a heart that pounds: two thuds and a pause, and the push runs outward through everything
  float r0 = length(p), beat = fract(P*.92 - r0*.085), thud = exp(-pow((beat - .16)*8.5, 2.)) + .65*exp(-pow((beat - .42)*8.5, 2.));
  p -= normalize(p + 1e-4)*thud*.085; vec2 g = p*.62 + .12*vec2(sin(p.y*.9 + P*.4), cos(p.x*.8 - P*.36)), base = floor(g);
  // drops that crowd each other out: every one wants more room, some far too much
  float d1 = 9., d2 = 9., d3 = 9., d4 = 9., size1 = 1.; vec2 at1 = vec2(0.), at2 = vec2(9.), at3 = vec2(9.), at4 = vec2(9.), id1 = vec2(0.);
  for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) {
    vec2 id = base + vec2(float(i), float(j)); float me = hash(id + 3.), t = P*(.45 + .35*me) + me*40.; vec2 at = id + .5 + .34*vec2(sin(t), cos(t*.87 + me*9.)), z = g - at;
    float size = .62 + .46*sin(t*.7 + me*17.)*(.5 + .5*me) + .07*thud, d = dot(z, z) - size*size*.55; // the more it swells, the less is left for the others
    if (d < d1) { d4 = d3; at4 = at3; d3 = d2; at3 = at2; d2 = d1; at2 = at1; d1 = d; at1 = at; id1 = id; size1 = size; }
    else if (d < d2) { d4 = d3; at4 = at3; d3 = d2; at3 = at2; d2 = d; at2 = at; } else if (d < d3) { d4 = d3; at4 = at3; d3 = d; at3 = at; } else if (d < d4) { d4 = d; at4 = at; }
  }
  vec2 t2 = at2 - at1, t3 = at3 - at1, t4 = at4 - at1; vec3 l = vec3(length(t2), length(t3), length(t4)) + .001, e_ = (vec3(d2, d3, d4) - d1)/(2.*l), far = exp(-e_*9.); // how near its neighbours press
  float wall = smin(smin(e_.x, e_.y, .16), e_.z, .16); vec2 lean = t2/l.x*far.x + t3/l.y*far.y + t4/l.z*far.z;
  wall = max(wall, 0.); float px = .7/U; vec2 z = g - at1; float me = hash(id1 + 8.), hot = .5 + .5*sin(P*.3 + me*TAU), h = 1. - exp(-wall*5.5);
  vec3 N = normalize(vec3(lean*1.15 + z*.55, .72)), lamp = normalize(vec3(-.5, .68, .55));
  vec3 k = five(me*1.7, vec3(1., .10, .46), vec3(1., .40, .05), vec3(.62, .12, 1.), vec3(1., .74, .08), vec3(1., .12, .22)); float lit = clamp(dot(N, lamp), 0., 1.), back = clamp(dot(N, normalize(vec3(.6, -.7, .3))), 0., 1.);
  // rings of tension run round in the skin of each
  float ring = sin(length(z)*9. - P*1.7 + me*20.), tight = .5 + .5*ring;
  k = mix(k, k.rbg*.6 + k*.4, .40*tight*hot);
  vec3 c = dim(k, .08 + .88*lit)*(.86 + .16*tight) + k*back*.30 + vec3(1., .30, .12)*thud*.10*h;
  float shine = pow(clamp(dot(reflect(-lamp, N), vec3(0., 0., 1.)), 0., 1.), 30.); c += vec3(1., .94, .92)*(smoothstep(.2, .8, shine)*.80 + .14*pow(lit, 4.));
  c = mix(vec3(.10, .0, .10), c, smoothstep(.0, .055 + px, wall)); c *= .62 + .38*smoothstep(0., .22, wall);
  vec2 e = abs(gl_FragCoord.xy/R - .5)*2.; c *= 1. - (.30 + .16*thud)*smoothstep(.5, 1.25, length(e*e));     // it presses in from the sides
  return vec4(day(c), 1.);
}
` };
