/* Caffeine. A cup of coffee. Low: milk pours a slow fern into the crema, and steam passes over it. Medium: the same coffee stirred, a spiral
   that turns quickly and evenly. High: the surface trembles in standing ripples that break the mirrored lamps into pieces, as in a hand that
   shakes, with the beat of a heart in it.
   Sources: the guide's text for each dose (sharper attention; faster thinking and drive; shaking hands and a pounding heart). The cup is a
   choice of this guide: caffeine shows nobody pictures */
LOOKS.caffeine = { lift: 0.3, code: `
vec3 roast(float t) { // from espresso over crema to milk
  vec3 a = mix(vec3(.075, .028, .012), vec3(.72, .47, .33), L), b = mix(vec3(.30, .115, .040), vec3(.80, .52, .33), L);
  vec3 c = mix(a, b, smoothstep(0., .30, t));
  c = mix(c, mix(vec3(.70, .36, .125), vec3(.90, .60, .33), L), smoothstep(.25, .58, t));
  c = mix(c, mix(vec3(.96, .64, .30), vec3(1., .76, .46), L), smoothstep(.52, .80, t));
  return mix(c, mix(vec3(1., .87, .64), vec3(1., .94, .80), L), smoothstep(.76, 1., t));
}
float foam(vec2 p, float many) { // small bubbles at the edges of the milk
  vec2 i = floor(p), f = fract(p) - .5; float me = hash(i);
  float r = .12 + .30*hash(i + 5.), d = length(f - .35*(vec2(hash(i + 9.), hash(i + 3.)) - .5));
  return step(1. - many, me)*smoothstep(.10, .0, abs(d - r));
}
float relief(vec2 g, float f) { return dot(g, vec2(-.55, .75))*(9.*exp(-f*22.) - .8*(1. - f)); } // light from the upper left on a fold of milk
vec4 low(vec2 p) {
  vec2 o = p;
  p = (p - vec2(-1.25, -1.6));
  float r = length(p);
  p = rot(.42 + .10*sin(P*.13) + .22*exp(-r*.5)*sin(P*.17))*p;                // the cup turns a little
  p += .10*vec2(sin(p.y*1.3 + P*.21), sin(p.x*1.5 - P*.17));
  float x = abs(p.x), y = p.y;
  float leaf = 2.05*sqrt(max(0., 1. - sq(abs(y + .4)/3.9)))*(.72 + .10*y);   // half the width of the fern
  float n = y*1.55 + pow(max(x, 0.), 1.25)*1.15 - 1.5*exp(-x*7.) - P*.20, f = fract(n);
  vec2 g = vec2(sign(p.x)*(1.44*pow(max(x, 0.), .25) + 10.5*exp(-x*7.)), 1.55); float steep = length(g), w = min(steep*1.6/U, .4);
  float in_ = smoothstep(.10, -.10, x - leaf*(1. + .07*sin(n*TAU)));
  // each leaf of milk is sharp in front and runs out into the crema behind
  float milk = smoothstep(0., w + .03, f)*pow(max(1. - f, 0.), .85);
  float side = clamp(x/max(leaf, .3), 0., 1.);
  // the crema around it: dark streams drawn out by the pouring
  float stream = noise(vec2(p.x*1.1 + .8*sin(p.y*.7), p.y*.45 - P*.05) + 1.2*noise(p*.6 + 4.));
  float t = mix(.10 + .50*smoothstep(.15, .85, stream), .26 + .74*milk*(1. - .28*side*side), in_);
  t *= 1. - .30*(1. - in_)*exp(-max(x - leaf, 0.)*2.2);                         // a dark edge around the milk
  t += .05*(noise(p*vec2(5., 2.) + n) - .5);
  vec3 c = roast(t);
  c *= .98 + .13*in_*clamp(relief(rot(-.42)*g/max(steep, 2.), f), -1.6, 1.6)*(1. - .4*L);
  c += vec3(1., .72, .40)*foam(p*8. + 3., .34)*(1. - in_)*.30*smoothstep(.2, .7, stream);
  // steam: sheets that curl on their way up, bright at one edge and running out at the other
  float sy = o.y*.42 - P*.15, bend = 1.1*sin(sy*1.3 + 1.) + .5*sin(sy*2.7 + o.x*.5);
  float s1 = o.x*.30 + .30*bend + .5*noise(vec2(o.x*.5, sy*1.4) + 3.), v1 = fract(s1);
  float veil = pow(max(v1, 0.), 5.)*smoothstep(1., .93, v1)*smoothstep(.25, .8, noise(vec2(o.x*.4 + 5., sy*.9)));
  c = mix(c, vec3(1., .84 + .12*L, .62 + .28*L), veil*.62);
  vec2 l = o - vec2(-1.6, .6);
  return vec4(c*mix(.60 + .62*exp(-dot(l, l)*.075), 1., L*.8), 1.);
}
vec4 mid(vec2 p) {
  p.y *= 1.12;
  float r = length(p) + .02, a = atan(p.y, p.x), lr = log(r + .25), turn = mod(P*1.32, TAU);
  vec2 q = rot(turn)*p;
  float wob = .55*noise(q*.9 + 3.) + .25*noise(q*2.1);
  float n = (a + turn)*3./TAU + lr*1.55 + wob*.40, f = fract(n), steep = 3./TAU/r + 1.55/(r + .25), w = min(steep*1.5/U, .3);
  float arm = smoothstep(0., .06 + w, f)*pow(max(1. - f, 0.), 1.35);
  float n2 = (a + turn)*9./TAU + lr*5.2 + wob*2.6, fine = pow(.5 + .5*sin(n2*TAU), 6.)*smoothstep(.15, .7, r);
  float t = .07 + .93*arm*(.62 + .38*exp(-r*.22)) + .055*fine*(1. - arm)*(1. - .6*L);
  t = mix(t, .95, exp(-r*r*5.));
  vec3 c = roast(t);
  vec2 g = (vec2(-p.y, p.x)*3./TAU/r + p*1.55/(r + .25))/r;
  c *= .98 + .12*clamp(relief(g/max(steep, 1.2), f), -1.6, 1.6)*(1. - .4*L)*smoothstep(.05, .5, r);
  c += vec3(1., .78, .45)*foam(q*7.5, .55)*exp(-abs(f - .05)*16.)*.30;
  float gloss = pow(.5 + .5*sin(a - 2.2 + .6*lr), 5.)*smoothstep(.3, 1.6, r);     // the wet surface: a broad reflection that stays where the lamp is
  c += vec3(1., .62, .28)*gloss*.14*(1. - .5*L);
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  // looking across the coffee: a ray from above meets the surface, and the ripples break the mirrored lamps into trembling pieces
  float t = fract(P*.92), beat = exp(-sq((t - .32)*7.)) + .6*exp(-sq((t - .65)*7.));
  vec2 s = (gl_FragCoord.xy - vec2(.5, .5)*R)/U + .010*vec2(sin(P*11.6), cos(P*9.7)); // the hand
  s.y *= 3.9*U/(R.y*.5); s = rot(.16)*s;
  vec3 rd = normalize(vec3(s.x, s.y*.48 - 4.9, -(s.y*.85 + 3.0)));
  float far = min(7./max(-rd.y, .1), 40.); vec2 q = rd.xz*far + vec2(3.4, -1.2);
  // round waves that stand on the spot, from the near side of the cup and thrown back by its walls
  float r = length(q), k = 6.2, soft = 1./(1. + .008*far*far);
  vec2 g = -q/(r + .3)*sin(k*r)*(1.05 + .34*sin(P*1.25));
  vec2 q2 = q - vec2(6.5, -7.); float r2 = length(q2); g -= q2/r2*sin((k + .9)*r2)*.26*sin(P*1.4 + 1.);
  q2 = q - vec2(-8., -5.); r2 = length(q2); g -= q2/r2*sin((k - .7)*r2)*.24*sin(P*1.8 + 2.);
  g *= (.135 + .014*beat)*soft;
  vec3 n = normalize(vec3(-g.x, 1., -g.y)), m = reflect(rd, n);
  vec2 c_ = m.xz/max(m.y, .15); float e = .018 + .0025*far;                      // where the mirrored ray meets the ceiling
  // long lamps that hang across the room, so each ripple draws one bright arc through the whole cup
  float y_ = c_.y + .10*c_.x, lamp = smoothstep(e, -e, abs(y_ + .72) - .085) + smoothstep(e, -e, abs(y_ + 1.22) - .13)
    + smoothstep(e, -e, abs(y_ + .18) - .05) + smoothstep(e, -e, abs(y_ - .28) - .05) + smoothstep(e, -e, abs(y_ - .62) - .05) + .8*smoothstep(e, -e, abs(y_ + 1.9) - .2);
  float glow = exp(-abs(c_.y + .8)*1.1), slope = clamp(.5 + 2.4*g.y, 0., 1.);
  vec3 c = roast(clamp(.03 + .12*glow + .30*slope*slope, .0, .62));
  vec3 gold = mix(vec3(.96, .44, .10), vec3(1., .90, .60), smoothstep(.25, .85, slope + .1));
  c = mix(c + gold*lamp*(.62 + .5*slope), mix(c, mix(gold, vec3(1., .97, .88), .55), min(lamp, 1.)), L);
  c += vec3(.70, .24, .06)*glow*.16*(1. - L);
  return vec4(c, 1.);
}` };
