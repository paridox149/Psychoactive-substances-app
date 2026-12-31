/* ===== Compare ===== */
// Substance B keeps its own colour unless it is too close to A's to tell apart; then it takes a clear stand-in.
function oklab(hex) {
  const c = rgbOf(hex).map(v => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }),
    l = Math.cbrt(0.4122 * c[0] + 0.5363 * c[1] + 0.0815 * c[2]),
    m = Math.cbrt(0.2119 * c[0] + 0.6807 * c[1] + 0.1074 * c[2]),
    s = Math.cbrt(0.0883 * c[0] + 0.2817 * c[1] + 0.63 * c[2]);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
}
function apart(a, b) {
  const x = oklab(a),
    y = oklab(b);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
function duoTones(A, B, theme) {
  const a = tone(A.color, theme),
    b = tone(B.color, theme);
  if (apart(a.c, b.c) >= 0.16) return [a, b];
  const alt = ["#4fc3d9", "#f0a050", "#a98cf5"].map(x => tone(x, theme)).sort((x, y) => apart(y.c, a.c) - apart(x.c, a.c))[0];
  return [a, alt];
}
const CompareView = React.memo(function CompareView({ lang, theme, u, roomy, rem, a, b, ask, swap, share, turns, dose, setDose }) {
  const A = byId(a),
    B = byId(b),
    di = DOSES.indexOf(dose),
    [ta, tb] = duoTones(A, B, theme),
    nA = short(A, lang),
    nB = short(B, lang);
  const amount = d => (d.name ? d.name[lang] + ": " : "") + rangeText(d.range, lang);
  const rel = METRICS.map(m => ({ m, a: mv(A.doses[di], m.id), b: mv(B.doses[di], m.id) })).filter(x => Math.max(x.a, x.b) > 0);
  const sim = rel.length ? Math.round(100 - (rel.reduce((s, x) => s + Math.abs(x.a - x.b), 0) / (rel.length * 5)) * 100) : 100;
  const top = rel
    .filter(x => x.a !== x.b)
    .sort((x, y) => Math.abs(y.a - y.b) - Math.abs(x.a - x.b))
    .slice(0, 7);
  const pts = s => s.timeline.map(r => [toMin(r.t, s.timeUnit), r[dose]]),
    end = p => {
      let l = 0;
      p.forEach((q, i) => {
        if (q[1] > 0) l = i;
      });
      return p[Math.min(l + 1, p.length - 1)][0];
    },
    pa = pts(A),
    pb = pts(B),
    max = Math.max(end(pa), end(pb));
  const key = (t, k) => h("i", { className: "key" + (k ? " key-b" : ""), style: { "--k": t.c } });
  const who = (lab, s, side, t) =>
    h(
      "button",
      {
        type: "button",
        className: "who",
        style: {
          "--k": t.c,
          "--len": Math.max.apply(
            null,
            short(s, lang)
              .split(/[\s-]/)
              .map(w => w.length)
          )
        },
        "aria-haspopup": "dialog",
        onClick: () => ask(side)
      },
      h(Dish, { key: s.id, form: s.look.forms[0], live: true }),
      h(
        "span",
        null,
        h("small", null, lab),
        h("strong", null, short(s, lang)),
        splitName(s.name[lang])[1] && h("i", null, splitName(s.name[lang])[1]),
        h("em", null, u.change, h(Icon, { n: "down" }))
      )
    );
  const [mark, stuck] = useStuck();
  const seen = new Set(),
    t = x => marked(x, lang, seen);
  const facts = FACT_KEYS.map(k => [u[k[0]], A.meta[k[1]][lang], B.meta[k[1]][lang]]).concat([
    [u.dep, DEP[lang][A.meta.dep], DEP[lang][B.meta.dep]]
  ]);
  return h(
    Frag,
    null,
    h("h1", { className: "vh" }, u.compare),
    h(
      "div",
      { className: "duo" },
      who(u.subA, A, "a", ta),
      h(
        "button",
        { type: "button", className: "swap-b", "aria-label": u.swap, title: u.swap, style: { "--turns": turns }, onClick: swap },
        h(Icon, { n: "swap" })
      ),
      who(u.subB, B, "b", tb)
    ),
    h(
      "div",
      { className: "links links-c" },
      h("button", { type: "button", className: "btn-t share", onClick: share }, h(Icon, { n: "share" }), u.share)
    ),
    h("i", { ref: mark, "aria-hidden": true, style: { display: "block" } }),
    h(
      "div",
      { className: "cmp-bar" + (stuck ? " is-stuck" : "") },
      h(Seg, { label: u.doseL, value: dose, onChange: setDose, options: DOSES.map(k => [k, u[k + "Dose"]]) })
    ),
    h(
      "div",
      { className: "cmp-top" },
      h(
        "div",
        { className: "pair gap-top" },
        h(
          "div",
          { className: "card" },
          h("h2", { className: "h3" }, u.sim),
          h("p", { className: "sim-v" }, h(Count, { n: sim, unit: "%" })),
          h("div", { className: "sim-b" }, h("i", { style: { width: sim + "%" } })),
          h("p", { className: "note" }, u.simSub)
        ),
        h(
          "div",
          { className: "card" },
          h("h2", { className: "h3" }, u.doseR),
          h(
            "table",
            { className: "vs" },
            h(
              "thead",
              null,
              h(
                "tr",
                null,
                h("th", { scope: "col" }, h("span", { className: "dotn" }, key(ta), nA)),
                h("th", { scope: "col" }, h("span", { className: "dotn" }, key(tb, 1), nB))
              )
            ),
            DOSES.map((k, i) =>
              h(
                "tbody",
                { key: k, className: k === dose ? "is-on" : "" },
                h("tr", null, h("th", { colSpan: 2, scope: "rowgroup", className: "vs-l" }, u[k + "Dose"])),
                h("tr", null, h("td", null, amount(A.doses[i])), h("td", null, amount(B.doses[i])))
              )
            )
          ),
          h(
            "p",
            { className: "note note-top" },
            u.unit + ": " + nA + ", " + A.unit[lang] + (A.unit[lang] !== B.unit[lang] ? "; " + nB + ", " + B.unit[lang] : "")
          )
        )
      ),
      h(
        "div",
        { className: "card gap-top" },
        h(
          "div",
          { className: "row-h" },
          h("h2", { className: "h3" }, u.diffT),
          h("div", { className: "lgd lgd-0" }, h("span", null, key(ta), nA), h("span", null, key(tb, 1), nB))
        ),
        top.length === 0
          ? h("p", { className: "note" }, u.diffNone)
          : h(
              "ul",
              { className: "gap" },
              top.map(x =>
                h(
                  "li",
                  { key: x.m.id },
                  h("div", { className: "gap-h" }, x.m[lang], h("em", null, (x.a > x.b ? nA : nB) + " +" + Math.abs(x.a - x.b))),
                  h(
                    "div",
                    { className: "gap-r", role: "img", "aria-label": nA + " " + x.a + "/5, " + nB + " " + x.b + "/5" },
                    h("i", { className: "gap-l", style: { left: Math.min(x.a, x.b) * 20 + "%", width: Math.abs(x.a - x.b) * 20 + "%" } }),
                    h("i", { className: "gap-d", style: { left: x.a * 20 + "%", "--k": ta.c } }),
                    h("i", { className: "gap-d b", style: { left: x.b * 20 + "%", "--k": tb.c } })
                  )
                )
              )
            )
      )
    ),
    h(
      "div",
      { className: "pair gap-top" },
      h(
        "div",
        { className: "card" },
        h("h2", { className: "h3" }, u.durCmp),
        h(TimeChart, {
          lang,
          u,
          max,
          rem,
          tall: roomy,
          label: u.durCmp + ": " + nA + ", " + nB,
          series: [
            { id: "a", name: nA, color: ta.c, w: 3, fill: true, pts: pa },
            { id: "b", name: nB, color: tb.c, w: 3, dash: "9 6", fill: true, pts: pb }
          ]
        })
      ),
      h(
        "div",
        { className: "card" },
        h("h2", { className: "h3" }, u.profile),
        h(RadarChart, {
          label: u.profile + ": " + nA + ", " + nB,
          rem,
          axes: RD.map(x => fxLabel(x, lang)),
          series: [
            { id: "a", name: nA, color: ta.c, fill: true, vals: RD.map(x => mv(A.doses[di], x.id) * 20) },
            { id: "b", name: nB, color: tb.c, dash: "9 6", fill: true, vals: RD.map(x => mv(B.doses[di], x.id) * 20) }
          ]
        })
      )
    ),
    h(
      Section,
      { id: "cph", title: u.pharma },
      h(
        "table",
        { className: "vs" },
        h(
          "thead",
          null,
          h(
            "tr",
            null,
            h("th", { scope: "col" }, h("span", { className: "dotn" }, key(ta), nA)),
            h("th", { scope: "col" }, h("span", { className: "dotn" }, key(tb, 1), nB))
          )
        ),
        facts.map((f, i) =>
          h(
            "tbody",
            { key: i },
            h("tr", null, h("th", { colSpan: 2, scope: "rowgroup", className: "vs-l" }, t(f[0]))),
            h("tr", null, h("td", null, t(f[1])), h("td", null, t(f[2])))
          )
        )
      )
    ),
    h(
      Section,
      { id: "cmt", title: u.metrics },
      h(Scale, { lang, u }),
      h(
        Folds,
        null,
        SECTIONS.map(s =>
          h(MetricGroup, {
            key: s.id,
            section: s,
            lang,
            u,
            start: true,
            cols: [
              { head: nA, dose: A.doses[di], color: ta.c },
              { head: nB, dose: B.doses[di], color: tb.c }
            ]
          })
        )
      )
    )
  );
});
