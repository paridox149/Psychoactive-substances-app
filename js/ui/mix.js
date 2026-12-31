/* ===== Mix check: several substances at once. Every pair goes through the same engine as the Mixing section. ===== */
const MIX_MAX = 6;
// What adds up across the whole mix: property families from PROPS, shown when two or more substances share one.
const STACKS = [
  ["stBreath", ["resp", "resp_strong", "resp_mild", "opioid", "opioid_partial", "gaba"], "--danger"],
  ["stRhythm", ["qt", "qt_strong", "cardiosens"], "--danger"],
  ["stSero", ["sero_strong", "sero_mild", "maoi", "needs_maoi"], "--risky"],
  ["stHeart", ["stim", "stim_mild", "vaso", "vaso_mild"], "--risky"],
  ["stSeiz", ["seizure"], "--risky"],
  ["stHeat", ["thermo"], "--risky"],
  ["stVomit", ["nausea"], "--caution"]
];
const EDGE = {
  dangerous: { w: 5 },
  unsafe: { w: 3.5 },
  caution: { w: 2.5, d: "8 6" },
  lowrisk: { w: 2, d: "1 6" },
  unknown: { w: 2, d: "1 6" }
};
// Where each node sits, in units of a box 100 wide and H high. The shape is centred, leaving room under it for the names.
function mixSpots(n) {
  if (n <= 2)
    return {
      H: 46,
      at: [
        [25, 20],
        [75, 20]
      ]
    };
  const r = n === 3 ? 31 : n === 4 ? 33 : 35,
    tall = n > 4 ? 1.22 : 1,
    pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 2 * Math.PI - Math.PI / 2;
      return [50 + Math.cos(a) * r * 1.06, Math.sin(a) * r * tall];
    }),
    ys = pts.map(p => p[1]),
    lo = Math.min.apply(null, ys),
    hi = Math.max.apply(null, ys);
  return { H: Math.round(hi - lo + 29), at: pts.map(p => [p[0], p[1] - lo + 11]) };
}
// Width of a word in the label typeface, in units of its size.
const PEN = { c: null, w: {} };
function emWidth(t) {
  if (PEN.w[t]) return PEN.w[t];
  try {
    if (!PEN.c) {
      PEN.c = document.createElement("canvas").getContext("2d");
      PEN.c.font = '600 100px "Atkinson Hyperlegible Next",sans-serif';
    }
    return (PEN.w[t] = PEN.c.measureText(t).width / 100);
  } catch (e) {
    return t.length * 0.56;
  }
}
// Where the sign of each pair sits on its line: the middle, unless a name, a dish, a button or another sign is there. Then the
// nearest free place. Everything is in the units of the box; the widths are what the names need on the narrowest phone.
function signSpots(ends, at, names, unit, big) {
  // unit: one rem, in hundredths of the box; big: wide screens, where labels and dishes are larger
  const n = at.length,
    R =
      (big
        ? n > 4
          ? Math.min(4.4 * unit, 14)
          : Math.min(5.2 * unit, 17)
        : n > 4
          ? Math.min(3.15 * unit, 14)
          : n > 3
            ? Math.min(3.6 * unit, 16)
            : Math.min(4.1 * unit, 18)) / 2,
    k = n > 4 ? 2.9 : 3.6,
    fs = big ? unit : Math.min(unit * 0.9, n < 4 ? 5 : n < 6 ? 4.3 : 4),
    wide = n < 4 ? 50 : 40,
    near = (p, q, min) => Math.max(0, min - Math.hypot(p[0] - q[0], p[1] - q[1]));
  const boxes = names.map((t, i) => {
    let rows = 1,
      line = 0,
      w = 0;
    t.split(" ").forEach(x => {
      const e = emWidth(x) * fs;
      if (line && line + fs * 0.25 + e > wide - fs * 0.4) {
        rows++;
        line = 0;
      }
      line += (line ? fs * 0.25 : 0) + e;
      w = Math.max(w, line);
    });
    w = Math.min(wide, w + fs * 0.4) / 2;
    return [at[i][0] - w, at[i][1] + R + 0.5, at[i][0] + w, at[i][1] + R + 1 + rows * fs * 1.24];
  });
  const off = (p, a, b) => {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y)));
    return Math.hypot(p[0] - a[0] - x * t, p[1] - a[1] - y * t);
  }; // from a point to another line: a sign on a crossing could belong to either
  const spot = (e, t) => [at[e[0]][0] + (at[e[1]][0] - at[e[0]][0]) * t, at[e[0]][1] + (at[e[1]][1] - at[e[0]][1]) * t],
    ts = ends.map(() => 0.5);
  const cost = (m, t) => {
    const p = spot(ends[m], t);
    let c = Math.abs(t - 0.5) * 3;
    at.forEach((q, i) => {
      const b = boxes[i];
      c +=
        4 * near(p, q, R + k) +
        4 * near(p, [q[0] + R + 0.4, q[1] - R + 1.5], 3.3 + k) +
        4 * near(p, [Math.max(b[0], Math.min(b[2], p[0])), Math.max(b[1], Math.min(b[3], p[1]))], k + 0.7);
    });
    ends.forEach((e, j) => {
      if (j !== m) c += 3 * near(p, spot(e, ts[j]), 2 * k + 0.8) + 1.5 * Math.max(0, k - off(p, at[e[0]], at[e[1]]));
    });
    return c;
  };
  for (let round = 0; round < 5; round++)
    ends.forEach((e, m) => {
      let best = ts[m],
        low = cost(m, best);
      for (let t = 0.2; t < 0.81; t += 0.02) {
        const c = cost(m, t);
        if (c < low - 1e-6) {
          low = c;
          best = t;
        }
      }
      ts[m] = best;
    });
  return ends.map((e, m) => spot(e, ts[m]));
}
const MixView = React.memo(function MixView({ u, lang, theme, rem, big, ids, add, drop, clear, share, open }) {
  const [web, webW] = useWidth(),
    [hot, setHot] = useState(""),
    pool = allEntities(),
    items = ids.map(entById).filter(Boolean),
    n = items.length,
    S = mixSpots(n),
    H = S.H,
    at = S.at,
    nm = x => short(x, lang);
  const pairs = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const c = comboFor(items[i].id, items[j].id, pool);
      pairs.push({ k: items[i].id + "+" + items[j].id, a: items[i], b: items[j], i, j, l: lvlOf(c.lvl), t: c[lang] });
    }
  const sorted = pairs.slice().sort((x, y) => LEVELS.indexOf(x.l) - LEVELS.indexOf(y.l)),
    worst = sorted[0],
    sel = pairs.find(p => p.k === hot),
    now = sel || worst,
    hotK = sel ? hot : "",
    names = items.map(nm),
    signs = React.useMemo(
      () =>
        n > 1
          ? signSpots(
              pairs.map(p => [p.i, p.j]),
              at.slice(0, n),
              names,
              (rem / (webW || 330)) * 100,
              big
            )
          : [],
      [names.join("|"), rem, webW, big]
    );
  const stack = STACKS.map(s => [s, items.filter(x => (PROPS[x.id] || []).some(p => s[1].indexOf(p) >= 0))]).filter(s => s[1].length > 1);
  return h(
    Section,
    { id: "mixv", title: u.mixTab, lead: true },
    h("p", { className: "note" }, u.mixIntro),
    h(
      "div",
      { className: n > 1 ? "mix-top" : null },
      h(
        "div",
        { className: "card web-c" },
        h(
          "div",
          { ref: web, className: "web web-" + n, style: { aspectRatio: "100/" + H } },
          h(
            "svg",
            { viewBox: "0 0 100 " + H, preserveAspectRatio: "none", "aria-hidden": true },
            n < 2 &&
              h("line", {
                x1: at[0][0],
                y1: at[0][1],
                x2: at[1][0],
                y2: at[1][1],
                stroke: "var(--line-3)",
                strokeWidth: 2,
                strokeDasharray: "1 7",
                strokeLinecap: "round",
                vectorEffect: "non-scaling-stroke"
              }),
            sorted
              .slice()
              .reverse()
              .map(p =>
                h("line", {
                  key: p.k + n,
                  className: "edge edge-" + p.l + (hotK && hotK !== p.k ? " dim" : ""),
                  x1: at[p.i][0],
                  y1: at[p.i][1],
                  x2: at[p.j][0],
                  y2: at[p.j][1],
                  stroke: lvVar(p.l),
                  strokeWidth: EDGE[p.l].w,
                  strokeDasharray: EDGE[p.l].d,
                  strokeLinecap: "round",
                  vectorEffect: "non-scaling-stroke"
                })
              )
          ),
          pairs.map((p, q) =>
            h(
              "button",
              {
                key: p.k + n,
                type: "button",
                className: "knot" + (hotK && hotK !== p.k ? " dim" : ""),
                "aria-pressed": hotK === p.k,
                style: { left: signs[q][0] + "%", top: (signs[q][1] / H) * 100 + "%", "--lv": lvVar(p.l), "--i": q },
                "aria-label": nm(p.a) + " + " + nm(p.b) + ": " + COMBO_LEVELS[p.l][lang],
                title: nm(p.a) + " + " + nm(p.b) + ": " + COMBO_LEVELS[p.l][lang],
                onClick: () => setHot(x => (x === p.k ? "" : p.k))
              },
              h(LevelIcon, { l: p.l })
            )
          ),
          Array.from({ length: Math.max(2, n) }, (_, i) => {
            const x = items[i],
              pos = { left: at[i][0] + "%", top: (at[i][1] / H) * 100 + "%", "--i": i };
            return x
              ? h(
                  "div",
                  { key: x.id, className: "node", style: pos },
                  h(Dish, { form: formOf(x), ring: tone(x.color, theme).c, live: true }),
                  h(
                    "button",
                    { type: "button", className: "node-x", "aria-label": u.mixRemove + " " + nm(x), onClick: () => drop(x.id) },
                    h(Icon, { n: "close" })
                  ),
                  h("span", null, nm(x))
                )
              : h(
                  "button",
                  { key: "add" + i, type: "button", className: "node node-add", style: pos, "aria-label": u.mixPick, onClick: add },
                  h("span", { className: "dish" }, h(Icon, { n: "plus" })),
                  h("span", null, u.mixAdd)
                );
          })
        ),
        n > 0 &&
          h(
            "div",
            { className: "links links-c" },
            n < MIX_MAX && h("button", { type: "button", className: "btn-t", onClick: add }, h(Icon, { n: "plus" }), u.mixAdd),
            n > 1 && h("button", { type: "button", className: "btn-t share", onClick: share }, h(Icon, { n: "share" }), u.share),
            h("button", { type: "button", className: "btn-t btn-q", onClick: clear }, u.mixClear)
          )
      ),
      n > 1 &&
        h(
          "div",
          { className: "mix-out" },
          h(
            "div",
            { key: now.k + now.l, className: "verdict verdict-" + now.l + " pop", role: "status", style: { "--lv": lvVar(now.l) } },
            h("p", { className: "verdict-k" }, n < 3 ? nm(now.a) + " + " + nm(now.b) : sel ? u.mixSel : u.mixWorst),
            h("div", { className: "verdict-l" }, h(LevelIcon, { l: now.l }), COMBO_LEVELS[now.l][lang]),
            n > 2 ? h("p", { className: "verdict-p" }, nm(now.a) + " + " + nm(now.b)) : null,
            h("p", { className: "verdict-r" }, marked(now.t, lang, new Set())),
            n > 2 && h("p", { className: "verdict-m" }, u.mixMany),
            sel && n > 2 && h("button", { type: "button", className: "link", onClick: () => setHot("") }, u.mixBack)
          ),
          stack.length > 0 &&
            h(
              "div",
              { className: "card gap-top" },
              h("h2", { className: "h3" }, u.mixStack),
              h(
                "ul",
                { className: "stack" },
                stack.map(s =>
                  h(
                    "li",
                    { key: s[0][0], style: { "--lv": "var(" + s[0][2] + ")" } },
                    h("b", null, s[1].length + " " + u.stOf + " " + n),
                    h("span", null, h("strong", null, u[s[0][0]]), h("small", null, s[1].map(nm).join(", ")))
                  )
                )
              )
            )
        )
    ),
    n < 2
      ? h("p", { className: "note mix-e" }, u.mixEmpty)
      : h(
          Frag,
          null,
          n > 2 &&
            h(
              "div",
              { className: "card gap-top" },
              h("h2", { className: "h3" }, u.mixPairs),
              h(
                "ul",
                { className: "mix" },
                sorted.map(p =>
                  h(
                    "li",
                    { key: p.k },
                    h(
                      "button",
                      {
                        type: "button",
                        className: "mix-b",
                        "aria-pressed": hotK === p.k,
                        style: { "--lv": lvVar(p.l) },
                        onClick: () => setHot(x => (x === p.k ? "" : p.k))
                      },
                      h(LevelIcon, { l: p.l }),
                      h(
                        "span",
                        null,
                        h("span", { className: "mix-n" }, nm(p.a) + " + " + nm(p.b), h("em", null, COMBO_LEVELS[p.l][lang])),
                        h("span", { className: "mix-r" }, p.t)
                      )
                    )
                  )
                )
              )
            ),
          h(
            "div",
            { className: "links" },
            items
              .filter(x => x.look)
              .map(x =>
                h("button", { key: x.id, type: "button", className: "btn-t", onClick: () => open(x.id) }, u.comboView + " " + nm(x))
              )
          )
        ),
    h("p", { className: "note note-top" }, u.comboNote + " " + u.comboSrc)
  );
});
