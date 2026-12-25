/* ===== Durations ===== */
const DUR_TICKS = [5, 30, 120, 480, 1440];
const DurationsView = React.memo(function DurationsView({ lang, theme, u, cols, now, open }) {
  const [cat, setCat] = useState("all"),
    all = React.useMemo(() => SUBSTANCES.slice().sort((a, b) => a.meta.durationMin - b.meta.durationMin), []),
    list = cat === "all" ? all : all.filter(s => s.cat === cat);
  const lo = Math.log(all[0].meta.durationMin * 0.6),
    hi = Math.log(all[all.length - 1].meta.durationMin),
    pct = m => ((Math.log(m) - lo) / (hi - lo)) * 100;
  const row = (s, i) =>
    h(
      "li",
      { key: s.id },
      h(
        "button",
        {
          type: "button",
          className: "dur-b",
          "aria-current": s.id === now ? "true" : undefined,
          style: { "--k": tone(s.color, theme).c },
          onClick: () => open(s.id)
        },
        h("span", null, s.name[lang]),
        h("em", null, fmtMin(s.meta.durationMin, lang)),
        h(
          "span",
          { className: "dur-t" },
          h("i", { style: { width: pct(s.meta.durationMin) + "%", animationDelay: Math.min(i, 20) * 16 + "ms" } })
        )
      )
    );
  const half = cols > 1 ? Math.ceil(list.length / 2) : list.length;
  return h(
    Section,
    { id: "dur", title: u.durTitle, lead: true },
    h("p", { className: "note" }, u.durNote),
    h(Cats, { u, lang, value: cat, onChange: setCat }),
    h(
      "div",
      { className: "durs-t" },
      [list.slice(0, half), list.slice(half)]
        .filter(g => g.length)
        .map((g, k) =>
          h(
            "div",
            { key: k, className: "durs-b" },
            h(
              "div",
              { className: "dur-x", "aria-hidden": true },
              DUR_TICKS.map(m => h("span", { key: m, style: { left: pct(m) + "%" } }, fmtMin(m, lang)))
            ),
            h(
              "div",
              { className: "dur-g", "aria-hidden": true },
              DUR_TICKS.map(m => h("i", { key: m, style: { left: pct(m) + "%" } }))
            ),
            h(Seen, { tag: "ul", key: cat, className: "durs" }, g.map(row))
          )
        )
    )
  );
});
