/* ===== Emergency: the panel. Its texts and numbers are in data/emergency.js ===== */
// Whose numbers come first: where the device is, by its time zone; if that says nothing, the app's language.
const HERE = (function () {
  let z = "";
  try {
    z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch (e) {}
  if (
    /^Brazil\/|^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Porto_Acre|Boa_Vista|Rio_Branco|Eirunepe|Araguaina|Noronha)$/.test(
      z
    )
  )
    return "br";
  if (
    /^US\/|^Canada\/|^America\/(Kentucky|Indiana|North_Dakota)\/|^Pacific\/Honolulu$|^America\/(New_York|Detroit|Louisville|Fort_Wayne|Indianapolis|Chicago|Menominee|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Puerto_Rico|Toronto|Montreal|Thunder_Bay|Nipigon|Rainy_River|Atikokan|Iqaluit|Halifax|Glace_Bay|Moncton|Goose_Bay|St_Johns|Blanc-Sablon|Winnipeg|Rankin_Inlet|Resolute|Regina|Swift_Current|Edmonton|Cambridge_Bay|Yellowknife|Inuvik|Creston|Dawson_Creek|Fort_Nelson|Whitehorse|Dawson|Vancouver)$/.test(
      z
    )
  )
    return "us";
  if (/^Europe\/|^Arctic\/|^Atlantic\/(Azores|Madeira|Canary|Reykjavik|Faroe|Faeroe)$/.test(z)) return "eu";
  return "";
})();
// The countries, the reader's own first. Where the device's country is not known, the language decides.
function countries(lang) {
  const base = lang === "pt" ? ["br", "eu", "us"] : ["us", "eu", "br"];
  return HERE ? [HERE].concat(base.filter(p => p !== HERE)) : base;
}
// The Portuguese steps name Brazil's number. In another known country they name that country's, the same as on the button above them.
function hereCall(t, p) {
  return p === "br" ? t : t.replace(/\b192(?: \(SAMU\))?/g, CALLS[p][0][0]);
}
function Call({ c, lang }) {
  return h(
    "a",
    { className: "call" + (c[2] === "talk" ? " call-t" : ""), href: "tel:" + c[0].replace(/[^0-9]/g, "") },
    h(Icon, { n: "phone" }),
    h("span", null, h("strong", null, c[0]), h("small", null, typeof c[1] === "string" ? c[1] : c[1][lang]))
  );
}
// The crisis lines of the reader's own country.
const crisisLines = lang => CALLS[countries(lang)[0]].filter(c => c[2] === "talk");
// A metronome to see, hear and feel. Works with animations switched off, because here the movement is the information.
function Rhythm({ lang }) {
  const e = EMG_UI[lang],
    [on, setOn] = useState(""),
    [beat, setBeat] = useState(0),
    [left, setLeft] = useState(5),
    [secs, setSecs] = useState(0),
    [snd, setSnd] = useState(true),
    ctx = useRef(null),
    hear = useRef(true);
  hear.current = snd;
  const beep = f => {
    try {
      if (navigator.vibrate) navigator.vibrate(on === "cpr" ? 35 : 120);
    } catch (x) {}
    const c = ctx.current;
    if (!c || !hear.current) return;
    try {
      const o = c.createOscillator(),
        g = c.createGain(),
        t = c.currentTime;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + 0.1);
    } catch (x) {}
  };
  useEffect(() => {
    if (!on) return;
    const ms = on === "cpr" ? RHYTHM.cpr.ms : 1000,
      t0 = performance.now();
    let n = 0,
      id = 0;
    const tick = () => {
      setSecs(Math.floor((performance.now() - t0) / 1000));
      if (on === "cpr") {
        setBeat(n + 1);
        beep(n % 2 ? 660 : 880);
      } else {
        const k = n % 5;
        setLeft(5 - k);
        if (k === 0) {
          setBeat(b => b + 1);
          beep(520);
        }
      }
      n++;
      const now = performance.now() - t0;
      if (n * ms < now - ms) n = Math.ceil(now / ms);
      id = setTimeout(tick, Math.max(0, n * ms - now));
    };
    tick();
    return () => clearTimeout(id);
  }, [on]);
  // The screen stays on while the rhythm runs.
  useEffect(() => {
    if (!on || !navigator.wakeLock) return;
    let lock = null,
      over = false;
    const ask = () => {
      if (document.visibilityState === "visible")
        navigator.wakeLock
          .request("screen")
          .then(l => {
            if (over) l.release();
            else lock = l;
          })
          .catch(() => {});
    };
    ask();
    document.addEventListener("visibilitychange", ask);
    return () => {
      over = true;
      document.removeEventListener("visibilitychange", ask);
      if (lock) lock.release().catch(() => {});
    };
  }, [on]);
  useEffect(
    () => () => {
      if (ctx.current && ctx.current.close) ctx.current.close();
    },
    []
  );
  const go = k => {
    if (on === k) {
      setOn("");
      return;
    }
    if (!ctx.current) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (A)
        try {
          ctx.current = new A();
        } catch (x) {}
    }
    if (ctx.current && ctx.current.resume) ctx.current.resume();
    setBeat(0);
    setLeft(5);
    setSecs(0);
    setOn(k);
  };
  return h(
    "div",
    { className: "rhy" + (on ? " on on-" + on : "") },
    h(
      "div",
      { className: "row-h" },
      h("h3", { className: "h3" }, e.rhy),
      h(
        "button",
        { type: "button", className: "link", onClick: () => setSnd(x => !x) },
        h(Icon, { n: snd ? "sound" : "mute" }),
        snd ? e.sound : e.mute
      )
    ),
    h(
      "div",
      { className: "rhy-b" },
      [
        ["cpr", "heart", e.cpr],
        ["breath", "breath", e.breath]
      ].map(k =>
        h(
          "button",
          { key: k[0], type: "button", className: "rhy-k", "aria-pressed": on === k[0], onClick: () => go(k[0]) },
          h(Icon, { n: on === k[0] ? "pause" : k[1] }),
          k[2]
        )
      )
    ),
    on &&
      h(
        "div",
        { className: "rhy-s swap", key: on },
        h(
          "div",
          { className: "rhy-l" },
          h(
            "span",
            { key: beat, className: "rhy-d" + (beat % 2 ? " odd" : "") },
            h("b", null, on === "cpr" ? e.push : left === 5 ? e.blow : left)
          ),
          h("span", { className: "rhy-t" }, Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0"))
        ),
        h("p", null, on === "cpr" ? e.cprN : e.breathN)
      )
  );
}
function EmergencyBody({ lang, u, id, setId }) {
  const e = EMG_UI[lang],
    sub = id && byId(id),
    info = sub ? EMERGENCY[sub.emgKey || sub.cat] : GENERAL,
    order = countries(lang),
    tell = t => hereCall(t, order[0]),
    // Each block marks its terms anew. The numbers and buttons have none.
    block = () => {
      const seen = new Set();
      return t => marked(tell(t), lang, seen);
    },
    act = block(),
    anyT = block(),
    sign = block(),
    recT = block(),
    also = block();
  const names = SUBSTANCES.slice().sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang)),
    more = sub ? sub.se.filter(s => s.d && !s.later) : [],
    [any, setAny] = useState(false),
    [from, setFrom] = useState(false),
    src = Array.from(new Set((info.src || []).concat(EMG_SRC_ALL)), k => EMG_SRC[k]);
  // k: 0 the numbers of the reader's own country that stay in view, 1 its other numbers, right after them, 2 all numbers of another place.
  const place = (p, k) =>
    h(
      "div",
      { key: p + k, className: "call-p" + (k === 0 ? " call-1" : "") },
      k !== 1 && h("span", { className: "call-w" }, PLACES[p][lang]),
      CALLS[p].filter(c => k === 2 || (c[2] === "now") === (k === 0)).map(c => h(Call, { key: c[0], c, lang }))
    );
  return h(
    "div",
    { className: "emg-c" },
    place(order[0], 0),
    place(order[0], 1),
    h(
      "p",
      { className: "call-o" },
      h("span", null, u.emgElse),
      order.slice(1).map(p => h("a", { key: p, href: "tel:" + CALLS[p][0][0] }, h("b", null, CALLS[p][0][0]), " ", PLACES[p][lang]))
    ),
    h(
      "div",
      { className: "emg-q" },
      h("span", { className: "set-l" }, u.emgWhat),
      h(
        Select,
        { value: id, label: u.emgWhat, onChange: setId },
        h("option", { value: "" }, u.emgUnk),
        names.map(s => h("option", { key: s.id, value: s.id }, s.name[lang]))
      )
    ),
    h(
      "div",
      { key: id || "any", className: "swap emg-i", style: { "--from": ".9rem" } },
      h(
        "div",
        { className: "emg-do" },
        h("h3", { className: "h3" }, u.emgActions),
        h(
          "ol",
          null,
          info.actions[lang].map((s, i) => h("li", { key: i, style: { "--i": i } }, act(s)))
        ),
        sub &&
          h(
            "div",
            { className: "any" + (any ? " is-open" : "") },
            h("button", { type: "button", className: "link", "aria-expanded": any, onClick: () => setAny(o => !o) }, u.emgAny, h(Chevron)),
            h(
              "div",
              { className: "fold" },
              h(
                "div",
                null,
                h(
                  "ul",
                  null,
                  ANY_CASE[lang].map((s, i) => h("li", { key: i }, anyT(s)))
                )
              )
            )
          )
      ),
      h(
        "div",
        null,
        h("h3", { className: "h3" }, u.emgSigns),
        h(
          "ul",
          null,
          info.signs[lang].map((s, i) => h("li", { key: i }, sign(s)))
        )
      )
    ),
    h(Rhythm, { lang }),
    h(
      "div",
      { className: "rec" },
      h("h3", { className: "h3" }, e.rec),
      h("p", { className: "note" }, e.recN),
      h(
        "ol",
        null,
        RECOVERY[lang].map((s, i) => h("li", { key: i }, recT(s)))
      )
    ),
    more.length > 0 &&
      h(
        "div",
        { className: "hazards" },
        h("h3", { className: "h3" }, u.emgAlso + ": " + short(sub, lang)),
        h(
          "ul",
          { className: "ses" },
          more.map(s =>
            h("li", { key: s.en[0] }, h("p", { className: "se-t" }, also(s[lang][0])), h("p", { className: "se-d" }, also(s[lang][1])))
          )
        )
      ),
    h(
      "div",
      { className: "calls" },
      order.slice(1).map(p => place(p, 2))
    ),
    h(
      "div",
      { className: "emg-s" + (from ? " is-open" : "") },
      h(
        "button",
        { type: "button", className: "link", "aria-expanded": from, onClick: () => setFrom(o => !o) },
        put1(u.emgSrc, EMG_CHECKED[lang]),
        h(Chevron)
      ),
      h(
        "div",
        { className: "fold" },
        h(
          "div",
          null,
          h("h3", { className: "h3" }, u.emgSrcSteps),
          h(SourceList, { list: src, lang }),
          h("h3", { className: "h3" }, u.emgSrcCalls),
          h("p", { className: "note" }, u.emgSrcNote),
          h(SourceList, { list: CALL_SRC, lang })
        )
      )
    ),
    h("p", { className: "note" }, u.emgDisc),
    h(TermCard, { lang, u, at: id })
  );
}
