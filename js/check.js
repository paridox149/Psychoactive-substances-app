/* ===== Check: is everything in data/ complete? =====
   A short version runs at each start and reports in the browser's console only. With #check at the end of the address the whole
   check runs and its result is shown on the page. If a mistake in the data ever slips through, add a rule for it here. */
function checkData(everything) {
  const bad = [];
  const need = (ok, where, what) => ok || bad.push(where + ": " + what);
  const filled = x => (typeof x === "string" ? x.trim() !== "" : Array.isArray(x) ? x.length > 0 && x.every(filled) : false);
  // Every text exists in both languages, however deep it sits.
  const texts = (o, where) => {
    if (!o || typeof o !== "object") return;
    if (!Array.isArray(o) && ("en" in o || "pt" in o)) {
      const same = !Array.isArray(o.en) || (Array.isArray(o.pt) && o.pt.length === o.en.length);
      need(
        o.en === null || (o.en && typeof o.en === "object" && !Array.isArray(o.en)) || (filled(o.en) && filled(o.pt) && same),
        where,
        "text missing in one language"
      );
    }
    for (const k in o) texts(o[k], where + "." + k);
  };
  const known = id => SUBSTANCES.concat(MEDS).some(x => x.id === id);
  const colour = c => /^#[0-9a-f]{6}(\|#[0-9a-f]{6})?$/i.test(c || "");
  const whole = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  const FACTS = ["cls", "mechanism", "onset", "peak", "duration", "halfLife", "roa", "tolerance", "toxicity", "firstUse", "legal"];

  SUBSTANCES.forEach((s, at) => {
    const w = s.id || "entry " + (at + 1);
    need(/^[a-z0-9_]+$/.test(s.id || ""), w, "id must be small letters, digits and _");
    need(SUBSTANCES.findIndex(x => x.id === s.id) === at, w, "id used twice");
    need(
      CATS.some(c => c.id === s.cat),
      w,
      "unknown group (cat) " + s.cat
    );
    need(/^#[0-9a-f]{6}$/i.test(s.color || ""), w, "color must look like #a0703c");
    ["name", "unit", "desc"].forEach(k => need(s[k] && filled(s[k].en) && filled(s[k].pt), w, k + " missing"));
    texts(s, w);
    const look = s.look || {};
    need((look.forms || []).length > 0 && look.en && look.warn, w, "look needs forms, a description and a warning");
    (look.forms || []).forEach(f => {
      need(SPECIMEN[f.k], w, "no drawing called " + f.k);
      need(colour(f.c), w, "colour of the drawing " + f.k);
    });
    const doses = s.doses || [];
    need(doses.map(d => d.id).join() === "low,med,high", w, "doses must be low, med, high");
    doses.forEach((d, i) => {
      need(filled(d.range), w, d.id + ": range missing");
      need(d.fx && filled(d.fx.en), w, d.id + ": effect text missing");
      need(
        (d.m || []).length === METRICS.length && d.m.every(v => whole(v, 0, 5)),
        w,
        d.id + ": m needs " + METRICS.length + " whole numbers from 0 to 5"
      );
      need(
        (s.se || []).some(x => x.l.includes(String(i + 1))),
        w,
        d.id + ": no side effects"
      );
    });
    (s.se || []).forEach((x, i) =>
      need(
        /^1?2?3?$/.test(x.l) && x.l && [x.en, x.pt].every(t => Array.isArray(t) && t.length === 2),
        w,
        "side effect " + (i + 1) + ": l and [title, text] in both languages"
      )
    );
    const line = (s.timeline || []).map(r => toMin(r.t, s.timeUnit));
    need(
      line.length > 2 && line.every((m, i) => m !== null && !isNaN(m) && (!i || m > line[i - 1])),
      w,
      "timeline: at least three times, going up"
    );
    need(
      (s.timeline || []).every(r => [r.low, r.med, r.high].every(v => v >= 0 && v <= 100)),
      w,
      "timeline: values from 0 to 100"
    );
    const meta = s.meta || {};
    FACTS.forEach(k => need(meta[k] && filled(meta[k].en), w, "meta." + k + " missing"));
    need(
      whole(meta.dep, 0, 5) && whole(meta.toxScore, 0, 5) && meta.durationMin > 0,
      w,
      "meta: dep and toxScore from 0 to 5, durationMin in minutes"
    );
    need(EMERGENCY[s.emgKey || s.cat], w, "no emergency steps for " + (s.emgKey || s.cat));
    (REAGENTS[s.id] || []).forEach(r => need(filled(r.r) && filled(r.en) && colour(r.c), w, "reagent test incomplete"));
    const harm = CHRONIC[s.id] || {},
      last = LASTING[s.id] || {};
    need(whole(harm.sev, 0, 3) && CHRONIC_KIND[harm.kind] && filled(harm.en), w, "longTerm: sev 0 to 3, a known kind and a text");
    need(
      whole(last.sev, 0, 5) && (last.txt || LASTING_REASON[last.kind] || last.kind === "other"),
      w,
      "lasting: sev and a known kind, or its own txt"
    ); // "other" shows the sentence of "none"
    need(
      (s.sources || []).length > 0 && s.sources.every(x => filled(x.ref) && /^https:\/\//.test(x.url) && x.desc && filled(x.desc.en)),
      w,
      "sources: ref, https address and description"
    );
  });
  SUBSTANCES.concat(MEDS).forEach(x => {
    need((PROPS[x.id] || []).length > 0, x.id, "mixing: at least one property");
    (PROPS[x.id] || []).forEach(p => need(PROP_LABELS[p], x.id, "mixing: unknown property " + p));
  });

  if (everything) {
    // Ids written elsewhere must exist, or a warning would silently never appear.
    const refer = (ids, where) => ids.forEach(id => need(known(id), where, "no substance or medicine called " + id));
    refer(
      XTOL_GROUPS.flatMap(g => g.members),
      "cross-tolerance groups"
    );
    refer(
      Object.keys(COMBO_OVERRIDE).flatMap(k => k.split("|")),
      "pairs with their own verdict"
    );
    refer(Object.keys(REDOSE), "taking more of the same");
    refer(Object.keys(COMBO_FLOOR), "minimum verdicts");
    refer(
      PAIR_FLOOR_RAW.flatMap(p => p.a.concat(p.b)),
      "pair minimums"
    );
    // The numbers of Emergency: the one for a medical emergency first and in view, and a crisis line in every place.
    Object.keys(CALLS).forEach(p => {
      const l = CALLS[p],
        w = "data/emergency.js, " + p;
      need(PLACES[p], w, "no name of the place");
      need(l[0][2] === "now" && l.some(c => c[2] === "talk"), w, "a number that stays in view first, and a crisis line");
      l.forEach(c => {
        need(/^[\d -]+$/.test(c[0]) && (typeof c[1] === "string" || (filled(c[1].en) && filled(c[1].pt))), w, c[0] + ": who answers?");
        need([undefined, "now", "talk"].indexOf(c[2]) >= 0, w, c[0] + ": unknown kind " + c[2]);
        need(
          CALL_SRC.some(s => s.n === c[0]),
          w,
          c[0] + ": no page it was looked up on (CALL_SRC)"
        );
      });
    });
    // Every group of emergency steps names where it comes from.
    Object.keys(EMERGENCY).forEach(k => {
      const src = EMERGENCY[k].src || [];
      need(src.length > 0, "data/emergency.js, " + k, "no source (src)");
      need(
        /emergency services|medical care now/.test(EMERGENCY[k].actions.en[0]) &&
          /192|atendimento médico agora/.test(EMERGENCY[k].actions.pt[0]),
        "data/emergency.js, " + k,
        "the first step must be the call for help"
      );
      src.concat(EMG_SRC_ALL).forEach(s => need(EMG_SRC[s], "data/emergency.js, " + k, "no source called " + s));
    });
    Object.values(EMG_SRC)
      .concat(CALL_SRC)
      .forEach(s =>
        need(filled(s.ref) && /^https:\/\//.test(s.url), "data/emergency.js, " + s.ref, "a source needs a name and an https address")
      );
    // The words of the search: ids, groups and sections exist, and what is compared without accents is written without them.
    refer(Object.keys(WORDS.more), "data/words.js, more");
    WORDS.absent.forEach(a => {
      const w = "data/words.js, " + a[0];
      need(a.length === 4 && filled(a[0]) && filled(a[1]), w, "[English, Portuguese, other names, group]");
      need(!a[3] || CATS.some(c => c.id === a[3]), w, "unknown group " + a[3]);
      a.slice(0, 3)
        .flatMap(split1)
        .forEach(t => need(!readKnown(t).length, w, t + " is also a name of " + readKnown(t).join(", ")));
    });
    WORDS.parts.forEach(p =>
      need(NAV.some(n => n[0] === p.to) && filled(UI.en[p.label]), "data/words.js, " + p.w, "unknown section or label")
    );
    [WORDS.danger, WORDS.crisis, WORDS.dangerFull, WORDS.skip]
      .concat(WORDS.parts.map(p => p.w))
      .flatMap(split1)
      .forEach(t => need(/^[a-z0-9 ]+\*?$/.test(t), "data/words.js, " + t, "small letters without accents only, a star at the end"));
    [
      ["EMERGENCY", EMERGENCY],
      ["GENERAL", GENERAL],
      ["ANY_CASE", ANY_CASE],
      ["RECOVERY", RECOVERY],
      ["EMG_SRC", EMG_SRC],
      ["EMG_CHECKED", EMG_CHECKED],
      ["METRICS", METRICS],
      ["SECTIONS", SECTIONS],
      ["CATS", CATS],
      ["XTOL_GROUPS", XTOL_GROUPS],
      ["MEDS", MEDS],
      ["PROP_LABELS", PROP_LABELS],
      ["CHRONIC_KIND", CHRONIC_KIND],
      ["LASTING_REASON", LASTING_REASON],
      ["COMBO_OVERRIDE_RAW", COMBO_OVERRIDE_RAW],
      ["COMBO_RULES", COMBO_RULES],
      ["REDOSE", REDOSE],
      ["TERMS", TERMS.filter(t => t.words.en)], // without the words of termPt(), which are Portuguese only
      ["COMBO_FLOOR", COMBO_FLOOR],
      ["PAIR_FLOOR_RAW", PAIR_FLOOR_RAW]
    ].forEach(t => texts(t[1], t[0]));
    for (const k in UI.en) need(filled(UI.pt[k]), "js/text.js", k + " has no Portuguese text");
    for (const k in UI.pt) need(filled(UI.en[k]), "js/text.js", k + " has no English text");
    MY_MEDICINES.forEach(id => need(entById(id), "data/medicines.js", "MY_MEDICINES names " + id + ", which does not exist"));
    const all = allEntities();
    let pairs = 0;
    all.forEach((a, i) =>
      all.slice(i).forEach(b => {
        const v = comboFor(a.id, b.id, all);
        pairs++;
        need(v && COMBO_LEVELS[v.lvl] && filled(v.en) && filled(v.pt), a.id + " + " + b.id, "no complete verdict");
        // Low risk is a finding: without a study that says so, the pair is "unknown".
        need(v.lvl !== "lowrisk" || /^https:/.test(v.src || ""), a.id + " + " + b.id, "low risk without a source (src)");
      })
    );
    bad.pairs = pairs;
  }
  return bad;
}
