/* ===== The page ===== */
function Preview() {
  const root = document.documentElement,
    [lang, setLang] = useState(PREFS.lang),
    [theme, setTheme] = useState(PREFS.theme === "light" ? "light" : "dark"),
    [moves, setMoves] = useState(PREFS.motion),
    w = W[lang],
    other = lang === "pt" ? "en" : "pt";
  MOTION.off = !moves; // read by calm()
  useLayoutEffect(() => {
    root.lang = lang === "pt" ? "pt-BR" : "en";
    root.dataset.look = theme;
    root.dataset.motion = moves ? "on" : "off";
    document.querySelector('meta[name="theme-color"]').content = PAINT[theme].page;
    document.title = w.title;
  }, [lang, theme, moves]);
  useEffect(() => {
    const key = () => (root.dataset.by = "key"),
      tap = () => (root.dataset.by = "touch");
    addEventListener("keydown", key);
    addEventListener("pointerdown", tap);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", tap);
    };
  }, []);
  return h(
    "div",
    { className: "app is-vert pv" },
    h(SpecimenDefs),
    h(
      "header",
      { className: "pv-bar" },
      h("div", { className: "pv-title" }, h("h1", { className: "brand" }, w.title), h("p", { className: "brand-s" }, w.sub)),
      h(
        "div",
        { className: "tools" },
        h(Tool, { icon: moves ? "pause" : "play", label: moves ? w.motionOn : w.motionOff, onClick: () => setMoves(!moves) }),
        h(Tool, { icon: theme === "dark" ? "sun" : "moon", label: w.theme, onClick: () => setTheme(theme === "dark" ? "light" : "dark") }),
        h("button", { type: "button", className: "tool", "aria-label": other.toUpperCase() + ": " + w.lang, title: w.lang, lang: other === "pt" ? "pt-BR" : "en", onClick: () => setLang(other) }, h("b", null, other.toUpperCase()))
      )
    ),
    h("main", null, h(Living, { lang, theme, u: UI[lang], moves }))
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(Preview));
