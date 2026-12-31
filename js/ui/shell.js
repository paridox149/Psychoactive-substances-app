/* ===== The shell: what holds the app up =====
   The screen the reader is given when something breaks, the lists the whole app is built on, the reading place carried over when the
   site is updated while someone has it open, and three small things every part of the app asks about the screen itself.
   The app and its movement are in js/ui/app.js and js/ui/screen.js; what the bars look like is in js/ui/chrome.js. */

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

/* ===== The lists the app is built on =====
   NAV: the sections of one substance, in order, and their words in js/text.js. MODES: the four tabs. FRESH: an untouched search. */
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
