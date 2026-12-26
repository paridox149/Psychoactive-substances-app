/* DXM. Low: balls of cough syrup bounce softly on skins of syrup, since the body feels light and bouncy. Medium: everything moves in steps
   like a robot, cubes that climb from plateau to plateau. High: stairs without up or down over an empty space: out of the body, with almost
   no awareness of the surroundings.
   Sources: the guide's text for each dose (light or bouncy; stiff and robotic; plateaus of increasing intoxication; full dissociation);
   Reissig 2012 (doi 10.1007/s00213-012-2680-6), 100 to 800 mg per 70 kg: distance from reality and visual effects with eyes open and closed
   grow with the dose. Syrup, cubes and stairs are a choice of this guide */
LOOKS.dxm = { lift: 0.45, code: `
vec3 day(vec3 c, vec3 shade) { // on a light page the darkest parts become this colour, so that light and shadow keep their order
  float t = clamp(max(c.r, max(c.g, c.b)), .001, 1.);
  return L > .5 ? mix(shade, mix(c/t, vec3(1.), .20), pow(max(t, 0.), .75)) : c;
}
vec3 syrup(float red, float bright) { // cherry red or blue-green, from deep to light
  vec3 a = mix(vec3(.26, .01, .10), vec3(.95, .10, .20), smoothstep(0., .6, bright)), b = mix(vec3(.01, .10, .20), vec3(.02, .58, .60), smoothstep(0., .6, bright));
  a = mix(a, vec3(1., .62, .56), smoothstep(.6, 1., bright)); b = mix(b, vec3(.62, 1., .94), smoothstep(.6, 1., bright));
  return mix(b, a, red);
}
vec4 low(vec2 p) {
  float S = 1.75, W = 1.9; vec3 c = vec3(0.); float a = 0.;
  for (int i = 0; i < 4; i++) {                                 // from the skin in front to the ones behind it
    float k = floor(p.y/S) - 1. + float(i), Y = k*S + .5, red = mod(k, 2.), x = p.x + k*.83 + .12*sin(P*.2 + k), n = floor(x/W), me = hash(vec2(n, k + 40.));
    float u = fract(P*(.18 + .05*me) + me*7.), hit = exp(-min(u, 1. - u)*13.), r = .34 + .20*hash(vec2(k, n)), g = (fract(x/W) - .5)*W, X = g - (me - .5)*.5, own = smoothstep(.94, .45, abs(g));
    float dip = .24*hit*exp(-X*X*3.2)*own, top = Y - dip + .085*sin(x*1.15 + P*.6 + k*2.), h = (.60 + .45*me)*4.*u*(1. - u);
    vec2 squash = vec2(1. + .20*hit, 1. - .20*hit), q = vec2(X, p.y - (Y - .24*hit + h + r*squash.y))/(r*squash);
    float d = length(q), on = ink(d - 1., 1./(U*r)), other = 1. - red;
    if (on > 0.) {                                             // a ball: thick, clear and shiny
      float z = sqrt(max(1. - d*d, 0.)), lit = dot(vec3(q, z), normalize(vec3(-.5, .7, .55))), back = max(dot(q, normalize(vec2(.55, -.75))), 0.);
      float b = .14 + .20*max(lit, 0.) + .70*pow(max(back, 0.), 1.5)*smoothstep(1.04, .55, d) + .10*z;   // the light falls through and gathers opposite
      vec3 m = syrup(red, b)*(.50 + .85*b);
      m = mix(m, syrup(red, .12)*.5, smoothstep(.80, 1., d)*.35*smoothstep(-.6, .5, lit));
      m += vec3(1., .96, .94)*(smoothstep(.17, .10, length((q - vec2(-.36, .44))*vec2(1., 1.5)))*(.65 - .35*L) + .16*smoothstep(.07, .0, abs(d - .90))*max(back - .35, 0.));
      m += syrup(other, .6)*.30*smoothstep(.1, 1., q.y)*smoothstep(.6, 1., d);               // the layer behind shines on its rim
      c += m*on*(1. - a); a += on*(1. - a);
    }
    float e = p.y - top, body = ink(e, 1./U);
    if (body > 0.) {
      float deep = -e, near = own*exp(-X*X*2.6)*(.25 + .75*exp(-h*2.2));
      float b = .10 + .42*exp(-deep*1.15) + .17*sin(x*1.1 + deep*2.2 + P*.35)*exp(-deep*.6);
      vec3 m = syrup(red, b + .06)*(.38 + .72*b);
      m += syrup(red, .85)*near*exp(-deep*2.6)*.42;               // the light of the ball in the syrup
      m += syrup(red, 1.)*(exp(-deep*30.)*.60 + exp(-sq((deep - .10)*22.))*.16*(.5 + .5*sin(x*2.1 - P*.5)));
      c += m*body*(1. - a); a += body*(1. - a);
    }
    if (a > .995) break;
  }
  return vec4(day(c, vec3(.58, .64, .84)), 1.);
}
float stair(vec2 c) { // the height of the ground at a cell: four steps up, a plateau, four steps up
  float g = floor(c.y/3.), n = -c.x + floor(rand(mod(g, 61.) + 3.)*8.), k = floor(n/8.), m = n - k*8.;
  return k*4. + max(m - 3., 0.) - g;
}
vec3 face(float side, float red, float t) { // 0 the top, 1 the right, 2 the left
  vec3 a = side < .5 ? syrup(0., .74 + .12*t) : side < 1.5 ? syrup(0., .34 + .10*t)*vec3(.8, .75, 1.1) : vec3(.10, .10, .36) + .10*syrup(1., .5)*t;
  vec3 b = side < .5 ? syrup(1., .82) : side < 1.5 ? syrup(1., .50) : syrup(1., .22)*vec3(1.1, 1., 1.5);
  return mix(a, b, red);
}
vec4 mid(vec2 p) {
  vec2 q = p/.56 + vec2(1.2, 40.); float A = q.x/.8660254;
  vec2 o = vec2(-q.y + .5*A, -q.y - .5*A);                       // the ray: x = z + o.x, y = z + o.y, from high to low
  float T = P*.85, f = fract(T), z = (6.5 - .5*o.x - .3333*o.y)/1.8333 /* above the highest cube there can be */, best = -1e5, kind = 0., side = 0., step_ = floor(T);
  float up = smoothstep(0., .22, f), go = smoothstep(.14, .40, f); // first it lifts, then it moves, then it waits
  vec2 c = floor(z + o), here = vec2(0.); vec3 at = vec3(0.);
  float s = 0.;
  for (int i = 0; i < 19; i++) {
    float h = stair(c), n = -c.x;
    if (mod(c.y, 3.) == 1.) {                                    // one lane in three carries cubes, five cells apart
      float w = mod(c.y*7., 5.), m = floor((n - step_ - w + 2.)/5.)*5. + step_ + w, x = -m - go, h0 = stair(vec2(-m, c.y)), h1 = stair(vec2(-m - 1., c.y)), base = mix(h0, h1, up);
      vec3 hi = vec3(x + .87, c.y + .87, base + .74) - vec3(o, 0.), lo = vec3(x + .13, c.y + .13, base) - vec3(o, 0.);
      float in_ = min(hi.x, min(hi.y, hi.z)), out_ = max(lo.x, max(lo.y, lo.z));
      if (in_ > out_ && in_ > best) { best = in_; kind = 1.; side = hi.z == in_ ? 0. : hi.x == in_ ? 1. : 2.; at = vec3(in_ + o - vec2(x, c.y) - .13, in_ - base)/.74; }
    }
    if (z < h) { if (z > best) { best = z; kind = 0.; side = s; at = vec3(z + o - c, fract(z)); here = c; } break; }
    vec2 g = c - o; float next = max(g.x, g.y);                    // where the ray leaves this cell
    if (h > next) { if (h > best) { best = h; kind = 0.; side = 0.; at = vec3(h + o - c, 1.); here = c; } break; }
    z = next; s = g.x > g.y ? 1. : 2.; c -= g.x > g.y ? vec2(1., 0.) : vec2(0., 1.);
  }
  vec2 e = side < .5 ? at.xy : side < 1.5 ? at.yz : at.xz; vec2 b2 = min(e, 1. - e); float edge = min(b2.x, b2.y), px = 1.6/(U*.56);
  vec3 k = face(side, kind, e.y);
  if (kind < .5) {
    float h = stair(here), glow = fract(h*.2);
    k *= mix(vec3(1.), .75 + .5*five(h*.13, vec3(.6, 1., .9), vec3(.4, .8, 1.), vec3(.8, .7, 1.2), vec3(1., .75, .85), vec3(.5, 1., 1.)), .55);
    if (side < .5) {
      k *= 1. - .55*step(h + .5, stair(here - vec2(1., 0.)))*exp(-at.x*4.2);  // darker where a step rises behind
      k *= 1. - .55*step(h + .5, stair(here - vec2(0., 1.)))*exp(-at.y*4.2);
      if (mod(here.y, 3.) < 2.) { // the shadow of the cube
        float w = mod((here.y - mod(here.y, 3.) + 1.)*7., 5.), m = floor((-here.x - step_ - w + 2.)/5.)*5. + step_ + w;
        vec2 u = best + o - vec2(-m - go + .5, here.y - mod(here.y, 3.) + 1.5) - vec2(.16, -.22);
        k *= 1. - .55*smoothstep(.20, -.12, box(u, vec2(.36), .05));
      }
    } else k *= .62 + .38*at.z;
  } else k += vec3(1., .85, .8)*(side < .5 ? .22 : .10)*smoothstep(.35, .0, length(e - vec2(.25, .8)));
  k += (kind > .5 ? vec3(1., .75, .70) : vec3(.55, 1., .95))*smoothstep(px + .035, px*.4, edge)*(side < .5 ? .38 : .18);
  return vec4(day(k*.92, vec3(.38, .44, .74)), 1.);
}
vec4 high(vec2 p) {
  vec3 c = mix(vec3(.012, .02, .06), vec3(.10, .015, .06), smoothstep(1.5, -6., p.y + .8*sin(p.x*.4 + P*.1)))*.8; float a = 0.; vec3 sum = vec3(0.);
  for (int i = 0; i < 7; i++) {                                 // flights of stairs, each with an up of its own
    float l = float(i), me = rand(l + 5.), size = l < .5 ? .50 : .46 - .045*l, turn = floor(l*2.5)*1.0471976 + .30*sin(P*.09 + l*1.7) + P*.018*(mod(l, 2.)*2. - 1.);
    vec2 mid_ = vec2(-1.4 + 2.2*sin(l*2.1 + 1. + P*.031), -1.5 + 3.1*sin(l*1.37 + .4 - P*.027)), q = rot(turn)*(p - mid_)/size; float A = q.x/.8660254, far = 4.5 + 3.*me, end = floor(far);
    if (abs(q.x*.866 + q.y*.5) > 2.5 || abs(q.y*.866 - q.x*.5) > far*1.732 + 8.) continue; // not on these stairs
    vec2 o = vec2(-q.y + .5*A, -q.y - .5*A);
    float n0 = floor(-.5*o.x), best = -1e5, side = 0., red = 0., here = 0.; vec3 at = vec3(0.);
    float T = P*.6 + me*9., f = fract(T), up = smoothstep(0., .25, f), go = smoothstep(.15, .45, f), m = mod(floor(T), 2.*end) - end, grown = smoothstep(1., 1.8, m + f + end)*smoothstep(1., 1.8, end - m - f);
    for (int j = 0; j < 5; j++) {
      float n = n0 + 1.5 - float(j) + .5, loose = max(abs(n) - far, 0.), r = 0.; vec3 lo = vec3(-n, -1., n - 1.), hi = vec3(-n + 1., 1., n);
      if (j == 4) { lo = vec3(-m - go + .2, -.3, m + up); lo.xy += .3 - .3*grown; hi = lo + .6*grown; r = 1.; loose = 0.; if (grown < .01) continue; } // someone is still climbing there
      if (loose > 4.) continue;
      float s = loose*(.16 + .05*sin(P*.4 + n)); lo += vec3(s*.5, s, 0.); hi -= vec3(s*.5, s, s); // at the ends the steps come loose and get lost
      vec3 w = vec3(sin(n*2.7), cos(n*1.9), sin(n*3.1 + P*.25))*loose*.30; hi += w - vec3(o, 0.); lo += w - vec3(o, 0.);
      float in_ = min(hi.x, min(hi.y, hi.z)), out_ = max(lo.x, max(lo.y, lo.z));
      if (in_ > out_ && in_ > best) { best = in_; red = r; here = loose; side = hi.z == in_ ? 0. : hi.x == in_ ? 1. : 2.; at = (vec3(in_) - lo)/(hi - lo); }
    }
    if (best > -9e4) {
      vec2 e = side < .5 ? at.xy : side < 1.5 ? at.yz : at.xz, b2 = min(e, 1. - e); float dark = exp(-l*.30)*exp(-here*.38);
      float edge = min(b2.x*(side == 1. ? 2. : 1.), b2.y*(side < .5 ? 2. : 1.)), px = 1.5/(U*size);
      float as = mod(side + floor(l*1.7), 3.);                          // what is the top here is a wall there
      vec3 k = face(as, red, e.y)*(.45 + .45*at.z)*1.05;
      k += (red > .5 ? vec3(1., .7, .65) : vec3(.45, .95, .95))*smoothstep(px + .04, px*.3, edge)*.38;
      sum += k*dark*(1. - a); a = 1.;
      break;
    }
  }
  c = sum + c*(1. - a);
  return vec4(day(c, vec3(.40, .44, .72)), 1.);
}` };
