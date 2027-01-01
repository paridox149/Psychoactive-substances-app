/* ===== Explore sections ===== */
const Hero = React.memo(function Hero({ sub, lang, u, saved, onSave, onCompare, onMix, onShare, onBrowse, onZoom }) {
  const [main, extra] = splitName(sub.name[lang]),
    cat = catLbl(sub.cat, lang),
    fact = (icon, l, v, x) => h("div", null, h("dt", null, h(Icon, { n: icon }), l), h("dd", null, v, x));
  const act = (icon, label, fn, x) =>
    h("button", Object.assign({ type: "button", className: "act act-" + icon, onClick: fn }, x), h(Icon, { n: icon }), label);
  return h(
    Frag,
    null,
    h(
      "div",
      { className: "hero-t" },
      h(
        "button",
        { type: "button", className: "pill", "aria-label": cat + ". " + u.browse, title: u.browse, onClick: () => onBrowse(sub.cat) },
        cat,
        h(Icon, { n: "right" })
      ),
      h(
        "h1",
        { className: "hero-name", key: sub.id + lang },
        main.split(/ (?!\/)/).map((w, i) => h(Frag, { key: i }, i > 0 && " ", h("span", { style: { "--i": i } }, w)))
      ),
      extra && h("p", { className: "hero-sub" }, extra)
    ),
    h(
      "button",
      { type: "button", className: "hero-d", "aria-label": u.enlarge + ": " + sub.look.forms[0][lang], onClick: () => onZoom(0) },
      h(Dish, { key: sub.id, form: sub.look.forms[0], live: true })
    ),
    h(Clamp, { text: sub.desc[lang], lang, u }),
    h(
      "div",
      { className: "glance-w" },
      h(
        "dl",
        { className: "glance", key: "g" + sub.id },
        fact("onset", u.onset, sub.meta.onset[lang]),
        fact("peak", u.peak, sub.meta.peak[lang]),
        fact("dur", u.dur, sub.meta.duration[lang]),
        fact("loop", u.dep, DEP[lang][sub.meta.dep], h(Steps, { v: sub.meta.dep, color: depTone(sub), label: sub.meta.dep + "/5" }))
      )
    ),
    h(
      "div",
      { className: "acts-w" },
      h(
        "div",
        { className: "acts" },
        act("save", saved ? u.saved : u.save, onSave, saved ? { "data-on": "" } : null),
        act("compare", u.compare, onCompare),
        act("mix", u.mixTab, onMix),
        act("share", null, onShare, { "aria-label": u.share, title: u.share })
      )
    )
  );
});
const Appearance = React.memo(function Appearance({ sub, lang, u, onZoom, folded, onFold }) {
  const look = sub.look,
    reag = REAGENTS[sub.id],
    [how, setHow] = useState(false),
    seen = new Set(),
    t = x => marked(x, lang, seen);
  // Folded, the warning and the reagent tests stay.
  const proof = () =>
    h("div", { className: "proof" }, h(Icon, { n: "eye" }), h("p", null, h("b", null, u.proofT + ". "), t(look.warn[lang]), " ", u.proofN));
  return h(
    Section,
    { id: "look", title: u.lookT, folded, onFold },
    folded
      ? proof()
      : h(
          "div",
          { className: "look" },
          h(
            Seen,
            { className: "tray", key: sub.id },
            look.forms.map((f, i) =>
              h(
                "button",
                {
                  key: i,
                  type: "button",
                  className: "spec",
                  "aria-label": u.enlarge + ": " + f[lang],
                  style: { "--wait": i * 120 + 60 + "ms" },
                  onClick: () => onZoom(i)
                },
                h(Dish, { form: f, live: true }),
                h("span", null, f[lang])
              )
            )
          ),
          h("div", null, h("p", { className: "read" }, t(look[lang])), proof())
        ),
    reag &&
      h(
        "div",
        { className: "card reag-c" },
        h("h3", { className: "h3" }, t(u.reagTitle)),
        h(
          Seen,
          { tag: "ul", className: "reag", key: sub.id },
          reag.map((r, i) =>
            h(
              "li",
              { key: i },
              h("i", { className: "reag-s", "aria-hidden": true, style: { "--rc": r.c, "--i": i } }),
              h("span", null, r.r !== "—" && h("b", null, (lang === "pt" && REAG_PT[r.r]) || r.r), t(r[lang]))
            )
          )
        ),
        h(
          "div",
          { className: "how" + (how ? " is-open" : "") },
          h("button", { type: "button", className: "link", "aria-expanded": how, onClick: () => setHow(o => !o) }, u.reagHow, h(Chevron)),
          h("div", { className: "fold" }, h("div", null, h("p", { className: "note" }, t(u.reagNote))))
        )
      )
  );
});
const REAG_PT = { Label: "Rótulo" };
function SideEffect({ t, d, fresh, all, u, i }) {
  const [open, setOpen] = useState(false),
    on = all || open,
    name = h("span", { className: "se-t" }, t, fresh && h("span", { className: "tag new" }, u.newHere));
  return h(
    "li",
    { className: "sx" + (on ? " is-open" : "") + (all ? " sx-all" : ""), style: { "--i": i } },
    all
      ? name
      : h("button", { type: "button", className: "sx-b", "aria-expanded": open, onClick: () => setOpen(o => !o) }, name, h(Chevron)),
    h("div", { className: "fold" }, h("div", null, h("p", { className: "se-d" }, d)))
  );
}
// "100-175 mg" followed by "mg absorbed" says mg twice, so the small print only adds what the amount leaves out: "absorbed".
function unitNote(range, unit) {
  const t = unit.replace(/^(mg\/kg|mg|μg|µg|mL|grams|gramas|g)(?=\s|$)\s*/, "").replace(/^(of|de)\s+/, ""),
    low = range.toLowerCase();
  if (t === unit) return low.indexOf(unit.toLowerCase()) < 0 ? unit : ""; // counted in seeds, cups, balloons
  if (!/\d/.test(range)) return ""; // the amount is given in words
  const k = t.indexOf("("),
    head = (k < 0 ? t : t.slice(0, k)).trim(),
    more = k < 0 ? "" : t.slice(k),
    said = / \/ /.test(range) ? [] : low.match(/[a-zà-ú]+/g) || [];
  if (!head) return more.slice(1, -1);
  return (
    (head.indexOf("/") >= 0
      ? head
      : head
          .split(" ")
          .filter(w => said.indexOf(w.toLowerCase()) < 0)
          .join(" ")) +
    " " +
    more
  ).trim();
}
// "Low", "Medium" and "High", unless the substance has names of its own: no amount of street fentanyl is a low dose.
function doseTab(sub, i, lang, u, end) {
  const d = sub.doses[i];
  return d.name ? (d.tab || d.name)[lang] : u[DOSES[i] + (end || "")];
}
const Effects = React.memo(function Effects({ sub, lang, u, dose, setDose, detail, setDetail }) {
  const prev = useRef(dose),
    from = dose >= prev.current ? "1.1rem" : "-1.1rem";
  useEffect(() => {
    prev.current = dose;
  }, [dose]);
  const trip = useTrip(sub.id),
    box = useSmoothHeight(sub.id + dose + lang + (trip.open && trip.way + trip.load), sub.id + lang),
    d = sub.doses[dose],
    lv = String(dose + 1);
  const here = sub.se.filter(s => s.l.indexOf(lv) >= 0),
    fresh = s => !d.name && dose > 0 && s.l.indexOf(String(dose)) < 0,
    haz = here.filter(s => s.d),
    rest = here.filter(s => !s.d),
    unit = unitNote(rangeText(d.range, lang), sub.unit[lang]),
    seen = new Set(),
    t = x => marked(x, lang, seen);
  return h(
    Section,
    { id: "fx", title: u.fxT },
    h(
      "div",
      { className: "card fx" },
      h(Seg, {
        label: u.doseL,
        value: DOSES[dose],
        onChange: v => setDose(DOSES.indexOf(v)),
        options: DOSES.map((k, i) => [k, doseTab(sub, i, lang, u)])
      }),
      h(
        "div",
        { ref: box },
        h(
          "div",
          { key: sub.id + dose, className: "fx-in swap", style: { "--from": from } },
          h(
            "div",
            { className: "fx-h" },
            h("h3", { className: "h3" }, d.name ? d.name[lang] : u[DOSES[dose] + "Dose"]),
            h("p", { className: "fx-r" }, h("b", null, rangeText(d.range, lang)), unit && h("small", null, unit))
          ),
          h("p", { className: "read read-1" }, t(d.fx[lang])),
          tripHas(sub.id) && h(Trip, { sub, dose, trip, lang, u }),
          haz.length > 0 &&
            h(
              "div",
              { className: "hazards" },
              h("h3", { className: "h3" }, h(Icon, { n: "alert" }), d.name ? u.hazN : u.hazT),
              h(
                "ul",
                { className: "ses" },
                haz.map((s, i) =>
                  h(
                    "li",
                    { key: s.en[0], style: { "--i": i } },
                    h(
                      "p",
                      { className: "se-t" },
                      h("span", null, t(s[lang][0])),
                      fresh(s) && h("span", { className: "tag new" }, u.newHere)
                    ),
                    h("p", { className: "se-d" }, t(s[lang][1]))
                  )
                )
              )
            ),
          rest.length > 0 &&
            h(
              "div",
              { className: "sefx" },
              h(
                "div",
                { className: "sefx-h" },
                h("h3", { className: "h3" }, d.name ? u.seN : u.se),
                h(
                  "button",
                  { type: "button", className: "link", "aria-pressed": detail, onClick: () => setDetail(!detail) },
                  detail ? u.hideAll : u.showAll
                )
              ),
              h(
                "ul",
                { className: "ses ses-r" },
                rest.map((s, i) => h(SideEffect, { key: s.en[0], t: s[lang][0], d: t(s[lang][1]), fresh: fresh(s), all: detail, u, i }))
              )
            )
        )
      )
    ),
    sub.micro &&
      h(
        "div",
        { className: "micro" },
        h(
          "div",
          { className: "micro-h" },
          u.microLabel,
          h("span", { className: "micro-r" }, rangeText(sub.micro.range, lang)),
          h("span", { className: "tag" }, u.microTag)
        ),
        h("p", { className: "note" }, t(sub.micro.char[lang]))
      )
  );
});
const RISK_WORD = {
  en: ["None", "Low", "Mild", "Moderate", "High", "Severe"],
  pt: ["Nenhum", "Baixo", "Leve", "Moderado", "Alto", "Severo"]
};
const RISK_WORD_F = { en: RISK_WORD.en, pt: ["Nenhuma", "Baixa", "Leve", "Moderada", "Alta", "Severa"] }; // dependência, toxicidade
const RISK_VAR = ["--ok", "--ok", "--caution", "--caution", "--risky", "--danger"];
function depTone(sub) {
  return "var(" + RISK_VAR[sub.meta.dep] + ")";
} // the same colours as the risk card, not the substance's own
const HARM_WORD = {
  en: ["None documented", "Mild / reversible", "Serious", "Disabling / irreversible"],
  pt: ["Nenhum documentado", "Leve / reversível", "Grave", "Incapacitante / irreversível"]
};
const HARM_VAR = ["--none", "--caution", "--risky", "--danger"];
const Risk = React.memo(function Risk({ sub, lang, u, riskDose, setRiskDose }) {
  const r = riskProfile(sub, lang, riskDose),
    c = CHRONIC[sub.id],
    seen = new Set(),
    t = x => marked(x, lang, seen);
  const row = (k, label, why) => {
    const word = (k === "dep" || k === "tox" ? RISK_WORD_F : RISK_WORD)[lang][r[k]];
    return h(
      "div",
      { key: k, className: "risk", style: { "--lv": "var(" + RISK_VAR[r[k]] + ")" } },
      h("div", { className: "risk-h" }, h("span", null, t(label)), h("span", { className: "risk-v" }, word)),
      h(Steps, { v: r[k], label: label + ": " + word }),
      h("p", null, t(why))
    );
  };
  const kind = c && (CHRONIC_KIND[c.kind] || CHRONIC_KIND.unknown)[lang];
  return h(
    Section,
    { id: "risk", title: u.riskTitle },
    h(
      "div",
      { className: "pair" },
      h(
        "div",
        { className: "card" },
        h(Seg, {
          className: "seg-s",
          label: u.doseL,
          value: DOSES[riskDose],
          onChange: v => setRiskDose(DOSES.indexOf(v)),
          options: DOSES.map((k, i) => [k, doseTab(sub, i, lang, u, "Dose")])
        }),
        h(
          Seen,
          { className: "risks" },
          row("phys", u.rPhys, r.physR),
          row("tox", u.rTox, r.toxR),
          row("dep", u.rDep, r.depR),
          row("last", u.rLast, r.lastR)
        ),
        h("p", { className: "note note-top" }, u.riskNote)
      ),
      // Always shown, even when nothing is known: "none documented" and "not studied" are different answers.
      c &&
        h(
          "div",
          { className: "card", style: { "--lv": "var(" + HARM_VAR[c.sev] + ")" } },
          h("h3", { className: "h3" }, u.chronicT),
          h(
            "div",
            { className: "chr-h" },
            h("span", { className: "tag" }, HARM_WORD[lang][c.sev]),
            kind !== HARM_WORD[lang][c.sev] && h("span", { className: "chr-k" }, t(kind))
          ),
          h("p", { className: "read" }, t(c[lang])),
          h("p", { className: "note note-top" }, u.chronicN)
        )
    )
  );
});
// Worst first, in the order of COMBO_RANK: a pair nobody studied stands before one that was studied and found to be low risk.
const LEVELS = ["dangerous", "unsafe", "caution", "unknown", "lowrisk"];
function lvlOf(l) {
  return COMBO_LEVELS[l] ? l : "unknown";
}
// Names of the shared families that comboMechanism() returns, in the reader's language.
const FAMILY = {
  depressant: { en: "depressant", pt: "depressora" },
  serotonergic: { en: "serotonergic", pt: "serotoninérgica" },
  "cardio/stimulant": { en: "cardiovascular / stimulant", pt: "cardiovascular / estimulante" },
  dissociative: { en: "dissociative", pt: "dissociativa" },
  "seizure-lowering": { en: "lowers seizure threshold", pt: "reduz o limiar convulsivo" }
};
// The verdict for one pair, with the mechanism on request.
function Verdict({ a, b, lang, u, showMech }) {
  const pool = allEntities(),
    c = comboFor(a.id, b.id, pool),
    l = lvlOf(c.lvl),
    m = showMech && comboMechanism(a.id, b.id, pool, lang),
    seen = new Set(),
    t = x => marked(x, lang, seen),
    props = x =>
      h(
        "div",
        { key: x.name },
        h("b", null, x.name),
        h(
          "div",
          { className: "chips" },
          x.props.map((p, i) => h("span", { key: i, className: "chip" }, t(p)))
        )
      );
  return h(
    "div",
    { className: "verdict verdict-" + l, role: "status", style: { "--lv": lvVar(l) } },
    h("div", { className: "verdict-l" }, h(LevelIcon, { l }), COMBO_LEVELS[l][lang]),
    h("p", { className: "verdict-p" }, short(a, lang) + " + " + short(b, lang)),
    h("p", { className: "verdict-r" }, t(c[lang])),
    m &&
      h(
        "div",
        { className: "mech" },
        props(m.a),
        props(m.b),
        m.shared.length > 0 &&
          h("p", { className: "note" }, u.mechShared + ": " + m.shared.map(f => (FAMILY[f] ? FAMILY[f][lang] : f)).join(", "))
      )
  );
}
/* What the guide says about this substance with each medicine on the reader's own list, the worst first. It stands above everything else that
   is about the substance, is never folded, and says "Unresearched" where the guide knows nothing. The advice not to stop a medicine rests on
   https://www.nhs.uk/medicines/antidepressants/, https://medlineplus.gov/ency/patientinstructions/000570.htm and, for benzodiazepines,
   https://www.fda.gov/drugs/drug-safety-and-availability/fda-requiring-boxed-warning-updated-improve-safe-use-benzodiazepine-drug-class */
const Medicines = React.memo(function Medicines({ sub, lang, u, meds, onChange }) {
  const pool = allEntities(),
    seen = new Set(),
    rows = meds
      .filter(id => id !== sub.id)
      .map(id => ({ id, c: comboFor(sub.id, id, pool) }))
      .map(r => ({ id: r.id, l: lvlOf(r.c.lvl), t: r.c[lang] }))
      .sort((a, b) => LEVELS.indexOf(a.l) - LEVELS.indexOf(b.l));
  return h(
    "section",
    { className: "card meds", "aria-label": u.medsCard, style: { "--lv": rows.length ? lvVar(rows[0].l) : "var(--line-3)" } },
    h("h2", { className: "h3" }, u.medsCard),
    rows.length > 0 &&
      h(
        "ul",
        { className: "mix" },
        rows.map(r =>
          h(
            "li",
            { key: r.id, className: "med-r", style: { "--lv": lvVar(r.l) } },
            h(LevelIcon, { l: r.l }),
            h(
              "div",
              null,
              h("p", { className: "mix-n" }, short(entById(r.id), lang), h("em", null, COMBO_LEVELS[r.l][lang])),
              h("p", { className: "mix-r" }, marked(r.t, lang, seen))
            )
          )
        )
      ),
    rows.length < meds.length && h("p", { className: "note" }, put1(u.medsSelf, short(sub, lang))),
    rows.length > 1 && h("p", { className: "note" }, u.mixMany),
    h("p", { className: "note" }, u.medsStop),
    h("button", { type: "button", className: "link", onClick: onChange }, u.medsChange)
  );
});
const Mixing = React.memo(function Mixing({ sub, lang, u, mixWith, setMixWith, showMech, setShowMech, open, third, ask, onMeds }) {
  const box = useSmoothHeight(sub.id + mixWith + showMech + lang, sub.id + lang),
    card = useRef(null),
    grp = xtolFor(sub.id),
    other = mixWith && entById(mixWith),
    seen = new Set(),
    t = x => marked(x, lang, seen),
    [more, setMore] = useState({ dangerous: true });
  const rows = React.useMemo(() => {
    const pool = allEntities();
    return pool
      .filter(o => o.id !== sub.id)
      .map(o => ({ o, l: lvlOf(comboFor(sub.id, o.id, pool).lvl) }))
      .sort((a, b) => a.o.name[lang].localeCompare(b.o.name[lang], lang));
  }, [sub.id, lang]);
  const groups = LEVELS.map(l => [l, rows.filter(r => r.l === l)]).filter(g => g[1].length);
  const pick = id => {
    setMixWith(id);
    const el = card.current;
    if (el)
      requestAnimationFrame(() => {
        if (el.getBoundingClientRect().top < (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0))
          el.scrollIntoView({ block: "start", inline: "nearest", behavior: calm() ? "auto" : "smooth" });
      });
  };
  const group = g => {
    const l = g[0],
      on = !!more[l];
    return h(
      "div",
      { key: l, className: "lvg" + (on ? " is-open" : ""), style: { "--lv": lvVar(l) } },
      h(
        "button",
        { type: "button", className: "lvg-b", "aria-expanded": on, onClick: () => setMore(m => Object.assign({}, m, { [l]: !on })) },
        h(LevelIcon, { l }),
        h("span", null, COMBO_LEVELS[l][lang]),
        h("small", null, g[1].length),
        h(Chevron)
      ),
      h(
        "div",
        { className: "fold" },
        h(
          "div",
          null,
          h(
            "div",
            { className: "chips lvg-c" },
            g[1].map((r, i) =>
              h(
                "button",
                { key: r.o.id, type: "button", className: "chip-b", style: { "--i": i }, onClick: () => pick(r.o.id) },
                short(r.o, lang)
              )
            )
          )
        )
      )
    );
  };
  return h(
    Section,
    { id: "mix", title: u.comboTitle },
    h(
      "div",
      { className: "mixes" },
      h(
        "div",
        { className: "card mix-card", ref: card },
        h(
          "button",
          { type: "button", className: "ask", "aria-haspopup": "dialog", onClick: ask },
          h(Icon, { n: "search" }),
          h("span", null, other ? short(sub, lang) + " + " + short(other, lang) : u.comboPick)
        ),
        onMeds && h("button", { type: "button", className: "link", onClick: onMeds }, h(Icon, { n: "plus" }), u.medsAdd),
        h(
          "div",
          { ref: box },
          other
            ? h(
                "div",
                { key: mixWith, className: "swap", style: { "--from": ".9rem" } },
                h(Verdict, { a: sub, b: other, lang, u, showMech }),
                h(
                  "div",
                  { className: "links" },
                  h("button", { type: "button", className: "btn-t", onClick: () => pick("") }, u.comboShowAll),
                  h(
                    "button",
                    { type: "button", className: "btn-t", "aria-expanded": !!showMech, onClick: () => setShowMech(!showMech) },
                    showMech ? u.mechHide : u.mechShow
                  ),
                  h("button", { type: "button", className: "btn-t", onClick: () => third([sub.id, mixWith]) }, u.comboThird),
                  byId(mixWith) &&
                    h(
                      "button",
                      { type: "button", className: "btn-t", onClick: () => open(mixWith) },
                      u.comboView + " " + short(other, lang)
                    )
                )
              )
            : h(
                "div",
                { key: "all", className: "swap", style: { "--from": "-.9rem" } },
                h(
                  Seen,
                  { key: sub.id },
                  h(
                    "div",
                    { className: "dist", "aria-hidden": true },
                    groups.map((g, i) => h("i", { key: g[0], style: { "--w": g[1].length, "--lv": lvVar(g[0]), "--i": i } }))
                  )
                ),
                h("div", { className: "lvgs" }, groups.map(group))
              )
        ),
        h("p", { className: "note note-top" }, u.comboNote + " " + u.comboSrc)
      ),
      grp &&
        h(
          "div",
          { className: "card" },
          h("h3", { className: "h3" }, t(u.xtolTitle)),
          h(
            "p",
            { className: "note" },
            t(
              grp[lang] +
                ". " +
                u.xtolShared +
                ": " +
                (lang === "pt" ? grp.target.replace("dopamine", "dopamina").replace("μ-opioid", "μ-opioide") : grp.target)
            )
          ),
          h(
            "div",
            { className: "chips chips-t" },
            grp.members.filter(byId).map(id =>
              h(
                "button",
                {
                  key: id,
                  type: "button",
                  className: "chip-b",
                  "aria-current": id === sub.id ? "true" : undefined,
                  onClick: () => {
                    if (id !== sub.id) open(id);
                  }
                },
                short(byId(id), lang)
              )
            )
          ),
          h("p", { className: "read" }, t(grp.note[lang]))
        )
    )
  );
});
// Same encoding for the three dose levels in every chart: dotted, dashed, solid.
const DOSE_DASH = ["1 6", "9 6", undefined];
const OverTime = React.memo(function OverTime({
  sub,
  lang,
  u,
  roomy,
  color,
  rem,
  radarDose,
  setRadarDose,
  mind,
  setMind,
  place,
  setPlace,
  folded,
  onFold
}) {
  const rows = sub.timeline.map(r => ({ x: toMin(r.t, sub.timeUnit), low: r.low, med: r.med, high: r.high })),
    max = rows[rows.length - 1].x,
    sets = ["psychedelic", "dissociative", "empathogen", "cannabinoid"].indexOf(sub.cat) >= 0;
  const shift = (mind === "exp" ? -1 : mind === "nov" ? 1 : 0) + (place === "calm" ? -1 : place === "chaotic" ? 1 : 0),
    all = radarDose === "all";
  const val = (i, ax) => Math.max(0, Math.min(5, mv(sub.doses[i], ax.id) + (ax.id === "anxiety" ? shift : 0))) * 20;
  const seg = (label, v, set, o) =>
    h("div", { className: "set-r" }, h("span", null, label), h(Seg, { className: "seg-s", label, value: v, onChange: set, options: o }));
  return h(
    Section,
    { id: "time", title: u.tl, folded, onFold },
    !folded &&
      h(
        "div",
        { className: "pair over" },
        h(
          "div",
          { className: "card" },
          h(TimeChart, {
            lang,
            u,
            max,
            rem,
            tall: roomy && !sets,
            label: u.tl + ": " + sub.name[lang],
            series: DOSES.map((k, i) => ({
              id: k,
              name: doseTab(sub, i, lang, u),
              color,
              dash: DOSE_DASH[i],
              w: i === 2 ? 3 : 2.4,
              o: i === 0 ? 0.85 : 1,
              fill: i === 2,
              pts: rows.map(r => [r.x, r[k]])
            }))
          }),
          h("p", { className: "note note-top" }, u.timeAxis)
        ),
        h(
          "div",
          { className: "card" },
          h(
            "div",
            { className: "row-h" },
            h("h3", { className: "h3" }, u.profile),
            h(
              "div",
              { className: "row-s" },
              h(Seg, {
                className: "seg-s" + (sub.doses[0].name ? " seg-x" : ""),
                label: u.doseL,
                value: radarDose,
                onChange: setRadarDose,
                options: [["all", u.rdAll]].concat(DOSES.map((k, i) => [k, doseTab(sub, i, lang, u)]))
              })
            )
          ),
          h(RadarChart, {
            label: u.profile + ": " + sub.name[lang],
            rem,
            axes: RD.map(a => fxLabel(a, lang)),
            series: DOSES.map((k, i) => ({
              id: k,
              name: doseTab(sub, i, lang, u),
              color,
              dash: all ? DOSE_DASH[i] : undefined,
              w: i === 2 || !all ? 2.8 : 2,
              fill: !all || i === 2,
              show: all || radarDose === k,
              vals: RD.map(a => val(i, a))
            }))
          }),
          h("p", { className: "note note-top" }, u.varLegend)
        ),
        sets &&
          h(
            "div",
            { className: "card" },
            h("h3", { className: "h3" }, u.ssTitle),
            h("p", { className: "note" }, u.ssNote),
            h(
              "div",
              { className: "sets" },
              seg(u.ssSet, mind, setMind, [
                ["exp", u.ssExp],
                ["neutral", u.ssTypical],
                ["nov", u.ssNov]
              ]),
              seg(u.ssSetting, place, setPlace, [
                ["calm", u.ssCalm],
                ["neutral", u.ssTypical],
                ["chaotic", u.ssChaotic]
              ])
            ),
            shift !== 0 &&
              h(
                "p",
                { className: "set-n", key: shift, role: "status", style: { color: shift < 0 ? "var(--ok)" : "var(--risky)" } },
                shift < 0 ? u.ssDown : u.ssUp
              )
          )
      )
  );
});
const FACT_KEYS = [
  ["cls", "cls"],
  ["mech", "mechanism"],
  ["onset", "onset"],
  ["peak", "peak"],
  ["dur", "duration"],
  ["half", "halfLife"],
  ["roa", "roa"],
  ["tol", "tolerance"],
  ["tox", "toxicity"],
  ["first", "firstUse"],
  ["legal", "legal"]
];
// What stays when the section is folded: here some entries tell of a danger the risk bars shorten or leave out.
const FACT_KEPT = ["tol", "tox"];
const Pharmacology = React.memo(function Pharmacology({ sub, lang, u, folded, onFold }) {
  const seen = new Set(),
    t = x => marked(x, lang, seen);
  return h(
    Section,
    { id: "pharma", title: u.pharma, folded, onFold },
    !folded && h("p", { className: "note" }, u.termNote),
    h(
      "dl",
      { className: "facts" },
      FACT_KEYS.filter(k => !folded || FACT_KEPT.indexOf(k[0]) >= 0).map(k =>
        h("div", { key: k[0], className: "fact" }, h("dt", null, t(u[k[0]])), h("dd", null, t(sub.meta[k[1]][lang])))
      ),
      !folded &&
        h(
          "div",
          { className: "fact" },
          h("dt", null, t(u.dep)),
          h(
            "dd",
            null,
            DEP[lang][sub.meta.dep],
            h(Steps, { v: sub.meta.dep, color: depTone(sub), label: u.dep + ": " + DEP[lang][sub.meta.dep] })
          )
        )
    )
  );
});
// One group of metrics. cols: [{head, dose, color}] - three dose levels in Explore, two substances in Compare.
// Which groups stand open is remembered while the page is open, so coming back from another tab finds the same lines.
const GROUPS = {};
function MetricGroup({ section, cols, lang, u, start }) {
  const id = (start ? "compare-" : "explore-") + section.id,
    [open, setOpen] = useState(id in GROUPS ? GROUPS[id] : !!start),
    [def, setDef] = useState(""),
    was = useRef(open),
    paper = usePaper();
  GROUPS[id] = open;
  if (open) was.current = true;
  return h(
    Fold,
    { open, onToggle: () => setOpen(o => !o), title: section[lang] },
    (was.current || paper) &&
      METRICS.filter(m => m.s === section.id).map(m => {
        const wide = m.var === "high",
          on = def === m.id;
        return h(
          "div",
          { key: m.id, className: "met" + (on ? " is-open" : "") },
          h(
            "button",
            { type: "button", className: "met-b", "aria-expanded": on, onClick: () => setDef(d => (d === m.id ? "" : m.id)) },
            (wide ? "~" : "") + m[lang],
            h(Icon, { n: "info" })
          ),
          h(
            "div",
            { className: "fold" },
            h("div", null, h("div", { className: "met-d" }, h("p", null, lang === "en" ? m.dEn : m.dPt), wide && h("p", null, u.varNote)))
          ),
          h(
            "div",
            { className: "met-g", style: { "--n": cols.length } },
            cols.map((c, i) =>
              h(
                "div",
                { key: i },
                h("small", null, c.head),
                h(Steps, { v: mv(c.dose, m.id), color: c.color, label: SL[lang][mv(c.dose, m.id)] }),
                h("b", null, SL[lang][mv(c.dose, m.id)])
              )
            )
          )
        );
      })
  );
}
// Groups in two stacks where there is room for both: an opened group never leaves a hole beside it.
function Folds({ children }) {
  const half = Math.ceil(children.length / 2);
  return h(
    "div",
    { className: "folds" },
    [children.slice(0, half), children.slice(half)].map((c, i) => h("div", { key: i, className: "fold-c" }, c))
  );
}
function Scale({ lang, u }) {
  return h(
    "div",
    { className: "scale" },
    h("span", null, u.scale),
    [1, 2, 3, 4, 5].map(n => h("span", { key: n }, h(Steps, { v: n }), SL[lang][n]))
  );
}
const Metrics = React.memo(function Metrics({ sub, lang, u, folded, onFold }) {
  return h(
    Section,
    { id: "met", title: u.metrics, folded, onFold },
    !folded && h("p", { className: "note" }, u.metNote),
    !folded && h(Scale, { lang, u }),
    !folded &&
      h(
        Folds,
        null,
        SECTIONS.map(s =>
          h(MetricGroup, {
            key: s.id,
            section: s,
            lang,
            u,
            cols: DOSES.map((k, i) => ({ head: doseTab(sub, i, lang, u), dose: sub.doses[i] }))
          })
        )
      )
  );
});
const Sources = React.memo(function Sources({ sub, lang, u, folded, onFold }) {
  return h(Section, { id: "src", title: u.sources, folded, onFold }, !folded && h(SourceList, { list: sub.sources, lang }));
});
