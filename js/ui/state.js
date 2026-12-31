/* ===== What the app remembers, and who may change it =====
   Everything the app keeps in mind while it is open, sorted by subject. Each hook below owns one subject: it alone holds the value, and it
   hands out the value together with the few things that can be done to it. App() in js/ui/app.js asks the owner and never sets a value
   itself, so whatever changes a value is found in one place.

     usePrefs    the settings and the saved substances: the only things kept on the device
     useToast    the short message at the foot
     useSearch   what is typed, filtered and sorted in one finder
     useLayers   what is open over the page: one panel, one enlarged drawing
     useBackKey  the entries in the browser's history that let the phone's Back button close things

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

/* ===== One finder: { query, cat, sort } =====
   The app has two: the list of substances, and the one inside a panel that asks for a substance.
   set(p): changes a part. begin(p): starts afresh, with p. forget(): empties the search field, and leaves the filter and the order. */
function useSearch() {
  const [f, setF] = useState(FRESH);
  return {
    f,
    set: useFn(p => setF(v => Object.assign({}, v, p))),
    begin: useFn(p => setF(Object.assign({}, FRESH, p))),
    forget: useFn(() => setF(v => (v.query ? Object.assign({}, v, { query: "" }) : v)))
  };
}

/* ===== What is open over the page =====
   panel: null or { id, for, about, out }. id: find, ask, pick, set or emg. for: what an answer in "ask" is for, a or b (compare) or with (a pair).
   about: the substance Emergency assumes, "" for none. zoom: null or { i, out }, i being the form of the specimen shown.
   out plays the closing movement; then the panel or the drawing goes.

   show(id, more): opens a panel. hide(now): closes it, at once if now is true; gone() runs when it has gone. drop(): it goes together with
   the page under it. about(id): another substance for Emergency. enlarge(i), unzoom(now): the drawing. */
function useLayers(gone) {
  const [panel, setPanel] = useState(null),
    [zoom, setZoom] = useState(null),
    timers = useRef({});
  const show = useFn((id, more) => {
    clearTimeout(timers.current.panel);
    setPanel(Object.assign({ id }, more));
  });
  const hide = useFn(now => {
    clearTimeout(timers.current.panel);
    if (now === true || calm()) {
      setPanel(null);
      gone();
    } else {
      setPanel(p => p && Object.assign({}, p, { out: true }));
      timers.current.panel = setTimeout(() => {
        setPanel(p => (p && p.out ? null : p));
        gone();
      }, 240);
    }
  });
  const drop = useFn(() => setPanel(null)),
    about = useFn(id => setPanel(p => p && Object.assign({}, p, { about: id })));
  const enlarge = useFn(i => {
    clearTimeout(timers.current.zoom);
    setZoom({ i });
  });
  const unzoom = useFn(now => {
    clearTimeout(timers.current.zoom);
    if (now === true) {
      setZoom(null);
      return;
    }
    setZoom(z => z && { i: z.i, out: true });
    timers.current.zoom = setTimeout(() => setZoom(z => (z && z.out ? null : z)), calm() ? 0 : 220);
  });
  return { panel, zoom, show, hide, drop, about, enlarge, unzoom };
}

/* ===== The phone's Back button =====
   It closes what is open, then returns to Explore, and only then leaves. Each open layer has its own entry in the browser's history, which says
   nothing about the substance. Skipped inside a frame, where the history is another page's.
   layers: how many are open. close(): closes the topmost one, and answers false when there was none. */
function useBackKey(layers, close) {
  const lvl = useRef((history.state && history.state.guide) || 0);
  useEffect(() => {
    if (FRAMED) return;
    try {
      while (lvl.current < layers) {
        history.pushState({ guide: lvl.current + 1 }, "");
        lvl.current++;
      }
    } catch (e) {}
  }, [layers]);
  const back = useFn(e => {
    const to = (e.state && e.state.guide) || 0,
      was = lvl.current;
    lvl.current = to;
    if (to >= was) return; // that was Forward
    if (close() === false)
      try {
        history.go(-to - 1);
      } catch (x) {}
  });
  useEffect(() => {
    if (FRAMED) return;
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
}
