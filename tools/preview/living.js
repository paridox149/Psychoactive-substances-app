/* ===== Idea 2: living backgrounds =====
   One movement for each group, drawn by one shader. How strong it is comes from a rating of the guide at the chosen dose level.
   The brightness of the pattern is capped (CAP in the dark theme, a weak dye in the light one), for two reasons: text in front keeps its
   contrast, and nothing flashes. In the dark theme no point can ever change by 0.1 of relative luminance, which is what counts as a change;
   in the light one it does so at most once in a second. */
const LIVING = {
  lsd: { kind: 0, by: "visuals", also: "color" }, // psychedelics: the form constants, as in the opening
  cocaine: { kind: 1, by: "stimulation", also: "cardio" }, // stimulants: sparks racing outwards
  benzodiazepines: { kind: 2, by: "sedation", also: "sedation" } // depressants: slow, heavy water that rises
};
const LIVING_SHADER = `
precision highp float;
uniform vec2 R, C;      // size of the picture; middle of the dish, both in pixels
uniform float S, P, X, Y, M, L; // radius of the dish; phase; strength 0 to 1; second strength; kind; 1 = light theme
uniform vec3 K, G;      // colour of the substance; colour of the page
const float TAU = 6.283185;
float rand(float x) { return fract(sin(x*91.17 + 3.7)*43758.547); }
vec3 turn(vec3 c, float a) { // turns the hue, keeping the brightness
  vec3 k = vec3(.57735);
  float s = sin(a), o = cos(a);
  return c*o + cross(k, c)*s + k*dot(k, c)*(1. - o);
}
vec3 forms(vec2 p) {
  float r = length(p), u = log(max(r, .3)), v = atan(p.y, p.x), Q = 12.;
  u += X*X*.16*sin(3.*v + 3.*u + P*.6) + X*.05*sin(5.*v - P*.4);
  v += X*X*.10*sin(4.*u - P*.5);
  float a = cos(Q*1.1547*u - P*1.6),
    b = cos(Q*.57735*u + Q*v - P*.8), c = cos(Q*.57735*u - Q*v - P*.8),
    hex = (a + b + c)/3., spiral = cos(Q*.75*u + 6.*v - P*1.3);
  float h = mix(a*.6, hex, smoothstep(.25, .6, X));
  h = mix(h, .62*hex + .5*spiral, smoothstep(.75, 1., X));
  float lines = pow(.5 + .5*cos(h*TAU*(.7 + .5*X) + P*.35), 3.), cells = smoothstep(-.4, 1., h);
  vec3 one = turn(K, (h*1.1 + .5*sin(u*1.3 - P*.12))*(.4 + 1.9*Y)), two = turn(K, 1.5*Y + u*.9*Y);
  return (one*lines*.95 + two*cells*.5)*(.3 + .7*X)*smoothstep(.75, 1.25, r)*(1. - .85*smoothstep(3., 11., r));
}
vec3 sparks(vec2 p) {
  float r = length(p), v = atan(p.y, p.x), N = 84.;
  vec3 col = vec3(0.);
  for (int i = 0; i < 3; i++) {
    float f = float(i), n = floor(N*(1. + .6*f)), a = (v/TAU + .5)*n + f*.37, id = mod(floor(a), n), z = fract(a) - .5,
      q = rand(id + f*131.), w = rand(id*1.7 + f*57.), len = .55 + .5*w,
      way = log(max(r, .5))*.62/len - P*(.5 + .7*q) + w*9., x = fract(way), turnNo = floor(way),
      on = step(1. - (.05 + .3*X*X), rand(turnNo*3.1 + id + f*17.));
    z += X*Y*.06*sin(r*5. - P*5. + id);
    float wide = r*TAU/n, thin = smoothstep(.034 + .022*w, .0, abs(z)*wide);
    float head = smoothstep(.35, .9, x)*smoothstep(1., .95, x);
    col += mix(K, vec3(1.), .4*w)*thin*head*head*head*on*1.1;
  }
  col += K*exp(-1.1*max(r - 1., 0.))*.34*(.5 + .5*X);
  return col*smoothstep(.85, 1.2, r);
}
vec3 water(vec2 f) {
  vec2 q = f/R.x;
  float high = R.y/R.x, level = high*(.30 + .74*X);
  vec3 col = vec3(0.);
  for (int i = 0; i < 6; i++) {
    float n = float(i), base = level*(1. - n*.155),
      w = base + (.018 + .05*X)*(sin(q.x*(3.1 - .25*n) + P*(.42 + .07*n) + n*1.9) + .45*sin(q.x*(6.3 + n*.5) - P*(.31 + .05*n) + n*2.7)),
      d = w - q.y, in_ = smoothstep(-.002, .004, d), deep = max(d, 0.); // without max, exp would run over above the water
    col = mix(col, turn(K, .16*n - .3)*(.2 + .07*n), in_*.6);
    col += turn(K, .1*n)*in_*(exp(-deep*26.)*.34 + exp(-deep*190.)*.4)*(1. - .1*n);
  }
  return col*1.25;
}
void main() {
  vec2 f = gl_FragCoord.xy, p = (f - C)/S;
  vec3 c = M < .5 ? forms(p) : M < 1.5 ? sparks(p) : water(f);
  c = max(c, 0.);
  const vec3 E = vec3(.2126, .7152, .0722);
  if (L < .5) {
    float b = dot(c*c, E), cap = CAP;
    c *= sqrt(cap*(1. - exp(-b/cap))/(b + 1e-4));
    c = sqrt(G*G + c*c);
  } else {
    float b = clamp(dot(c, vec3(.4)), 0., 1.);
    vec3 dye = mix(vec3(1.), K, .75);
    c = mix(G, G*dye, .46*(1. - exp(-b*1.6)));
  }
  c += (fract(52.9829*fract(dot(f, vec2(.0671106, .0058372)))) - .5)*.008;
  gl_FragColor = vec4(c, 1.);
}`.replace("CAP", "0.062");

// The painter: null when the browser has no WebGL. draw() paints one picture.
function livingPainter(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  [
    [gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"],
    [gl.FRAGMENT_SHADER, LIVING_SHADER]
  ].forEach(([kind, text]) => {
    const s = gl.createShader(kind);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
    gl.attachShader(prog, s);
  });
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = {};
  "R C S P X Y M L K G".split(" ").forEach(n => (at[n] = gl.getUniformLocation(prog, n)));
  const rgb = hex => rgbOf(hex).map(v => v / 255);
  return o => {
    const c = canvas;
    gl.viewport(0, 0, c.width, c.height);
    gl.uniform2f(at.R, c.width, c.height);
    gl.uniform2f(at.C, o.x, c.height - o.y);
    gl.uniform1f(at.S, o.r);
    gl.uniform1f(at.P, o.phase);
    gl.uniform1f(at.X, o.much);
    gl.uniform1f(at.Y, o.also);
    gl.uniform1f(at.M, o.kind);
    gl.uniform1f(at.L, o.light ? 1 : 0);
    gl.uniform3fv(at.K, rgb(o.color));
    gl.uniform3fv(at.G, rgb(o.page));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

const Living = React.memo(function Living({ lang, theme, u, moves }) {
  const g = W[lang].l,
    [id, setId] = useState("lsd"),
    [dose, setDose] = useState("med"),
    [works, setWorks] = useState(true),
    s = byId(id),
    di = DOSES.indexOf(dose),
    how = LIVING[id],
    metric = METRICS[MIDX[how.by]],
    rate = mv(s.doses[di], how.by),
    canvas = useRef(null),
    dish = useRef(null),
    now = useRef(null);
  if (!now.current) now.current = { phase: 7, much: rate / 5, also: mv(s.doses[di], how.also) / 5, kind: how.kind, color: s.color, veil: 0 };
  const goal = useRef(null);
  goal.current = { much: rate / 5, also: mv(s.doses[di], how.also) / 5, kind: how.kind, color: s.color, theme };
  const ask = useRef(() => {});

  useEffect(() => {
    const c = canvas.current,
      draw = livingPainter(c),
      N = now.current;
    if (!draw) return setWorks(false);
    let due = 0,
      last = 0,
      seen = false,
      scale = 1, // smaller when the device is slow
      waits = [],
      lost = false;
    const size = () => {
      const w = c.clientWidth,
        h = c.clientHeight,
        k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(9e5 / Math.max(1, w * h))) * scale;
      const W2 = Math.max(1, Math.round(w * k)),
        H2 = Math.max(1, Math.round(h * k));
      if (c.width !== W2 || c.height !== H2) {
        c.width = W2;
        c.height = H2;
      }
      return k;
    };
    const paint = dt => {
      const G = goal.current,
        k = size(),
        a = c.getBoundingClientRect(),
        b = dish.current.getBoundingClientRect(),
        still = calm() || !dt;
      // Another substance: the old movement sinks away, the new one comes up
      if (N.kind !== G.kind || N.color !== G.color) {
        N.veil = still ? 1 : Math.min(1, N.veil + dt * 4);
        if (N.veil >= 1) Object.assign(N, { kind: G.kind, color: G.color, much: G.much, also: G.also });
      } else {
        N.veil = still ? 0 : Math.max(0, N.veil - dt * 2.2);
        const t = still ? 1 : Math.min(1, dt * 2.6);
        N.much = lerp(N.much, G.much, t);
        N.also = lerp(N.also, G.also, t);
      }
      // Faster with a stimulant, slower and heavier with a depressant
      const pace = [0.5 + 0.5 * N.much, 0.12 + 0.42 * N.much, 1.5 - 0.85 * N.much][N.kind];
      if (!calm()) N.phase += dt * pace;
      c.style.opacity = 1 - N.veil;
      draw({
        x: (b.left + b.width / 2 - a.left) * k,
        y: (b.top + b.height / 2 - a.top) * k,
        r: (b.width / 2) * k,
        phase: N.phase, much: N.much, also: N.also, kind: N.kind, color: N.color,
        light: G.theme === "light", page: PAINT[G.theme].page
      });
    };
    const step = t => {
      due = 0;
      if (lost) return;
      const wait = last ? t - last : 0;
      last = t;
      paint(Math.min(50, wait) / 1000);
      if (wait) waits.push(wait);
      if (waits.length > 24) {
        const mid = waits.sort((x, y) => x - y)[12];
        if (mid > 24 && scale > 0.5) scale *= 0.8;
        waits = [];
      }
      const changing = calm() && (N.kind !== goal.current.kind || N.color !== goal.current.color || N.veil > 0);
      if (seen && !document.hidden && !N.held && (!calm() || changing)) due = requestAnimationFrame(step);
      else last = 0;
    };
    ask.current = () => {
      if (!due) due = requestAnimationFrame(step);
    };
    STAGES.living = {
      at(phase) { // for the tests
        N.held = true;
        N.phase = phase;
        Object.assign(N, goal.current, { veil: 0 });
        c.style.opacity = 1;
        paint(0);
      },
      now: N,
      get seen() { return seen; }
    };
    const see = new IntersectionObserver(e => {
        seen = e[e.length - 1].isIntersecting;
        if (seen) ask.current();
      }),
      fit = new ResizeObserver(() => ask.current()),
      wake = () => !document.hidden && ask.current(),
      gone = e => {
        e.preventDefault();
        lost = true;
        setWorks(false);
      };
    see.observe(c);
    fit.observe(c);
    document.addEventListener("visibilitychange", wake);
    c.addEventListener("webglcontextlost", gone);
    return () => {
      cancelAnimationFrame(due);
      see.disconnect();
      fit.disconnect();
      document.removeEventListener("visibilitychange", wake);
      c.removeEventListener("webglcontextlost", gone);
    };
  }, []);
  useEffect(() => ask.current());

  const [main, extra] = splitName(s.name[lang]),
    tn = tone(s.color, theme),
    rgb = rgbOf(s.color).join(",");
  return h(
    "section",
    { id: "backgrounds", className: "pv-sec pv-living", "aria-labelledby": "h-living" },
    h("div", { className: "pv-head" }, h("h2", { className: "h2", id: "h-living" }, g.h), h("p", { className: "read" }, g.p)),
    h(
      "div",
      {
        className: "pv-live" + (works ? "" : " is-still"),
        style: {
          "--c": tn.c,
          "--c-ink": tn.ink,
          "--c-soft": "rgba(" + rgb + (theme === "dark" ? ",.2)" : ",.2)"),
          "--c-glow": "rgba(" + rgb + (theme === "dark" ? ",.3)" : ",.34)"),
          "--sel": tn.c,
          "--sel-on": tn.on,
          "--len": Math.max(...main.split(/[\s-]/).map(w => w.length))
        }
      },
      h("canvas", { ref: canvas, "aria-hidden": true }),
      h(
        "div",
        { className: "pv-live-in" },
        h(
          "div",
          { className: "chips", role: "group", "aria-label": g.who },
          Object.keys(LIVING).map(k => h("button", { key: k, type: "button", className: "pv-chip", "aria-pressed": k === id, onClick: () => setId(k) }, short(byId(k), lang)))
        ),
        h(
          "div",
          { className: "pv-hero" },
          h(
            "div",
            { className: "hero-t" },
            h("span", { className: "pill" }, catLbl(s.cat, lang)),
            h("h3", { className: "hero-name", key: id + lang }, main.split(" ").map((x, i) => h("span", { key: i, style: { "--i": i } }, x))),
            extra && h("p", { className: "hero-sub" }, extra)
          ),
          h("div", { className: "hero-d", ref: dish }, h(Dish, { key: id, form: s.look.forms[0], live: true }))
        ),
        h(Seg, { label: g.dose, value: dose, onChange: setDose, options: DOSES.map(k => [k, u[k + "Dose"]]) }),
        // All texts of all choices lie on top of each other, so that the page keeps its height when one is chosen
        h(
          "div",
          { className: "pv-stack" },
          Object.keys(LIVING).flatMap(k =>
            byId(k).doses.map((d, i) =>
              h(
                "div",
                { key: k + i, "aria-hidden": k !== id || i !== di, className: k === id && i === di ? "is-on" : "" },
                h("p", { className: "fx-r" }, h("b", null, rangeText(d.range, lang)), " ", h("small", null, byId(k).unit[lang])),
                h("p", { className: "read read-1" }, d.fx[lang])
              )
            )
          )
        ),
        h(
          "div",
          { className: "pv-rate" },
          h("p", null, works ? g.follows : g.none),
          works && h("p", null, h("b", null, metric[lang] + " " + rate + "/5"), h(Steps, { v: rate, color: tn.c }))
        )
      )
    ),
    h("div", { className: "pv-under" }, h(Later, { u: W[lang], text: g.place }))
  );
});
