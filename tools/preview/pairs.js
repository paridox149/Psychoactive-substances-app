/* ===== Idea 4: combination map =====
   Every pair of the guide once: the substances in the order of their groups, then the medicines. The slanted edge is taking more of the
   same. Level and reason come from comboFor, the same function Mix uses. Shape and size of a sign say the same as its colour. */
const PAIRS = (function () {
  const all = CATS.flatMap(c => SUBSTANCES.filter(s => s.cat === c.id)).concat(MEDS),
    pool = allEntities(),
    n = all.length,
    at = all.map((a, i) => all.slice(0, i + 1).map(b => comboFor(b.id, a.id, pool)));
  const count = {};
  at.forEach(r => r.forEach(c => (count[c.lvl] = (count[c.lvl] || 0) + 1)));
  const groups = [];
  all.forEach((s, i) => {
    const last = groups[groups.length - 1];
    if (last && last.cat === s.cat) last.to = i;
    else groups.push({ cat: s.cat, from: i, to: i });
  });
  return { all, n, at, count, groups, total: (n * (n + 1)) / 2, levels: Object.keys(LEVEL_VAR).filter(l => count[l]) };
})();
const LEVEL_PAINT = { dangerous: "danger", unsafe: "risky", caution: "caution", lowrisk: "ok", unknown: "none" };
const SIDE = 122, // room for the names of the rows and of the columns once the cells are large, in pixels
  HEAD = 104;
const groupName = (id, lang) => (id === "medication" ? { en: "Medicines", pt: "Medicamentos" }[lang] : catLbl(id, lang));

const PairMap = React.memo(function PairMap({ lang, theme, wide }) {
  const g = W[lang].m,
    w = W[lang],
    find = id => PAIRS.all.findIndex(s => s.id === id),
    [sel, setSel] = useState(() => [find("alcohol"), find("benzodiazepines")].sort((a, b) => b - a)), // [row, column], row >= column
    [only, setOnly] = useState(""),
    names = PAIRS.all.map(s => short(s, lang)),
    N = PAIRS.n;
  const cam = useRef(null);
  if (!cam.current) cam.current = { x: N / 2, y: N / 2, k: 1, to: null, v: [0, 0], signs: {} };
  const C = cam.current,
    base = s => (Math.min(s.w, s.h) - 8) / N, // width of a cell when everything is in view
    MOST = () => Math.max(3, 46 / base(stage));
  const keep = s => {
    // never further out than the edge of the map
    const half = [s.w, s.h].map(v => (v - 8) / 2 / base(s) / C.k),
      z = base(s) * C.k,
      lab = z > 13 && C.k > 1.05 ? 1 / z : 0; // room for the names on the left and on top
    C.x = half[0] * 2 >= N ? N / 2 : clamp(C.x, half[0] - SIDE * lab, N - half[0]);
    C.y = half[1] * 2 >= N ? half[1] : clamp(C.y, half[1] - HEAD * lab, N - half[1]); // all in view: at the top, with room for a name below
  };
  // The sign of a level at a size, drawn once and reused
  const sign = (l, size) => {
    const key = l + size + theme;
    if (C.signs[key]) return C.signs[key];
    const c = document.createElement("canvas"),
      x = c.getContext("2d"),
      px = Math.max(2, Math.round(size)),
      p = LEVEL_SHAPE[l].split("|"),
      much = { dangerous: 0.98, unsafe: 0.86, caution: 0.72, lowrisk: 0.6, unknown: 0.6 }[l]; // the milder, the smaller
    c.width = c.height = px;
    x.scale(px / 24, px / 24);
    x.translate(12, 12);
    x.scale(much, much);
    x.translate(-12, -12);
    x.fillStyle = PAINT[theme][LEVEL_PAINT[l]];
    x.fill(new Path2D(p[0]));
    if (px >= 26) {
      x.strokeStyle = PAINT[theme].s1;
      x.lineWidth = 2.2;
      x.lineCap = x.lineJoin = "round";
      x.stroke(new Path2D(p[1]));
    }
    return (C.signs[key] = c);
  };
  const paint = (ctx, W_, H_, t, dt) => {
    const c = PAINT[theme],
      B = base({ w: W_, h: H_ });
    let busy = false;
    if (C.to) {
      C.to.t += calm() ? 1 : dt / 0.7;
      const e = ease(C.to.t);
      C.k = Math.exp(lerp(Math.log(C.to.k0), Math.log(C.to.k), e));
      C.x = lerp(C.to.x0, C.to.x, e);
      C.y = lerp(C.to.y0, C.to.y, e);
      if (C.to.t >= 1) C.to = null;
      else busy = true;
    } else if (Math.hypot(C.v[0], C.v[1]) > 6 && !calm()) {
      C.x -= (C.v[0] * dt) / B / C.k;
      C.y -= (C.v[1] * dt) / B / C.k;
      const slow = Math.exp(-dt * 4.2);
      C.v = [C.v[0] * slow, C.v[1] * slow];
      busy = true;
    }
    keep({ w: W_, h: H_ });
    const z = B * C.k,
      X = j => W_ / 2 + (j - C.x) * z,
      Y = i => H_ / 2 + (i - C.y) * z;
    ctx.globalAlpha = 1;
    ctx.fillStyle = c.s1;
    ctx.fillRect(0, 0, W_, H_);
    const i0 = Math.max(0, Math.floor(C.y - H_ / 2 / z)),
      i1 = Math.min(N - 1, Math.ceil(C.y + H_ / 2 / z)),
      j0 = Math.max(0, Math.floor(C.x - W_ / 2 / z)),
      j1 = Math.min(N - 1, Math.ceil(C.x + W_ / 2 / z));
    // Bands of the groups, so that the eye finds its way
    PAIRS.groups.forEach((q, x) => {
      if (x % 2) return;
      ctx.fillStyle = c.s2;
      ctx.fillRect(X(0), Y(q.from), (q.to + 1) * z, (q.to + 1 - q.from) * z);
    });
    ctx.fillStyle = c.s1;
    ctx.beginPath(); // what lies beyond the slanted edge stays empty
    ctx.moveTo(X(0), Y(0));
    for (let i = 0; i < N; i++) {
      ctx.lineTo(X(i + 1), Y(i));
      ctx.lineTo(X(i + 1), Y(i + 1));
    }
    ctx.lineTo(X(N) + 2, Y(0) - 2);
    ctx.closePath();
    ctx.fill();
    // Row and column of the chosen pair
    ctx.fillStyle = theme === "dark" ? "rgba(176,154,250,.2)" : "rgba(93,63,192,.13)";
    const [si, sj] = sel;
    ctx.fillRect(X(0), Y(si), (si + 1) * z, z);
    ctx.fillRect(X(si), Y(si + 1), z, (N - si - 1) * z);
    if (sj !== si) {
      ctx.fillRect(X(sj), Y(sj), z, (N - sj) * z);
      ctx.fillRect(X(0), Y(sj), sj * z, z);
    }
    const dpr = stage.dpr,
      size = Math.max(2, Math.round((z * dpr) / 2) * 2),
      gap = z > 12 ? 0.1 : 0.03;
    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= Math.min(i, j1); j++) {
        const l = PAIRS.at[i][j].lvl;
        ctx.globalAlpha = only && only !== l ? 0.1 : 1;
        ctx.drawImage(sign(l, size), X(j) + z * gap, Y(i) + z * gap, z * (1 - 2 * gap), z * (1 - 2 * gap));
      }
    ctx.globalAlpha = 1;
    ctx.lineWidth = z > 12 ? 2.5 : 2;
    ctx.strokeStyle = c.t1;
    const o = z > 12 ? 0 : 3;
    roundRect(ctx, X(sj) - o, Y(si) - o, z + 2 * o, z + 2 * o, Math.min(6, z * 0.3 + o));
    ctx.stroke();

    ctx.textBaseline = "middle";
    // Names of the groups beside the slanted edge while everything is in view
    const far = clamp((1.7 - C.k) / 0.4, 0, 1);
    if (far > 0) {
      const fs = clamp(z * 1.9, 11.5, 17);
      ctx.globalAlpha = far;
      ctx.font = "600 " + fs + "px " + FONT;
      ctx.textAlign = "left";
      ctx.fillStyle = c.t2;
      let low = -99;
      PAIRS.groups.forEach(q => {
        const text = groupName(q.cat, lang),
          y = Math.max(low + fs * 1.12, Y((q.from + q.to + 1) / 2)),
          x = Math.max(X((q.from + q.to + 1) / 2 + 0.5), X(Math.min(N, (y + fs * 0.6 - Y(0)) / z))) + 8;
        low = y;
        if (x + ctx.measureText(text).width < W_ - 4) return ctx.fillText(text, x, y);
        ctx.textAlign = "right"; // no room beside the last one, so its name stands under its columns
        ctx.fillText(text, W_ - 6, Y(N) + fs * 0.95);
        ctx.textAlign = "left";
      });
      ctx.globalAlpha = 1;
    }
    // Names of rows and columns, held at the edge, once the cells are large enough
    const close = clamp((z - 13) / 4, 0, 1);
    if (close > 0) {
      const fs = 12.5,
        side = SIDE,
        head = HEAD;
      const g1 = ctx.createLinearGradient(0, 0, side, 0),
        g2 = ctx.createLinearGradient(0, 0, 0, head);
      [g1, g2].forEach(q => {
        q.addColorStop(0, c.s1);
        q.addColorStop(0.88, c.s1);
        q.addColorStop(1, fade(c.s1, 0));
      });
      ctx.globalAlpha = close;
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W_, head);
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, side, H_);
      const cut = (text, max) => {
        if (ctx.measureText(text).width <= max) return text;
        while (text && ctx.measureText(text + "…").width > max) text = text.slice(0, -1);
        return text.trim() + "…";
      };
      for (let i = i0; i <= i1; i++) {
        const y = Y(i + 0.5);
        if (y < head - 4) continue;
        const on = i === si || i === sj;
        ctx.font = (on ? 700 : 600) + " " + fs + "px " + FONT;
        ctx.fillStyle = on ? c.t1 : c.t3;
        ctx.textAlign = "right";
        ctx.fillText(cut(names[i], side - 16), side - 14, y);
      }
      for (let j = j0; j <= j1; j++) {
        const x = X(j + 0.5);
        if (x < side - 4) continue;
        const on = j === si || j === sj;
        ctx.save();
        ctx.translate(x, head - 10);
        ctx.rotate(-Math.PI / 2);
        ctx.font = (on ? 700 : 600) + " " + fs + "px " + FONT;
        ctx.fillStyle = on ? c.t1 : c.t3;
        ctx.textAlign = "left";
        ctx.fillText(cut(names[j], head - 16), 0, 0);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    return busy;
  };
  const [ref, stage] = useStage("pairs", paint, false);

  const fly = (x, y, k) => {
    C.v = [0, 0];
    C.to = { x0: C.x, y0: C.y, k0: C.k, x, y, k: clamp(k, 1, MOST()), t: 0 };
    stage.ask();
  };
  const choose = (i, j, near) => {
    if (i < j) [i, j] = [j, i];
    setSel([i, j]);
    const z = base(stage) * C.k;
    if (near && z < 20) fly(j + 0.5 - SIDE / 60, i + 0.5 - HEAD / 60, 30 / base(stage)); // a fingertip covers many small cells: come closer
    else if (C.k > 1.05) {
      // keep the chosen one in view, clear of the names
      const x = stage.w / 2 + (j + 0.5 - C.x) * z,
        y = stage.h / 2 + (i + 0.5 - C.y) * z;
      if (x < SIDE + 10 || x > stage.w - 25 || y < HEAD + 10 || y > stage.h - 25) fly(j + 0.5 - SIDE / 2 / z, i + 0.5 - HEAD / 2 / z, C.k);
    }
  };
  const zoom = (f, x, y) => {
    C.to = null;
    const k = clamp(C.k * f, 1, MOST()),
      B = base(stage),
      dx = (x - stage.w / 2) / B,
      dy = (y - stage.h / 2) / B;
    C.x += dx / C.k - dx / k;
    C.y += dy / C.k - dy / k;
    C.k = k;
    stage.ask();
  };
  const run = useRef(0);
  const glide = v => {
    let last = performance.now();
    cancelAnimationFrame(run.current);
    if (calm()) return;
    const step = now => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      v *= Math.exp(-dt * 3);
      scrollBy(0, -v * dt);
      if (Math.abs(v) > 20) run.current = requestAnimationFrame(step);
    };
    run.current = requestAnimationFrame(step);
  };
  useHands(ref, {
    hold: () => {
      cancelAnimationFrame(run.current);
      C.v = [0, 0];
      C.to = null;
    },
    pan: (dx, dy) => {
      if (C.k < 1.02) return scrollBy(0, -dy); // the whole map is in view: nothing to move, so the finger moves the page
      C.x -= dx / base(stage) / C.k;
      C.y -= dy / base(stage) / C.k;
      stage.ask();
    },
    fling: (x, y) => {
      if (C.k < 1.02) return glide(y);
      C.v = [x, y];
      stage.ask();
    },
    zoom,
    tap: (x, y) => {
      const z = base(stage) * C.k;
      if (z > 17 && C.k > 1.05 && (x < SIDE || y < HEAD)) return; // on the names
      const j = Math.floor(C.x + (x - stage.w / 2) / z),
        i = Math.floor(C.y + (y - stage.h / 2) / z);
      if (i >= 0 && j >= 0 && i < N && j <= i) choose(i, j, true);
    }
  });
  STAGES.pairsAt = (i, j) => [stage.w / 2 + (j + 0.5 - C.x) * base(stage) * C.k, stage.h / 2 + (i + 0.5 - C.y) * base(stage) * C.k];
  const key = e => {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = clamp(sel[0] + d[0], 0, N - 1),
      j = clamp(sel[1] + d[1], 0, N - 1);
    if (j <= i) choose(i, j);
  };
  const [i, j] = sel,
    now = PAIRS.at[i][j],
    list = (value, set, label) =>
      h(
        "label",
        { className: "pv-pick" },
        h("span", null, label),
        h(
          "span",
          { className: "sel" },
          h(
            "select",
            { value, onChange: e => set(+e.target.value) },
            PAIRS.groups.map(q =>
              h(
                "optgroup",
                { key: q.cat, label: groupName(q.cat, lang) },
                PAIRS.all.slice(q.from, q.to + 1).map((s, x) => h("option", { key: s.id, value: q.from + x }, names[q.from + x]))
              )
            )
          ),
          h(Icon, { n: "down" })
        )
      );
  return h(
    "section",
    { id: "map", className: "pv-sec", "aria-labelledby": "h-map" },
    h(
      "div",
      { className: "pv-head" },
      h("h2", { className: "h2", id: "h-map" }, g.h),
      h("p", { className: "read" }, g.p.replace("{n}", PAIRS.total.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")))
    ),
    h(
      "div",
      { className: "pv-two pv-two-map" },
      h(
        "div",
        null,
        h(
          "div",
          { className: "pv-lvls", role: "group", "aria-label": g.show },
          PAIRS.levels.map(l =>
            h(
              "button",
              { key: l, type: "button", "aria-pressed": only === l, style: { "--lv": lvVar(l) }, onClick: () => setOnly(only === l ? "" : l) },
              h(LevelIcon, { l }),
              h("span", null, COMBO_LEVELS[l][lang]),
              h("b", null, PAIRS.count[l])
            )
          )
        ),
        h(
          "div",
          { className: "pv-map" },
          h("canvas", { ref, tabIndex: 0, role: "application", "aria-label": g.map, onKeyDown: key }),
          h(
            "div",
            { className: "pv-zoom" },
            h("p", { className: "note" }, g.hint),
            h(Tool, { icon: "plus", label: w.zoomIn, onClick: () => fly(C.k < 1.2 ? j + 0.5 : C.x, C.k < 1.2 ? i + 0.5 : C.y, C.k * 2) }),
            h(Tool, { icon: "less", label: w.zoomOut, onClick: () => fly(C.x, C.y, C.k / 2) }),
            h(Tool, { icon: "whole", label: w.whole, onClick: () => fly(N / 2, N / 2, 1) })
          )
        )
      ),
      h(
        "div",
        null,
        h(
          "div",
          { className: "verdict pv-verdict", role: "status", style: { "--lv": lvVar(now.lvl) } },
          h("p", { className: "verdict-k" }, i === j ? names[i] + ": " + g.same : names[j] + " + " + names[i]),
          h("div", { className: "verdict-l", key: i + "-" + j }, h(LevelIcon, { l: now.lvl }), COMBO_LEVELS[now.lvl][lang]),
          h("p", { className: "verdict-r" }, now[lang])
        ),
        h("div", { className: "pv-picks" }, list(j, v => choose(i, v), g.a), list(i, v => choose(v, j), g.b)),
        h("p", { className: "note note-top" }, g.note),
        h(Later, { u: w, text: g.place })
      )
    )
  );
});
