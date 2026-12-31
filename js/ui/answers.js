/* ===== What a search leads to besides an entry: Emergency, a mix, a part of a page, a name the guide does not have =====
   readQuery (js/search.js) says what was typed; here it becomes rows of the list. Used by the finder. */
function Answer({ kind, icon, title, sub, onClick }) {
  return h(
    "li",
    { className: "ans-w" },
    h(
      "button",
      { type: "button", className: "ans ans-" + kind, onClick },
      icon,
      h("span", { className: "ans-t" }, title, sub && h("small", null, sub)),
      h("i", { className: "chev-r" }, h(Icon, { n: "right" }))
    )
  );
}
// first: rows above the entries. maybe: rows under "Did you mean". say: the same in words, for screen readers and to know that there is something.
function answers({ u, lang, read, act, now, multi, meds, setF }) {
  const first = [],
    maybe = [],
    say = [],
    nm = id => short(entById(id), lang);
  if (!read.q) return { first, maybe, say };
  if (read.danger) {
    say.push(u.emgTitle);
    first.push(
      h(Answer, {
        key: "sos",
        kind: "sos",
        icon: h(Icon, { n: "alert" }),
        title: u.emgTitle,
        sub: (read.about ? nm(read.about) + ": " : "") + (read.about ? u.sosGo.charAt(0).toLowerCase() + u.sosGo.slice(1) : u.sosGo),
        onClick: () => act.emg(read.about)
      })
    );
  }
  // Someone who may be thinking of suicide gets the line to call at once, without another step.
  if (read.crisis) {
    const l = crisisLines(lang);
    l.forEach(c => say.push(c[0] + ", " + c[1][lang]));
    first.push(
      h(
        "li",
        { key: "talk", className: "call-p ans-c" },
        l.map(c => h(Call, { key: c[0], c, lang }))
      )
    );
  }
  // Names that are not in the guide, and words nobody could place, are named before anything that leaves them out.
  read.absent.forEach(a => {
    const main = splitName(a[lang])[0],
      brand = [a.en, a.pt].every(n => letters(n).indexOf(letters(a.t)) < 0), // Vicodin (Hydrocodone)
      t = put1(u.noEntry, brand ? a.t.charAt(0).toUpperCase() + a.t.slice(1) + " (" + main + ")" : a[lang]);
    say.push(t);
    (a.guess ? maybe : first).push(
      h(
        "li",
        { key: "no-" + a.en, className: "ans-n" },
        h("p", null, t),
        a.cat &&
          setF &&
          h(
            "button",
            { type: "button", className: "link", onClick: () => setF({ query: "", cat: a.cat }) },
            put1(u.noEntryCat, catLbl(a.cat, lang))
          )
      )
    );
  });
  // Compare knows only entries with a page of their own.
  if (!meds && !act.med)
    MEDS.filter(m => read.score[m.id] > 0 && read.guess.indexOf(m.id) < 0 && Object.keys(read.score).every(id => !byId(id))).forEach(m => {
      const t = put1(u.medNoPage, nm(m.id));
      say.push(t);
      first.push(h("li", { key: "med-" + m.id, className: "ans-n" }, h("p", null, t)));
    });
  if (read.unknown.length && Object.keys(read.score).length + say.length) {
    const t = put1(u.unread, read.unknown.map(w => "“" + w + "”").join(", "));
    say.push(t);
    first.push(h("li", { key: "unread", className: "ans-n" }, h("p", null, t)));
  }
  if (act.mix)
    read.mixes.forEach(m => {
      const l = lvlOf(m.lvl),
        t = m.ids.map(nm).join(" + ");
      say.push(t);
      (m.guess ? maybe : first).push(
        h(Answer, {
          key: m.ids.join("+"),
          kind: "mix",
          icon: h(Icon, { n: "mix" }),
          title: t,
          sub: m.guess
            ? u.mixGo
            : h(
                "span",
                { className: "ans-l", style: { "--lv": lvVar(l) } },
                h(LevelIcon, { l }),
                (m.ids.length > 2 ? u.mixWorst + ": " : "") + COMBO_LEVELS[l][lang]
              ),
          onClick: () => act.mix(m.ids)
        })
      );
    });
  if (act.part) {
    read.parts.forEach(p => {
      const id = p.id || now,
        t = nm(id) + ": " + u[p.label];
      say.push(t);
      (p.guess ? maybe : first).push(
        h(Answer, {
          key: p.label + id,
          kind: "part",
          icon: h(Dish, { form: formOf(byId(id)), ring: "var(--line-3)", small: true }),
          title: u[p.label],
          sub: nm(id),
          onClick: () => act.part(p.id, p.to)
        })
      );
    });
    if (read.parts.some(p => !p.id)) first.push(h("li", { key: "add", className: "ans-n" }, h("p", null, u.partAdd)));
  }
  return { first, maybe, say };
}
