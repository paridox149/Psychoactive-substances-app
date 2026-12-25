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
// f: {query,cat,sort}. multi: several picks at once. meds: also list medicines. skip: an id to leave out. side: the permanent list on wide screens.
function Finder({ u, lang, theme, f, setF, sel, multi, meds, skip, side, saved, recent, onPick }) {
  const list = useRef(null),
    wrap = useRef(null),
    q = plain(f.query.trim());
  const vis = filterSort(f.query, f.cat, lang, f.sort, saved).filter(s => s.id !== skip),
    med = meds && f.cat === "all" ? MEDS.filter(m => matchQ(m, q, lang) > 0) : [];
  const grouped = f.sort === "default" && f.cat === "all" && !q,
    on = id => sel.indexOf(id) >= 0,
    late = !q && f.cat === "all" && !multi && !side && recent ? recent.filter(id => id !== skip) : [];
  // Say why an item matched when the hit was a street name or alias, not the visible name.
  const note = s => {
    if (!q || plain(s.name[lang]).indexOf(q) >= 0) return "";
    const a = (s.aka || []).find(x => plain(x).indexOf(q) >= 0);
    return a ? u.alsoKnown + " " + a : "";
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
    const all = Array.from(wrap.current.querySelectorAll(".item")),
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
      q,
      i: n++,
      onPick
    });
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
        onSubmit: e => {
          e.preventDefault();
          const x = vis[0] || med[0];
          if (!q || !x) return;
          if (!multi) onPick(x.id);
          else {
            if (!on(x.id)) onPick(x.id);
            setF({ query: "" });
          }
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
          h(Cats, { u, lang, value: f.cat, saved, onChange: v => setF({ cat: v }) }),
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
      q
        ? vis.length + med.length
          ? put1(vis.length + med.length === 1 ? u.found1 : u.found, vis.length + med.length)
          : u.noResults + " “" + f.query + "”"
        : ""
    ),
    late.length > 0 && h(Frag, null, h("p", { className: "late-h" }, u.recentL), h(Late, { ids: late, lang, theme, onPick })),
    vis.length + med.length === 0
      ? h(
          "div",
          { className: "none" },
          h("p", null, h("b", null, f.query ? u.noResults + " “" + f.query + "”." : u.noSaved + ".")),
          h("p", { className: "note" }, f.query ? u.noResultsHint : u.savedHint),
          h("button", { type: "button", className: "btn-t", onClick: () => setF({ query: "", cat: "all" }) }, u.clearF)
        )
      : h(
          "ul",
          { className: "list", ref: list },
          grouped
            ? CATS.map(c => {
                const m = vis.filter(s => s.cat === c.id);
                return m.length ? h(Frag, { key: c.id }, h("li", { className: "list-h" }, c[lang]), m.map(item)) : null;
              })
            : vis.map(item),
          med.length > 0 && h(Frag, null, h("li", { className: "list-h" }, u.mixMeds), med.map(item))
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
