/* ===== If something breaks ===== */
class Safety extends React.Component {
  constructor(p) {
    super(p);
    this.state = { broken: false };
  }
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch(e) {
    console.error(e);
  }
  componentDidUpdate(p) {
    if (this.state.broken && p.on !== this.props.on) this.setState({ broken: false });
  }
  render() {
    if (!this.state.broken) return this.props.children;
    const l = PREFS.lang === "pt" || document.documentElement.lang === "pt-BR" ? "pt" : "en",
      say = x => (typeof x === "string" ? x : x[l]),
      order = countries(l);
    return h(
      "div",
      { className: "broken", role: "alert" },
      h("p", { className: "h3" }, UI[l].oops),
      h("p", { className: "note" }, this.props.on === undefined ? UI[l].oopsR : UI[l].oopsN),
      h("button", { type: "button", className: "btn-t", onClick: () => location.reload() }, UI[l].reload),
      h(
        "div",
        { className: "calls" },
        order.map(p =>
          h(
            "div",
            { key: p, className: "call-p" },
            h("span", { className: "call-w" }, PLACES[p][l]),
            CALLS[p].map(c =>
              h(
                "a",
                { key: c[0], className: "call", href: "tel:" + c[0].replace(/[^0-9]/g, "") },
                h("span", null, h("strong", null, c[0]), h("small", null, say(c[1])))
              )
            )
          )
        )
      )
    );
  }
}

/* ===== App ===== */
const NAV = [
  ["look", "navLook"],
  ["fx", "navFx"],
  ["risk", "navRisk"],
  ["mix", "navMix"],
  ["time", "navTime"],
  ["pharma", "navPharma"],
  ["met", "navMet"],
  ["src", "navSrc"]
];
const MODES = [
  ["explore", "explore"],
  ["compare", "compare"],
  ["mix", "mixShort"],
  ["durations", "durations"]
];
const FRESH = { query: "", cat: "all", sort: "default" };
const FRAMED = (function () {
  try {
    return window.top !== window.self;
  } catch (e) {
    return true;
  }
})();
/* When the site is updated while someone has it open, the page reloads by itself. window.claude.hot carries the reader's place over;
   it lives in the open page only and is never stored. */
const PLACE = {};
function comeBack(d) {
  const at = d && typeof d === "object" ? d : {},
    c = at.cmp || {};
  if (MODES.some(m => m[0] === at.mode)) PLACE.mode = at.mode;
  if (byId(at.selId)) PLACE.selId = at.selId;
  PLACE.chose = !!at.chose;
  if (Array.isArray(at.mixIds)) PLACE.mixIds = at.mixIds.filter((id, i, a) => entById(id) && a.indexOf(id) === i).slice(0, MIX_MAX);
  if (byId(c.a) && byId(c.b) && c.a !== c.b && DOSES.indexOf(c.dose) >= 0)
    PLACE.cmp = { a: c.a, b: c.b, dose: c.dose, turns: 0, own: !!c.own };
  if (at.at && at.y > 0) PLACE.back = { y: +at.y, at: { id: String(at.at.id || ""), f: +at.at.f || 0 } };
}
function useViewport() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const f = () => setW(window.innerWidth);
    window.addEventListener("resize", f);
    f();
    return () => window.removeEventListener("resize", f);
  }, []);
  return w;
}
// Night or day for the automatic theme: as the page around this one says (data-theme, set by Claude's viewer), otherwise as the device says.
function useNight() {
  const m = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null,
    e = document.documentElement,
    now = () => (/^(dark|light)$/.test(e.dataset.theme) ? e.dataset.theme === "dark" : !m || m.matches),
    [d, setD] = useState(now);
  useEffect(() => {
    const f = () => setD(now()),
      o = window.MutationObserver && new MutationObserver(f);
    if (o) o.observe(e, { attributes: true, attributeFilter: ["data-theme"] });
    if (m && m.addEventListener) m.addEventListener("change", f);
    return () => {
      if (o) o.disconnect();
      if (m && m.removeEventListener) m.removeEventListener("change", f);
    };
  }, []);
  return d;
}
// Moves the marker under the tab at pos. pos is fractional while a page is being swiped, so the marker follows the finger.
function moveInk(nav, pos, live) {
  if (!nav) return;
  const b = nav.querySelectorAll(".nav-b"),
    ink = nav.querySelector(".ink");
  if (!b.length || !ink) return;
  const i = Math.max(0, Math.min(b.length - 1, Math.floor(pos))),
    j = Math.min(b.length - 1, i + 1),
    t = Math.max(0, Math.min(1, pos - i)),
    mid = (p, q) => p + (q - p) * t,
    l = mid(b[i].offsetLeft, b[j].offsetLeft),
    w = mid(b[i].offsetWidth, b[j].offsetWidth),
    x = l + w / 2 - nav.clientWidth / 2;
  ink.style.transitionDuration = live ? "0s" : "";
  ink.style.width = w + "px";
  ink.style.transform = "translateX(" + l + "px)";
  if (live) nav.scrollLeft = x;
  else nav.scrollTo({ left: x, behavior: calm() ? "auto" : "smooth" });
}
function App() {
  const [prefs, setPrefs] = useState(PREFS),
    lang = prefs.lang,
    u = UI[lang],
    vw = useViewport(),
    wide = vw >= 1000,
    night = useNight(),
    theme = usePaper() ? "light" : prefs.theme === "auto" ? (night ? "dark" : "light") : prefs.theme;
  const horiz = (wide ? prefs.layoutL : prefs.layoutS) === "h",
    pager = !wide && horiz,
    detail = prefs.detail ? prefs.detail === "all" : wide,
    rem = SIZES[prefs.size] * (wide ? Math.max(14.5, Math.min(18, vw * 0.004 + 9.2)) : 14);
  // On wide screens room is counted in the reader's own text size, as a zoomed browser would: two columns, words in the header, a side-by-side heading.
  const room = vw / rem,
    split = vw >= 1200 && room >= 75,
    roomy = split && horiz,
    words = wide && room >= 81,
    mainW = wide ? Math.min(room - 1, 94) - 6.6 - Math.min(19.5, room * 0.27) : 0,
    tight = wide && mainW < 40;
  const [mode, setMode] = useState(PLACE.mode || "explore"),
    [selId, setSelId] = useState(PLACE.selId || "mescaline"),
    [recent, setRecent] = useState([]),
    [find, setFind] = useState(FRESH),
    [ask, setAsk] = useState(FRESH),
    [panel, setPanel] = useState(null),
    [zoom, setZoom] = useState(null);
  const [dose, setDose] = useState(0),
    [riskDose, setRiskDose] = useState(2),
    [mixWith, setMixWith] = useState(""),
    [showMech, setShowMech] = useState(false),
    [radarDose, setRadarDose] = useState("all"),
    [mind, setMind] = useState("neutral"),
    [place, setPlace] = useState("neutral");
  const [cmp, setCmp] = useState(PLACE.cmp || { a: "mescaline", b: "cocaine", dose: "med", turns: 0, own: false }),
    [mixIds, setMixIds] = useState(PLACE.mixIds || []),
    [emgId, setEmgId] = useState(""),
    [active, setActive] = useState("look"),
    [tuck, setTuck] = useState(0),
    [far, setFar] = useState(false),
    [toast, setToast] = useState({ t: "", on: false });
  const nav = useRef(null),
    hero = useRef(null),
    pages = useRef(null),
    chrome = useRef(null),
    top = useRef(null),
    bars = useRef({ mast: 0, pick: 0, nav: 0 }),
    turn = useRef({ y: 0, from: 0, dir: 0 }),
    hold = useRef(0),
    asked = useRef(""),
    want = useRef(selId),
    chose = useRef(!!PLACE.chose),
    spots = useRef({}),
    jump = useRef(-1),
    reading = useRef({ id: "", f: 0 }),
    timers = useRef({}),
    ex = mode === "explore";
  const sub = byId(selId),
    tn = React.useMemo(() => tone(sub.color, theme), [selId, theme]),
    glow = rgbOf(sub.color).join(","),
    root = document.documentElement,
    saved = prefs.saved.indexOf(selId) >= 0;
  MOTION.off = !prefs.motion;

  /* Preferences: apply, then keep. */
  useLayoutEffect(() => {
    root.dataset.look = theme;
    root.dataset.motion = prefs.motion ? "on" : "off";
    root.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = u.title + " v" + VERSION;
    root.style.setProperty("--fs", SIZES[prefs.size]);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = theme === "dark" ? "#0f0b19" : "#f5f3fa";
  }, [prefs, theme]);
  useEffect(() => {
    if (prefs !== PREFS) savePrefs(prefs);
  }, [prefs]);
  useLayoutEffect(() => {
    const f = () => root.classList.toggle("is-short", window.innerHeight / rem < 30);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, [rem]); // a phone on its side, or very large text
  const put = p =>
    setPrefs(o => {
      let s = null;
      try {
        s = JSON.parse(localStorage.getItem(PREF_KEY)).saved;
      } catch (e) {}
      const n = Array.isArray(s) ? Object.assign({}, o, { saved: s.filter(id => byId(id)) }) : o;
      return Object.assign({}, n, typeof p === "function" ? p(n) : p);
    });
  // A short message at the bottom, with an optional button.
  const say = (t, a, fn) => {
    clearTimeout(timers.current.toast);
    setToast({ t, a, fn, on: true });
    timers.current.toast = setTimeout(() => setToast(x => Object.assign({}, x, { on: false })), a ? 5200 : 2600);
  };
  const setLayout = v => {
    const at = active;
    morph(
      () => put(wide ? { layoutL: v } : { layoutS: v }),
      () => {
        if (wide || !ex) return;
        hold.current = Date.now() + 400;
        if (v === "h") {
          window.scrollTo(0, 0);
          const b = pages.current;
          if (b) b.scrollTo({ left: NAV.findIndex(n => n[0] === at) * b.clientWidth, behavior: "instant" });
          settle(0);
        } else if (at !== "look") goTo(at, true, true);
        else {
          window.scrollTo({ top: 0, behavior: "instant" });
          settle(0);
        }
      }
    );
    const t = v === "h" ? u.horiz + ". " + (wide ? u.horizL : u.horizS) : u.vert + ". " + (wide ? u.vertL : u.vertS);
    say(!wide && !ex ? u.explore + ": " + t.charAt(0).toLowerCase() + t.slice(1) : t);
  };
  const set = useFn(p => {
    if ("layoutS" in p || "layoutL" in p) setLayout(p.layoutS || p.layoutL);
    else if ("theme" in p) morph(() => put(p), null, "theme");
    else if ("lang" in p) morph(() => put(p));
    else put(p);
  });
  const flip = useFn(id => {
    id = id || selId;
    const on = prefs.saved.indexOf(id) >= 0;
    put(o => ({ saved: on ? o.saved.filter(x => x !== id) : o.saved.concat(id) }));
    if (on) say(u.savedOff, u.undo, () => put(o => ({ saved: o.saved.indexOf(id) < 0 ? o.saved.concat(id) : o.saved })));
    else say(KEEPS ? u.savedOn : u.savedTmp);
  });
  const clearSaved = () => {
    const was = prefs.saved;
    put({ saved: [] });
    setFind(f => (f.cat === "saved" ? Object.assign({}, f, { cat: "all" }) : f));
    say(u.savedGone, u.undo, () => put({ saved: was }));
  };

  /* Panels. panel = {id, for, out}: out plays the closing movement, then the panel goes. */
  const show = (id, x) => {
    clearTimeout(timers.current.panel);
    setPanel(Object.assign({ id }, x));
  };
  const clean = () => {
    if (!wide) setFind(v => (v.query ? Object.assign({}, v, { query: "" }) : v));
  };
  const hide = useFn(now => {
    clearTimeout(timers.current.panel);
    if (now === true || calm()) {
      setPanel(null);
      clean();
    } else {
      setPanel(p => p && Object.assign({}, p, { out: true }));
      timers.current.panel = setTimeout(() => {
        setPanel(p => (p && p.out ? null : p));
        clean();
      }, 240);
    }
  });
  // Emergency assumes the substance on screen only if the reader chose it. Before that nobody has said what was taken.
  const help = useFn(() => {
    setEmgId(ex && chose.current ? selId : "");
    show("emg");
  });
  // From the search: about names the substance typed with a word of danger, "" means something else, null nothing.
  const helpWith = useFn(about => {
    if (about === null) help();
    else {
      setEmgId(about);
      show("emg");
    }
  });
  const unzoom = useFn(() => {
    clearTimeout(timers.current.zoom);
    setZoom(z => z && { i: z.i, out: true });
    timers.current.zoom = setTimeout(() => setZoom(z => (z && z.out ? null : z)), calm() ? 0 : 220);
  });
  const enlarge = useFn(i => {
    clearTimeout(timers.current.zoom);
    setZoom({ i });
  });
  // Opens the finder for something other than opening a substance: a or b (compare), with (a pair).
  const askFor = useFn(to => {
    setAsk(FRESH);
    show("ask", { for: to });
  });
  const browse = useFn(cat => {
    setFind({ query: "", cat, sort: "default" });
    if (wide) {
      const l = document.querySelector(".side .list");
      if (l) l.scrollTop = 0;
    } else show("find");
  });

  /* Moving around */
  const settle = k => {
    turn.current.dir = 0;
    setTuck(k);
  };
  const wait = ms => {
    const look = t => {
      clearTimeout(timers.current.look);
      timers.current.look = setTimeout(() => window.dispatchEvent(new Event("scroll")), t);
    };
    hold.current = Date.now() + ms;
    look(ms + 20);
    window.addEventListener(
      "scrollend",
      () => {
        hold.current = Math.min(hold.current, Date.now() + 60);
        look(80);
      },
      { once: true }
    );
  };
  const goTo = (id, now, flat, bar) => {
    const still = now || calm(),
      move = still ? "instant" : "smooth";
    asked.current = id;
    if (pager && !flat) {
      const b = pages.current,
        k = NAV.findIndex(n => n[0] === id);
      if (!b) return;
      const here = Math.abs(b.scrollLeft - k * b.clientWidth) < 2;
      setActive(id);
      if (here) {
        if (!now) b.children[k].scrollTo({ top: 0, behavior: move });
        return;
      }
      jump.current = still ? -1 : k;
      b.scrollTo({ left: k * b.clientWidth, behavior: move });
      return;
    }
    const el = document.getElementById("sec-" + id);
    if (!el) return;
    setActive(id);
    wait(still ? 200 : 1300);
    if (wide) {
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - bars.current.head - rem), behavior: move });
      return;
    }
    settle(bar ? 1 : 2);
    window.scrollTo({
      top: Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - (bar ? bars.current.pick : 0) - bars.current.nav - bars.current.safe + rem * 0.9
      ),
      behavior: move
    });
  };
  // Puts the name of the substance at the top of the page.
  const showHero = () => {
    const el = hero.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top;
    if (wide) {
      if (y < bars.current.top || y > window.innerHeight * 0.6)
        window.scrollTo({ top: Math.max(0, y + window.scrollY - bars.current.top - rem * 4), behavior: "instant" });
      return;
    }
    wait(300);
    const b = bars.current,
      seen = b.pick + b.nav + b.safe,
      p = pager && pages.current && pages.current.children[0],
      at = Math.max(0, p ? y - p.getBoundingClientRect().top + p.scrollTop - seen : y + window.scrollY - seen),
      far1 = at > b.mast * 0.5;
    if (p) {
      pages.current.scrollTo({ left: 0, behavior: "instant" });
      p.scrollTop = far1 ? at : 0;
    } else window.scrollTo({ top: far1 ? at : 0, behavior: "instant" });
    settle(far1 ? 1 : 0);
  };
  // Opens a substance. keep (arrows) stays at the section being read, so entries can be flipped through; to names a section; otherwise its
  // name is shown.
  const open = useFn((id, o) => {
    o = o || {};
    if (!byId(id)) return;
    const r = hero.current && hero.current.getBoundingClientRect(),
      gone = !r || r.bottom < (wide ? bars.current.top : 70) || r.left >= vw || r.right <= 0,
      at = o.to ? o.to : o.keep && ex && gone ? (jump.current >= 0 ? NAV[jump.current][0] : active) : "",
      d = o.el && o.el.querySelector(".dish"),
      was = want.current;
    want.current = id;
    chose.current = true;
    if (d && !calm() && document.startViewTransition) {
      root.classList.add("vt-old");
      d.style.viewTransitionName = "specimen";
    }
    morph(
      () => {
        if (id !== was) {
          setSelId(id);
          setRecent(l => [was].concat(l.filter(x => x !== was && x !== id)).slice(0, 6));
          setMixWith("");
          setShowMech(false);
          setRadarDose("all");
          setMind("neutral");
          setPlace("neutral");
        }
        setMode("explore");
        setPanel(null);
        if (!wide) setFind(v => (v.query ? Object.assign({}, v, { query: "" }) : v));
      },
      () => {
        if (d) d.style.viewTransitionName = "";
        if (pager && pages.current)
          Array.from(pages.current.children).forEach((p, i) => {
            if (i || !o.keep || gone) p.scrollTop = o.dir ? Math.min(p.scrollTop, bars.current.mast) : 0;
          });
        if (at) goTo(at, true, false, !!o.dir);
        else if (!o.keep || gone || !ex) showHero();
        if (o.dir) freshen(o.dir);
        if (!ex) rescue();
      },
      d ? "pick" : o.dir ? "plain" : ex ? "step" : "mode"
    );
  });
  // Flipping through substances: the new page comes up under the bars at once, without holding back the next tap.
  const freshen = dir => {
    if (calm()) return;
    const w = wide
      ? document.querySelectorAll(".main>:not(.bar)")
      : pager && pages.current
        ? [pages.current.children[Math.round(pages.current.scrollLeft / pages.current.clientWidth)].firstChild]
        : document.querySelectorAll(".flow");
    Array.from(w).forEach(x => {
      if (x && x.animate)
        x.animate(
          [
            { opacity: 0.15, transform: pager ? "translateX(" + dir * 22 + "px)" : "translateY(8px)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 300, easing: "cubic-bezier(.22,.8,.28,1)" }
        );
    });
  };
  const openId = useFn(id => open(id)),
    flip1 = useFn(() => flip());
  // The arrows walk the list as filtered; if that leaves nowhere to go, they walk the whole list.
  const step = useFn(d => {
    const cur = want.current,
      vis = filterSort(find.query, find.cat, lang, find.sort, prefs.saved),
      list = vis.length > 1 && vis.some(s => s.id === cur) ? vis : filterSort("", "all", lang, find.sort),
      i = list.findIndex(s => s.id === cur);
    open(list[(i + d + list.length) % list.length].id, { keep: true, dir: d });
  });
  // Each tab remembers where it was being read; choosing it again goes to the top. Anything open over the page closes with it.
  // before() changes the state together with the tab, after() runs when the movement is over.
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    settle(0);
  };
  const leave = () => {
    const b = pages.current;
    spots.current[mode] = {
      id: selId,
      y: window.scrollY,
      left: b ? b.scrollLeft / b.clientWidth : -1,
      tops: b ? Array.from(b.children).map(p => p.scrollTop) : null,
      at: Object.assign({}, reading.current)
    };
  };
  const resume = m => {
    const g = spots.current[m],
      b = m === "explore" && pages.current;
    if (!g || (m === "explore" && g.id !== want.current) || !!b !== !!g.tops) {
      toTop();
      return;
    }
    wait(250);
    if (b) {
      b.scrollTo({ left: Math.round(g.left) * b.clientWidth, behavior: "instant" });
      Array.from(b.children).forEach((p, i) => {
        p.scrollTop = g.tops[i];
      });
      settle(g.tops[Math.round(g.left)] > bars.current.mast * 0.5 ? 1 : 0);
    } else {
      const s = m === "explore" && g.at.id && document.getElementById("sec-" + g.at.id),
        r = s && s.getBoundingClientRect(),
        y = r && g.y > 0 ? Math.max(0, window.scrollY + r.top + g.at.f * r.height - readLine()) : g.y;
      window.scrollTo({ top: y, behavior: "instant" });
      settle(y > bars.current.mast * 0.5 ? 1 : 0);
    }
  };
  const go = useFn((m, before, after) => {
    if (zoom) setZoom(null);
    if (m === mode) {
      if (before) before();
      if (panel) hide(true);
      window.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
      if (pager && ex && pages.current) {
        goTo("look", true);
        const p = pages.current.children[0];
        p.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
      }
      if (after) after();
      return;
    }
    const a = MODES.findIndex(x => x[0] === mode),
      b = MODES.findIndex(x => x[0] === m);
    leave();
    morph(
      () => {
        if (before) before();
        else if (m === "compare" && !cmp.own)
          setCmp(c => Object.assign({}, c, { a: selId, b: c.b === selId ? (selId === "mescaline" ? "cocaine" : "mescaline") : c.b }));
        setMode(m);
        setPanel(null);
      },
      () => {
        if (before) toTop();
        else resume(m);
        rescue();
      },
      !wide && horiz ? (b > a ? "next" : "prev") : "mode"
    ).then(() => {
      if (after) after();
    });
  });

  useEffect(() => {
    const b = PLACE.back;
    if (!b) return;
    PLACE.back = null;
    if (pager && ex) goTo(NAV.some(n => n[0] === b.at.id) ? b.at.id : "look", true);
    else {
      spots.current[mode] = { id: selId, y: b.y, left: -1, tops: null, at: b.at };
      resume(mode);
    }
  }, []);
  // The opening (js/intro.js) waits for the app and then makes way. Its Emergency button may be pressed before the app is there.
  useEffect(() => {
    const sos = () => {
      window.WANT_SOS = false;
      help();
    };
    if (window.WANT_SOS) sos();
    window.addEventListener("opening:sos", sos);
    if (window.OPENING) window.OPENING.ready();
    return () => window.removeEventListener("opening:sos", sos);
  }, []);
  useEffect(() => {
    PLACE.now = () => ({
      mode,
      selId,
      mixIds,
      cmp: { a: cmp.a, b: cmp.b, dose: cmp.dose, own: cmp.own },
      chose: chose.current,
      y: pager && ex ? 1 : window.scrollY,
      at: Object.assign({}, reading.current)
    });
  });

  /* Compare */
  const setSide = (k, id) =>
    setCmp(c => {
      const o = k === "a" ? "b" : "a";
      return Object.assign({}, c, { own: true, [k]: id, [o]: c[o] === id ? c[k] : c[o] });
    });
  const swapAB = useFn(() => setCmp(c => Object.assign({}, c, { own: true, a: c.b, b: c.a, turns: c.turns + 1 }))),
    cmpDose = useFn(d => setCmp(c => Object.assign({}, c, { dose: d })));
  const toCompare = useFn(() =>
    go(
      "compare",
      () => setCmp(c => Object.assign({}, c, { own: true, a: selId, b: c.b === selId ? (c.a === selId ? "cocaine" : c.a) : c.b })),
      () => askFor("b")
    )
  );
  const answer = useFn(id => {
    const k = panel && panel.for;
    if (k === "with") {
      setMixWith(id);
    } else if (k) setSide(k, id);
    hide();
  });

  /* Mix check */
  const toggleMix = useFn(id => {
    if (mixIds.indexOf(id) < 0 && mixIds.length >= MIX_MAX) {
      say(u.mixFull);
      return;
    }
    setMixIds(l => (l.indexOf(id) >= 0 ? l.filter(x => x !== id) : l.concat(id).slice(0, MIX_MAX)));
  });
  const addMix = useFn(() => {
    setAsk(FRESH);
    show("pick");
  });
  const undoMix = (was, all) => () => setMixIds(l => (all ? was : was.concat(l.filter(x => was.indexOf(x) < 0)).slice(0, MIX_MAX)));
  const dropMix = useFn(id => {
    const was = mixIds;
    setMixIds(l => l.filter(x => x !== id));
    say(put1(u.mixOff, short(entById(id), lang)), u.undo, undoMix(was));
    rescue(".node:nth-of-type(" + Math.max(1, Math.min(was.indexOf(id) + 1, was.length - 1)) + ") .node-x,.node-x,.node-add");
  });
  const clearMix = useFn(() => {
    const was = mixIds;
    setMixIds([]);
    say(u.mixGone, u.undo, undoMix(was));
    rescue(".node-add");
  });
  const third = useFn(ids => {
    const was = mixIds;
    go(
      "mix",
      () => setMixIds(ids),
      () => {
        addMix();
        if (was.some(x => ids.indexOf(x) < 0)) say(u.mixNew, u.undo, undoMix(was, true));
      }
    );
  });
  const joinMix = useFn(id => {
    const full = mixIds.indexOf(id) < 0 && mixIds.length >= MIX_MAX,
      l = full || mixIds.indexOf(id) >= 0 ? mixIds : mixIds.concat(id);
    go(
      "mix",
      () => {
        setMixIds(l);
        clean();
      },
      full ? () => say(u.mixFull) : l.length < 2 ? addMix : null
    );
  });
  const toMix = useFn(() => joinMix(selId));
  // A mix typed into the search takes the place of the one before it.
  const showMix = useFn(ids => {
    const was = mixIds;
    go(
      "mix",
      () => {
        setMixIds(ids);
        clean();
      },
      () => {
        if (was.some(x => ids.indexOf(x) < 0)) say(u.mixNew, u.undo, undoMix(was, true));
      }
    );
  });

  const drawHero = useFn(() => put(o => ({ rules: !o.rules }))),
    setWith = useFn(v => {
      setMixWith(v);
      if (!v) setShowMech(false);
    }),
    setAll = useFn(v => put({ detail: v ? "all" : "tap" })),
    askWith = useFn(() => askFor("with"));

  useEffect(() => {
    const f = e => {
      if (!/^(Shift|Control|Alt|Meta)$/.test(e.key)) root.dataset.by = "key";
      const el = e.target,
        t = (el.tagName || "").toLowerCase(),
        typing = t === "input" || t === "textarea" || t === "select";
      if (e.key === "Escape") {
        if (zoom) unzoom();
        else if (panel && !panel.out) hide();
        else if (typing && find.query) setFind(v => Object.assign({}, v, { query: "" }));
        else if (typing) el.blur();
        return;
      }
      if (typing || panel || zoom || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (ex && !e.shiftKey && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !el.closest("[role=radiogroup]")) {
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
        return;
      }
      if (!wide) return;
      if (e.key === "/") {
        e.preventDefault();
        const at = () => {
          const x = document.querySelector(".side .find-q input");
          if (x) {
            x.focus();
            x.select();
          }
        };
        if (ex) at();
        else go("explore", null, at);
      } else if (/^[1-4]$/.test(e.key)) go(MODES[e.key - 1][0]);
      else if (e.key === "e" || e.key === "E") help();
      else if ((e.key === "s" || e.key === "S") && ex) flip();
    };
    const p = e => {
      root.dataset.by = "touch";
      cutShort();
      root.style.setProperty("--vx", e.clientX + "px");
      root.style.setProperty("--vy", e.clientY + "px");
    }; // the theme change opens from where it was tapped
    window.addEventListener("keydown", f);
    window.addEventListener("pointerdown", p, true);
    return () => {
      window.removeEventListener("keydown", f);
      window.removeEventListener("pointerdown", p, true);
    };
  });
  useEffect(() => {
    if (wide && panel && panel.id === "find") setPanel(null);
    settle(0);
  }, [wide]);
  useEffect(() => {
    const f = () => {};
    document.addEventListener("touchstart", f, { passive: true });
    return () => document.removeEventListener("touchstart", f);
  }, []); // lets iOS show pressed states

  /* The phone's Back button closes what is open, then returns to Explore, and only then leaves. Each open layer has its own entry
     in the browser's history, which says nothing about the substance. Skipped inside a frame, where the history is another page's. */
  const lvl = useRef((history.state && history.state.guide) || 0),
    layers = (zoom && !zoom.out ? 1 : 0) + (panel && !panel.out ? 1 : 0) + (ex ? 0 : 1);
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
    if (zoom && !zoom.out) unzoom();
    else if (panel && !panel.out) hide();
    else if (!ex) go("explore");
    else
      try {
        history.go(-to - 1);
      } catch (x) {}
  });
  useEffect(() => {
    if (FRAMED) return;
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  /* Heights of the bars, so the page starts below them and headings stop under them. */
  useLayoutEffect(() => {
    const c = wide ? top.current : chrome.current,
      s = root.style;
    if (!c) return;
    const hOf = q => {
      const e = c.querySelector(q);
      return e ? e.offsetHeight : 0;
    };
    const f = () => {
      if (wide) {
        const bar = document.querySelector(".bar");
        bars.current = { mast: 0, pick: 0, nav: 0, safe: 0, head: c.offsetHeight, top: c.offsetHeight + (bar ? bar.offsetHeight : 0) };
        s.setProperty("--foot", "0px");
        s.setProperty("--toph", c.offsetHeight + "px");
        s.setProperty("--clear", bars.current.top + "px");
        return;
      }
      const row = c.querySelector(".bar-row"),
        nv = c.querySelector(".nav-w"),
        side = row && nv && row.offsetTop < nv.offsetTop + nv.offsetHeight && nv.offsetTop < row.offsetTop + row.offsetHeight,
        safe = parseFloat(getComputedStyle(c).paddingTop) || 0;
      bars.current = {
        mast: side ? 0 : hOf(".mast"),
        pick: side ? 0 : hOf(".bar-row"),
        nav: side ? Math.max(hOf(".nav-w"), hOf(".bar-row")) : hOf(".nav-w"),
        safe,
        top: 0
      };
      const tb = document.querySelector(".tabs");
      s.setProperty("--foot", (tb && tb.offsetWidth > tb.offsetHeight ? tb.offsetHeight : 0) + "px");
      s.setProperty("--chrome", c.offsetHeight + "px");
      s.setProperty("--mast", bars.current.mast + "px");
      s.setProperty("--pick", bars.current.pick + "px");
      s.setProperty("--clear", bars.current.pick + bars.current.nav + safe + "px");
    };
    f();
    if (!window.ResizeObserver) return;
    const ob = new ResizeObserver(f);
    ob.observe(c);
    return () => ob.disconnect();
  }, [wide, mode]);

  // The height on the screen at which a section counts as the one being read.
  const readLine = () => {
    const b = bars.current,
      from = wide ? b.top : b.nav + b.safe;
    return from + Math.max(rem * (wide ? 3 : 5), (window.innerHeight - from) * 0.24);
  }; // about where the eyes are: a quarter of the way down the free part of the screen
  /* Reading down tucks the bars away, scrolling up brings them back. Also tracks which section is being read. */
  const glide = (y, max) => {
    y = Math.max(0, Math.min(y, max));
    const g = turn.current,
      d = y - g.y;
    if (!d) return;
    const dir = d > 0 ? 1 : -1;
    if (dir !== g.dir) {
      g.dir = dir;
      g.from = g.y;
    }
    g.y = y;
    if (hold.current > Date.now()) return;
    if (y <= bars.current.mast * 0.5) setTuck(0);
    else if (Math.abs(y - g.from) < (dir > 0 ? 16 : 34)) setTuck(t => t || 1);
    else setTuck(dir > 0 ? 2 : 1);
  };
  useEffect(() => {
    if (pager && ex) return;
    let due = 0,
      last = window.scrollY;
    const run = () => {
      due = 0;
      const y = window.scrollY,
        max = root.scrollHeight - window.innerHeight;
      if (wide) {
        if (Math.abs(y - last) > 6) {
          setFar(y > 900 && y < last);
          last = y;
        }
      } else glide(y, max);
      if (!ex || hold.current > Date.now()) return;
      const line = readLine();
      let cur = NAV[0][0],
        r = null;
      NAV.forEach(n => {
        const el = document.getElementById("sec-" + n[0]),
          b = el && el.getBoundingClientRect();
        if (b && b.top < line) {
          cur = n[0];
          r = b;
        }
      });
      reading.current = r ? { id: cur, f: (line - r.top) / r.height } : { id: "", f: 0 };
      // At the very end several short sections share the screen: the one asked for wins, otherwise the last.
      if (max > 0 && y >= max - 4) {
        const el = asked.current && document.getElementById("sec-" + asked.current);
        cur =
          el &&
          el.getBoundingClientRect().top < window.innerHeight * 0.8 &&
          NAV.findIndex(n => n[0] === asked.current) >= NAV.findIndex(n => n[0] === cur)
            ? asked.current
            : "src";
      } else asked.current = "";
      setActive(cur);
    };
    const f = () => {
      if (!due) due = requestAnimationFrame(run);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("scrollend", f);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("scrollend", f);
      cancelAnimationFrame(due);
    };
  }, [mode, selId, pager, wide, rem]);
  useEffect(() => {
    const box = pages.current;
    if (!pager || !ex || !box) return;
    let due = 0,
      idle = 0,
      finger = false,
      cur = box.clientWidth ? Math.round(box.scrollLeft / box.clientWidth) : 0;
    setActive((NAV[cur] || NAV[0])[0]);
    jump.current = -1;
    const land = () => {
      if (!box.clientWidth || finger) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = jump.current >= 0 ? jump.current : Math.round(pos);
      jump.current = -1;
      if (Math.abs(pos - k) > 0.01) box.scrollTo({ left: k * box.clientWidth, behavior: calm() ? "instant" : "smooth" });
    };
    const swipe = () => {
      due = 0;
      if (!box.clientWidth) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = Math.round(pos),
        far = jump.current;
      if (far < 0) moveInk(nav.current, pos, true);
      else if (Math.abs(pos - far) < 0.02) jump.current = -1;
      if (k !== cur && NAV[k]) {
        cur = k;
        if (far < 0) setActive(NAV[k][0]);
        const y = box.children[k].scrollTop;
        turn.current = { y, from: y, dir: 0 };
        setTuck(t => (y <= bars.current.mast * 0.5 ? 0 : t || 1));
      }
    };
    const f = e => {
      const t = e.target;
      if (t === box) {
        if (!due) due = requestAnimationFrame(swipe);
        clearTimeout(idle);
        idle = setTimeout(land, 160);
      } else if (t.classList && t.classList.contains("page") && t === box.children[cur]) {
        glide(t.scrollTop, t.scrollHeight - t.clientHeight);
        reading.current = { id: NAV[cur][0], f: t.scrollTop / t.scrollHeight };
      }
    };
    const down = () => {
        finger = true;
        jump.current = -1;
      },
      up = e => {
        finger = e.touches.length > 0;
        clearTimeout(idle);
        idle = setTimeout(land, 260);
      };
    box.addEventListener("scroll", f, { capture: true, passive: true });
    box.addEventListener("touchstart", down, { passive: true });
    box.addEventListener("touchend", up, { passive: true });
    box.addEventListener("touchcancel", up, { passive: true });
    return () => {
      box.removeEventListener("scroll", f, true);
      box.removeEventListener("touchstart", down);
      box.removeEventListener("touchend", up);
      box.removeEventListener("touchcancel", up);
      clearTimeout(idle);
      cancelAnimationFrame(due);
    };
  }, [pager, mode]);
  // Turning the phone, or changing the text size or the language, keeps the same lines on screen.
  const shape = useRef(""),
    form = [vw, prefs.size, lang].join("|");
  useLayoutEffect(() => {
    const was = shape.current;
    if (was === form) return;
    shape.current = form;
    if (!was || !ex) return;
    hold.current = Date.now() + 250;
    const g = reading.current;
    if (pager) {
      const b = pages.current,
        k = NAV.findIndex(n => n[0] === active),
        p = b && b.children[k];
      if (!p) return;
      b.scrollTo({ left: k * b.clientWidth, behavior: "instant" });
      if (g.id === active && was.split("|")[0] === form.split("|")[0]) p.scrollTop = g.f * p.scrollHeight;
      return;
    }
    const el = g.id && document.getElementById("sec-" + g.id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + r.top + Math.max(0, Math.min(1, g.f)) * r.height - readLine()),
      behavior: "instant"
    });
  }, [form]);
  const [fonts, setFonts] = useState(false),
    inked = useRef("");
  useEffect(() => {
    let on = true;
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(() => {
        if (on) setFonts(true);
      });
    return () => {
      on = false;
    };
  }, []);
  useLayoutEffect(() => {
    if (!ex) {
      inked.current = "";
      return;
    }
    const k = [lang, mode, pager, vw, prefs.size, fonts].join();
    moveInk(
      nav.current,
      NAV.findIndex(n => n[0] === active),
      (pager && jump.current < 0) || inked.current !== k
    );
    inked.current = k;
  }, [active, lang, mode, pager, vw, prefs.size, fonts]);
  useEdges(nav, lang + mode + wide);

  /* Pieces */
  const [main] = splitName(sub.name[lang]),
    len = Math.max.apply(
      null,
      main.split(/\s/).map(w => w.length * (/^[A-Z]{2,}$/.test(w) ? 1.3 : 1)) // capitals are wider: MDMA
    ),
    snug = !wide && room < 28 && ((room - 11) * 1.72) / len < 1.45,
    shared = { sub, lang, u }; // snug: the name would not fit beside the specimen
  const findSet = useFn(p => setFind(v => Object.assign({}, v, p))),
    askSet = useFn(p => setAsk(v => Object.assign({}, v, p))),
    pickItem = useFn((id, el) => open(id, { el })),
    toPart = useFn((id, to) => open(id || selId, { to })),
    act = { emg: helpWith, mix: showMix, med: joinMix, part: toPart },
    actEmg = { emg: helpWith };
  const finder = x =>
    h(
      Finder,
      Object.assign({ u, lang, theme, sel: [selId], f: find, setF: findSet, saved: prefs.saved, recent, act, onPick: pickItem }, x)
    );
  const tool = (k, label, fn, body) =>
    h("button", { key: k, type: "button", className: "tool tool-" + k, "aria-label": label, title: label, onClick: fn }, body);
  const tools = h(
    "div",
    { className: "tools" },
    wide && tool("emg", u.emgBtn, help, h(Frag, null, h(Icon, { n: "alert" }), words && u.emgBtn)),
    (!wide || split) &&
      tool(
        "lay",
        horiz ? u.toV : u.toH,
        () => setLayout(horiz ? "v" : "h"),
        h("span", { className: "turn", key: horiz }, h(Icon, { n: horiz ? "h" : "v" }))
      ),
    tool(
      "set",
      u.setT + ": " + u.sizeT.toLowerCase(),
      () => show("set"),
      h("span", { className: "aa", "aria-hidden": true }, "A", h("small", null, "A"))
    ),
    tool(
      "theme",
      theme === "dark" ? u.toLight : u.toDark,
      () => set({ theme: theme === "dark" ? "light" : "dark" }),
      h("span", { className: "turn", key: theme }, h(Icon, { n: theme === "dark" ? "sun" : "moon" }))
    ),
    tool(
      "lang",
      words ? u.langName : (lang === "en" ? "PT" : "EN") + ": " + u.langName,
      () => set({ lang: lang === "en" ? "pt" : "en" }),
      words ? h(Frag, null, h(Icon, { n: "globe" }), u.langBtn) : h("b", null, lang === "en" ? "PT" : "EN")
    )
  );
  const picker = h(
    "button",
    {
      type: "button",
      className: "pick",
      style: { "--pl": main.length },
      "aria-haspopup": "dialog",
      "aria-label": u.choose + ": " + sub.name[lang],
      onClick: () => show("find")
    },
    h(Dish, { form: sub.look.forms[0], ring: tn.c, small: true }),
    h("span", { className: "pick-n" }, h("span", { key: selId }, main)),
    h(Icon, { n: "search" })
  );
  const arrows = [-1, 1].map(d =>
    h(
      "button",
      {
        key: d,
        type: "button",
        className: "sq sq-step",
        "aria-label": d < 0 ? u.prev : u.next,
        title: d < 0 ? u.prev : u.next,
        onClick: () => step(d)
      },
      h(Icon, { n: d < 0 ? "left" : "right" })
    )
  );
  const tabs = h(
    "nav",
    { className: "nav slides", ref: nav, "aria-label": main },
    NAV.map(n =>
      h(
        "button",
        { key: n[0], type: "button", className: "nav-b", "aria-current": active === n[0] ? "true" : undefined, onClick: () => goTo(n[0]) },
        u[n[1]]
      )
    ),
    h("i", { className: "ink", "aria-hidden": true })
  );
  const part = {
    look: () =>
      h(
        Frag,
        null,
        h(Rules, { u, open: prefs.rules, onToggle: drawHero }),
        h(
          "header",
          { className: "hero", ref: hero, style: { "--len": len } },
          h("div", { className: "stain", key: selId, "aria-hidden": true }),
          h(Hero, Object.assign({ saved, onSave: flip1, onCompare: toCompare, onMix: toMix, onBrowse: browse, onZoom: enlarge }, shared))
        ),
        h(
          "button",
          { type: "button", className: "sos", onClick: help },
          h(Icon, { n: "alert" }),
          h("span", null, u.emgTitle),
          h("i", { className: "chev-r" }, h(Icon, { n: "right" }))
        ),
        h(Appearance, Object.assign({ onZoom: enlarge }, shared))
      ),
    fx: () => h(Effects, Object.assign({ dose, setDose, detail, setDetail: setAll }, shared)),
    risk: () => h(Risk, Object.assign({ riskDose, setRiskDose }, shared)),
    mix: () => h(Mixing, Object.assign({ mixWith, setMixWith: setWith, showMech, setShowMech, open: openId, third, ask: askWith }, shared)),
    time: () => h(OverTime, Object.assign({ color: tn.c, rem, roomy, radarDose, setRadarDose, mind, setMind, place, setPlace }, shared)),
    pharma: () => h(Pharmacology, shared),
    met: () => h(Metrics, shared),
    src: () => h(Frag, null, h(Sources, shared), h("p", { className: "foot" }, u.disc))
  };
  const other = () =>
    h(
      Frag,
      null,
      mode === "compare"
        ? h(CompareView, {
            lang,
            theme,
            u,
            roomy,
            rem,
            a: cmp.a,
            b: cmp.b,
            dose: cmp.dose,
            turns: cmp.turns,
            setDose: cmpDose,
            ask: askFor,
            swap: swapAB
          })
        : mode === "mix"
          ? h(MixView, { u, lang, theme, rem, big: wide, ids: mixIds, add: addMix, drop: dropMix, clear: clearMix, open: openId })
          : h(DurationsView, { lang, theme, u, now: selId, cols: wide ? (roomy ? 2 : 1) : vw >= 640 ? 2 : 1, open: openId }),
      h("p", { className: "foot" }, u.disc)
    );
  const safe = x => h(Safety, { on: mode + selId + cmp.a + cmp.b + mixIds.join() + lang }, x);
  const at = MODES.findIndex(m => m[0] === mode),
    backw = useBack(at),
    forT =
      panel && panel.id === "ask"
        ? panel.for === "a"
          ? u.askA
          : panel.for === "b"
            ? put1(u.askB, short(byId(cmp.a), lang))
            : put1(u.askW, main)
        : "";

  return h(
    "div",
    {
      className:
        "app " +
        (wide ? "is-wide" : "is-phone") +
        (horiz ? " is-horz" : " is-vert") +
        (roomy ? " wide" : " slim") +
        (tight ? " tight" : "") +
        (snug ? " snug" : "") +
        (pager && ex ? " pager" : "") +
        (ex ? " stained" : " bare") +
        (tuck && !wide ? " tuck-" + tuck : ""),
      style: {
        "--main": mainW.toFixed(1) + "rem",
        "--c": tn.c,
        "--c-ink": tn.ink,
        "--c-on": tn.on,
        "--c-soft": "rgba(" + glow + (theme === "dark" ? ",.16)" : ",.2)"),
        "--c-glow": ex ? "rgba(" + glow + (theme === "dark" ? ",.3)" : ",.34)") : "var(--acc-soft)"
      }
    },
    h(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: e => {
          e.preventDefault();
          const m = document.querySelector("main");
          m.tabIndex = -1;
          m.focus({ preventScroll: true });
        }
      },
      u.skip
    ),
    h("p", { className: "vh", role: "status" }, ex ? sub.name[lang] : ""),
    h(SpecimenDefs),
    ex && h(Backdrop, { sub, dose, theme }),
    !ex && h("div", { className: "stain stain-app", "aria-hidden": true }),
    wide
      ? h(
          Frag,
          null,
          h(
            "header",
            { className: "top", ref: top },
            h(
              "div",
              { className: "top-in" },
              h("div", { style: { minWidth: 0 } }, h("p", { className: "brand" }, u.title), h("p", { className: "brand-s" }, u.sub)),
              h(Seg, { label: u.title, value: mode, onChange: m => go(m), options: MODES.map(m => [m[0], u[m[1]]]) }),
              tools
            )
          ),
          h(
            "div",
            { className: "wrap" },
            ex
              ? h(
                  "div",
                  { className: "layout" },
                  h("aside", { className: "side", "aria-label": u.choose }, finder({ side: true })),
                  h(
                    "main",
                    { id: "main", className: "main" },
                    h("div", { className: "bar" }, tabs, arrows),
                    safe(NAV.map(n => h(Frag, { key: n[0] }, part[n[0]]())))
                  )
                )
              : h("main", { id: "main", className: "solo", key: mode }, safe(other()))
          )
        )
      : h(
          Frag,
          null,
          h(
            "header",
            {
              className: "chrome",
              ref: chrome,
              onFocus: e => {
                if (tuck && e.target.matches && e.target.matches(":focus-visible") && !e.target.closest(".nav"))
                  setTuck(e.target.closest(".mast") ? 0 : 1);
              }
            },
            h("div", { className: "mast" }, h("p", { className: "brand" }, u.title), tools),
            ex && h("div", { className: "bar-row" }, picker, arrows),
            ex && h("div", { className: "nav-w" }, tabs)
          ),
          pager && ex
            ? h(
                "main",
                { id: "main", className: "pages", ref: pages, key: "pages" },
                NAV.map(n => h("div", { key: n[0], className: "page" }, h("div", { className: "page-in" }, safe(part[n[0]]()))))
              )
            : h(
                "main",
                { id: "main", className: "flow", key: ex ? "ex" : mode },
                safe(ex ? NAV.map(n => h(Frag, { key: n[0] }, part[n[0]]())) : other())
              ),
          h(
            "nav",
            { className: "tabs", "aria-label": u.title, style: { "--i": at } },
            h("i", { className: "tabs-i" + (backw ? " back" : ""), "aria-hidden": true }),
            MODES.map(m =>
              h(
                "button",
                {
                  key: m[0],
                  type: "button",
                  className: "tab",
                  "aria-current": mode === m[0] ? "page" : undefined,
                  onClick: () => go(m[0])
                },
                h("i", null, h(TabIcon, { n: m[0] })),
                h("span", null, u[m[1]])
              )
            ),
            h(
              "button",
              { type: "button", className: "tab tab-emg", onClick: help },
              h("i", null, h(Icon, { n: "alert" })),
              h("span", null, u.emgBtn)
            )
          )
        ),
    panel &&
      panel.id === "find" &&
      !wide &&
      h(Sheet, { key: "find", kind: "find", title: u.choose, closeLabel: u.close, out: panel.out, onClose: hide }, finder()),
    panel &&
      panel.id === "ask" &&
      h(
        Sheet,
        { key: "ask", kind: "find", title: forT, closeLabel: u.close, out: panel.out, onClose: hide },
        h(Finder, {
          u,
          lang,
          theme,
          f: ask,
          setF: askSet,
          saved: prefs.saved,
          recent:
            panel.for === "with"
              ? null
              : [selId]
                  .concat(recent)
                  .filter(id => id !== (panel.for === "b" ? cmp.a : cmp.b))
                  .slice(0, 6),
          sel: panel.for === "with" ? [mixWith] : [cmp[panel.for]],
          skip: panel.for === "with" ? selId : panel.for === "b" ? cmp.a : null,
          meds: panel.for === "with",
          act: actEmg,
          onPick: answer
        })
      ),
    panel &&
      panel.id === "pick" &&
      h(
        Sheet,
        {
          key: "pick",
          kind: "find",
          title: u.mixPick,
          closeLabel: u.close,
          out: panel.out,
          onClose: hide,
          action: h(
            "button",
            { type: "button", className: "btn-t btn-p", onClick: () => hide() },
            u.mixDone + (mixIds.length ? " (" + mixIds.length + ")" : "")
          )
        },
        h(Finder, {
          u,
          lang,
          theme,
          multi: true,
          meds: true,
          saved: prefs.saved,
          sel: mixIds,
          f: ask,
          setF: askSet,
          act: actEmg,
          onPick: toggleMix
        })
      ),
    panel &&
      panel.id === "set" &&
      h(
        Sheet,
        { key: "set", kind: "set", title: u.setT, closeLabel: u.close, out: panel.out, onClose: hide },
        h(Settings, { u, lang, prefs, set, wide, horiz, detail, clearSaved, layouts: !wide || split })
      ),
    panel &&
      panel.id === "emg" &&
      h(
        Sheet,
        {
          key: "emg",
          kind: "emg",
          title: u.emgBtn,
          action: h("span", { className: "emg-w" }, PLACES[countries(lang)[0]][lang]),
          closeLabel: u.close,
          out: panel.out,
          onClose: hide
        },
        h(EmergencyBody, { lang, u, id: emgId, setId: setEmgId })
      ),
    zoom && h(Zoom, { sub, i: zoom.i, setI: i => setZoom({ i }), lang, u, out: zoom.out, onClose: unzoom }),
    h(
      "div",
      { className: "toast" + (toast.on ? " is-on" : ""), role: "status" },
      toast.t,
      toast.a &&
        h(
          "button",
          {
            type: "button",
            tabIndex: toast.on ? 0 : -1,
            onClick: () => {
              const f = toast.fn;
              setToast(x => Object.assign({}, x, { on: false }));
              if (f) f();
            }
          },
          toast.a
        )
    ),
    far &&
      wide &&
      ex &&
      !panel &&
      h(
        "button",
        {
          type: "button",
          className: "up",
          "aria-label": u.top,
          title: u.top,
          onClick: () => window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" })
        },
        h(Icon, { n: "up" })
      )
  );
}
