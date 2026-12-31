/* ===== Preferences: kept on this device. How the app looks and what the reader saves on purpose, never what was opened. ===== */
const VERSION = "6.12",
  PREF_KEY = "psychoactive-guide",
  SIZES = [0.8, 0.9, 1, 1.12, 1.25, 1.4, 1.6];
// The lists a reader keeps on purpose, and what may be in each.
const LISTS = { saved: id => !!byId(id), meds: id => MY_MEDICINES.indexOf(id) >= 0 };
function ownList(list, k) {
  return (Array.isArray(list) ? list : []).filter((id, i, a) => LISTS[k](id) && a.indexOf(id) === i);
}
const PREFS = (function () {
  const d = {
    lang: /^pt/i.test(navigator.language || "") ? "pt" : "en",
    theme: "dark",
    size: 2,
    layoutS: "v",
    layoutL: "h",
    detail: "",
    short: false,
    motion: true,
    rules: true,
    saved: [],
    meds: []
  };
  try {
    const s = JSON.parse(localStorage.getItem(PREF_KEY)) || {};
    for (const k in d) if (typeof s[k] === typeof d[k]) d[k] = s[k];
  } catch (e) {}
  if (!SIZES[d.size]) d.size = 2;
  if (!UI[d.lang]) d.lang = "en";
  if (["dark", "light", "auto"].indexOf(d.theme) < 0) d.theme = "dark";
  if (d.layoutS !== "h") d.layoutS = "v";
  if (d.layoutL !== "v") d.layoutL = "h";
  for (const k in LISTS) d[k] = ownList(d[k], k);
  return d;
})();
// Some browsers and previews refuse to store anything. Then the app says so instead of promising to remember.
const KEEPS = (function () {
  try {
    const k = PREF_KEY + "-test";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
})();
function savePrefs(p) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p));
  } catch (e) {}
}

/* ===== Small helpers ===== */
const DOSES = ["low", "med", "high"],
  MOTION = { off: !PREFS.motion };
// "Muscimol (Amanita muscaria)" -> ["Muscimol", "Amanita muscaria"]
function splitName(n) {
  const m = /^(.*?)\s*\((.+)\)\s*$/.exec(n);
  return m ? [m[1], m[2]] : [n, ""];
}
function short(x, lang) {
  return splitName(x.name[lang])[0];
}
function put1(t, x) {
  return t.replace("{x}", x);
}
function calm() {
  return MOTION.off || !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
}
// A function that never changes identity but always runs its latest version, so parts of the page need not redraw with the whole app.
function useFn(fn) {
  const r = useRef(fn);
  r.current = fn;
  return useRef(function () {
    return r.current.apply(null, arguments);
  }).current;
}
// Animates the page between two states where the browser supports it; otherwise just updates. kind picks the movement in the
// stylesheet (html[data-vt]); "plain" updates at once, for things tapped in quick succession, because the browser swallows taps
// while it animates a whole page. after() runs once the new state is on the page. Returns a promise for the end of the movement.
let vtNow = null;
function morph(update, after, kind) {
  const root = document.documentElement,
    run = () => {
      ReactDOM.flushSync(update);
      if (after) after();
    };
  if (kind === "plain" || calm() || !document.startViewTransition || document.hidden) {
    root.classList.remove("vt-old");
    run();
    return Promise.resolve();
  }
  root.dataset.vt = kind || "fade";
  try {
    const t = document.startViewTransition(() => {
      run();
      root.classList.remove("vt-old");
    });
    const end = () => {
      if (vtNow === t) {
        vtNow = null;
        delete root.dataset.vt;
      }
    };
    vtNow = t;
    t.ready.catch(() => {});
    t.updateCallbackDone.catch(() => {});
    return t.finished.then(end, end);
  } catch (e) {
    delete root.dataset.vt;
    root.classList.remove("vt-old");
    run();
    return Promise.resolve();
  }
}
// A touch during a transition ends it, so the page answers at once.
function cutShort() {
  if (vtNow)
    try {
      vtNow.skipTransition();
    } catch (e) {}
}
// Paper shows everything at once: what is folded, and what draws itself only when it is reached.
const PAPER = { on: false, all: new Set() };
["beforeprint", "afterprint"].forEach(n =>
  window.addEventListener(n, () => {
    PAPER.on = n === "beforeprint";
    ReactDOM.flushSync(() => PAPER.all.forEach(f => f(PAPER.on)));
  })
);
function usePaper() {
  const [p, setP] = useState(PAPER.on);
  useEffect(() => {
    PAPER.all.add(setP);
    return () => {
      PAPER.all.delete(setP);
    };
  }, []);
  return p;
}
// [ref, seen]: seen turns true the first time the element is on screen, so an entrance plays once, when it can be watched.
function useSeen() {
  const paper = usePaper();
  const ref = useRef(null),
    [seen, setSeen] = useState(calm);
  useEffect(() => {
    const el = ref.current;
    if (seen || !el) return;
    if (!window.IntersectionObserver) {
      setSeen(true);
      return;
    }
    const ob = new IntersectionObserver(
      es => {
        if (es.some(e => e.isIntersecting)) {
          setSeen(true);
          ob.disconnect();
        }
      },
      { rootMargin: "0px 0px -5% 0px" }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, [seen]);
  return [ref, seen || paper];
}
// 0 to 1 once run is true.
function useGrow(run, ms) {
  const [p, setP] = useState(() => (run && calm() ? 1 : 0)),
    paper = usePaper();
  useEffect(() => {
    if (!run) return;
    if (calm()) {
      setP(1);
      return;
    }
    let id = 0,
      t0 = 0;
    const f = t => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / ms);
      setP(1 - Math.pow(1 - k, 3));
      if (k < 1) id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [run]);
  return paper ? 1 : p;
}
function Seen({ className, children, tag }) {
  const [ref, seen] = useSeen();
  return h(tag || "div", { ref, className: (className || "") + (seen ? " go" : " wait") }, children);
}
function Count({ n, unit }) {
  const [ref, seen] = useSeen(),
    paper = usePaper(),
    v = useTween([seen ? n : 0], 700)[0];
  return h("span", { ref }, Math.round(paper ? n : v) + (unit || ""));
}
// Animates a box from its old height to its new one when dep changes. A change that interrupts another starts from wherever the box is.
// still: when this changes too (another substance, another language) the box takes its new height at once, so what is below stays put.
function useSmoothHeight(dep, still) {
  const ref = useRef(null),
    rest = useRef(null),
    busy = useRef(false),
    kept = useRef(still);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.ResizeObserver) return;
    const ob = new ResizeObserver(() => {
      if (!busy.current) rest.current = el.offsetHeight;
    });
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = busy.current ? el.getBoundingClientRect().height : rest.current;
    el.style.transition = "none";
    el.style.height = "auto";
    el.style.overflow = "";
    const to = el.offsetHeight,
      other = kept.current !== still;
    rest.current = to;
    kept.current = still;
    if (from === null || other || Math.abs(from - to) < 2 || calm()) {
      busy.current = false;
      el.style.transition = "";
      return;
    }
    busy.current = true;
    el.style.overflow = "hidden";
    el.style.height = from + "px";
    void el.offsetHeight;
    el.style.transition = "height .4s cubic-bezier(.22,.8,.28,1)";
    el.style.height = to + "px";
    const t = setTimeout(() => {
      busy.current = false;
      el.style.height = "auto";
      el.style.overflow = "";
      el.style.transition = "";
    }, 430);
    return () => clearTimeout(t);
  }, [dep]);
  return ref;
}
// Eases a list of numbers towards new targets, so chart shapes flow into each other.
function useTween(target, ms) {
  const from = useRef(target),
    raf = useRef(0),
    [cur, setCur] = useState(target),
    key = target.join(",");
  useEffect(() => {
    const a = from.current,
      b = target;
    if (calm() || a.length !== b.length) {
      from.current = b;
      setCur(b);
      return;
    }
    let t0 = 0;
    const step = ts => {
      if (!t0) t0 = ts;
      const k = Math.min(1, (ts - t0) / ms),
        e = 1 - Math.pow(1 - k, 3),
        now = b.map((v, i) => a[i] + (v - a[i]) * e);
      from.current = now;
      setCur(now);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [key]);
  return cur.length === target.length ? cur : target;
}
function useWidth() {
  const ref = useRef(null),
    [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setW(el.clientWidth);
    if (!window.ResizeObserver) return;
    const ob = new ResizeObserver(() => setW(el.clientWidth));
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return [ref, w];
}
// Tells a sideways strip which of its edges hides more, so only that edge fades.
function useEdges(ref, dep) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let due = 0;
    const look = () => {
      due = 0;
      const l = el.scrollLeft > 8,
        r = el.scrollLeft < el.scrollWidth - el.clientWidth - 8,
        m = (l ? "l" : "") + (r ? "r" : "");
      if (el.dataset.more !== m) el.dataset.more = m;
    };
    const f = () => {
      if (!due) due = requestAnimationFrame(look);
    };
    look();
    el.addEventListener("scroll", f, { passive: true });
    const ob = window.ResizeObserver ? new ResizeObserver(f) : null;
    if (ob) ob.observe(el);
    return () => {
      el.removeEventListener("scroll", f);
      if (ob) ob.disconnect();
      cancelAnimationFrame(due);
    };
  }, [dep]);
}
// [ref, stuck]: ref goes on an empty element right before a sticky one; stuck is true while that one is held at the top.
function useStuck() {
  const ref = useRef(null),
    [on, setOn] = useState(false);
  useEffect(() => {
    let due = 0;
    const look = () => {
        due = 0;
        const el = ref.current,
          n = el && el.nextElementSibling;
        if (n) setOn(n.getBoundingClientRect().top > el.getBoundingClientRect().bottom + 1);
      },
      f = () => {
        if (!due) due = requestAnimationFrame(look);
      };
    window.addEventListener("scroll", f, { passive: true });
    f();
    return () => {
      window.removeEventListener("scroll", f);
      cancelAnimationFrame(due);
    };
  }, []);
  return [ref, on];
}
// True when a marker last moved back (left or up) along its row.
function useBack(i) {
  const r = useRef([i, false]);
  if (r.current[0] !== i) r.current = [i, i < r.current[0]];
  return r.current[1];
}
