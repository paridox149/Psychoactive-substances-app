/* ===== The new look: colours, lettering that fits its width, the start page and the poster of a substance =====
   Colour means two things only: which substance (its own colour, on plates, posters and charts) and how dangerous (red, orange, yellow,
   green). The app itself is black and white. */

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
  // Every colour of the page of one substance. Without a colour: black, white and greys, for the pages that belong to none.
  set(color, theme) {
    const [L, C, H] = color ? this.lch(color) : [0, 0, 0],
      k = Math.min(1, C / 0.11),
      at = (l, c) => this.hex(l, c * k, H),
      dark = theme === "dark";
    const steps = dark
      ? color
        ? { page: [0.178, 0.036], well: [0.13, 0.026], s1: [0.226, 0.045], s2: [0.262, 0.05], hov: [0.275, 0.044], s3: [0.31, 0.048], line: [0.3, 0.04], "line-2": [0.43, 0.05], "line-3": [0.6, 0.055], t1: [0.98, 0.008], t2: [0.87, 0.022], t3: [0.76, 0.034] }
        : { page: [0, 0], well: [0.13, 0], s1: [0.185, 0], s2: [0.235, 0], hov: [0.26, 0], s3: [0.3, 0], line: [0.285, 0], "line-2": [0.42, 0], "line-3": [0.6, 0], t1: [1, 0], t2: [0.86, 0], t3: [0.74, 0] }
      : color
        ? { page: [0.978, 0.013], well: [0.9, 0.034], s1: [0.945, 0.024], s2: [0.922, 0.03], hov: [0.905, 0.034], s3: [0.885, 0.04], line: [0.86, 0.04], "line-2": [0.72, 0.05], "line-3": [0.56, 0.055], t1: [0.2, 0.03], t2: [0.35, 0.036], t3: [0.44, 0.038] }
        : { page: [1, 0], well: [0.92, 0], s1: [0.955, 0], s2: [0.93, 0], hov: [0.915, 0], s3: [0.89, 0], line: [0.87, 0], "line-2": [0.72, 0], "line-3": [0.56, 0], t1: [0, 0], t2: [0.34, 0], t3: [0.44, 0] };
    const v = {};
    for (const n in steps) v[n] = at(steps[n][0], steps[n][1]);
    Object.assign(v, { "line-t": v.line, "line-b": v.line, grid: v.line });
    if (!color) return Object.assign(v, { field: v.page, "on-field": v.t1, acc: v.t1, "acc-on": v.page });
    // The poster: a full field of the substance's colour with the curve of its effect in front of it
    const f = DESIGN.field(color, theme);
    return Object.assign(v, f, { acc: dark ? v.t1 : v.t1, "acc-on": v.page });
  },
  field(color, theme) {
    const [L, C, H] = this.lch(color),
      dark = theme === "dark",
      gold = Math.max(0, Math.cos(H - 1.5)), // yellow turns to mud when it gets dark, so it stays lighter and gets more colour
      field = dark ? this.hex(Math.min(0.5, Math.max(0.45, L - 0.24)) + 0.045 * gold, Math.min(C * (1.05 + 0.3 * gold), 0.17), H) : this.hex(Math.min(0.84, Math.max(0.63, L)), Math.min(C * 1.05, 0.17), H),
      wave = dark ? this.hex(Math.min(0.86, Math.max(0.76, L + 0.04)), Math.min(C * 1.05, 0.17), H) : this.hex(0.36, Math.min(C, 0.13), H);
    return {
      field,
      wave,
      "wave-1": mix(field, wave, 0.3),
      "wave-2": mix(field, wave, 0.6),
      "on-field": dark ? "#ffffff" : "#000000",
      "on-wave": dark ? "#000000" : "#ffffff"
    };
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
    if (m && !paper) m.content = v.field;
  }
};
// Marks and words in a substance's colour are made readable against the surfaces of this look (js/drawings.js measures against its own)
Object.assign(SURFACE, { dark: "#262626", light: "#e9e9e9" });
tone = function (hex, theme) {
  const bg = SURFACE[theme],
    c = inkOn(hex, bg, 3.4);
  return { hex, c, ink: inkOn(hex, bg, 5.2), on: contrast(c, "#000000") >= contrast(c, "#ffffff") ? "#000000" : "#ffffff" };
};

/* ----- Lettering that fills its line. Archivo has a width axis: long names are set narrow, short ones wide, all at poster size. ----- */
const FIT = {
  seen: {},
  // Widths of a text at the narrowest, normal and widest setting, in units of its size. Between them the change is even.
  of(t) {
    if (this.seen[t]) return this.seen[t];
    const box = document.body.appendChild(document.createElement("div")),
      span = box.appendChild(document.createElement("span"));
    box.className = "fit-probe";
    span.textContent = t;
    this.seen[t] = [62, 100, 125].map(w => {
      span.style.fontStretch = w + "%";
      return span.getBoundingClientRect().width / 200;
    });
    box.remove();
    return this.seen[t];
  },
  // The stretch at which t is w wide (in units of its size)
  stretch(t, w) {
    const [a, b, c] = this.of(t);
    return Math.max(62, Math.min(125, w < b ? 62 + ((w - a) / (b - a)) * 38 : 100 + ((w - b) / (c - b)) * 25));
  }
};
if (document.fonts && document.fonts.load) FIT.ready = document.fonts.load('800 100px "Archivo"', "Aá").then(() => (FIT.seen = {}), () => {});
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

/* ----- The curve of the effect at the three doses, as the horizon of the poster. The numbers are those of the chart further down. ----- */
const RIDGE_N = 120;
const Ridge = React.memo(function Ridge({ sub, lang, u, onTime }) {
  const rows = sub.timeline.map(r => [toMin(r.t, sub.timeUnit), r.low, r.med, r.high]),
    end = rows[rows.length - 1][0],
    path = k => {
      const f = curveThrough(rows.map(r => [r[0], r[k]]));
      let d = "M0 100";
      for (let i = 0; i <= RIDGE_N; i++) d += "L" + ((i / RIDGE_N) * 400).toFixed(1) + " " + (100 - Math.max(0, Math.min(100, f((end * i) / RIDGE_N))) * 0.96).toFixed(1);
      return d + "L400 101L0 101Z";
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
        [3, 2, 1].map(k => h("path", { key: k, className: "ridge-" + k, d: path(k) }))
      )
    ),
    h("div", { className: "ridge-x", "aria-hidden": true }, h("i", null, "0"), h("i", null, clock(end, lang)))
  );
});

/* ----- The poster of a substance ----- */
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
    long = !wide && times.some(t => t[1].length > 15);
  if (wide) times.push([u.dep, DEP[lang][sub.meta.dep], h(Steps, { v: sub.meta.dep, color: "currentColor", label: sub.meta.dep + "/5" })]);
  return h(
    Frag,
    null,
    h("div", { className: "field", "aria-hidden": true }),
    h(
      "div",
      { className: "poster-t" },
      h(
        "button",
        { type: "button", className: "pill", "aria-label": cat + ". " + u.browse, title: u.browse, onClick: () => onBrowse(sub.cat) },
        cat,
        h(Icon, { n: "right" })
      ),
      !wide &&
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
      h("h1", { className: "hero-name" + (/[gjpqy]/.test(main) ? " has-low" : ""), key: sub.id + lang }, h(Fit, { lines: [main], ideal: wide ? 0.18 : 0.235, cap: wide ? 0.23 : 0.36, tall: wide ? 0.22 : 0.26 })),
      extra && h("p", { className: "hero-sub" }, extra)
    ),
    h(Ridge, { sub, lang, u, onTime }),
    h("dl", { className: "times" + (long ? " times-long" : "") }, times.map((t, i) => h("div", { key: i }, h("dt", null, t[0]), h("dd", null, t[1], t[2])))),
    h(
      "div",
      { className: "poster-b" },
      h(Clamp, { text: sub.desc[lang], u }),
      !wide && h(
        "dl",
        { className: "dep" },
        h("dt", null, u.dep),
        h("dd", { style: { color: depTone(sub) } }, DEP[lang][sub.meta.dep]),
        h("dd", { className: "dep-s" }, h(Steps, { v: sub.meta.dep, color: depTone(sub), label: sub.meta.dep + "/5" }))
      ),
      h(
        "div",
        { className: "acts" },
        act("save", saved ? u.saved : u.save, onSave, saved ? { "data-on": "" } : null),
        act("compare", u.compare, onCompare),
        act("mix", u.mixTab, onMix)
      )
    )
  );
});

/* ----- The start page: a wall of plates, one for each substance ----- */
const Plate = React.memo(function Plate({ s, lang, theme, saved, onPick }) {
  const name = short(s, lang),
    long = Math.max.apply(null, name.split(/[\s-]/).map(w => w.length));
  return h(
    "li",
    null,
    h(
      "button",
      { type: "button", className: "plate", "data-id": s.id, style: { "--plate": DESIGN.plate(s.color, theme), "--w": long > 14 ? "64%" : long > 11 ? "80%" : null }, onClick: e => onPick(s.id, e.currentTarget) },
      h(Dish, { form: s.look.forms[0] }),
      h("span", { className: "plate-n" }, name),
      saved && h(Icon, { n: "save" })
    )
  );
});
const WALL = { cat: "all", query: "" }; // stays while the page is open, never stored
function Wall({ u, lang, theme, wide, saved, open, help }) {
  const [f, setF] = useState(WALL),
    q = f.query.trim(),
    list = filterSort(f.query, f.cat, lang, "default", saved),
    pick = useFn((id, el) => open(id, { el })),
    plate = s => h(Plate, { key: s.id, s, lang, theme, saved: saved.indexOf(s.id) >= 0, onPick: pick }),
    change = p => {
      Object.assign(WALL, p);
      setF(Object.assign({}, WALL));
    };
  useEffect(() => {
    if (f.cat === "saved" && !saved.length) change({ cat: "all" });
  }, [saved.length]);
  const title = u.title.split(" "),
    half = lang === "pt" ? 3 : 1,
    lines = wide ? [u.title] : [title.slice(0, half).join(" "), title.slice(half).join(" ")];
  return h(
    "div",
    { className: "wall" },
    h(
      "header",
      { className: "wall-h" },
      h("h1", { className: "wall-t" }, h(Fit, { lines, ideal: wide ? 0.08 : 0.2, cap: 0.3, tall: 0.17 }))
    ),
    h(
      "form",
      {
        className: "find-q",
        role: "search",
        onSubmit: e => {
          e.preventDefault();
          if (q && list[0]) open(list[0].id, {});
        }
      },
      h(Icon, { n: "search" }),
      h("input", {
        type: "search",
        value: f.query,
        placeholder: u.search,
        "aria-label": u.search,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: false,
        enterKeyHint: "go",
        onChange: e => change({ query: e.target.value, cat: e.target.value ? "all" : f.cat })
      }),
      f.query && h("button", { type: "button", className: "find-x", "aria-label": u.clear, onClick: () => change({ query: "" }) }, h(Icon, { n: "close" }))
    ),
    h(Cats, { u, lang, value: f.cat, saved, onChange: v => change({ cat: v, query: "" }) }),
    h("p", { className: "vh", role: "status" }, q ? (list.length ? put1(list.length === 1 ? u.found1 : u.found, list.length) : u.noResults + " “" + q + "”") : ""),
    list.length === 0
      ? h(
          "div",
          { className: "none" },
          h("p", null, h("b", null, u.noResults + " “" + q + "”.")),
          h("p", { className: "note" }, u.noResultsHint),
          h("button", { type: "button", className: "btn-t", onClick: () => change({ query: "", cat: "all" }) }, u.clearF)
        )
      : h(
          "div",
          { className: "plates" },
          q || f.cat !== "all"
            ? h("ul", null, list.map(plate))
            : CATS.map(c => {
                const m = list.filter(s => s.cat === c.id);
                return h(
                  "section",
                  { key: c.id, "aria-label": c[lang] },
                  h("h2", null, h("button", { type: "button", className: "plate plate-h", onClick: () => change({ cat: c.id }) }, h("span", null, c[lang]), h("small", null, m.length))),
                  h("ul", null, m.map(plate))
                );
              })
        )
  );
}
