/* ===== The new look: light, photographs of the 50 substances, lettering, the start page and the opening of a substance =====
   Every substance has a light of its own, in its own colour: behind its picture, on its bars and in its curve. Risk keeps the four colours
   of the guide. Nothing here changes a text, a dose, a rating or a source. */

/* ----- Colours. Worked out in OKLCH, where equal steps look equal, so all 50 substances get the same contrast. ----- */
const DESIGN = {
  lch(hex) {
    const [r, g, b] = rgbOf(hex).map(v => ((v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))),
      l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
      m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
      s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b),
      A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
  },
  // The same hue with less colour when the screen cannot show it
  hex(L, C, H) {
    for (; ; C *= 0.94) {
      const A = C * Math.cos(H),
        B = C * Math.sin(H),
        l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3),
        m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3),
        s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3),
        c = [
          4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
          -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
          -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
        ];
      if (C < 0.002 || c.every(v => v > -0.0005 && v < 1.0005))
        return hexOf(c.map(v => ((v = Math.max(0, Math.min(1, v))) <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055) * 255));
    }
  },
  // Every colour of the page of one substance. Without a colour: night and cool greys, for the pages that belong to none.
  set(color, theme) {
    const [L, C, H] = color ? this.lch(color) : [0.8, 0.012, 4.9],
      k = color ? Math.min(1, C / 0.1) : 0.3,
      at = (l, c) => this.hex(l, c * k, H),
      dark = theme === "dark",
      turn = d => this.hex(dark ? 0.6 : 0.82, Math.min(0.15, C * 1.1) * (dark ? 1 : 0.62), H + d);
    const steps = dark
      ? { page: [0.135, 0.022], well: [0.105, 0.018], s1: [0.19, 0.027], s2: [0.225, 0.031], hov: [0.255, 0.035], s3: [0.285, 0.037], line: [0.29, 0.033], "line-2": [0.35, 0.038], "line-3": [0.6, 0.05], t1: [0.985, 0.005], t2: [0.86, 0.018], t3: [0.745, 0.028] }
      : { page: [0.965, 0.011], well: [0.905, 0.02], s1: [0.995, 0.003], s2: [0.975, 0.008], hov: [0.94, 0.016], s3: [0.93, 0.018], line: [0.9, 0.018], "line-2": [0.85, 0.022], "line-3": [0.58, 0.05], t1: [0.21, 0.03], t2: [0.36, 0.034], t3: [0.45, 0.036] };
    const v = {};
    for (const n in steps) v[n] = at(steps[n][0], steps[n][1]);
    Object.assign(v, { "line-t": v.line, "line-b": v.line, grid: v.line });
    if (!color) return Object.assign(v, { acc: v.t1, "acc-on": v.page });
    const g = this.hex(dark ? Math.min(0.72, Math.max(0.56, L - 0.08)) : Math.min(0.87, Math.max(0.76, L)), Math.min(C * 1.15, dark ? 0.19 : 0.13), H),
      acc = dark ? this.hex(Math.max(0.82, Math.min(0.88, L + 0.06)), Math.min(C * 1.05, 0.15), H) : this.hex(0.42, Math.min(C * 1.1, 0.14), H);
    return Object.assign(v, { glow: g, "glow-a": turn(0.75), "glow-b": turn(-0.7), acc, "acc-on": dark ? this.hex(0.16, 0.03 * k, H) : "#ffffff" });
  },
  plates: {},
  // The colour of a plate: the substance's own, a little deeper at night
  plate(color, theme) {
    const k = color + theme;
    if (!this.plates[k]) {
      const [L, C, H] = this.lch(color);
      let l = Math.min(0.68, L - 0.06),
        c = color;
      if (theme === "dark") do c = this.hex(l, Math.min(C * 1.06, 0.19), H);
      while (contrast(c, "#000000") < 5 && (l += 0.01)); // the name on it is black
      this.plates[k] = c;
    }
    return this.plates[k];
  },
  // The light on a card, and the dark it falls into
  lit: {},
  lights(color, theme) {
    const k = color + theme;
    if (!this.lit[k]) {
      const [L, C, H] = this.lch(color);
      this.lit[k] = theme === "dark" ? [this.hex(Math.min(0.62, Math.max(0.5, L - 0.16)), Math.min(C * 1.2, 0.18), H), this.hex(0.17, Math.min(C * 0.42, 0.045), H)] : [this.hex(Math.min(0.88, Math.max(0.8, L + 0.02)), Math.min(C * 1.05, 0.12), H), this.hex(0.955, Math.min(C * 0.2, 0.022), H)];
    }
    return this.lit[k];
  },
  now: "",
  used: [],
  paint(sub, theme, ex) {
    const paper = PAPER.on,
      k = paper ? "paper" : theme + (ex ? sub.id : "");
    if (this.now === k) return;
    this.now = k;
    const s = document.documentElement.style,
      v = paper ? {} : this.set(ex ? sub.color : null, theme);
    this.used.forEach(n => n in v || s.removeProperty("--" + n));
    this.used = Object.keys(v);
    this.used.forEach(n => s.setProperty("--" + n, v[n]));
    const m = document.querySelector('meta[name="theme-color"]');
    if (m && !paper) m.content = v.page;
  }
};
// Marks and words in a substance's colour are made readable against the surfaces of this look (js/drawings.js measures against its own)
Object.assign(SURFACE, { dark: "#2b2b31", light: "#f1f1f4" });
tone = function (hex, theme) {
  const bg = SURFACE[theme],
    c = inkOn(hex, bg, 3.6);
  return { hex, c, ink: inkOn(hex, bg, 5.35), on: contrast(c, "#000000") >= contrast(c, "#ffffff") ? "#000000" : "#ffffff" };
};

/* ----- Photographs. img/<id>-<number of the form>.webp, and the same name with "s" for small places. A form without one keeps its drawing. ----- */
const PICS = new Map();
SUBSTANCES.forEach(s => s.look.forms.forEach((f, i) => PICTURES[s.id] > i && PICS.set(f, "img/" + s.id + "-" + i)));
const DRAWN = Dish;
Dish = function ({ form, ring, small, live }) {
  const pic = PICS.get(form);
  if (!pic) return DRAWN({ form, ring, small, live });
  return h(
    "span",
    { className: "dish has-pic" + (small ? " dish-s" : ""), style: ring ? { "--ring": ring } : null },
    h("img", { className: "specimen", src: pic + (small ? "s" : "") + ".webp", alt: "", decoding: live ? "sync" : "async", loading: live ? "eager" : "lazy", draggable: false })
  );
};

/* ----- Lettering that fits its line. Mona Sans has a width axis: long names are set narrow, short ones wide. ----- */
const FIT = {
  seen: {},
  // Widths of a text at the narrowest, normal and widest setting, in units of its size. Between them the change is even.
  of(t) {
    if (this.seen[t]) return this.seen[t];
    const box = document.body.appendChild(document.createElement("div")),
      span = box.appendChild(document.createElement("span"));
    box.className = "fit-probe";
    span.textContent = t;
    this.seen[t] = [75, 100, 125].map(w => {
      span.style.fontStretch = w + "%";
      return span.getBoundingClientRect().width / 200;
    });
    box.remove();
    return this.seen[t];
  },
  // The stretch at which t is w wide (in units of its size)
  stretch(t, w) {
    const [a, b, c] = this.of(t);
    return Math.max(75, Math.min(125, w < b ? 75 + ((w - a) / (b - a)) * 25 : 100 + ((w - b) / (c - b)) * 25));
  }
};
if (document.fonts && document.fonts.load) FIT.ready = document.fonts.load('660 100px "Mona Sans"', "Aá").then(() => (FIT.seen = {}), () => {});
// ideal: the size wanted, cap: the largest allowed, both as a share of the width; tall: the largest allowed as a share of the screen's height
function Fit({ lines, ideal, cap, tall }) {
  const [ref, W] = useWidth(),
    [, again] = useState(0);
  useEffect(() => {
    let on = true;
    if (FIT.ready) FIT.ready.then(() => on && again(1));
    return () => {
      on = false;
    };
  }, []);
  let size = 0;
  if (W) {
    const m = lines.map(t => FIT.of(t)),
      most = Math.min.apply(null, m.map(x => W / x[0])),
      least = Math.max.apply(null, m.map(x => W / x[2]));
    size = Math.floor(Math.min(most, cap * W, tall * window.innerHeight, Math.max(ideal * W, least)) * 99) / 100;
  }
  return h(
    "span",
    { ref, className: "fit" },
    lines.map((t, i) =>
      h(Frag, { key: i }, i > 0 && " ", h("span", { style: size ? { fontSize: size + "px", "--fit": FIT.stretch(t, (W * 0.995) / size).toFixed(1) + "%" } : { visibility: "hidden" } }, t))
    )
  );
}

/* ----- Bars ----- */
// On the start page the title stands in the page itself, so the bar says what the guide is
function Brand({ u, home, go }) {
  return home ? h("p", { className: "brand brand-s" }, u.sub) : h("button", { type: "button", className: "brand", onClick: go }, u.title);
}
function HomeButton({ u, go }) {
  return h(
    "button",
    { type: "button", className: "tool tool-home", "aria-label": u.all, title: u.all, onClick: go },
    h("svg", { className: "ico", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, focusable: "false" }, h("path", { d: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" }))
  );
}

/* ----- The curve of the effect at the three doses, drawn as light. The numbers are those of the chart further down. ----- */
const RIDGE_N = 120;
const Ridge = React.memo(function Ridge({ sub, lang, u, onTime }) {
  const rows = sub.timeline.map(r => [toMin(r.t, sub.timeUnit), r.low, r.med, r.high]),
    end = rows[rows.length - 1][0],
    path = k => {
      const f = curveThrough(rows.map(r => [r[0], r[k]]));
      let d = "";
      for (let i = 0; i <= RIDGE_N; i++) d += (i ? "L" : "M") + ((i / RIDGE_N) * 400).toFixed(1) + " " + (98 - Math.max(0, Math.min(100, f((end * i) / RIDGE_N))) * 0.92).toFixed(1);
      return d;
    };
  return h(
    Frag,
    null,
    h(
      "button",
      { type: "button", className: "ridge", "aria-label": u.tl, title: u.tl, onClick: onTime },
      h(
        "svg",
        { key: sub.id, viewBox: "0 0 400 100", preserveAspectRatio: "none", "aria-hidden": true, focusable: "false" },
        h(
          "defs",
          null,
          h("linearGradient", { id: "ridge-f", x1: 0, y1: 0, x2: 0, y2: 1 }, h("stop", { offset: 0, stopColor: "var(--acc)", stopOpacity: 0.34 }), h("stop", { offset: 1, stopColor: "var(--acc)", stopOpacity: 0 }))
        ),
        [3, 2, 1].map(k => h("g", { key: k, className: "ridge-" + k }, h("path", { className: "ridge-a", d: path(k) + "L400 100L0 100Z" }), h("path", { className: "ridge-l", d: path(k) })))
      )
    ),
    h("div", { className: "ridge-x", "aria-hidden": true }, h("i", null, "0"), h("i", null, clock(end, lang)))
  );
});

/* ----- The opening of a substance: its picture in its own light, the name, the curve with the times, the essentials ----- */
Hero = React.memo(function Hero({ sub, lang, u, saved, onSave, onCompare, onMix, onBrowse, onZoom, onSet, onTime, theme, wide }) {
  const [main, extra] = splitName(sub.name[lang]),
    cat = catLbl(sub.cat, lang),
    act = (icon, label, fn, x) =>
      h("button", Object.assign({ type: "button", className: "act act-" + icon, onClick: fn }, x), h(Icon, { n: icon }), h("span", null, label)),
    times = [
      [u.onset, sub.meta.onset[lang]],
      [u.peak, sub.meta.peak[lang]],
      [u.dur, sub.meta.duration[lang]]
    ],
    long = !wide && times.some(t => t[1].length > 13),
    [ready, again] = useState(0); // the description is measured once more when the lettering has arrived: before that it can seem too long
  useEffect(() => {
    let on = true;
    if (document.fonts) document.fonts.ready.then(() => on && again(1));
    return () => {
      on = false;
    };
  }, []);
  return h(
    Frag,
    null,
    h("div", { className: "field", "aria-hidden": true }),
    !wide &&
      h(
        "div",
        { className: "poster-t" },
        h(
          "button",
          { type: "button", className: "tool tool-set", "aria-label": u.setT, title: u.setT, onClick: onSet },
          h("span", { className: "aa", "aria-hidden": true }, "A", h("small", null, "A"))
        )
      ),
    h(
      "button",
      { type: "button", className: "hero-d", "aria-label": u.enlarge + ": " + sub.look.forms[0][lang], onClick: () => onZoom(0) },
      h(Dish, { key: sub.id, form: sub.look.forms[0], live: true })
    ),
    h(
      "div",
      { className: "poster-n" },
      h(
        "button",
        { type: "button", className: "pill", "aria-label": cat + ". " + u.browse, title: u.browse, onClick: () => onBrowse(sub.cat) },
        cat,
        h(Icon, { n: "right" })
      ),
      h("h1", { className: "hero-name", key: sub.id + lang }, h(Fit, { lines: [main], ideal: wide ? 0.13 : 0.165, cap: wide ? 0.17 : 0.2, tall: wide ? 0.16 : 0.17 })),
      extra && h("p", { className: "hero-sub" }, extra)
    ),
    h(
      "div",
      { className: "poster-b" },
      h(Clamp, { key: ready, text: sub.desc[lang], u }),
      h(
        "div",
        { className: "acts" },
        act("save", saved ? u.saved : u.save, onSave, saved ? { "data-on": "" } : null),
        act("compare", u.compare, onCompare),
        act("mix", u.mixTab, onMix)
      )
    ),
    h(
      "div",
      { className: "pane vital" },
      h(Ridge, { sub, lang, u, onTime }),
      h("dl", { className: "times" + (long ? " times-long" : "") }, times.map((t, i) => h("div", { key: i }, h("dt", null, t[0]), h("dd", null, t[1])))),
      h(
        "dl",
        { className: "dep" },
        h("dt", null, u.dep),
        h("dd", { style: { color: depTone(sub) } }, DEP[lang][sub.meta.dep]),
        h("dd", { className: "dep-s" }, h(Steps, { v: sub.meta.dep, color: depTone(sub), label: sub.meta.dep + "/5" }))
      )
    )
  );
});

/* ----- The start page: a stage, then a shelf of cards for each category ----- */
const STAGE = ["sanpedro", "lsd", "muscimol", "vyvanse", "mescaline"];
const Plate = React.memo(function Plate({ s, lang, theme, saved, onPick }) {
  const name = short(s, lang),
    long = Math.max.apply(null, name.split(/[\s-]/).map(w => w.length)),
    v = DESIGN.lights(s.color, theme);
  return h(
    "li",
    null,
    h(
      "button",
      { type: "button", className: "plate", "data-id": s.id, style: { "--plate": v[0], "--deep": v[1], "--w": long > 14 ? "75%" : long > 11 ? "88%" : null, "--l": (long * (long > 14 ? 0.41 : long > 11 ? 0.475 : 0.62)).toFixed(1) }, onClick: e => onPick(s.id, e.currentTarget) },
      h(Dish, { form: s.look.forms[0] }),
      h("span", { className: "plate-n" }, name),
      saved && h(Icon, { n: "save" })
    )
  );
});
const WALL = { cat: "all", query: "", sort: "default" }; // stays while the page is open, never stored
function Wall({ u, lang, theme, wide, saved, sel, open, act }) {
  const [f, setF] = useState(WALL),
    asking = !!f.query.trim(),
    list = asking ? [] : filterSort("", f.cat, lang, "default", saved),
    pick = useFn((id, el) => open(id, { el })),
    plate = s => h(Plate, { key: s.id, s, lang, theme, saved: saved.indexOf(s.id) >= 0, onPick: pick }),
    change = useFn(p => {
      Object.assign(WALL, p);
      setF(Object.assign({}, WALL));
    });
  useEffect(() => {
    if (f.cat === "saved" && !saved.length) change({ cat: "all" });
  }, [saved.length]);
  // The search is the guide's own Finder. Its list of results takes the place of the plates while something is typed.
  return h(
    "div",
    { className: "wall" + (asking ? " is-asking" : "") },
    h(
      "header",
      { className: "wall-h" },
      h(
        "div",
        { className: "stage", "aria-hidden": true, style: Object.fromEntries(STAGE.map((id, i) => ["--p" + i, DESIGN.lights(byId(id).color, theme)[0]])) },
        STAGE.map((id, i) => h("i", { key: id, className: "stage-" + i }, h("img", { src: "img/" + id + "-0.webp", alt: "", draggable: false })))
      ),
      h("h1", { className: "wall-t" }, u.title),
      h("p", { className: "wall-s" }, u.sub)
    ),
    h(Finder, { u, lang, theme, f, setF: change, sel: [sel], saved, act, onPick: pick }),
    !asking &&
      h(
        "div",
        { className: "plates" },
        f.cat !== "all"
          ? h("ul", { className: "cards" }, list.map(plate))
          : CATS.map(c => {
              const m = list.filter(s => s.cat === c.id);
              return h(
                "section",
                { key: c.id, className: "shelf", "aria-label": c[lang] },
                h("h2", null, h("button", { type: "button", className: "shelf-b", onClick: () => change({ cat: c.id }) }, h("span", null, c[lang]), h("small", null, m.length), h(Icon, { n: "right" }))),
                h("ul", { className: "cards" }, m.map(plate))
              );
            })
      )
  );
}
