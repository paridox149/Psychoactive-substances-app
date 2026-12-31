/* ===== Ask the guide =====
   The row on a substance's page that opens the question box, and the box. askGuide (js/ask.js) says what fits the words that were typed;
   here it becomes rows. What is typed stays in this box and is gone when it closes.

   The answers of a substance are loaded when its box is opened: all of them together would weigh more than the rest of the guide. index.html
   names the files, which also lets sw.js keep them for use without internet. */
const askHas = id => !!PREPARED[id] || !!document.querySelector('link[rel="answers"][href$="/' + id + '.js"]');
function askLoad(id, done) {
  const s = document.createElement("script");
  s.src = "data/answers/" + id + ".js";
  s.onload = () => done(true);
  s.onerror = () => {
    s.remove(); // so that it can be tried again
    done(false);
  };
  document.head.append(s);
}
function AskRow({ sub, lang, u, onClick }) {
  return h(
    "button",
    { type: "button", className: "ans ask-go", "aria-haspopup": "dialog", onClick },
    h(Icon, { n: "ask" }),
    h("span", { className: "ans-t" }, u.askT, h("small", null, put1(u.askS, short(sub, lang)))),
    h("i", { className: "chev-r" }, h(Icon, { n: "right" }))
  );
}
// One prepared question; its answer unfolds. sos: the row to Emergency, for an answer about something that can become one.
function Question({ x, names, first, sos, lang, u }) {
  const [open, setOpen] = useState(!!first),
    was = useRef(open), // drawn once it was opened, so that 39 closed answers cost nothing
    sure = ASK_SURE[x.sure];
  was.current = was.current || open;
  return h(
    "li",
    { className: "ask-q" },
    h(
      Fold,
      { open, onToggle: () => setOpen(o => !o), title: x.q[lang] },
      was.current &&
        h(
          "div",
          { className: "ask-a" },
          x.sos && sos && h("ul", null, sos),
          h("p", { className: "read read-1" }, x.a[lang]),
          h("p", { className: "note" }, h("b", null, sure[lang] + ". "), lang === "pt" ? sure.dPt : sure.dEn),
          h(
            "div",
            null,
            h("h3", { className: "h3" }, u.sources),
            h(SourceList, { list: x.src.map(s => ({ ref: names[s], url: /^10\./.test(s) ? "https://doi.org/" + s : s })), lang })
          )
        )
    )
  );
}
function Questions({ sub, lang, u, act }) {
  const [text, setText] = useState(""),
    [q, setQ] = useState(""), // the same once the reader pauses, so that nothing jumps while a word is being written
    wrap = useRef(null),
    id = sub.id,
    [state, setState] = useState(PREPARED[id] ? "here" : "loading");
  useEffect(() => {
    if (state !== "loading") return;
    let on = true;
    askLoad(id, ok => on && setState(ok && PREPARED[id] ? "here" : "lost"));
    return () => (on = false);
  }, [state]);
  useEffect(() => {
    const t = setTimeout(() => setQ(text), 350);
    return () => clearTimeout(t);
  }, [text]);
  // Another question starts at the top of its answers.
  useEffect(() => {
    const l = wrap.current && wrap.current.querySelector(".list");
    if (l) l.scrollTop = 0;
  }, [q]);
  if (state !== "here")
    return h(
      "div",
      { className: "none" },
      h("p", { role: "status" }, state === "lost" ? u.askLost : u.askWait),
      state === "lost" && h("button", { type: "button", className: "btn-t", onClick: () => setState("loading") }, u.askAgain)
    );

  const r = askGuide(id, q, lang),
    list = PREPARED[id].list,
    // Emergency, crisis lines, mixes and parts of the page look as they do in the search.
    rows = x =>
      answers({ u, lang, act, now: id, read: Object.assign({ q: "?", about: id, score: { [id]: 1 }, guess: [], absent: [], unknown: [], mixes: [], parts: [] }, x) }), // prettier-ignore
    top = rows({
      danger: r.danger || r.crisis,
      crisis: r.crisis,
      mixes: r.mixes.map(ids => ({ ids, lvl: worstOf(ids) })),
      unknown: r.mixes.length ? r.unknown : [] // or the mix would look checked without one of its parts
    }),
    parts = rows({ parts: r.parts.map(p => Object.assign({}, p, { id })) }),
    sos = r.danger ? null : rows({ danger: true }).first,
    none = !!r.q && !r.hits.length && !top.first.length && !parts.first.length;
  const head = t => h("li", { className: "list-h" }, t),
    item = (x, first) => h(Question, { key: r.q + x.id, x, names: PREPARED[id].names, first, sos, lang, u }),
    pick = ids => ids.map(n => list.find(x => x.id === n)),
    terms = [splitName(sub.name.en)[0].toLowerCase()].concat(lang === "en" ? r.key.slice(0, 4) : []).join(" "); // PubMed reads English only
  // Go on the keyboard: at once, and on to the first row, which also puts the keyboard of a phone away.
  const enter = e => {
    e.preventDefault();
    if (!text.trim()) return;
    setQ(text);
    requestAnimationFrame(() => {
      const x = wrap.current && wrap.current.querySelector(".list :is(.ans,.call,.fold-b)");
      if (x) x.focus();
    });
  };
  return h(
    "div",
    { className: "find", ref: wrap },
    h(
      "form",
      { className: "find-q", role: "search", "aria-label": u.askT, onSubmit: enter },
      h(Icon, { n: "ask" }),
      h("input", {
        type: "search",
        value: text,
        placeholder: u.askPh,
        "aria-label": put1(u.askQ, short(sub, lang)),
        autoComplete: "off",
        enterKeyHint: "go",
        onChange: e => setText(e.target.value)
      }),
      text &&
        h(
          "button",
          {
            type: "button",
            className: "find-x",
            "aria-label": u.clear,
            onClick: () => {
              setText("");
              setQ("");
              wrap.current.querySelector("input").focus();
            }
          },
          h(Icon, { n: "close" })
        )
    ),
    !r.q && h("p", { className: "note" }, u.askHow),
    h(
      "p",
      { className: "vh", role: "status" },
      top.say
        .concat(parts.say, r.hits.length ? put1(r.hits.length === 1 ? u.askN1 : u.askN, r.hits.length) : none ? u.askNone : [])
        .join(". ")
    ),
    h(
      "ul",
      { className: "list" },
      top.first,
      r.fixed.length > 0 && h("li", { className: "ans-n" }, h("p", null, put1(u.askFixed, r.fixed.map(f => "“" + f[1] + "”").join(", ")))),
      none && h("li", { className: "ans-n" }, h("p", null, u.askNone)),
      pick(r.hits).map((x, i) => item(x, !i && r.open)),
      r.near.length > 0 &&
        h(
          Frag,
          null,
          head(u.askNear),
          pick(r.near).map(x => item(x))
        ),
      parts.first.length + r.lines.length > 0 &&
        h(
          Frag,
          null,
          head(u.askPage),
          parts.first,
          r.lines.map((l, i) =>
            h(Answer, {
              key: i,
              kind: "line",
              title: l.title || u[NAV.find(n => n[0] === l.to)[1]],
              sub: l.text,
              onClick: () => act.part(id, l.to)
            })
          )
        ),
      none &&
        h(
          "li",
          { className: "ans-w" },
          h(
            "a",
            {
              className: "ans",
              href: "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(terms),
              target: "_blank",
              rel: "noopener noreferrer"
            },
            h(Icon, { n: "search" }),
            h("span", { className: "ans-t" }, put1(u.askMed, terms), h("small", null, u.askMedS)),
            h(Icon, { n: "out" })
          )
        ),
      (!r.q || none) &&
        ASK_GROUPS.map(g => {
          const l = list.filter(x => x.about === g.id);
          return (
            l.length > 0 &&
            h(
              Frag,
              { key: g.id },
              head(g[lang]),
              l.map(x => item(x))
            )
          );
        })
    )
  );
}
