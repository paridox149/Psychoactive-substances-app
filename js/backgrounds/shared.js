/* ===== The living backgrounds: what all of them share =====
   Each substance has a file of its own in this folder, with one picture for each dose level: low(), mid() and high(). Each is a shader that
   returns a colour and how much of the page it covers. tools/backgrounds.md says how to make one. LOOK_HEAD stands before it: the tools it
   can use. LOOK_FOOT comes after it: the change from one level to the next and the limits of brightness and red, which no picture can break.
   In a picture p is the place, in units of about 2.5 cm, from its middle (the round photo of the substance), y up; P is the time in seconds. */
const LOOKS = {};
const LOOK_HEAD = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 R, C;       // size of the canvas and middle of the art, in pixels
uniform float U, P, L;   // pixels in one unit; time; 1 = light theme
uniform vec3 K, G;       // colour of the substance; colour of the page
uniform vec4 W;          // the change of level: a wave from (x, y) that has come z pixels far; w = how soft its front is
uniform vec2 D;          // the level inside the wave and outside of it
const float TAU = 6.2831853;
float rand(float x) { x = fract(x*.1031 + .617); x *= x + 33.33; return fract(x*(x + x)); } // without sin, which every graphics chip rounds in its own way
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1.)), f.x), f.y);
}
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float fbm(vec2 p) { return noise(p)*.55 + noise(rot(.6)*p*2.03 + 7.1)*.29 + noise(rot(1.3)*p*4.1 + 3.7)*.16; }
vec3 five(float t, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e) { // a ring of five colours
  t = fract(t)*5.;
  vec3 o = mix(a, b, smoothstep(.1, .9, t));
  o = mix(o, c, smoothstep(1.1, 1.9, t));
  o = mix(o, d, smoothstep(2.1, 2.9, t));
  o = mix(o, e, smoothstep(3.1, 3.9, t));
  return mix(o, a, smoothstep(4.1, 4.9, t));
}
vec3 dim(vec3 c, float k) { return mix(c*vec3(.30, .08, .42), c, clamp(k, 0., 1.)); } // shadow that stays rich instead of going grey
float sq(float x) { return x*x; } // instead of pow(x, 2.): that has no result where x is below 0, and an iPhone may draw spots there
float ink(float d, float px) { return smoothstep(px, -px, d); }
float seg(vec2 p, vec2 a, vec2 b) { p -= a; b -= a; return length(p - b*clamp(dot(p, b)/dot(b, b), 0., 1.)); } // how far p is from a line
float box(vec2 p, vec2 b, float r) { p = abs(p) - b + r; return length(max(p, 0.)) + min(max(p.x, p.y), 0.) - r; } // from a box with round corners
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.)/k; return min(a, b) - h*h*k*.25; } // two shapes that flow into one
float line(float n, float w) { return smoothstep(w + fwidth(n)*1.2, w*.4, abs(fract(n + .5) - .5)); } // a line at every whole n
`;
const LOOK_FOOT = `
vec4 level(float d, vec2 p) { return d < .5 ? low(p) : d < 1.5 ? mid(p) : high(p); }
void main() {
  vec2 f = gl_FragCoord.xy, p = (f - C)/U + vec2(.00013, .00017); // never exactly 0, where atan(y, x) is undefined on some phones
  float inside = smoothstep(W.w, -W.w, length(f - W.xy) - W.z);
  vec4 c = vec4(0.);
  if (inside > .002) c += level(D.x, p)*inside;
  if (inside < .998) c += level(D.y, p)*(1. - inside);
  c = clamp(c, 0., 4.);
  vec3 rgb = c.rgb;
  float a = min(c.a, 1.);
  if (L < .5) {
    float b = dot(rgb*rgb, vec3(.2126, .7152, .0722));
    rgb *= sqrt(.5*(1. - exp(-b/.5))/(b + 1e-4)); // never brighter than half of white, the hue stays
  } else {
    rgb /= max(1., max(rgb.r, max(rgb.g, rgb.b)));
    float top = max(rgb.r, max(rgb.g, rgb.b));
    rgb += (1. - top)*mix(LIFT, .95, smoothstep(.45, .02, top)); // on a light page the shadows are light too
    float y = dot(rgb*rgb, vec3(.2126, .7152, .0722));
    rgb = mix(rgb, vec3(1.), clamp((.34 - y)/(1.05 - y), 0., 1.));
    a *= .88;
  }
  // No saturated red (WCAG 2.3.1: 80 % or more of the light), since moving stripes of it are the riskiest for photosensitive epilepsy
  vec2 gb = rgb.gb*rgb.gb + 1e-4; float all = gb.x + gb.y;
  rgb.gb = sqrt(gb*max(1., rgb.r*rgb.r/3./all));
  if (L > .5) { // an opacity above 1 asks for colours that are all equally bright on a light page too
    float y = dot(rgb*rgb, vec3(.2126, .7152, .0722));
    rgb *= mix(1., sqrt((.42 + .2*(y - .42))/y), clamp(c.a - 1., 0., 1.));
  }
  rgb = mix(G, rgb, a);
  rgb += (fract(52.9829*fract(dot(f, vec2(.0671106, .0058372)))) - .5)*.007;
  gl_FragColor = vec4(rgb, 1.);
}`;
