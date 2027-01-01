/* ===== Plain words =====
   A technical term in a text carries a dotted line. A tap opens a small card beside it that says what the word means. The words and their
   explanations: data/terms.js. The card says nothing about doses or mixing, and what was opened is never stored. */
const TERM_CARD = { show: () => {} };
function tapTerm(e) {
  if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  e.stopPropagation(); // the keys of the app stay out of it
  TERM_CARD.show(e.currentTarget);
}
// The text as children for h(), with its terms marked. seen: a Set for one section, so that each term is marked where it is first met.
// idle: the terms cannot be reached with Tab, for text that is partly cut off.
function marked(text, lang, seen, idle) {
  return splitTerms(text, lang, seen).map((p, i) =>
    typeof p === "string"
      ? p
      : h(
          "span",
          {
            key: i,
            className: "term",
            role: "button",
            tabIndex: idle ? -1 : 0,
            "aria-haspopup": "dialog",
            "data-term": p.id,
            onClick: tapTerm,
            onKeyDown: tapTerm
          },
          p.text
        )
  );
}
// The card itself, once per page or in the Emergency panel. It belongs to the page, so it scrolls along with its word. at: changes with the screen, which closes it.
function TermCard({ lang, u, at }) {
  const [el, setEl] = useState(null),
    box = useRef(null),
    word = useRef(null),
    t = el && TERMS.find(x => x.id === el.dataset.term);
  const shut = back => {
    if (back && word.current && word.current.isConnected) word.current.focus({ preventScroll: true });
    setEl(null);
  };
  TERM_CARD.show = x => setEl(now => (now === x ? null : x));
  useEffect(() => setEl(null), [at]);
  useLayoutEffect(() => {
    const card = box.current;
    if (!t || !card) return;
    word.current = el;
    el.dataset.on = "";
    // Below the word where there is room between the bars, otherwise on the side with more of it, and never past the edge of the screen.
    const page = card.offsetParent.getBoundingClientRect(),
      lines = el.getClientRects(),
      first = lines[0],
      last = lines[lines.length - 1],
      view = card.closest(".sheet-b"), // the Emergency panel scrolls by itself
      root = getComputedStyle(view || document.documentElement),
      high = view ? view.getBoundingClientRect() : { top: 0, bottom: window.innerHeight },
      gap = 8,
      top = first.top - high.top - (parseFloat(root.scrollPaddingTop) || 0) - gap,
      low = high.bottom - (parseFloat(root.scrollPaddingBottom) || 0) - last.bottom - gap,
      below = low >= card.offsetHeight || low >= top,
      line = below ? last : first,
      wide = card.offsetWidth,
      edge = (page.width - wide) / 2 < 16 ? (page.width - wide) / 2 : 16,
      mid = line.left + line.width / 2 - page.left,
      left = Math.max(edge, Math.min(page.width - wide - edge, mid - wide / 2));
    card.style.maxHeight = Math.max(below ? low : top, 160) + "px";
    card.style.left = left + "px";
    card.style.top = (below ? last.bottom + gap : first.top - gap - card.offsetHeight) - page.top + "px";
    card.style.setProperty("--x", mid - left + "px");
    card.dataset.side = below ? "low" : "top";
    card.focus({ preventScroll: true }); // read out by a screen reader
    const away = e => {
        if (!card.contains(e.target) && !el.contains(e.target)) shut();
      },
      // Tab goes on from the word, not from the end of the page.
      key = e => {
        if (e.key === "Escape") e.stopPropagation(); // the Emergency panel stays open
        if (e.key === "Escape" || e.key === "Tab") shut(true);
      },
      // Inside a page that scrolls by itself (horizontal layout) the card would stay behind.
      move = e => {
        if (e.target !== document && e.target.contains(el)) shut();
      },
      // Only a new width: on a phone the height also changes when the browser hides its bars.
      width = window.innerWidth,
      size = () => {
        if (window.innerWidth !== width) shut();
      };
    document.addEventListener("pointerdown", away, true);
    document.addEventListener("keydown", key, true);
    document.addEventListener("scroll", move, true);
    window.addEventListener("resize", size);
    return () => {
      delete el.dataset.on;
      document.removeEventListener("pointerdown", away, true);
      document.removeEventListener("keydown", key, true);
      document.removeEventListener("scroll", move, true);
      window.removeEventListener("resize", size);
    };
  }, [el]);
  if (!t) return null;
  return h(
    "div",
    {
      ref: box,
      key: t.id,
      className: "term-card",
      role: "dialog",
      tabIndex: -1,
      "aria-labelledby": "term-t",
      "aria-describedby": "term-x"
    },
    h("p", { id: "term-t", className: "term-t" }, t.name[lang]),
    h("p", { id: "term-x" }, t.txt[lang]),
    h("button", { type: "button", className: "term-c", "aria-label": u.close, onClick: () => shut(true) }, h(Icon, { n: "close" }))
  );
}
