/* ===== The living backgrounds on the page =====
   One look for each group, and one of its own for some psychedelics. How strong it is comes from a rating of the guide at the chosen dose. */
const LIVING = {
  lsd: { look: "lsd", by: "visuals", also: "color" },
  psilocybin: { look: "psilocybin", by: "visuals", also: "color" },
  dmt: { look: "dmt", by: "visuals", also: "color" },
  cocaine: { look: "stimulant", by: "stimulation", also: "cardio" },
  benzodiazepines: { look: "depressant", by: "sedation", also: "sedation" }
};
const LIVING_PACE = { stimulant: [0.55, 0.45], depressant: [1.25, -0.6] }; // speed = first + second x strength; the others 0.6 to 1

// The painter: null when the browser has no WebGL. A look is prepared when it is first shown. draw() paints one picture.
function livingPainter(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ready = {};
  const make = name => {
    const prog = gl.createProgram();
    [
      [gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"],
      [gl.FRAGMENT_SHADER, LOOK_HEAD + LOOKS[name] + LOOK_FOOT.replace("CAP", LOOK_CAP[name] || ".6")]
    ].forEach(([kind, text]) => {
      const s = gl.createShader(kind);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.warn(name, gl.getShaderInfoLog(s));
      gl.attachShader(prog, s);
    });
    gl.bindAttribLocation(prog, 0, "a");
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    const at = {};
    "R C E S P X Y L K G T U".split(" ").forEach(n => (at[n] = gl.getUniformLocation(prog, n)));
    return { prog, at };
  };
  const rgb = hex => rgbOf(hex).map(v => v / 255);
  return o => {
    const H = canvas.height,
      l = ready[o.look] === undefined ? (ready[o.look] = make(o.look)) : ready[o.look];
    if (!l) return false;
    const { prog, at } = l,
      box = b => [b[0], H - b[3], b[2], H - b[1]];
    gl.useProgram(prog);
    gl.viewport(0, 0, canvas.width, H);
    gl.uniform2f(at.R, canvas.width, H);
    gl.uniform2f(at.C, o.x, H - o.y);
    gl.uniform2f(at.E, o.eye[0], H - o.eye[1]);
    gl.uniform1f(at.S, o.r);
    gl.uniform1f(at.P, o.phase);
    gl.uniform1f(at.X, o.much);
    gl.uniform1f(at.Y, o.also);
    gl.uniform1f(at.L, o.light ? 1 : 0);
    gl.uniform3fv(at.K, rgb(o.color));
    gl.uniform3fv(at.G, rgb(o.page));
    gl.uniform4fv(at.T, box(o.text[0]));
    gl.uniform4fv(at.U, box(o.text[1]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };
}

const Living = React.memo(function Living({ lang, theme, u, moves }) {
  const g = W[lang],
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
    head = useRef(null),
    body = useRef(null),
    goal = useRef(null),
    now = useRef(null),
    ask = useRef(() => {});
  goal.current = { much: rate / 5, also: mv(s.doses[di], how.also) / 5, look: how.look, color: s.color, theme };
  if (!now.current) now.current = Object.assign({ phase: 7, veil: 0, eye: null, seenAt: -99 }, goal.current);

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
      before = 0, // the pace before the last change of size
      settled = false,
      lost = false,
      hand = null; // the last finger or mouse, in the window
    const size = () => {
      const w = c.clientWidth,
        h = c.clientHeight,
        k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.1e6 / Math.max(1, w * h))) * scale,
        W2 = Math.max(1, Math.round(w * k)),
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
        rect = e => {
          const b = e.getBoundingClientRect();
          return [(b.left - a.left) * k, (b.top - a.top) * k, (b.right - a.left) * k, (b.bottom - a.top) * k];
        },
        d = rect(dish.current),
        x = (d[0] + d[2]) / 2,
        y = (d[1] + d[3]) / 2,
        r = (d[2] - d[0]) / 2,
        still = calm() || !dt;
      // Another look: the old one sinks away, the new one comes up
      if (N.look !== G.look || N.color !== G.color) {
        N.veil = still ? 1 : Math.min(1, N.veil + dt * 3.2);
        if (N.veil >= 1) Object.assign(N, { look: G.look, color: G.color, much: G.much, also: G.also });
      } else {
        N.veil = still ? 0 : Math.max(0, N.veil - dt * 1.8);
        const t = still ? 1 : Math.min(1, dt * 1.8);
        N.much = lerp(N.much, G.much, t);
        N.also = lerp(N.also, G.also, t);
      }
      const [p0, p1] = LIVING_PACE[N.look] || [0.6, 0.4];
      if (!calm()) N.phase += dt * (p0 + p1 * N.much);
      // The eyes follow a finger or the mouse for a while; otherwise they wander. Standing still, they look ahead
      const t = N.phase * 0.23,
        wander = [x + r * 6 * Math.sin(t * 1.7), y + r * 5 * Math.sin(t + 1)],
        want = hand && N.phase - N.seenAt < 5 ? [(hand[0] - a.left) * k, (hand[1] - a.top) * k] : wander,
        q = still || !N.eye ? 1 : Math.min(1, dt * 3);
      N.eye = N.eye && !calm() ? [lerp(N.eye[0], want[0], q), lerp(N.eye[1], want[1], q)] : calm() ? [x, y] : want;
      c.style.opacity = 1 - N.veil;
      if (!draw({
        x, y, r, eye: N.eye, phase: N.phase, much: N.much, also: N.also, look: N.look, color: N.color,
        light: G.theme === "light", page: PAINT[G.theme].page, text: [rect(head.current), rect(body.current)]
      }) && !lost) setWorks(false);
    };
    const step = t => {
      due = 0;
      if (lost) return;
      const wait = last ? t - last : 0;
      last = t;
      paint(Math.min(50, wait) / 1000);
      if (wait && !settled) waits.push(wait);
      if (waits.length > 24) {
        const mid = waits.sort((x, y) => x - y)[12];
        if (before && mid > before * 0.9) {
          // Smaller was not faster: the phone holds back all pages, as in low-power mode. Back to the sharp picture
          scale = Math.min(1, scale / 0.8);
          settled = true;
        } else if (mid > 24 && scale > 0.5) {
          before = mid;
          scale *= 0.8;
        } else before = 0;
        waits = [];
      }
      const changing = calm() && (N.look !== goal.current.look || N.color !== goal.current.color || N.veil > 0);
      if (seen && !document.hidden && !N.held && (!calm() || changing)) due = requestAnimationFrame(step);
      else last = 0;
    };
    ask.current = () => {
      if (!due) due = requestAnimationFrame(step);
    };
    STAGES.living = {
      at(phase, more) { // for the tests
        N.held = true;
        N.phase = phase;
        Object.assign(N, goal.current, { veil: 0, eye: null }, more);
        c.style.opacity = 1;
        paint(0);
      },
      now: N,
      get seen() { return seen; },
      get scale() { return scale; }
    };
    const see = new IntersectionObserver(e => {
        seen = e[e.length - 1].isIntersecting;
        if (seen) ask.current();
      }),
      fit = new ResizeObserver(() => ask.current()),
      wake = () => !document.hidden && ask.current(),
      point = e => {
        hand = [e.clientX, e.clientY];
        N.seenAt = N.phase;
      },
      gone = e => {
        e.preventDefault();
        lost = true;
        setWorks(false);
      };
    see.observe(c);
    fit.observe(c);
    document.addEventListener("visibilitychange", wake);
    addEventListener("pointerdown", point, { passive: true });
    addEventListener("pointermove", point, { passive: true });
    c.addEventListener("webglcontextlost", gone);
    return () => {
      cancelAnimationFrame(due);
      see.disconnect();
      fit.disconnect();
      document.removeEventListener("visibilitychange", wake);
      removeEventListener("pointerdown", point);
      removeEventListener("pointermove", point);
      c.removeEventListener("webglcontextlost", gone);
    };
  }, []);
  useEffect(() => ask.current());

  const [main, extra] = splitName(s.name[lang]),
    tn = tone(s.color, theme),
    rgb = rgbOf(s.color).join(",");
  return h(
    "section",
    { className: "pv-sec", "aria-labelledby": "h-living" },
    h("h2", { className: "vh", id: "h-living" }, g.h),
    h(
      "div",
      { className: "chips pv-pick", role: "group", "aria-label": g.who, style: { "--sel": tn.c, "--sel-on": tn.on } },
      Object.keys(LIVING).map(k => h("button", { key: k, type: "button", className: "pv-chip", "aria-pressed": k === id, onClick: () => setId(k) }, short(byId(k), lang)))
    ),
    h(
      "div",
      {
        className: "pv-live" + (works ? "" : " is-still"),
        style: {
          "--c": tn.c,
          "--c-ink": tn.ink,
          "--c-soft": "rgba(" + rgb + ",.2)",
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
          { className: "pv-hero" },
          h("div", { className: "hero-d", ref: dish }, h(Dish, { key: id, form: s.look.forms[0], live: true })),
          h(
            "div",
            { className: "hero-t", ref: head },
            h("span", { className: "pill" }, catLbl(s.cat, lang)),
            h("h3", { className: "hero-name", key: id + lang }, main.split(" ").map((x, i) => h("span", { key: i, style: { "--i": i } }, x))),
            extra && h("p", { className: "hero-sub" }, extra)
          )
        ),
        h(
          "div",
          { ref: body },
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
      )
    ),
    h("p", { className: "note pv-later" }, h("b", null, g.later), " ", g.place)
  );
});
