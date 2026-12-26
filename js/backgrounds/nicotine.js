/* Nicotine. Low: smoke whose tangled threads straighten out on their way up. Medium: it rolls into rings that rise and widen.
   High: a cold, sickly green whirl, and the whole view sways with it.
   Sources: the guide's text for each dose (tension eases and attention sharpens; a head rush; "nic sick": nausea, cold sweat, pallor and
   dizziness). Smoke stands for the substance: nicotine shows nobody pictures */
LOOKS.nicotine = { lift: 0.3, code: `
// A sheet of smoke, drawn as threads. Where the sheet folds, the threads come close together and it gets brighter
vec2 sheet(vec2 q, float tangle, float t, float wide, float seed, float many) {
  float before = 0., lit = 0., warm = 0., one_ = 1./(many - 1.);
  vec3 at = vec3(q.y*1.25 - t + seed, q.y*2.7 - t*1.7 + seed*1.7, q.y*.55 - t*.45 + seed*2.3), on = vec3(3.1, 5.2, 1.4)*one_;
  vec3 s = sin(at), c = cos(at), so = sin(on), co = cos(on);                    // the angles grow evenly, so sine and cosine are needed only once
  for (int i = 0; i < 22; i++) {
    float u = float(i)*one_;
    if (u > 1.001) break;
    float x = (u - .5)*wide + tangle*dot(s, vec3(.62, .34, .70)), dx = tangle*dot(c, vec3(.78, .92, .38));
    float d = abs(q.x - x)/sqrt(1. + dx*dx), gap = abs(x - before);
    float one = smoothstep(.016 + 1./U, .002, d)*.34 + .00036/(d*d + .0042);
    if (i > 0) one += smoothstep(gap*.5 + .03, gap*.5 - .03, abs(q.x - .5*(x + before)))*.045/(gap + .16);
    lit += one; warm += one*u; before = x;
    vec3 k = s*co + c*so; c = c*co - s*so; s = k;
  }
  return vec2(lit, warm/max(lit, .001));
}
vec4 low(vec2 p) {
  vec2 q = rot(.16)*(p - vec2(-1.3, -1.4));
  float up = smoothstep(-4.6, 2.4, q.y + .6*sin(P*.21)), wild = 1.55*(1. - up)*(1. - .5*up); // the higher, the straighter
  vec2 s1 = sheet(q + vec2(1.55*up + .3, 0.), wild, P*.54, .75 + .35*up, 0., 9.), s2 = sheet(q, wild, P*.44, .75 + .35*up, 2.1, 9.), s3 = sheet(q - vec2(1.55*up + .3, 0.), wild, P*.49, .75 + .35*up, 4.4, 9.);
  vec3 back = mix(mix(vec3(.010, .050, .070), vec3(.03, .20, .22), smoothstep(-5., 2.5, p.y)), mix(vec3(.62, .86, .84), vec3(.80, .97, .93), smoothstep(-5., 2.5, p.y)), L);
  back += K*exp(-dot(p, p)*.16)*.28*(1. - L);
  vec3 cool = mix(vec3(.35, .92, .90), vec3(.06, .50, .55), L), warm = mix(vec3(1., .70, .36), vec3(.84, .48, .14), L), mint = mix(vec3(.80, 1., .86), vec3(.30, .62, .44), L);
  float all = s1.x + s2.x + s3.x; vec3 c = (cool*s1.x + mint*s2.x + warm*s3.x)/max(all, .001);
  return vec4(mix(back + c*all*.9, mix(back, c, min(all*.85, 1.)), L), 1.);
}
vec4 mid(vec2 p) {
  vec3 back = mix(mix(vec3(.012, .045, .075), vec3(.02, .16, .20), smoothstep(-5., 2.5, p.y)), mix(vec3(.62, .86, .86), vec3(.82, .97, .94), smoothstep(-5., 2.5, p.y)), L);
  vec3 c = back; float n = 0.;
  for (int i = 0; i < 6; i++) {
    float f = float(i), life = P*.042 + f/6., k = floor(life), t = life - k, me = rand(mod(k, 97.)*6. + f), me2 = rand(mod(k, 97.)*6. + f + 40.);
    vec2 at = vec2(mix(-3.0, .1, me) + .35*sin(t*4. + f), mix(-6.6, 3.6, t));
    float a = mix(.45, 1.45, t)*(.8 + .4*me2), b = mix(.26, .40, t), lean = .58 + .13*sin(P*.4 + f*2.), show = smoothstep(0., .08, t)*smoothstep(1., .72, t);
    vec2 q = rot((me - .5)*.9 + .12*sin(P*.5 + f))*(p - at);
    if (length(q) > a + b + .3) continue;
    // a ring seen from the side: an ellipse with a round body, wound with threads on its near and its far side
    vec2 e = vec2(q.x, q.y/lean); float r = length(e), v = atan(e.y, e.x), thick = b*mix(1., 1., lean);
    float slope = length(vec2(e.x, e.y/lean))/max(r, .01), d = (r - a)/slope/thick;
    if (abs(d) > 1.3) continue;
    float body = smoothstep(1.05, .80, abs(d)), ph = acos(clamp(d, -1., 1.)), front = .62 - .38*sin(v), px = 36./(a*TAU*U)*1.6;
    float roll = P*.30 + f, w1 = v*36./TAU + ph*2.1 - roll, w2 = v*36./TAU - ph*2.1 + roll;
    w1 = abs(fract(w1) - .5); w2 = abs(fract(w2) - .5);
    float near = smoothstep(.22 + px, .02, w1), far = smoothstep(.20 + px, .02, w2)*.5;
    float rim = pow(abs(d), 6.)*body*.8;
    float lit = (near*.31 + far*.23 + rim*.75 + .27)*body*front*show;
    vec3 tone = mix(mix(vec3(.38, .92, .95), vec3(.70, 1., .82), me), vec3(1., .80, .50), smoothstep(.2, 1., .5 + .5*sin(v + me*6.))*.6);
    if (L > .5) tone = mix(vec3(.08, .50, .58), vec3(.62, .46, .22), smoothstep(.2, 1., .5 + .5*sin(v + me*6.))*.6);
    c = mix(c + tone*lit*1.05, mix(c, tone, min(lit*.95, 1.)), L);
  }
  vec2 s = sheet(rot(-.05)*(p - vec2(-1.5, -1.4)), .85, P*.8, .9, 3., 12.);
  vec3 tone = mix(vec3(.30, .75, .80), vec3(.12, .52, .58), L);
  c = mix(c + tone*s.x*.22, mix(c, tone, min(s.x*.28, 1.)), L);
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  p = rot(.20*sin(P*.55) + .06*sin(P*.91))*(p - vec2(-1.35, -1.3)) + vec2(.35*sin(P*.43), .28*cos(P*.37)); // the view sways
  float r = length(p*vec2(1., .82)), turn = 4.2*exp(-r*.42) + P*.16;
  vec2 q = rot(turn)*p;
  vec2 a = sheet(q, .95 + .25*sin(P*.3), P*.45, 3.6, 1., 22.), b = sheet(rot(1.75)*q*1.15, 1.05, P*.38, 4.2, 5., 14.);
  float deep = exp(-r*.32);
  vec3 back = mix(mix(vec3(.035, .060, .045), vec3(.16, .23, .10), deep), mix(vec3(.78, .84, .72), vec3(.86, .93, .66), deep), L);
  vec3 sick = mix(vec3(.72, .92, .22), vec3(.44, .58, .06), L), pale = mix(vec3(.62, .80, .74), vec3(.42, .58, .52), L);
  vec3 c1 = mix(sick, pale, smoothstep(.5, 3.6, r)), c2 = mix(vec3(.36, .55, .20), mix(vec3(.25, .42, .42), pale, L), smoothstep(.5, 3.6, r));
  vec3 c = mix(back + c2*b.x*.42, mix(back, c2, min(b.x*.5, 1.)), L);
  c = mix(c*(1. - .4*min(a.x, 1.)) + c1*a.x*.75, mix(c, c1, min(a.x*.75, 1.)), L);
  return vec4(c, 1.);
}` };
