/* 5-MeO-DMT. Low: rings of sound that swing like strings run outward through a soft light. Medium: a drop that still has an edge on one side
   and has already flowed out into the light on the other. High: only light, and the last grains that go out in it. No geometry at any dose.
   Sources: the guide's text for each dose (a rushing sound, a vibrating body, merging with pure light); Ermakova 2025 (doi
   10.1038/s41598-025-22620-z), 32 people: few visual effects compared with other psychedelics, strong bodily ones, stronger with the dose;
   Reckweg 2021 (doi 10.3389/fphar.2021.760671), 2 to 18 mg: the loss of the self grows with the dose. The drop is a picture chosen by this
   guide */
LOOKS["5meo_dmt"] = { pace: 1, lift: 0.7, code: `
vec4 low(vec2 p) {
  // rings of sound: each one swings like a plucked string that is closed to a circle, with places of rest between its bellies
  float r = length(p), v = atan(p.y, p.x), gap = 1.15, go = P*.20, near = exp(-r*.42);
  vec3 c = mix(vec3(.20, .05, .13), vec3(1., .50, .30), near*near)*(.35 + .75*near); float a = 0.;
  if (L > .5) c = mix(vec3(1., .93, .88), vec3(1., .66, .44), near*near*1.2);
  c += vec3(1., .80, .58)*exp(-r*r*.55)*.35*(1. - L);
  float n = r/gap - go, k0 = floor(n);
  for (int i = 0; i < 4; i++) {
    float k = k0 + float(i) - 1.5 + .5, at = (k + go)*gap, me = mod(k, 40.); // the ring's own number and how far it has come
    if (at < .05) continue;
    float many = 3. + mod(me*3., 5.) + floor(at*.8), more = smoothstep(.35, 1., fract(at*.8)); // the farther out, the more bellies: a new one grows in slowly
    float swing = mix(sin(many*v + me*1.7 + P*.10), sin((many + 1.)*v + me*1.7 + P*.10), more), life = smoothstep(.1, 1., at)*exp(-at*.12);
    float A = (.05 + .24*abs(swing))*life, d = r - at - .05*sin(3.*v + me)*at*.3, e = abs(d)/A;
    vec3 k_ = mix(vec3(1., .42, .30), vec3(1., .82, .52), .5 + .5*sin(me*2.1)), rose = mix(k_, vec3(1., .45, .58), .5 + .5*sin(v*2. + me));
    float veil = smoothstep(1.06, .92, e)*(.16 + .62*pow(max(min(e, 1.), 0.), 5.));       // where it swings so fast that only a veil is left
    c = mix(c + rose*veil*life*1.1, mix(c, rose, veil*life*.8), L); a += veil*life;
    for (int j = 0; j < 3; j++) {                                               // and the string itself, three moments of it
      float s = d - swing*.29*life*sin(P*3.1 + me*2. - float(j)*.42);
      float on = smoothstep(.030, .0, abs(s))*(.95 - .3*float(j))*life; c = mix(c + mix(k_, vec3(1., .95, .86), .6)*on, mix(c, k_*vec3(1., .80, .80), on), L); a += smoothstep(.03, .0, abs(s))*life;
    }
    c += k_*exp(-d*d*9.)*.16*life*(1. - L);
  }
  return vec4(c, clamp(.55 + near + a, 0., 1.));
}
vec3 shine(float t) { // from the warm edge of the light to its white middle
  vec3 c = mix(vec3(.16, .03, .14), vec3(.66, .12, .26), smoothstep(-.1, .26, t));
  c = mix(c, vec3(1., .36, .28), smoothstep(.20, .46, t));
  c = mix(c, vec3(1., .62, .34), smoothstep(.42, .70, t));
  c = mix(c, mix(vec3(1., .72, .38), vec3(1., .80, .54), L), smoothstep(.66, .92, t)); // on a dark page white would only look grey
  return mix(c, mix(vec3(1.1, .90, .64), vec3(1.05, 1., .90), L), smoothstep(.88, 1.2, t));
}
float turn(float v, float y, float n) { // noise round a circle, without a seam; v goes from 0 to 1
  vec2 p = vec2(v*n, y), i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  float a = mod(i.x, n), b = mod(i.x + 1., n);
  return mix(mix(hash(vec2(a, i.y)), hash(vec2(b, i.y)), f.x), mix(hash(vec2(a, i.y + 1.)), hash(vec2(b, i.y + 1.)), f.x), f.y);
}
float silk(vec2 p, float t) { // folds of light
  for (int i = 1; i < 4; i++) { float f = float(i); p += .62/f*vec2(sin(f*1.4*p.y + t + f*1.3), cos(f*1.3*p.x - t*.8 + f*2.1)); }
  return .5 + .5*sin(p.x*1.5 + p.y*1.1);
}
vec4 mid(vec2 p) {
  float w = silk(p*.42, P*.20), far = length(p - vec2(-.8, -.6));
  vec3 c = shine(.10 + .30*w*w + .62*exp(-far*far*.080));
  for (int i = 0; i < 4; i++) {
    float f = float(i), t = P*.13 + f*2.4;
    vec2 at = i == 0 ? vec2(-1.0, -.45) : i == 1 ? vec2(-2.9, -4.1) : i == 2 ? vec2(4.4, -.7) : vec2(6.9, -3.6);
    at += .22*vec2(sin(t), cos(t*.8 + f));
    float R_ = i == 0 ? 1.65 : i == 1 ? 1.15 : i == 2 ? 1.45 : 1.0;
    vec2 q = p - at; float r = length(q);
    if (r > R_*3.6) continue;
    q += .09*vec2(sin(q.y*2.2 + P*.6), cos(q.x*2.0 - P*.5));
    r = length(q); float v = atan(q.y, q.x);
    float open = smoothstep(-.55, .65, sin(v + t*1.5 + 1.) + .45*sin(2.*v - t + f)), d = (r - R_)/R_, out_ = max(d, 0.);  // on this side the edge is gone already
    // what was inside leaves in long threads that bend as they go
    float bend = (v + .55*out_*sin(P*.21 + f) + .22*sin(r*1.7 - P*.6 + f*2.))/TAU + 2., y = r*.75 - mod(P*.42, 512.) + f*9.;
    float th = turn(bend, y*.8, 11.)*.7 + turn(bend, y*1.2 + 40., 26.)*.3, stream = open*smoothstep(3., .1, out_)*smoothstep(.36 + .22*out_, .72 + .2*out_, th + .30*exp(-out_*3.));
    float body = smoothstep(.010 + .50*open, -.010 - .40*open, d);
    vec2 n = q/R_; float h = sqrt(max(1. - dot(n, n), 0.)), up = .5 + .5*dot(n, vec2(-.5, .78)), inner = silk(q*.9 + 3., P*.35);
    vec3 k = mix(vec3(.52, .07, .40), vec3(1., .22, .42), smoothstep(.05, .75, up + .25*inner - .1));
    k = mix(k, vec3(1., .50, .42), smoothstep(.45, 1.15, up*.8 + inner*.5));
    k = mix(k, vec3(1., .74, .52), exp(-dot(n - vec2(-.05, .05), n - vec2(-.05, .05))*2.6)*.6);           // it has a light of its own
    k += vec3(1., .70, .52)*pow(max(1. - h, 0.), 2.5)*(1. - open)*.8;                    // the rim, where there still is one
    c = mix(c, c*vec3(.80, .45, .50), exp(-out_*7.)*(1. - open)*.6*(1. - body));
    c = mix(c, mix(vec3(1., .30, .40), vec3(1., .62, .44), smoothstep(0., 1.3, out_)), stream*.90*(1. - body));
    c = mix(c, k, body);
    c += vec3(1., .94, .82)*smoothstep(.022, .0, abs(d + .010))*(1. - open)*.9;
  }
  return vec4(c, 1.);
}
vec4 high(vec2 p) {
  float r = length(p), v = atan(p.y, p.x)/TAU + 1., w = silk(p*.30, P*.13);
  float t = mod(P*.16, 512.), ray = turn(v + P*.0016, t, 26.)*.5 + turn(v - P*.0022, t*1.3 + 30., 61.)*.3 + turn(v + P*.0010, t + 9., 120.)*.2;  // soft rays that come and go
  float light = .37 + .80*exp(-r*.32) + .16*(w - .5) + (ray - .5)*.36*smoothstep(.2, 3., r) + .05*sin(P*.6 - r*.9);
  vec3 c = shine(light);
  // the last grains: they come from everywhere, get smaller, turn into light and are gone
  for (int i = 0; i < 3; i++) {
    float f = float(i), many = 22. + 10.*f, u = log(max(r, .05))*3.2 + P*(.15 + .05*f) + f*3.3, row = floor(u);
    float id0 = mod(row, 64.), x = (v + rand(id0 + f*7.))*many, id = mod(floor(x), many); vec2 me = vec2(hash(vec2(id + f*31., id0)), hash(vec2(id + 9., id0 + f*17.)));
    vec2 q = (vec2(fract(x) - .5, fract(u) - .5) - (me - .5)*.44)*vec2(TAU/many, 1./3.2)*r;  // back to real distances: a grain stays round
    float s = (.012 + .040*me.x*me.x)*smoothstep(.9, 4.2, r), on = step(.36, me.y)*smoothstep(1.0, 3., r), d = length(q);
    c += vec3(1., .84, .62)*(smoothstep(s + 1./U, s*.2, d)*.6 + exp(-d*d/(s*s*4. + 1e-5))*.25)*on;
  }
  return vec4(c, 1.);
}` };
