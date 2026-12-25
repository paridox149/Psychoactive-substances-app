/* ===== Idea 1: substance galaxy =====
   Distance is what "Profile similarity" in Compare leaves over, for the same dose level and from the same ratings. A flat picture cannot
   keep 1,225 distances at once, so the stars are placed where they fit best (stress majorization), and the exact percentages are shown. */

// 0 = the same ratings, 1 = as different as can be. Same measure as sim in js/ui/compare.js.
function unlike(a, b, di) {
  let n = 0,
    sum = 0;
  METRICS.forEach(m => {
    const x = mv(a.doses[di], m.id),
      y = mv(b.doses[di], m.id);
    if (Math.max(x, y) > 0) {
      n++;
      sum += Math.abs(x - y);
    }
  });
  return n ? sum / (n * 5) : 0;
}
const likeness = d => Math.round(100 - d * 100);

const GALAXY = (function () {
  const n = SUBSTANCES.length,
    far = DOSES.map((_, di) => SUBSTANCES.map(a => SUBSTANCES.map(b => unlike(a, b, di))));
  const settle = (d, P, rounds) => {
    for (let k = 0; k < rounds; k++)
      for (let i = 0; i < n; i++) {
        let x = 0,
          y = 0,
          w = 0;
        for (let j = 0; j < n; j++) {
          if (j === i) continue;
          const dx = P[i][0] - P[j][0],
            dy = P[i][1] - P[j][1],
            f = d[i][j] / (Math.hypot(dx, dy) || 1e-6),
            g = 1 / Math.max(d[i][j], 0.04); // near neighbours matter more
          x += g * (P[j][0] + dx * f);
          y += g * (P[j][1] + dy * f);
          w += g;
        }
        P[i] = [x / w, y / w];
      }
    return P;
  };
  // Stars that would lie on top of each other are moved just far enough apart to be tapped
  const loosen = P => {
    for (let k = 0; k < 40; k++)
      for (let i = 0; i < n; i++)
        for (let j = 0; j < i; j++) {
          const dx = P[i][0] - P[j][0] || 1e-4,
            dy = P[i][1] - P[j][1] || 1e-4,
            q = Math.hypot(dx, dy),
            m = (0.021 - q) / 2 / q;
          if (m <= 0) continue;
          P[i] = [P[i][0] + dx * m, P[i][1] + dy * m];
          P[j] = [P[j][0] - dx * m, P[j][1] - dy * m];
        }
    const c = [0, 1].map(a => P.reduce((s, p) => s + p[a], 0) / n);
    return P.map(p => [p[0] - c[0], p[1] - c[1]]);
  };
  // 289: of 300 starts tried, the one with the smallest total error at the medium dose level
  const r = rnd(289),
    med = settle(
      far[1],
      SUBSTANCES.map(() => [r() - 0.5, r() - 0.5]),
      260
    ),
    spots = [settle(far[0], med.slice(), 160), med, settle(far[2], med.slice(), 160)].map(loosen); // the same start, so stars travel short ways
  // The nearest ones, by the exact distance
  const near = far.map(d => d.map((row, i) => row.map((v, j) => j).filter(j => j !== i).sort((a, b) => row[a] - row[b] || a - b)));
  // The lines of a constellation: inside each group, the shortest net that joins all of it
  const nets = far.map(d =>
    CATS.flatMap(c => {
      const all = SUBSTANCES.map((s, i) => i).filter(i => SUBSTANCES[i].cat === c.id),
        got = all.slice(0, 1),
        lines = [];
      while (got.length < all.length) {
        let best = null;
        got.forEach(i =>
          all.forEach(j => {
            if (!got.includes(j) && (!best || d[i][j] < d[best[0]][best[1]])) best = [i, j];
          })
        );
        got.push(best[1]);
        lines.push(best);
      }
      return lines;
    })
  );
  const turned = spots.map(P => P.map(p => [p[1], -p[0]])); // lying down, for a wide screen
  return { n, far, spots, turned, near, nets, groups: CATS.map(c => SUBSTANCES.map((s, i) => i).filter(i => SUBSTANCES[i].cat === c.id)) };
})();

// Soft light of one colour, drawn once and reused
const GLOWS = {};
function glow(hex) {
  if (GLOWS[hex]) return GLOWS[hex];
  const c = document.createElement("canvas"),
    x = c.getContext("2d"),
    g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  c.width = c.height = 128;
  [
    [0, 1],
    [0.1, 0.62],
    [0.28, 0.2],
    [0.6, 0.05],
    [1, 0]
  ].forEach(s => g.addColorStop(s[0], fade(hex, s[1])));
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return (GLOWS[hex] = c);
}
const DUST = (function () {
  const r = rnd(5);
  return Array.from({ length: 210 }, (_, i) => [r() * 1.3 - 0.15, r() * 1.3 - 0.15, 0.35 + r() * 0.8, r() * 6.283, 0.15 + (i % 3) * 0.12]);
})();

const Galaxy = React.memo(function Galaxy({ lang, u, wide }) {
  const g = W[lang].g,
    w = W[lang],
    [dose, setDose] = useState("med"),
    [sel, setSel] = useState(-1),
    di = DOSES.indexOf(dose);
  // Where the reader is looking: middle (in units of distance) and zoom; and where the picture is heading
  const cam = useRef(null);
  if (!cam.current)
    cam.current = {
      x: 0, y: 0, k: 1, to: null, v: [0, 0],
      at: (wide ? GALAXY.turned : GALAXY.spots)[1].map(p => p.slice()), from: null, go: 1,
      ink: SUBSTANCES.map(() => 0), dim: SUBSTANCES.map(() => 1), side: SUBSTANCES.map(() => 0), name: CATS.map(() => null)
    };
  const C = cam.current,
    places = wide ? GALAXY.turned : GALAXY.spots,
    unit = s => (wide ? Math.min(s.w / 0.86, s.h / 0.8) : Math.min(s.w / 0.76, s.h / 0.86)),
    names = SUBSTANCES.map(s => short(s, lang)),
    hues = React.useMemo(() => SUBSTANCES.map(s => ({ c: tone(s.color, "dark").c, ink: mix(tone(s.color, "dark").ink, "#ffffff", 0.35) })), []);
  const foot = wide || sel < 0 ? 0 : 150; // the card covers the lower part on a phone

  const paint = (ctx, W_, H_, t, dt) => {
    const U = unit({ w: W_, h: H_ });
    let busy = false;
    // On the way to another place, or gliding after a push
    if (C.to) {
      C.to.t += calm() ? 1 : dt / C.to.s;
      const e = ease(C.to.t),
        z = Math.exp(lerp(Math.log(C.to.k0), Math.log(C.to.k), e));
      C.k = z;
      C.x = lerp(C.to.x0, C.to.x, e);
      C.y = lerp(C.to.y0, C.to.y, e);
      if (C.to.t >= 1) C.to = null;
      else busy = true;
    } else if (Math.hypot(C.v[0], C.v[1]) > 6 && !calm()) {
      C.x -= (C.v[0] * dt) / U / C.k;
      C.y -= (C.v[1] * dt) / U / C.k;
      const slow = Math.exp(-dt * 4.2);
      C.v = [C.v[0] * slow, C.v[1] * slow];
      busy = true;
    }
    const edge = 0.36;
    C.x = clamp(C.x, -edge, edge);
    C.y = clamp(C.y, -edge, edge + 0.12);
    // Stars on their way to where another dose level puts them
    if (C.from) {
      C.go = calm() ? 1 : Math.min(1, C.go + dt / 1.5);
      const e = ease(C.go);
      C.at = places[di].map((p, i) => [lerp(C.from[i][0], p[0], e), lerp(C.from[i][1], p[1], e)]);
      if (C.go >= 1) C.from = null;
      else busy = true;
    }
    const k = U * C.k,
      px = C.at.map(p => [W_ / 2 + (p[0] - C.x) * k, H_ / 2 + (p[1] - C.y) * k]),
      near = sel < 0 ? [] : GALAXY.near[di][sel].slice(0, 3),
      lit = i => sel < 0 || i === sel || near.includes(i);
    SUBSTANCES.forEach((_, i) => {
      const goal = lit(i) ? 1 : 0.3;
      if (Math.abs(C.dim[i] - goal) > 0.01) {
        C.dim[i] = calm() ? goal : lerp(C.dim[i], goal, Math.min(1, dt * 7));
        busy = true;
      }
    });

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0b0814";
    ctx.fillRect(0, 0, W_, H_);
    // Dust at three depths: it moves less than the stars, which gives the picture its depth. It glimmers, never brighter than faint.
    ctx.fillStyle = "#cbc3de";
    DUST.forEach(d => {
      const m = d[4] * C.k * U,
        x = (((d[0] * W_ - C.x * m) % (W_ * 1.1)) + W_ * 1.1) % (W_ * 1.1),
        y = (((d[1] * H_ - C.y * m) % (H_ * 1.1)) + H_ * 1.1) % (H_ * 1.1);
      ctx.globalAlpha = 0.3 + 0.2 * Math.sin(t * 0.7 + d[3]);
      ctx.fillRect(x, y, d[2], d[2]);
    });
    // Clouds: every star lends its colour to the space around it
    ctx.globalCompositeOperation = "lighter";
    px.forEach((p, i) => {
      const r = 0.17 * k * (1 + 0.05 * Math.sin(t * 0.35 + i * 1.7));
      if (p[0] < -r || p[1] < -r || p[0] > W_ + r || p[1] > H_ + r) return;
      ctx.globalAlpha = 0.26 * C.dim[i];
      ctx.drawImage(glow(hues[i].c), p[0] - r, p[1] - r, 2 * r, 2 * r);
    });
    ctx.globalCompositeOperation = "source-over";
    // Constellations
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#cbc3de";
    GALAXY.nets[di].forEach(([a, b]) => {
      const p = px[a],
        q = px[b],
        l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (l < 16) return;
      const o = 7 / l;
      ctx.globalAlpha = (C.from ? Math.abs(1 - 2 * C.go) : 1) * 0.3 * Math.min(C.dim[a], C.dim[b]);
      ctx.beginPath();
      ctx.moveTo(lerp(p[0], q[0], o), lerp(p[1], q[1], o));
      ctx.lineTo(lerp(q[0], p[0], o), lerp(q[1], p[1], o));
      ctx.stroke();
    });
    // Lines to the most alike
    near.forEach(j => {
      const p = px[sel],
        q = px[j];
      ctx.globalAlpha = 0.95;
      ctx.lineWidth = 2;
      ctx.strokeStyle = hues[sel].c;
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.stroke();
    });
    // Stars
    const big = clamp(0.8 + 0.28 * Math.sqrt(C.k), 1, 1.6);
    px.forEach((p, i) => {
      if (p[0] < -40 || p[1] < -40 || p[0] > W_ + 40 || p[1] > H_ + 40) return;
      const r = (i === sel ? 26 : 17) * big;
      ctx.globalAlpha = C.dim[i];
      ctx.drawImage(glow(hues[i].c), p[0] - r, p[1] - r, 2 * r, 2 * r);
      ctx.fillStyle = mix(hues[i].c, "#ffffff", 0.55);
      ctx.beginPath();
      ctx.arc(p[0], p[1], (i === sel ? 4.6 : 3) * big, 0, 6.2832);
      ctx.fill();
      if (i === sel) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p[0], p[1], 11 * big, 0, 6.2832);
        ctx.stroke();
      }
    });

    /* Names. Each finds a free place beside its star; those without one wait until the picture is larger. */
    const boxes = [],
      free = b => b[0] > 2 && b[1] > 2 && b[2] < W_ - 2 && b[3] < H_ - 2 - foot && !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    const fs = wide ? 14 : 12.5,
      gs = wide ? 17 : 14.5;
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    px.forEach(p => boxes.push([p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5]));
    boxes.push(wide ? [0, 0, 170, 66] : [W_ - 152, 0, W_, 62]); // the buttons
    const write = (text, x, y, color, a, font) => {
      ctx.font = font;
      ctx.globalAlpha = a;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "rgba(11,8,20,.85)";
      ctx.strokeText(text, x, y);
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    };
    // Percentages on the lines to the most alike
    if (sel >= 0) {
      ctx.textAlign = "center";
      near.forEach(j => {
        const p = px[sel],
          q = px[j];
        if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 62) return;
        const x = lerp(p[0], q[0], 0.55),
          y = lerp(p[1], q[1], 0.55),
          text = likeness(GALAXY.far[di][sel][j]) + "%";
        ctx.font = "700 " + fs + "px " + FONT;
        const m = ctx.measureText(text).width / 2 + 6;
        boxes.push([x - m, y - 10, x + m, y + 10]);
        ctx.globalAlpha = 1;
        roundRect(ctx, x - m, y - 10, 2 * m, 20, 10);
        ctx.fillStyle = hues[sel].c;
        ctx.fill();
        ctx.fillStyle = tone(SUBSTANCES[sel].color, "dark").on;
        ctx.fillText(text, x, y + 0.5);
      });
    }
    // Names of the groups while the whole galaxy is in view
    const far = clamp((2.5 - C.k) / 0.7, 0, 1) * (sel < 0 ? 1 : 0);
    if (far > 0) {
      ctx.textAlign = "center";
      ctx.font = "italic 600 " + gs + "px " + SERIF;
      GALAXY.groups.forEach((all, c) => {
        const text = CATS[c][lang],
          m = ctx.measureText(text).width / 2 + 3,
          x = all.reduce((s, i) => s + px[i][0], 0) / all.length,
          y = all.reduce((s, i) => s + px[i][1], 0) / all.length;
        let best = null;
        for (let r = 0; r < 5; r++)
          for (let a = 0; a < (r ? 12 : 1); a++) {
            const X = clamp(x + Math.cos(a / 1.91) * r * 22, m + 4, W_ - m - 4),
              Y = clamp(y + Math.sin(a / 1.91) * r * 15, gs, H_ - gs),
              b = [X - m, Y - gs * 0.62, X + m, Y + gs * 0.62],
              cost =
                r * 1.4 +
                boxes.reduce((s, o) => s + Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) * Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])), 0) * 0.1;
            if (!best || cost < best.cost) best = { cost, X, Y, b };
          }
        const o = C.name[c] || (C.name[c] = [best.X, best.Y]),
          s = calm() || !dt ? 1 : Math.min(1, dt * 6);
        if (Math.hypot(best.X - o[0], best.Y - o[1]) > 0.5) busy = true;
        o[0] = lerp(o[0], best.X, s);
        o[1] = lerp(o[1], best.Y, s);
        boxes.push([o[0] - m, o[1] - gs * 0.62, o[0] + m, o[1] + gs * 0.62]);
        write(text, o[0], o[1], "#ffffff", 0.96 * far, "italic 600 " + gs + "px " + SERIF);
      });
    } else C.name = CATS.map(() => null);
    // Names of the stars, the chosen one and its neighbours first
    ctx.font = "600 " + fs + "px " + FONT;
    const order = sel < 0 ? SUBSTANCES.map((_, i) => i) : [sel, ...near].concat(SUBSTANCES.map((_, i) => i).filter(i => !lit(i)));
    order.forEach(i => {
      const p = px[i],
        width = ctx.measureText(names[i]).width,
        a = fs * 0.6,
        o = (i === sel ? 15 : 9) * big;
      const spots = [
        [p[0] + o, p[1] - a, p[0] + o + width, p[1] + a],
        [p[0] - o - width, p[1] - a, p[0] - o, p[1] + a],
        [p[0] - width / 2, p[1] + o, p[0] + width / 2, p[1] + o + 2 * a],
        [p[0] - width / 2, p[1] - o - 2 * a, p[0] + width / 2, p[1] - o]
      ];
      let s = free(spots[C.side[i]]) ? C.side[i] : spots.findIndex(free);
      const show = s >= 0 && (lit(i) || C.k > 2.4);
      if (s >= 0) {
        C.side[i] = s;
        if (show) boxes.push(spots[s]);
      }
      const goal = show ? 1 : 0;
      if (Math.abs(C.ink[i] - goal) > 0.01) {
        C.ink[i] = calm() || !dt ? goal : lerp(C.ink[i], goal, Math.min(1, dt * 9));
        busy = true;
      } else C.ink[i] = goal;
      if (C.ink[i] < 0.03) return;
      const b = spots[C.side[i]];
      ctx.textAlign = "left";
      write(names[i], b[0], (b[1] + b[3]) / 2, i === sel ? "#ffffff" : hues[i].ink, C.ink[i] * Math.max(C.dim[i], 0.55), "600 " + fs + "px " + FONT);
    });
    ctx.globalAlpha = 1;
    return busy;
  };
  const [ref, stage] = useStage("galaxy", paint, true);

  const fly = (x, y, k, s) => {
    C.v = [0, 0];
    C.to = { x0: C.x, y0: C.y, k0: C.k, x, y, k, t: 0, s: s || 0.9 };
    stage.ask();
  };
  const TOP = 9;
  const zoom = (f, x, y) => {
    C.to = null;
    const k = clamp(C.k * f, 1, TOP),
      U = unit(stage),
      dx = (x - stage.w / 2) / U,
      dy = (y - stage.h / 2) / U;
    C.x += dx / C.k - dx / k;
    C.y += dy / C.k - dy / k;
    C.k = k;
    stage.ask();
  };
  // Goes to a star and shows it with its three nearest, above the card
  const pick = i => {
    setSel(i);
    if (i < 0) return;
    const at = places[di],
      set = [i, ...GALAXY.near[di][i].slice(0, 3)].map(j => at[j]),
      lo = [0, 1].map(a => Math.min(...set.map(p => p[a]))),
      hi = [0, 1].map(a => Math.max(...set.map(p => p[a]))),
      card = wide ? 0 : 150,
      side = wide ? 330 : 0,
      U = unit(stage),
      k = clamp(Math.min((stage.w - side - 170) / (hi[0] - lo[0] + 0.01), (stage.h - card - 110) / (hi[1] - lo[1] + 0.01)) / U, 1.4, 5);
    fly((lo[0] + hi[0]) / 2 + side / 2 / U / k, (lo[1] + hi[1]) / 2 + card / 2 / U / k, k);
  };
  useHands(ref, {
    hold: () => ((C.v = [0, 0]), (C.to = null)),
    pan: (dx, dy) => {
      C.x -= dx / unit(stage) / C.k;
      C.y -= dy / unit(stage) / C.k;
      stage.ask();
    },
    fling: (x, y) => {
      C.v = [x, y];
      stage.ask();
    },
    zoom,
    tap: (x, y) => {
      const U = unit(stage) * C.k;
      let best = -1,
        d = 30;
      C.at.forEach((p, i) => {
        const q = Math.hypot(stage.w / 2 + (p[0] - C.x) * U - x, stage.h / 2 + (p[1] - C.y) * U - y);
        if (q < d) {
          d = q;
          best = i;
        }
      });
      pick(best);
    }
  });
  const change = v => {
    C.from = C.at.map(p => p.slice());
    C.go = 0;
    setDose(v);
  };
  useEffect(() => {
    if (sel >= 0) pick(sel); // the neighbours are others at another dose level
  }, [dose]);
  useEffect(() => {
    C.at = places[di].map(p => p.slice()); // the window has become wide or narrow
    C.from = null;
    if (sel >= 0) pick(sel);
    stage.ask();
  }, [wide]);
  STAGES.galaxyPick = pick;
  const s = SUBSTANCES[sel],
    [open, setOpen] = useState(false);
  const extra = s && splitName(s.name[lang])[1];
  return h(
    "section",
    { id: "galaxy", className: "pv-sec", "aria-labelledby": "h-galaxy" },
    h("div", { className: "pv-head" }, h("h2", { className: "h2", id: "h-galaxy" }, g.h), h("p", { className: "read" }, g.p)),
    h(
      "div",
      { className: "pv-sky" },
      h("canvas", { ref, role: "img", "aria-label": g.map }),
      h(
        "div",
        { className: "pv-zoom" },
        h(Tool, { icon: "plus", label: w.zoomIn, onClick: () => fly(C.x, C.y, clamp(C.k * 1.8, 1, TOP), 0.4) }),
        h(Tool, { icon: "less", label: w.zoomOut, onClick: () => fly(C.x, C.y, clamp(C.k / 1.8, 1, TOP), 0.4) }),
        h(Tool, {
          icon: "whole",
          label: w.whole,
          onClick: () => {
            setSel(-1);
            fly(0, 0, 1);
          }
        })
      ),
      h(
        "div",
        { role: "status", className: "pv-card-w" },
        s &&
          h(
            "div",
            { key: s.id, className: "pv-card", style: { "--k": hues[sel].c } },
            h(Dish, { form: s.look.forms[0], ring: hues[sel].c, live: true }),
            h("div", { className: "pv-card-t" }, h("strong", null, short(s, lang)), h("small", null, catLbl(s.cat, lang) + (extra ? ", " + extra : ""))),
            h("button", { type: "button", className: "sq", "aria-label": w.close, onClick: () => setSel(-1) }, h(Icon, { n: "close" })),
            h("p", { className: "pv-card-d" }, s.desc[lang]),
            h("p", { className: "pv-card-n" }, g.near),
            h(
              "div",
              { className: "pv-near" },
              GALAXY.near[di][sel]
                .slice(0, 3)
                .map(j =>
                  h(
                    "button",
                    { key: j, type: "button", onClick: () => pick(j) },
                    h("span", null, names[j]),
                    h("b", null, likeness(GALAXY.far[di][sel][j]) + "%")
                  )
                )
            )
          )
      )
    ),
    h("div", { className: "pv-under" },
      h(Seg, { label: g.dose, value: dose, onChange: change, options: DOSES.map(k => [k, u[k + "Dose"]]) }),
      h("div", { className: "proof" }, h(Icon, { n: "alert" }), h("p", null, h("b", null, g.warnB), " ", g.warn)),
      h("p", { className: "note note-top" }, g.flat),
      h(
        Fold,
        { open, onToggle: () => setOpen(!open), title: g.list },
        CATS.map((c, x) =>
          h(
            "div",
            { key: c.id, className: "pv-list" },
            h("h3", { className: "h3" }, c[lang]),
            h(
              "div",
              { className: "chips" },
              GALAXY.groups[x].map(i =>
                h(
                  "button",
                  {
                    key: i,
                    type: "button",
                    className: "pv-chip",
                    "aria-pressed": i === sel,
                    onClick: () => {
                      pick(i);
                      ref.current.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
                    }
                  },
                  names[i]
                )
              )
            )
          )
        )
      ),
      h(Later, { u: w, text: g.place })
    )
  );
});
