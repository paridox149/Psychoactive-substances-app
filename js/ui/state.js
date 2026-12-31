/* ===== What the app remembers, and who may change it =====
   Everything the app keeps in mind while it is open, sorted by subject. Each hook below owns one subject: it alone holds the value, and it
   hands out the value together with the few things that can be done to it. App() in js/ui/app.js asks the owner and never sets a value
   itself, so whatever changes a value is found in one place.

     usePrefs      the settings, the saved substances and the reader's medicines: the only things kept on the device
     useToast      the short message at the foot
     useSearch     what is typed, filtered and sorted in one finder
     useLayers     what is open over the page: one panel, one enlarged drawing
     useBackKey    the entries in the browser's history that let the phone's Back button close things
     useSubstance  the substance on the page, the ones before it, and what was chosen on its page
     useCompare    the two sides of Compare
     useMix        the list in Mix

   Where the reader is on the page has its owner in js/ui/screen.js: usePlace. Which of the four tabs is open is kept by App() itself.

   Something new to remember goes to the owner of its subject, with a named way to change it. What one part of the page needs only while
   it is on screen, such as whether a box is unfolded, stays in that part. */

/* ===== Settings =====
   prefs: the settings as stored. theme: "dark" or "light", decided from the setting, the device and paper. put(p): changes some of them; p
   is the part that changes, or a function that gets the settings and returns that part. keep(id, on, list): saves a substance or lets it go; with list "meds"
   the same for a medicine the reader takes. */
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
  // The lists are read again before every change: another tab of the guide may have added to them.
  const put = useFn(p =>
    setPrefs(o => {
      const n = Object.assign({}, o);
      try {
        const s = JSON.parse(localStorage.getItem(PREF_KEY));
        for (const k in LISTS) if (Array.isArray(s[k])) n[k] = ownList(s[k], k);
      } catch (e) {}
      return Object.assign(n, typeof p === "function" ? p(n) : p);
    })
  );
  const keep = useFn((id, on, list) => {
    const k = list || "saved";
    put(o => ({ [k]: !on ? o[k].filter(x => x !== id) : o[k].indexOf(id) < 0 ? o[k].concat(id) : o[k] }));
  });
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
   panel: null or { id, for, about, out }. id: find, ask, pick, meds, set or emg. for: what an answer in "ask" is for, a or b (compare) or with
   (a pair). about: the substance Emergency assumes, "" for none. zoom: null or { i, out }, i being the form of the specimen shown.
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
   It closes what is open, then returns to Explore, and only then leaves. Each open layer has its own entry in the browser's history, which
   says nothing about the substance. Skipped inside a frame, where the history is another page's.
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
    if (linked() !== null) return; // a shared link was put into the address: js/ui/start.js opens it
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

/* ===== The substance on the page =====
   at: { id, recent, dose, riskDose, opened } and what was chosen on the page of this substance alone (UNASKED). recent: the ones read
   before, the latest first. opened: the sections unfolded in the short view. The dose of the effects and of the risks and the unfolded
   sections are kept from one substance to the next; the rest starts afresh with each.

   Choosing and showing are two moments, because the page may still be moving. choose(id) notes what is wanted and returns the function
   that puts it on the page. want.current: the one chosen last. chose.current: whether the reader has chosen one at all; before that the
   guide shows one by itself, and Emergency must not assume it was taken. Both are only read elsewhere. */
const UNASKED = { mixWith: "", showMech: false, radarDose: "all", mind: "neutral", place: "neutral" };
function useSubstance() {
  const [at, setAt] = useState(() =>
      Object.assign({ id: PLACE.selId || "mescaline", recent: [], dose: 0, riskDose: 2, opened: {} }, UNASKED)
    ),
    want = useRef(at.id),
    chose = useRef(!!PLACE.chose),
    put = p => setAt(s => Object.assign({}, s, p));
  const choose = useFn(id => {
    const was = want.current;
    want.current = id;
    chose.current = true;
    return () => {
      if (id === was) return;
      setAt(s => Object.assign({}, s, UNASKED, { id, recent: [was].concat(s.recent.filter(x => x !== was && x !== id)).slice(0, 6) }));
    };
  });
  return {
    at,
    want,
    chose,
    choose,
    setDose: useFn(dose => put({ dose })),
    setRiskDose: useFn(riskDose => put({ riskDose })),
    // Without a second substance there is nothing to explain.
    setMixWith: useFn(mixWith => put(mixWith ? { mixWith } : { mixWith, showMech: false })),
    setShowMech: useFn(showMech => put({ showMech })),
    setRadarDose: useFn(radarDose => put({ radarDose })),
    setMind: useFn(mind => put({ mind })),
    setPlace: useFn(place => put({ place })),
    setOpened: useFn((id, on) => setAt(s => Object.assign({}, s, { opened: Object.assign({}, s.opened, { [id]: on }) })))
  };
}

/* ===== Compare =====
   cmp: { a, b, dose, turns, own }. The two sides are never the same substance. own: the reader chose them; until then side a follows the
   substance being read. turns: how often the sides were swapped, for the turning arrow.
   follow(id): opened from the tabs. against(id): opened from the page of a substance, to be compared with something. */
function useCompare() {
  const [cmp, setCmp] = useState(PLACE.cmp || { a: "mescaline", b: "cocaine", dose: "med", turns: 0, own: false }),
    change = f => setCmp(c => Object.assign({}, c, f(c)));
  return {
    cmp,
    // The substance of the other side takes the place it leaves free.
    setSide: useFn((k, id) =>
      change(c => {
        const o = k === "a" ? "b" : "a";
        return { own: true, [k]: id, [o]: c[o] === id ? c[k] : c[o] };
      })
    ),
    swap: useFn(() => change(c => ({ own: true, a: c.b, b: c.a, turns: c.turns + 1 }))),
    setDose: useFn(dose => change(() => ({ dose }))),
    follow: useFn(id => change(c => (c.own ? {} : { a: id, b: c.b !== id ? c.b : id === "mescaline" ? "cocaine" : "mescaline" }))),
    against: useFn(id => change(c => ({ own: true, a: id, b: c.b !== id ? c.b : c.a === id ? "cocaine" : c.a })))
  };
}

/* ===== The list in Mix: at most MIX_MAX, each once =====
   has(id), fits(id): is it in the list, and could it be. put(list): another list. back(was, all): undoes a change; what was added since
   then stays, unless all is true. */
function useMix() {
  const [ids, setIds] = useState(PLACE.mixIds || []),
    has = id => ids.indexOf(id) >= 0;
  return {
    ids,
    has,
    fits: id => has(id) || ids.length < MIX_MAX,
    put: useFn(l => setIds(l)),
    toggle: useFn(id => setIds(l => (l.indexOf(id) >= 0 ? l.filter(x => x !== id) : l.concat(id).slice(0, MIX_MAX)))),
    drop: useFn(id => setIds(l => l.filter(x => x !== id))),
    back: useFn((was, all) => setIds(l => (all ? was : was.concat(l.filter(x => was.indexOf(x) < 0)).slice(0, MIX_MAX))))
  };
}
