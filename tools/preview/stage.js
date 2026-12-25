/* ===== One clock for every drawing =====
   A drawing runs only while it is on the screen, the tab is visible and movement is allowed. Otherwise it is painted once and stands still. */
const STAGES = {}; // by name, for the tests: STAGES.galaxy.at(2.5) paints that moment

// paint(ctx, w, h, t, dt) draws one picture in CSS pixels and returns true while something is still on its way.
// live: the drawing also moves by itself. Returns the ref for the canvas and the stage: ask() paints again soon, t is its time in seconds.
function useStage(name, paint, live) {
  const ref = useRef(null),
    box = useRef(null);
  if (!box.current) box.current = { t: 0, w: 0, h: 0, dpr: 1, seen: false, held: false, ask() {} };
  const s = box.current;
  s.paint = paint;
  s.live = live;
  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d");
    let due = 0,
      last = 0;
    const size = () => {
      const w = c.clientWidth,
        h = c.clientHeight,
        d = Math.min(3, window.devicePixelRatio || 1);
      if (w === s.w && h === s.h && d === s.dpr) return;
      Object.assign(s, { w, h, dpr: d });
      c.width = Math.round(w * d);
      c.height = Math.round(h * d);
      draw(0);
    };
    const draw = dt => {
      if (!s.w || !s.h) return false;
      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
      return s.paint(ctx, s.w, s.h, s.t, dt);
    };
    const step = now => {
      due = 0;
      const dt = last ? Math.min(50, now - last) / 1000 : 0;
      last = now;
      if (!calm() && !s.held) s.t += dt;
      const more = draw(dt);
      if (s.seen && !document.hidden && !s.held && (more || (s.live && !calm()))) due = requestAnimationFrame(step);
      else last = 0;
    };
    s.ask = () => {
      if (!due) due = requestAnimationFrame(step);
    };
    s.at = t => {
      s.held = true;
      s.t = t;
      draw(0);
    };
    STAGES[name] = s;
    size();
    const see = new IntersectionObserver(e => {
        s.seen = e[e.length - 1].isIntersecting;
        if (s.seen) s.ask();
      }),
      fit = new ResizeObserver(size),
      wake = () => !document.hidden && s.ask();
    see.observe(c);
    fit.observe(c);
    document.addEventListener("visibilitychange", wake);
    if (document.fonts) document.fonts.ready.then(() => s.ask());
    return () => {
      cancelAnimationFrame(due);
      see.disconnect();
      fit.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);
  useEffect(() => s.ask()); // whatever changed on the page may change the picture
  return [ref, s];
}

/* ===== Fingers, mouse and wheel on a drawing that can be moved and zoomed =====
   on.pan(dx, dy), on.zoom(factor, x, y), on.tap(x, y), on.fling(vx, vy). Places are in CSS pixels from the corner of the canvas. */
function useHands(ref, on) {
  const now = useFn((k, ...a) => on[k] && on[k](...a));
  useEffect(() => {
    const c = ref.current,
      down = new Map();
    let from = null, // where and when a single finger went down; null once it has moved
      speed = [0, 0, 0],
      gap = 0;
    const at = e => [e.clientX, e.clientY], // in the window, because the page may scroll while a finger is down
      here = (x, y) => {
        const r = c.getBoundingClientRect();
        return [x - r.left, y - r.top];
      };
    const spread = () => {
      const [a, b] = [...down.values()];
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    };
    const press = e => {
      if (e.button) return;
      const p = at(e);
      down.set(e.pointerId, p);
      try {
        c.setPointerCapture(e.pointerId);
      } catch (x) {}
      from = down.size === 1 ? [p[0], p[1], e.timeStamp] : null;
      speed = [0, 0, e.timeStamp];
      if (down.size === 2) gap = spread();
      now("hold");
    };
    const move = e => {
      const old = down.get(e.pointerId);
      if (!old) return;
      const p = at(e);
      if (from && Math.hypot(p[0] - from[0], p[1] - from[1]) < 7) return;
      from = null;
      down.set(e.pointerId, p);
      const n = down.size,
        dx = (p[0] - old[0]) / n,
        dy = (p[1] - old[1]) / n;
      now("pan", dx, dy);
      if (n === 2) {
        const g = spread(),
          [a, b] = [...down.values()];
        if (gap > 0 && g > 0) now("zoom", g / gap, ...here((a[0] + b[0]) / 2, (a[1] + b[1]) / 2));
        gap = g;
      }
      const ms = Math.max(1, e.timeStamp - speed[2]),
        k = Math.min(1, ms / 60);
      speed = [speed[0] + ((dx / ms) * 1000 - speed[0]) * k, speed[1] + ((dy / ms) * 1000 - speed[1]) * k, e.timeStamp];
    };
    const lift = e => {
      if (!down.delete(e.pointerId)) return;
      if (e.type === "pointerup" && from && e.timeStamp - from[2] < 600) now("tap", ...here(...at(e)));
      else if (e.type === "pointerup" && !down.size && e.timeStamp - speed[2] < 60) now("fling", speed[0], speed[1]);
      from = null;
      if (down.size === 2) gap = spread();
    };
    // A plain wheel scrolls the page. With Ctrl or Cmd, which is also what a trackpad pinch sends, it zooms.
    const wheel = e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      now("zoom", Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.008)), ...here(...at(e)));
    };
    const list = [
      ["pointerdown", press],
      ["pointermove", move],
      ["pointerup", lift],
      ["pointercancel", lift],
      ["wheel", wheel, { passive: false }]
    ];
    list.forEach(a => c.addEventListener(...a));
    return () => list.forEach(a => c.removeEventListener(...a));
  }, []);
}

/* ===== Small helpers for drawing ===== */
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  lerp = (a, b, t) => a + (b - a) * t,
  ease = t => ((t = clamp(t, 0, 1)), t * t * (3 - 2 * t)),
  part = (t, a, b) => clamp((t - a) / (b - a), 0, 1), // how far t has come from a to b, 0 to 1
  fade = (hex, a) => "rgba(" + rgbOf(hex).join(",") + "," + a + ")",
  FONT = '"Atkinson Hyperlegible Next",system-ui,sans-serif',
  SERIF = '"Literata",Georgia,serif';
// The colours of the page as the canvas needs them
const PAINT = {
  dark: {
    page: "#0f0b19", s1: "#191427", s2: "#221b34", s3: "#2d2545", line: "#2c2442", line2: "#4d4173", line3: "#73669b",
    t1: "#f5f2fb", t2: "#cbc3de", t3: "#a79cc1", acc: "#b09afa",
    danger: "#ff8a88", risky: "#f4ab62", caution: "#e7cf72", ok: "#7ed193", none: "#a79cc1"
  },
  light: {
    page: "#f5f3fa", s1: "#ffffff", s2: "#f3f0f9", s3: "#e8e2f4", line: "#e0d9ee", line2: "#b7acd5", line3: "#887ab0",
    t1: "#1b1532", t2: "#443c60", t3: "#625a80", acc: "#5d3fc0",
    danger: "#b0242c", risky: "#944b05", caution: "#6d5a08", ok: "#236a39", none: "#625a80"
  }
};
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
// A square button with an icon, as in the bars of the guide
function Tool({ icon, label, onClick, off, on }) {
  return h(
    "button",
    { type: "button", className: "tool", "aria-label": label, title: label, onClick, disabled: off, "aria-pressed": on },
    h(Icon, { n: icon })
  );
}
// Where the idea would live in the guide
function Later({ u, text }) {
  return h("p", { className: "note pv-later" }, h("b", null, u.later), " ", text);
}
