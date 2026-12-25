/* ===== The page ===== */
const IDEAS = ["galaxy", "backgrounds", "brain", "map", "recovery"],
  IDEA_ICON = ["pv-g", "pv-l", "pv-s", "pv-m", "pv-r"];
function useWide() {
  const q = "(min-width:900px)",
    [on, set] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q),
      f = () => set(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return on;
}
function Preview() {
  const root = document.documentElement,
    [lang, setLang] = useState(PREFS.lang),
    [theme, setTheme] = useState(PREFS.theme === "light" ? "light" : "dark"),
    [moves, setMoves] = useState(PREFS.motion),
    [at, setAt] = useState(0),
    wide = useWide(),
    w = W[lang],
    u = UI[lang];
  MOTION.off = !moves; // read by calm()
  useLayoutEffect(() => {
    root.lang = lang === "pt" ? "pt-BR" : "en";
    root.dataset.look = theme;
    root.dataset.motion = moves ? "on" : "off";
    document.querySelector('meta[name="theme-color"]').content = PAINT[theme].page;
    document.title = w.title;
  }, [lang, theme, moves]);
  // Which idea is being looked at
  useEffect(() => {
    let due = 0;
    const look = () => {
      due = 0;
      let n = 0;
      IDEAS.forEach((id, i) => {
        if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.45) n = i;
      });
      if (innerHeight + scrollY > document.body.scrollHeight - 4) n = IDEAS.length - 1;
      setAt(n);
    };
    const f = () => {
      if (!due) due = requestAnimationFrame(look);
    };
    addEventListener("scroll", f, { passive: true });
    addEventListener("resize", f);
    const key = () => (root.dataset.by = "key"),
      tap = () => (root.dataset.by = "touch");
    addEventListener("keydown", key);
    addEventListener("pointerdown", tap);
    f();
    return () => {
      removeEventListener("scroll", f);
      removeEventListener("resize", f);
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", tap);
    };
  }, []);
  const go = (e, i) => {
    e.preventDefault();
    document.getElementById(IDEAS[i]).scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  };
  const all = { lang, theme, u, moves, wide },
    back = useBack(at);
  return h(
    "div",
    { className: "app is-vert pv" },
    h(SpecimenDefs),
    h(
      "header",
      { className: "pv-bar" },
      h("div", { className: "pv-title" }, h("h1", { className: "brand" }, w.title), h("p", { className: "brand-s" }, w.sub)),
      h(
        "nav",
        { className: "tabs", "aria-label": w.navL },
        h("span", { className: "tabs-i" + (back ? " back" : ""), style: { "--i": at }, "aria-hidden": true }),
        IDEAS.map((id, i) =>
          h("a", { key: id, className: "tab", href: "#" + id, "aria-current": at === i ? "true" : undefined, onClick: e => go(e, i) }, h("i", null, h(Icon, { n: IDEA_ICON[i] })), w.nav[i])
        )
      ),
      h(
        "div",
        { className: "tools" },
        h(Tool, { icon: moves ? "pause" : "play", label: moves ? w.motionOn : w.motionOff, onClick: () => setMoves(!moves) }),
        h(Tool, { icon: theme === "dark" ? "sun" : "moon", label: w.theme, onClick: () => setTheme(theme === "dark" ? "light" : "dark") }),
        h("button", { type: "button", className: "tool", "aria-label": (lang === "pt" ? "EN" : "PT") + ": " + w.lang, title: w.lang, lang: lang === "pt" ? "en" : "pt-BR", onClick: () => setLang(lang === "pt" ? "en" : "pt") }, h("b", null, lang === "pt" ? "EN" : "PT"))
      )
    ),
    h("main", null, h(Galaxy, all), h(Living, all), h(Brain, all), h(PairMap, all), h(Recovery, all))
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(Preview));
