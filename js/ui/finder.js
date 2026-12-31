/* ===== Substance finder (search, filter, sort, list). One finder for the whole app: opening a substance, comparing, checking a mix. ===== */
// The part of a name that matches what was typed.
function Hit({ text, q }) {
  const i = q ? plain(text).indexOf(q) : -1;
  return i < 0 ? text : h(Frag, null, text.slice(0, i), h("mark", null, text.slice(i, i + q.length)), text.slice(i + q.length));
}
const FinderItem = React.memo(function FinderItem({ s, lang, theme, on, note, value, i, multi, saved, q, onPick }) {
  const [main, sub] = splitName(s.name[lang]);
  return h(
    "li",
    { style: { "--i": i } },
    h(
      "button",
      {
        type: "button",
        className: "item",
        "aria-current": !multi && on ? "true" : undefined,
        "aria-pressed": multi ? on : undefined,
        "data-id": s.id,
        onClick: e => onPick(s.id, e.currentTarget)
      },
      h(Dish, { form: formOf(s), ring: tone(s.color, theme).c, small: true }),
      h("span", { className: "item-n" }, h(Hit, { text: main, q }), (note || sub) && h("small", null, h(Hit, { text: note || sub, q }))),
      value && h("span", { className: "item-v" }, value),
      saved && !multi && h("span", { className: "item-s" }, h(Icon, { n: "save" })),
      multi && h("span", { className: "tick" }, h(Icon, { n: on ? "check" : "plus" }))
    )
  );
});
function Cats({ u, lang, value, onChange, saved }) {
  const ref = useRef(null),
    opts = [["all", u.all, SUBSTANCES.length]].concat(
      saved && saved.length ? [["saved", u.savedL, saved.length]] : [],
      CATS.map(c => [c.id, c[lang], SUBSTANCES.filter(s => s.cat === c.id).length])
    );
  useEdges(ref, lang + opts.length);
  // Bring the chosen filter into view, sideways only.
  useEffect(() => {
    const box = ref.current,
      b = box && box.querySelector('[aria-pressed="true"]');
    if (b) box.scrollTo({ left: b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() ? "auto" : "smooth" });
  }, [value]);
  return h(
    "div",
    { className: "cats slides", role: "group", "aria-label": u.sortCat, ref, style: { position: "relative" } },
    opts.map(o =>
      h(
        "button",
        { key: o[0], type: "button", className: "cat", "aria-pressed": value === o[0], onClick: () => onChange(o[0]) },
        o[0] === "saved" && h(Icon, { n: "save" }),
        o[1],
        h("small", null, o[2])
      )
    )
  );
}
// f: {query,cat,sort}. multi: several picks at once. meds: also list medicines. skip: an id to leave out.
// only: the list "My medicines", which offers nothing but these ids and says so. side: the permanent list on wide screens.
// act: where a search can lead besides an entry: {emg, mix, med, part}, each only where it makes sense (js/ui/answers.js).
function Finder({ u, lang, theme, f, setF, sel, multi, meds, skip, only, side, saved, recent, act, onPick }) {
  const list = useRef(null),
    wrap = useRef(null),
    read = readQuery(f.query, lang),
    q = read.q;
  const vis = filterSort(f.query, f.cat, lang, f.sort, saved).filter(s => s.id !== skip && (!only || only.indexOf(s.id) >= 0)),
    found = q ? MEDS.filter(m => read.score[m.id] > 0) : MEDS,
    med = f.cat === "all" && (meds || (q && act.med)) ? found : [],
    // What rests on a guess stands apart, under "Did you mean".
    sure = s => read.guess.indexOf(s.id) < 0,
    ans = answers({ u, lang, read, act, now: sel[0], multi, meds, setF: only ? null : setF }),
    miss = (only ? u.medsMiss : u.noResults) + " “" + f.query + "”",
    hint = only && u.medsNote + " " + (KEEPS ? u.medsKept : u.setNoteTmp);
  const grouped = f.sort === "default" && f.cat === "all" && !q,
    on = id => sel.indexOf(id) >= 0,
    late = !q && f.cat === "all" && !multi && !side && recent ? recent.filter(id => id !== skip) : [];
  const own = vis.concat(med).filter(sure),
    maybe = vis.concat(med).filter(s => !sure(s));
  // Say why an item matched when the hit was a street name or alias, not the visible name.
  const note = s => {
    const w = read.why[s.id] ? plain(read.why[s.id]) : q;
    if (only && !w && s.eg) return s.eg[lang];
    if (!w || plain(s.name[lang]).indexOf(w) >= 0) return "";
    const has = x => plain(x).indexOf(w) >= 0,
      a = (s.aka || []).find(has),
      b = a ? "" : (MORE[s.id] || []).find(has);
    return a ? u.alsoKnown + " " + a : b ? u.covers + " " + b : "";
  };
  const value = s => (!s.look ? "" : f.sort === "dep" ? DEP[lang][s.meta.dep] : f.sort === "dur" ? fmtMin(s.meta.durationMin, lang) : "");
  const roll = () => list.current && (getComputedStyle(list.current).overflowY === "visible" ? wrap.current : list.current); // what scrolls: the list, or on short screens the whole panel
  useEffect(() => {
    const box = roll(),
      el = box && !multi && sel[0] && box.querySelector('[data-id="' + sel[0] + '"]');
    if (!el) return;
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop,
      room = box.clientHeight;
    if (box !== list.current ? box.scrollTop > 0 : top < box.scrollTop + 40 || top + el.offsetHeight > box.scrollTop + room)
      box.scrollTop = top - room / 2 + el.offsetHeight / 2;
  }, [sel[0]]);
  const fresh = useRef(true);
  useEffect(() => {
    if (fresh.current) {
      fresh.current = false;
      return;
    }
    const box = roll();
    if (box && box === list.current) box.scrollTop = 0;
  }, [q, f.cat, f.sort]);
  // Up and down walk the list, also straight from the search field.
  const key = e => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const t = e.target;
    if (t.tagName === "SELECT") return;
    const all = Array.from(wrap.current.querySelectorAll(".item,.ans,.list .call")),
      i = all.indexOf(t);
    if (i < 0 && t.tagName !== "INPUT") return;
    if (i < 0 && e.key === "ArrowUp") return;
    e.preventDefault();
    const n = e.key === "ArrowDown" ? i + 1 : i - 1;
    if (n < 0) {
      const x = wrap.current.querySelector("input");
      if (x) x.focus();
    } else if (all[n]) all[n].focus();
  };
  let n = 0;
  const item = s =>
    h(FinderItem, {
      key: s.id,
      s,
      lang,
      theme,
      on: on(s.id),
      multi: !!multi,
      note: note(s),
      value: value(s),
      saved: !!saved && saved.indexOf(s.id) >= 0,
      q: read.why[s.id] ? plain(read.why[s.id]) : q,
      i: n++,
      onPick: s.look || meds ? onPick : act.med
    });
  // Go on the keyboard: only to what was certainly meant. Otherwise the choice is put in front of the reader.
  const enter = () => {
    if (!q) return;
    const clear = !read.unknown.length && !read.absent.length,
      mixes = read.mixes.filter(m => !m.guess),
      at = read.parts.filter(p => p.id && !p.guess);
    if (read.danger) act.emg(read.about);
    else if (clear && multi && own.length) {
      (mixes.length === 1 ? own.filter(x => mixes[0].ids.indexOf(x.id) >= 0) : own.slice(0, 1)).forEach(x => on(x.id) || onPick(x.id));
      if (mixes.length < 2) setF({ query: "" });
    } else if (clear && act.mix && mixes.length === 1) act.mix(mixes[0].ids);
    else if (clear && act.part && at.length === 1) act.part(at[0].id, at[0].to);
    else if (clear && own.length && !mixes.length && !at.length) (own[0].look || meds ? onPick : act.med)(own[0].id);
    else {
      const x = wrap.current.querySelector(".list .ans,.list .item");
      if (x) x.focus();
    }
  };
  const sorts = [
    ["default", u.sortCat],
    ["name", u.sortName],
    ["dep", u.sortDep],
    ["dur", u.sortDur]
  ].map(o => h("option", { key: o[0], value: o[0] }, o[1]));
  const cats = [["all", u.all + " (" + SUBSTANCES.length + ")"]].concat(
    saved && (saved.length || f.cat === "saved") ? [["saved", u.savedL + " (" + saved.length + ")"]] : [],
    CATS.map(c => [c.id, c[lang] + " (" + SUBSTANCES.filter(s => s.cat === c.id).length + ")"])
  );
  return h(
    "div",
    { className: "find", ref: wrap, onKeyDown: key },
    h(
      "form",
      {
        className: "find-q",
        role: "search",
        "aria-label": side ? u.choose : undefined, // a panel over the page has a search of its own
        onSubmit: e => {
          e.preventDefault();
          enter();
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
        onChange: e => setF({ query: e.target.value, cat: e.target.value ? "all" : f.cat })
      }),
      f.query
        ? h(
            "button",
            {
              type: "button",
              className: "find-x",
              "aria-label": u.clear,
              onClick: e => {
                setF({ query: "" });
                const x = e.currentTarget.parentNode.querySelector("input");
                if (x) x.focus();
              }
            },
            h(Icon, { n: "close" })
          )
        : side && h("kbd", { "aria-hidden": true }, "/")
    ),
    side
      ? h(
          "div",
          { className: "sorts" },
          h(
            Select,
            { value: f.cat, label: u.sortCat, icon: "filter", onChange: v => setF({ cat: v }) },
            cats.map(o => h("option", { key: o[0], value: o[0] }, o[1]))
          ),
          h(Select, { value: f.sort, label: u.sortBy, icon: "sort", onChange: v => setF({ sort: v }) }, sorts)
        )
      : h(
          Frag,
          null,
          !only && h(Cats, { u, lang, value: f.cat, saved, onChange: v => setF({ cat: v }) }),
          !multi &&
            h(
              "div",
              { className: "sort" },
              h("span", { "aria-hidden": true }, u.sortBy),
              h(Select, { value: f.sort, label: u.sortBy, onChange: v => setF({ sort: v }) }, sorts)
            )
        ),
    h(
      "p",
      { className: "vh", role: "status" },
      !q
        ? ""
        : ans.say
            .concat(own.length ? put1(own.length === 1 ? u.found1 : u.found, own.length) : [])
            .concat(maybe.length ? u.mean + ": " + maybe.map(s => short(s, lang)).join(", ") + "?" : [])
            .join(". ") || miss
    ),
    late.length > 0 && h(Frag, null, h("p", { className: "late-h" }, u.recentL), h(Late, { ids: late, lang, theme, onPick })),
    vis.length + med.length + ans.say.length === 0
      ? h(
          "div",
          { className: "none" },
          h("p", null, h("b", null, f.query ? miss + "." : u.noSaved + ".")),
          h("p", { className: "note" }, f.query ? hint || u.noResultsHint : u.savedHint),
          h("button", { type: "button", className: "btn-t", onClick: () => setF({ query: "", cat: "all" }) }, u.clearF)
        )
      : h(
          "ul",
          { className: "list", ref: list },
          only && !q && h("li", { className: "ans-n" }, h("p", null, hint)),
          only && med.filter(sure).map(item),
          grouped
            ? CATS.map(c => {
                const m = vis.filter(s => s.cat === c.id);
                return m.length ? h(Frag, { key: c.id }, h("li", { className: "list-h" }, c[lang]), m.map(item)) : null;
              })
            : h(Frag, null, ans.first, vis.filter(sure).map(item)),
          !only &&
            own.length > vis.filter(sure).length &&
            h(Frag, null, h("li", { className: "list-h" }, meds ? u.mixMeds : u.medOnly), med.filter(sure).map(item)),
          maybe.length + ans.maybe.length > 0 && h(Frag, null, h("li", { className: "list-h" }, u.mean + "…"), ans.maybe, maybe.map(item))
        )
  );
}
// The last few substances opened. Lives in memory only and is gone when the page closes.
function Late({ ids, lang, theme, onPick }) {
  const ref = useRef(null);
  useEdges(ref, ids.join());
  return h(
    "div",
    { className: "late slides", ref },
    ids.map(id => {
      const s = byId(id);
      return h(
        "button",
        { key: id, type: "button", onClick: e => onPick(id, e.currentTarget) },
        h(Dish, { form: formOf(s), ring: tone(s.color, theme).c, small: true }),
        short(s, lang)
      );
    })
  );
}
