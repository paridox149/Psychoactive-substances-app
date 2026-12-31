/* ===== What the app remembers, and who may change it =====
   Everything the app keeps in mind while it is open, sorted by subject. Each hook below owns one subject: it alone holds the value, and it
   hands out the value together with the few things that can be done to it. App() in js/ui/app.js asks the owner and never sets a value
   itself, so whatever changes a value is found in one place.

     usePrefs    the settings and the saved substances: the only things kept on the device
     useToast    the short message at the foot

   Where the reader is on the page has its owner in js/ui/screen.js: usePlace. Which of the four tabs is open is kept by App() itself. */

/* ===== Settings =====
   prefs: the settings as stored. theme: "dark" or "light", decided from the setting, the device and paper. put(p): changes some of them; p is
   the part that changes, or a function that gets the settings and returns that part. keep(id, on): saves a substance or lets it go. */
function usePrefs() {
  const [prefs, setPrefs] = useState(PREFS),
    night = useNight(),
    theme = usePaper() ? "light" : prefs.theme === "auto" ? (night ? "dark" : "light") : prefs.theme,
    root = document.documentElement;
  MOTION.off = !prefs.motion;
  // Apply, then keep.
  useLayoutEffect(() => {
    root.dataset.look = theme;
    root.dataset.motion = prefs.motion ? "on" : "off";
    root.lang = prefs.lang === "pt" ? "pt-BR" : "en";
    document.title = UI[prefs.lang].title + " v" + VERSION;
    root.style.setProperty("--fs", SIZES[prefs.size]);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = theme === "dark" ? "#0f0b19" : "#f5f3fa";
  }, [prefs, theme]);
  useEffect(() => {
    if (prefs !== PREFS) savePrefs(prefs);
  }, [prefs]);
  // The saved list is read again before every change: another tab of the guide may have added to it.
  const put = useFn(p =>
    setPrefs(o => {
      let s = null;
      try {
        s = JSON.parse(localStorage.getItem(PREF_KEY)).saved;
      } catch (e) {}
      const n = Array.isArray(s) ? Object.assign({}, o, { saved: s.filter(id => byId(id)) }) : o;
      return Object.assign({}, n, typeof p === "function" ? p(n) : p);
    })
  );
  const keep = useFn((id, on) =>
    put(o => ({ saved: !on ? o.saved.filter(x => x !== id) : o.saved.indexOf(id) < 0 ? o.saved.concat(id) : o.saved }))
  );
  return { prefs, theme, put, keep };
}

/* ===== The message at the foot =====
   say(text, action, fn): shows it for a moment; with an action it has a button that runs fn, and stays longer. hush(): takes it away. */
function useToast() {
  const [toast, setToast] = useState({ t: "", on: false }),
    timer = useRef(0),
    hush = useFn(() => setToast(x => Object.assign({}, x, { on: false })));
  const say = useFn((t, a, fn) => {
    clearTimeout(timer.current);
    setToast({ t, a, fn, on: true });
    timer.current = setTimeout(hush, a ? 5200 : 2600);
  });
  return { toast, say, hush };
}
