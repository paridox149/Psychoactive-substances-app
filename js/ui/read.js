/* ===== Read aloud =====
   Reads the page of a substance from its name to its end and marks the line being read. What is read is what stands on the page, taken from the
   page itself just before it is spoken, so it can never say anything else than the reader sees: the dose chosen, the short or the full view.
   What is closed, drawn or a source is not read, and the voice says so at the end of that section.

   Only a voice that works on the device itself is used (localService). Some browsers also offer voices that send every sentence to a company;
   where there is no other, nothing is read and the reader is told why. Nothing about reading is stored. */
const VOICE = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
if (VOICE) VOICE.getVoices(); // the list arrives late in some browsers: asked for now, it is there at the first tap

// The voice for a language, or undefined. The device's own choice first, then the country the text is written for. Apple lists joke voices
// among the real ones, so its plain ones go before the rest.
function deviceVoice(lang) {
  const land = lang === "pt" ? "pt-br" : "en-us",
    of = v => v.lang.replace("_", "-").toLowerCase(),
    rank = v => (v.default ? 4 : 0) + (of(v) === land ? 2 : 0) + (/^(Samantha|Luciana)/.test(v.name) ? 1 : 0);
  return VOICE.getVoices()
    .filter(v => v.localService && of(v).split("-")[0] === lang)
    .sort((a, b) => rank(b) - rank(a))[0];
}
// Resolves to the voice, waiting a moment for a list that has not arrived.
function findVoice(lang) {
  return new Promise(done => {
    const v = deviceVoice(lang);
    if (v || VOICE.getVoices().length) return done(v);
    const end = () => {
      clearTimeout(late);
      VOICE.removeEventListener("voiceschanged", end);
      done(deviceVoice(lang));
    };
    const late = setTimeout(end, 1500);
    VOICE.addEventListener("voiceschanged", end);
  });
}

/* Written for the eye, "100–175 μg" can be heard as "100 175 mg". Signs and units become words; no number is changed. */
const SPOKEN = {
  en: {
    to: " to ",
    about: "about ",
    under: "less than ",
    over: "more than ",
    times: " times ",
    and: " and ",
    per: " per kilogram",
    units: {
      mg: ["milligram", "milligrams"],
      μg: ["microgram", "micrograms"],
      g: ["gram", "grams"],
      mL: ["millilitre", "millilitres"],
      h: ["hour", "hours"],
      min: ["minute", "minutes"]
    }
  },
  pt: {
    to: " a ",
    about: "cerca de ",
    under: "menos de ",
    over: "mais de ",
    times: " vezes ",
    and: " e ",
    per: " por quilo",
    units: {
      mg: ["miligrama", "miligramas"],
      μg: ["micrograma", "microgramas"],
      g: ["grama", "gramas"],
      mL: ["mililitro", "mililitros"],
      h: ["hora", "horas"],
      min: ["minuto", "minutos"]
    }
  }
};
function spoken(text, lang) {
  const w = SPOKEN[lang],
    unit = (all, one, u, kg) => one + " " + w.units[u][one === "1" ? 0 : 1] + (kg ? w.per : "");
  return text
    .replace(/\u00a0/g, " ")
    .replace(/µ/g, "μ") // two signs that look the same
    .replace(/((?:[\d.,]*\d\s?[–-]\s?)?\d[\d.,]*)\s?(mg|μg|mL|min|g|h)(\/kg)?(?![\p{L}\d])/gu, unit)
    .replace(/μg/g, w.units.μg[1])
    .replace(/μ/g, "mu") // the receptor
    .replace(/–min(?!\p{L})/gu, "–" + w.units.min[1])
    .replace(/(\d)-(?=\d)/g, "$1–")
    .replace(/\s?–\s?(?=[~<>≈]?\d)|(?<=\p{L}s)–(?=\p{Ll}+s(?!\p{L}))/gu, w.to)
    .replace(/[~≈]\s?(?=\d)/g, w.about)
    .replace(/~/g, "")
    .replace(/<\s?(?=\d)/g, w.under)
    .replace(/>\s?(?=\d)/g, w.over)
    .replace(/\s?×\s?/g, w.times)
    .replace(/\s?→\s?/g, lang === "pt" ? " para " : " to ")
    .replace(/\s?&\s?/g, w.and);
}

/* The lines of the page, in the order in which they are read: { el, node, at, data, text, range, sec }. el is the block a line stands in,
   node and at the place where it begins, data what stood there. */
const READ_SKIP =
  "svg,.bar,[aria-hidden=true],.steps,.rules,.pill,.hero-d,.link,.acts-w,.sos,.ask,.btn-t,.seg,.sets,.scale,.lgd,.play,.srcs,.links"; // things to tap, drawings, sources
const READ_WHOLE = ".hero-name,.glance>div,.fact,.mix-n,.reag li>span,.fx-r,.risk-h,.lvg-b,.micro-h"; // a name and its value: one line, "Onset: 30–60 min"
const READ_SHUT = "[aria-expanded=false],[role=img]:not(.steps),.srcs";
const inLine = el => getComputedStyle(el).display === "inline";
function readLines(root, lang, rest) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
    blocks = [],
    cut = window.Intl && Intl.Segmenter && new Intl.Segmenter(lang, { granularity: "sentence" });
  let b = null;
  while (walk.nextNode()) {
    const node = walk.currentNode,
      p = node.parentElement,
      // Which dose the risk bars are for is said nowhere but on its button.
      dose = p.closest("#sec-risk .seg-btn[aria-checked=true]");
    if ((!dose && p.closest(READ_SKIP)) || getComputedStyle(p).visibility !== "visible") continue;
    let part = p;
    while (inLine(part) && (part.matches(".term") || !p.closest(READ_WHOLE))) part = part.parentElement;
    const el = p.closest(READ_WHOLE) || part;
    if (!b || b.el !== el) blocks.push((b = { el, text: "", spots: [] }));
    else if (b.part !== part && b.text.trim() && node.data.trim() && !el.matches(".hero-name")) b.text += ": ";
    b.part = part;
    b.spots.push({ node, at: b.text.length });
    b.text += node.data;
  }
  const lines = [];
  blocks.forEach(({ el, text, spots }) => {
    const sec = el.closest(".sec"),
      last = lines[lines.length - 1];
    if (last && last.sec && last.sec !== sec) closing(last.sec);
    (cut ? Array.from(cut.segment(text), s => [s.index, s.segment]) : [[0, text]]).forEach(([at, s]) => {
      const from = at + s.length - s.trimStart().length,
        to = at + s.trimEnd().length;
      if (!/[\p{L}\d]/u.test(s)) return;
      const place = i => {
          const x = spots.filter(o => o.at <= i).pop();
          return [x.node, Math.min(i - x.at, x.node.length)];
        },
        range = document.createRange(),
        [node, off] = place(from);
      range.setStart(node, off);
      range.setEnd(...place(to));
      lines.push({ el, sec, node, at: off, data: node.data, range, text: s.trim() });
    });
  });
  function closing(sec) {
    if (Array.from(sec.querySelectorAll(READ_SHUT)).some(x => getComputedStyle(x).visibility === "visible"))
      lines.push({ el: null, sec, node: sec, at: -1, data: undefined, text: rest });
  }
  return lines;
}
// Where to go on after a line. The page may have changed under it: another dose, a section folded. Then what stands in its place is read.
function lineAfter(lines, was) {
  const i = lines.findIndex(l => l.node === was.node && l.at === was.at && l.data === was.data);
  if (i >= 0) return i + 1;
  const near = was.up.find(e => e.isConnected);
  return lines.findIndex(l => l.el && (near.contains(l.el) || near.compareDocumentPosition(l.el) & Node.DOCUMENT_POSITION_FOLLOWING));
}

/* The reader owns what is being read. o: lang, u, say (the message at the foot), goTo (to a section), pager, at (changes with everything that
   ends the reading: tab, substance, language), over (something is open over the page: the voice waits).
   What comes back: on ("" not reading, "on", "wait"), start(), stop(), hold(), from(section). */
function useReader(o) {
  const [on, setOn] = useState(""),
    me = useRef({ turn: 0, line: null, voice: null, state: "", awake: null }).current,
    { u, lang } = o;
  const set = s => setOn((me.state = s));
  const mark = line => {
    const old = document.querySelector("[data-read]");
    if (old) delete old.dataset.read;
    const marks = window.CSS && CSS.highlights;
    if (marks) marks.delete("read");
    if (!line || !line.el) return;
    line.el.dataset.read = "";
    if (marks && window.Highlight) marks.set("read", new Highlight(line.range));
  };
  const hush = () => {
    me.turn++; // what the voice still reports belongs to an earlier turn
    VOICE.cancel();
    if (me.awake) me.awake.release().catch(() => {});
    me.awake = null;
  };
  const stop = useFn(() => {
    if (!me.state) return;
    hush();
    mark(null);
    me.line = null;
    set("");
  });
  const pause = useFn(() => {
    if (me.state !== "on") return;
    hush();
    set("wait");
  });
  // The part of the screen between the bars, and where a line is in it.
  const view = line => {
    const css = getComputedStyle(document.documentElement),
      r = line.range.getBoundingClientRect(),
      top = parseFloat(css.scrollPaddingTop) || 0,
      low = window.innerHeight - (parseFloat(css.scrollPaddingBottom) || 0);
    return { r, top, low, seen: r.bottom > top && r.top < low && r.right > 0 && r.left < window.innerWidth };
  };
  // The page follows the voice, unless the reader has scrolled away from the line before.
  const follow = line => {
    const { r, top, low } = view(line),
      page = line.el.closest(".page"),
      box = page || window;
    if (page && line.sec && (r.left < 0 || r.left >= window.innerWidth)) return o.goTo(line.sec.id.slice(4));
    if (r.top < top || r.bottom > low) box.scrollBy({ top: r.top - top - (low - top) * 0.15, behavior: calm() ? "instant" : "smooth" });
  };
  const stay = () => {
    if (!me.awake && navigator.wakeLock)
      navigator.wakeLock.request("screen").then(
        w => {
          if (me.awake || me.state !== "on") w.release();
          else me.awake = w;
        },
        () => {}
      );
  };
  const lines = () => readLines(document.getElementById("main"), lang, u.readRest);
  const place = line => {
    line.up = []; // what it stands in, should the page change under it
    for (let e = line.el || line.sec; e; e = e.parentElement) line.up.push(e);
    me.line = line;
    mark(line);
  };
  const say = (line, near) => {
    if (!line) return stop();
    if (line.el && near) follow(line);
    place(line);
    const turn = ++me.turn,
      mine = f => e => me.turn === turn && f(e),
      x = (me.words = new SpeechSynthesisUtterance(spoken(line.text, lang))); // kept, or Chrome forgets it and never says that it ended
    x.voice = me.voice;
    x.lang = me.voice.lang;
    const fail = () => {
      stop();
      o.say(u.readFail, u.close);
    };
    const late = me.spoke ? 0 : setTimeout(mine(fail), 8000); // some devices list a voice that never speaks
    x.onstart = () => {
      me.spoke = true;
      clearTimeout(late);
    };
    x.onend = mine(next);
    x.onerror = mine(e => (/^(interrupted|canceled)$/.test(e.error) ? pause() : fail()));
    VOICE.speak(x);
  };
  const next = () => {
    const was = me.line,
      all = lines(),
      i = lineAfter(all, was),
      // The line before was in sight, or there was none to see.
      near = !was.el || !was.el.isConnected || view(was).seen;
    say(i < 0 ? null : all[i], near);
  };
  // Safari and Firefox lose what is spoken in the same moment as something is broken off.
  const later = f => {
    const turn = me.turn;
    setTimeout(() => me.turn === turn && me.state === "on" && f(), 80);
  };
  const start = useFn(async () => {
    const more = document.querySelector(".hero-desc .link[aria-expanded=false]");
    if (more) more.click(); // a description cut off after a few lines is read whole
    const turn = ++me.turn;
    set("on");
    me.voice = deviceVoice(lang) || (await findVoice(lang));
    if (me.turn !== turn) return;
    if (!me.voice) {
      set("");
      o.say(u.readNone, u.close);
      return;
    }
    stay();
    say(lines()[0], true);
  });
  // Pause and go on. Going on begins the line anew, and brings it back into sight: phones cannot stop inside a line.
  const hold = useFn(() => {
    if (me.state === "on") return pause();
    set("on");
    stay();
    later(() => {
      if (!me.line) return start();
      const all = lines(),
        i = lineAfter(all, me.line);
      say(all[all[i - 1] && all[i - 1].node === me.line.node && all[i - 1].at === me.line.at ? i - 1 : i], true);
    });
  });
  const from = useFn(id => {
    if (!me.line) return;
    const line = lines().find(l => l.sec && l.sec.id === "sec-" + id);
    if (!line) return;
    if (me.state === "on") {
      me.turn++;
      VOICE.cancel();
      return later(() => say(line, false));
    }
    place(line); // paused: only the place changes
  });
  useEffect(() => stop, [o.at]);
  useEffect(() => {
    if (o.over) pause();
  }, [o.over]);
  useEffect(() => {
    // Out of sight the voice waits: phones break it off anyway, and nobody should hear from a pocket what is being looked up.
    const hide = () => document.hidden && pause();
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
    };
  }, []);
  return { on, start, stop, hold, from };
}

// The button under the description, and the bar at the foot while something is read.
function ReadButton({ u, on, start, stop }) {
  return (
    VOICE &&
    h(
      "button",
      { type: "button", className: "link read-b", onClick: on ? stop : start },
      h(Icon, { n: on ? "halt" : "sound" }),
      on ? u.readStop : u.read
    )
  );
}
function ReadBar({ u, on, hold, stop }) {
  return h(
    "div",
    { className: "reader", role: "group", "aria-label": u.read },
    h("button", { type: "button", onClick: hold }, h(Icon, { n: on === "on" ? "pause" : "play" }), on === "on" ? u.readPause : u.readGo),
    h(
      "button",
      {
        type: "button",
        onClick: () => {
          stop();
          const b = document.querySelector(".read-b");
          if (b) b.focus({ preventScroll: true }); // this button is about to go
        }
      },
      h(Icon, { n: "halt" }),
      u.readStop
    )
  );
}
