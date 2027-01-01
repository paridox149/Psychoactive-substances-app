/* ===== Charts ===== */
function toMin(label, unit) {
  const s = String(label).trim();
  let m;
  if ((m = s.match(/^([\d.]+)\s*h$/))) return parseFloat(m[1]) * 60;
  if ((m = s.match(/^([\d.]+)\s*m(in)?$/))) return parseFloat(m[1]);
  if ((m = s.match(/^([\d.]+)\s*s$/))) return parseFloat(m[1]) / 60;
  const n = parseFloat(s);
  return isNaN(n) ? 0 : unit === "h" ? n * 60 : n;
}
function fmtMin(m, lang) {
  const f = x => {
    const s = String(Math.round(x * 10) / 10);
    return lang === "pt" ? s.replace(".", ",") : s;
  };
  return m >= 60 ? f(m / 60) + " h" : m >= 1 || m === 0 ? Math.round(m) + " min" : Math.round(m * 60) + " s";
}
// Monotone cubic interpolation: smooth, and never overshoots the data (no fake dips below 0).
function curveThrough(p) {
  const n = p.length,
    d = [],
    m = [];
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0] || 1));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i],
      b = m[i + 1] / d[i],
      q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return x => {
    if (x <= p[0][0]) return p[0][1];
    if (x >= p[n - 1][0]) return p[n - 1][1];
    let i = 0;
    while (x > p[i + 1][0]) i++;
    const w = p[i + 1][0] - p[i][0],
      t = (x - p[i][0]) / w,
      t2 = t * t,
      t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * p[i][1] + (t3 - 2 * t2 + t) * w * m[i] + (-2 * t3 + 3 * t2) * p[i + 1][1] + (t3 - t2) * w * m[i + 1];
  };
}
function axisTicks(max, most) {
  const steps = [0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 180, 240, 360, 480, 720, 1440, 2880];
  const s = steps.find(x => max / x <= most) || 2880;
  const out = [];
  for (let v = 0; v <= max + 1e-6; v += s) out.push(v);
  return out;
}
const CURVE_N = 81;
// Clock time on the charts: "45 min", "3 h", "1 h 15". full adds the minutes' unit: "3 h 20 min".
function clock(m, lang, full) {
  if (m < 60 || (m >= 1440 && m % 60 === 0)) return fmtMin(m, lang);
  const t = Math.round(m / (m >= 600 ? 5 : 1)) * (m >= 600 ? 5 : 1),
    r = t % 60;
  return Math.floor(t / 60) + " h" + (r ? " " + String(r).padStart(2, "0") + (full ? " min" : "") : "");
}
/* series: [{id,name,color,pts:[[minutes,0-100]],dash,w,o,fill}] on a true (linear) time axis. Draws itself once seen; Play runs a marker along it. */
function TimeChart({ series, max, lang, label, tall, u, rem }) {
  const [ref, W] = useWidth(),
    [hot, setHot] = useState(null),
    [run, setRun] = useState(false),
    [box, seen] = useSeen(),
    grow = useGrow(seen, 1000),
    gid = useRef("g" + Math.random().toString(36).slice(2, 8)).current;
  // Sizes follow the reader's text size, but labels never outgrow a narrow chart.
  const fz = Math.min(rem * 0.84, W / 19 || 12),
    H = Math.round(Math.min(rem * (tall ? 22 : 15), Math.max(200, W * 0.85))),
    L = Math.ceil(fz * 2.3) + 4,
    R = 10,
    T = 10,
    B = Math.ceil(fz * 2.1),
    pw = Math.max(10, W - L - R),
    ph = H - T - B;
  const fs = series.map(s => curveThrough(s.pts));
  const vals = useTween(
    [].concat.apply(
      [],
      fs.map(f => Array.from({ length: CURVE_N }, (_, i) => Math.max(0, Math.min(100, f((max * i) / (CURVE_N - 1))))))
    ),
    520
  );
  const X = m => L + (m / max) * pw,
    Y = v => T + (1 - v / 100) * ph,
    lim = (CURVE_N - 1) * grow,
    last = Math.floor(lim);
  const at = (k, x) => {
    const i = Math.min(CURVE_N - 1, Math.floor(x)),
      n = Math.min(CURVE_N - 1, i + 1),
      a = vals[k * CURVE_N + i] || 0,
      b = vals[k * CURVE_N + n] || 0;
    return a + (b - a) * (x - i);
  };
  const line = k => {
    let d = "";
    for (let i = 0; i <= last; i++)
      d += (i ? "L" : "M") + (L + (pw * i) / (CURVE_N - 1)).toFixed(1) + " " + Y(vals[k * CURVE_N + i] || 0).toFixed(1);
    return d + "L" + (L + (pw * lim) / (CURVE_N - 1)).toFixed(1) + " " + Y(at(k, lim)).toFixed(1);
  };
  useEffect(() => {
    setRun(false);
    setHot(null);
  }, [label, max]);
  // Play carries on from the marker; Pause leaves it where it is.
  useEffect(() => {
    if (!run) return;
    const from = hot === null || hot > max * 0.985 ? 0 : hot / max;
    let id = 0,
      t0 = 0;
    const f = t => {
      if (!t0) t0 = t;
      const k = from + (t - t0) / 7000;
      if (k >= 1) {
        setRun(false);
        setHot(null);
        return;
      }
      setHot(k * max);
      id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [run]);
  // The reading left by a tap goes away with the next tap elsewhere.
  useEffect(() => {
    if (hot === null || run) return;
    const f = e => {
      if (box.current && !box.current.contains(e.target)) setHot(null);
    };
    document.addEventListener("pointerdown", f);
    return () => document.removeEventListener("pointerdown", f);
  }, [hot === null, run]);
  const point = e => {
    const b = ref.current.getBoundingClientRect();
    setRun(false);
    setHot(Math.max(0, Math.min(max, ((e.clientX - b.left - L) / pw) * max)));
  };
  const right = hot !== null && X(hot) > W / 2,
    peak = s => {
      const top = s.pts.reduce((a, b) => (b[1] > a[1] ? b : a), s.pts[0]);
      return u.peakAt
        .replace("{n}", s.name)
        .replace("{v}", Math.round(top[1]))
        .replace("{t}", clock(top[0], lang, true));
    };
  return h(
    "div",
    { ref: box },
    h(
      "div",
      { className: "lgd" },
      series.map(s =>
        h(
          "span",
          { key: s.id },
          h(
            "svg",
            { width: 26, height: 10, "aria-hidden": true },
            h("line", {
              x1: 2,
              x2: 24,
              y1: 5,
              y2: 5,
              stroke: s.color,
              strokeWidth: s.w || 2.5,
              strokeDasharray: s.dash,
              strokeLinecap: "round",
              opacity: s.o || 1
            })
          ),
          s.name
        )
      ),
      h(
        "button",
        { type: "button", className: "play", onClick: () => setRun(r => !r) },
        h(Icon, { n: run ? "pause" : "play" }),
        run ? u.pause : u.play
      )
    ),
    h(
      "div",
      { className: "plot", ref, style: { minHeight: H + "px" } },
      W > 0 &&
        h(
          "svg",
          {
            viewBox: "0 0 " + W + " " + H,
            height: H,
            role: "img",
            "aria-label": label + ". " + series.map(peak).join("; ") + ".",
            style: { "--fz": fz + "px" },
            onPointerMove: e => {
              if (e.pointerType === "mouse" || e.buttons) point(e);
            },
            onPointerDown: point,
            onPointerCancel: () => {
              if (!run) setHot(null);
            },
            onPointerLeave: e => {
              if (e.pointerType === "mouse" && !run) setHot(null);
            }
          },
          h(
            "defs",
            null,
            series.map(
              (s, k) =>
                s.fill &&
                h(
                  "linearGradient",
                  { key: s.id, id: gid + k, x1: 0, y1: 0, x2: 0, y2: 1 },
                  h("stop", { offset: "0", stopColor: s.color, stopOpacity: 0.32 }),
                  h("stop", { offset: "1", stopColor: s.color, stopOpacity: 0.02 })
                )
            )
          ),
          h("rect", { x: 0, y: 0, width: W, height: H, fill: "transparent" }),
          [0, 50, 100].map(v =>
            h(
              Frag,
              { key: v },
              h("line", { className: "grid", x1: L, x2: L + pw, y1: Y(v), y2: Y(v) }),
              h("text", { x: L - 7, y: Y(v) + fz * 0.34, textAnchor: "end" }, v)
            )
          ),
          axisTicks(max, Math.max(3, Math.min(8, Math.floor(pw / (fz * 5))))).map((v, i) =>
            h(
              "text",
              { key: v, x: X(v), y: H - fz * 0.45, textAnchor: i === 0 ? "start" : X(v) > L + pw - fz * 1.3 ? "end" : "middle" },
              v === 0 ? "0" : clock(v, lang)
            )
          ),
          series.map(
            (s, k) =>
              s.fill &&
              h("path", {
                key: "f" + s.id,
                d: line(k) + "L" + (L + pw * grow).toFixed(1) + " " + Y(0) + "L" + L + " " + Y(0) + "Z",
                fill: "url(#" + gid + k + ")"
              })
          ),
          hot !== null && h("line", { x1: X(hot), x2: X(hot), y1: T, y2: T + ph, stroke: "var(--line-3)", strokeWidth: 1.5 }),
          series.map((s, k) =>
            h("path", {
              key: s.id,
              d: line(k),
              fill: "none",
              stroke: s.color,
              strokeWidth: s.w || 2.5,
              strokeDasharray: s.dash,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              opacity: s.o || 1
            })
          ),
          hot !== null &&
            series.map((s, k) =>
              h("circle", {
                key: s.id,
                cx: X(hot),
                cy: Y(fs[k](hot)),
                r: run ? 6 : 5,
                fill: s.color,
                stroke: "var(--s1)",
                strokeWidth: 2.5
              })
            )
        ),
      hot !== null &&
        h(
          "div",
          {
            className: "tip",
            style: Object.assign(
              { maxWidth: Math.max(110, (right ? X(hot) : W - X(hot)) - 14) + "px" },
              right ? { right: W - X(hot) + 13 + "px" } : { left: X(hot) + 13 + "px" }
            )
          },
          h("b", null, clock(hot, lang, true)),
          series.map((s, k) =>
            h(
              "div",
              { key: s.id },
              h("span", { className: "key", style: { "--k": s.color, opacity: s.o || 1 } }),
              s.name,
              h("strong", null, Math.round(Math.max(0, fs[k](hot))) + "%")
            )
          )
        )
    )
  );
}
/* series: [{id,name,color,vals:[0-100],dash,w,fill,show}] */
function RadarChart({ axes, series, label, rem }) {
  const [ref, W] = useWidth(),
    [box, seen] = useSeen(),
    grow = useGrow(seen, 900),
    n = axes.length,
    ang = i => (i / n) * 2 * Math.PI - Math.PI / 2;
  const fz = Math.min(rem * 0.84, W / 21 || 12),
    cx = W / 2,
    gap = fz * 0.8;
  // The largest circle that leaves room for every label; the drawing is as tall as that circle needs.
  const r = Math.max(
      36,
      Math.min.apply(
        null,
        axes
          .map((a, i) => {
            const c = Math.abs(Math.cos(ang(i)));
            return c > 0.25 ? (W / 2 - a.length * fz * 0.53 - gap - 2) / c : 1e4;
          })
          .concat(rem * 10)
      )
    ),
    H = Math.round(2 * r + fz * 4.4),
    cy = H / 2;
  const vals = useTween(
    [].concat.apply(
      [],
      series.map(s => s.vals)
    ),
    520
  );
  const at = (i, v) => [cx + ((Math.cos(ang(i)) * v) / 100) * r, cy + ((Math.sin(ang(i)) * v) / 100) * r];
  const poly = f =>
    axes
      .map((_, i) =>
        at(i, f(i))
          .map(q => q.toFixed(1))
          .join(",")
      )
      .join(" ");
  return h(
    "div",
    { ref: box },
    h(
      "div",
      { className: "lgd" },
      series
        .filter(s => s.show !== false)
        .map(s =>
          h(
            "span",
            { key: s.id },
            h(
              "svg",
              { width: 26, height: 10, "aria-hidden": true },
              h("line", {
                x1: 2,
                x2: 24,
                y1: 5,
                y2: 5,
                stroke: s.color,
                strokeWidth: s.w || 2.5,
                strokeDasharray: s.dash,
                strokeLinecap: "round"
              })
            ),
            s.name
          )
        )
    ),
    h(
      "div",
      { className: "plot", ref, style: { minHeight: H + "px" } },
      W > 0 &&
        h(
          "svg",
          {
            viewBox: "0 0 " + W + " " + H,
            height: H,
            role: "img",
            "aria-label":
              label +
              ". " +
              series
                .filter(s => s.show !== false)
                .map(s => s.name + ": " + axes.map((a, i) => a.replace("~", "") + " " + Math.round(s.vals[i])).join(", "))
                .join("; ") +
              ".",
            style: { "--fz": fz + "px" }
          },
          [20, 40, 60, 80, 100].map(v => h("polygon", { key: v, className: "grid", points: poly(() => v) })),
          axes.map((_, i) => {
            const p = at(i, 100);
            return h("line", { key: i, className: "grid", x1: cx, y1: cy, x2: p[0], y2: p[1] });
          }),
          axes.map((a, i) => {
            const c = Math.cos(ang(i)),
              s = Math.sin(ang(i));
            return h(
              "text",
              {
                key: i,
                x: cx + c * (r + gap),
                y: cy + s * (r + gap) + fz * (s < -0.9 ? 0 : s > 0.9 ? 0.7 : 0.34),
                textAnchor: c > 0.25 ? "start" : c < -0.25 ? "end" : "middle"
              },
              a
            );
          }),
          series.map((s, k) =>
            h(
              "g",
              { key: s.id, style: { opacity: s.show === false ? 0 : 1, transition: "opacity .35s" } },
              h("polygon", {
                points: poly(i => (vals[k * n + i] || 0) * grow),
                fill: s.fill ? s.color : "none",
                fillOpacity: 0.18,
                stroke: s.color,
                strokeWidth: s.w || 2.5,
                strokeDasharray: s.dash,
                strokeLinejoin: "round",
                strokeLinecap: "round"
              }),
              s.fill &&
                axes.map((_, i) => {
                  const p = at(i, (vals[k * n + i] || 0) * grow);
                  return h("circle", { key: i, cx: p[0], cy: p[1], r: 3.2, fill: s.color });
                })
            )
          )
        )
    )
  );
}
