// "Read aloud": does the voice say what the page says, does the mark follow it, and is only the device's own voice used?
//   node tools/read.mjs [page]
// The browser's voice is replaced by one that only writes down what it is told; the test says when a line has been spoken.
process.env.STILL = "1"; // the living backgrounds only slow this down
import { launch, phone, PREF, MINE, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  b = await launch(),
  { ok, end } = counter();
const VOICES = [
  { name: "Google US English", lang: "en-US", localService: false, default: true },
  { name: "Albert", lang: "en-US", localService: true },
  { name: "Samantha", lang: "en-US", localService: true },
  { name: "Google português do Brasil", lang: "pt-BR", localService: false },
  { name: "Joana", lang: "pt-PT", localService: true },
  { name: "Android", lang: "pt_BR", localService: true }
];
// late: the list of voices arrives after a moment, as in Chrome.
const open = async (id, { prefs, voices = VOICES, late, ...o } = {}) => {
  const { ctx, page } = await phone(b, { file, dpr: 1, prefs: PREF({ rules: false, motion: false, ...prefs }), ...o });
  await ctx.addInitScript(
    ([voices, late]) => {
      window.SAID = [];
      let now = null,
        there = !late;
      const synth = Object.assign(new EventTarget(), {
        getVoices: () => (there ? voices : []),
        speak: x => {
          if (now) SAID.push({ text: "SPOKEN OVER ANOTHER LINE" });
          now = x;
          SAID.push({ text: x.text, voice: x.voice.name, lang: x.lang });
          setTimeout(() => x.onstart && x.onstart());
        },
        cancel: () => {
          const x = now;
          now = null;
          if (x) setTimeout(() => x.onerror({ error: "interrupted" }));
        }
      });
      if (late)
        setTimeout(() => {
          there = true;
          synth.dispatchEvent(new Event("voiceschanged"));
        }, late);
      window.SpeechSynthesisUtterance = function (t) {
        this.text = t;
      };
      Object.defineProperty(window, "speechSynthesis", { value: voices && synth });
      window.done = (n = 1) => {
        while (n-- && now) {
          const x = now;
          now = null;
          x.onend();
        }
      };
      window.fault = error => {
        const x = now;
        now = null;
        x.onerror({ error });
      };
      window.quiet = () => !now;
      window.markT = () => {
        const m = CSS.highlights.get("read");
        return m ? [...m][0].toString() : "";
      };
      window.markY = () => {
        const m = CSS.highlights.get("read"),
          r = m && [...m][0].getBoundingClientRect(),
          s = getComputedStyle(document.documentElement);
        return r && r.top >= parseFloat(s.scrollPaddingTop) - 2 && r.bottom <= innerHeight - 60 && r.left >= 0 && r.right <= innerWidth;
      };
    },
    [voices, late]
  );
  await page.goto("about:blank");
  await page.goto("file://" + file + "#explore=" + id);
  await page.waitForSelector(".app");
  await page.waitForTimeout(200);
  const ev = (f, a) => page.evaluate(f, a);
  return {
    page,
    ev,
    tap: async s => {
      await ev(s => [...document.querySelectorAll(s)].pop().click(), s);
      await page.waitForTimeout(130);
    },
    // Lets the voice finish lines until one contains the words.
    until: words =>
      ev(w => {
        for (let i = 0; i < 900 && !quiet(); i++) {
          if (SAID[SAID.length - 1].text.includes(w)) return true;
          done();
        }
        return false;
      }, words),
    last: () => ev(() => (SAID.length ? SAID[SAID.length - 1].text : "")),
    bar: () => ev(() => (document.querySelector(".reader") || { innerText: "" }).innerText.trim()),
    toast: () => ev(() => (document.querySelector(".toast.is-on") || { innerText: "" }).innerText.trim()),
    done: async () => {
      ok(!page.errs.length, "errors: " + page.errs[0]);
      await ctx.close();
    }
  };
};

// Signs and units in words, no number changed
{
  const p = await open("mdma");
  const pairs = [
    ["en", "100–175 mg", "100 to 175 milligrams"],
    ["en", "50-100μg", "50 to 100 micrograms"],
    ["en", "1 g; 1.5 g", "1 gram; 1.5 grams"],
    ["en", "~2 mg/kg, <1 h, >5,000 years", "about 2 milligrams per kilogram, less than 1 hour, more than 5,000 years"],
    ["en", "10 min – 2 h", "10 minutes to 2 hours"],
    ["en", "Seconds–min", "Seconds to minutes"],
    ["en", "5-HT2A, 2C-B, 5-MeO-DMT, 3,4-Methyl, 1950s", "5-HT2A, 2C-B, 5-MeO-DMT, 3,4-Methyl, 1950s"],
    ["en", "Purple → black & green", "Purple to black and green"],
    ["pt", "0,5–1 mg", "0,5 a 1 miligramas"],
    ["pt", "~1–2µg ou 30 min", "cerca de 1 a 2 microgramas ou 30 minutos"],
    ["pt", "<1 mL × 2", "menos de 1 mililitro vezes 2"]
  ];
  for (const [l, was, want] of pairs) {
    const got = await p.ev(([t, l]) => spoken(t, l), [was, l]);
    ok(got === want, was, got);
  }
  await p.done();
}

// Every page in both languages: every number is spoken, in order, and no sign is left that a voice could swallow or misread
const every = async (lang, odd) => {
  const p = await open("mdma", { prefs: { lang, detail: "all", meds: MINE } }),
    all = await p.ev(() => SUBSTANCES.map(s => s.id)),
    ids = all.filter((id, i) => i % 2 === odd);
  ok(all.length > 49, "only " + all.length + " substances");
  for (const id of ids) {
    await p.page.goto("about:blank");
    await p.page.goto("file://" + file + "#explore=" + id);
    await p.page.waitForSelector(".sec");
    const r = await p.ev(lang => {
      const all = readLines(document.getElementById("main"), lang, "REST"),
        nums = t => (t.replace(/µ/g, "μ").match(/\d+/g) || []).join(),
        say = all.map(l => spoken(l.text, lang)),
        text = say.join("\n"),
        has = s => [...document.querySelectorAll(s)].every(e => text.includes(spoken(e.innerText.trim().split(/(?<=[.!?])\s/)[0], lang)));
      return {
        n: all.length,
        first: all[0].text,
        numbers: all.filter((l, i) => nums(l.text) !== nums(say[i])).map(l => l.text),
        signs: say.filter(t => /[~≈<>×→μµ&]|\d\s?[–-]\s?\d|\d\s?(mg|g|mL|h|min)(?![\p{L}\d])/u.test(t)),
        drift: all.filter(
          l => l.el && l.range.toString().replace(/\s/g, "") !== l.text.replace(/: /g, "").replace(/\s/g, "") && !/: /.test(l.text)
        ).length,
        danger: has(".hazards .se-d") && has(".hazards .se-t span:first-child") && has(".proof p") && has(".meds .mix-r") && has(".risk p"),
        rest: all.filter(l => l.text === "REST").length
      };
    }, lang);
    const at = lang + " " + id;
    ok(r.n > 60, at + ": only " + r.n + " lines");
    ok(!r.numbers.length, at + ": a number changed", r.numbers[0]);
    ok(!r.signs.length, at + ": a sign is left", r.signs.slice(0, 3));
    ok(!r.drift, at + ": the mark is beside the words", r.drift);
    ok(r.danger, at + ": a warning is not read");
    ok(r.rest >= 3 && r.rest < 9, at + ": sections with a rest", r.rest);
  }
  await p.done();
};
await Promise.all([every("en", 0), every("en", 1), every("pt", 0), every("pt", 1)]);

// From the first line to the last, on a phone, a phone with swiped pages and a computer
for (const [tag, o] of [
  ["phone", {}],
  ["swiped", { prefs: { layoutS: "h" } }],
  ["computer", { w: 1300, h: 850, mobile: false }]
]) {
  const p = await open("mdma", o);
  await p.tap(".read-b");
  ok((await p.last()) === "MDMA", tag + ": begins with the name", await p.last());
  let away = [],
    wrong = [],
    n = 0;
  while (!(await p.ev(() => quiet())) && n++ < 400) {
    const s = await p.ev(() => ({ said: SAID[SAID.length - 1].text, mark: markT(), rest: UI.en.readRest }));
    if (s.said !== s.rest) {
      if (!(await p.ev(() => markY()))) {
        await p.page.waitForTimeout(150);
        if (!(await p.ev(() => markY()))) away.push(s.said.slice(0, 60));
      }
      const start = t => t.replace(/\W/g, "").slice(0, 2); // the whole line is compared above, for every page
      if (start(s.mark) !== start(s.said) && !/^[~<>]/.test(s.mark)) wrong.push(s);
    }
    await p.ev(() => done());
  }
  ok(n > 60 && n < 400, tag + ": lines", n);
  ok(away.length < 1, tag + ": the line read is out of sight", away);
  ok(!wrong.length, tag + ": the mark is on other words", wrong[0]);
  ok(/Educational and harm|Individual effects/.test(await p.last()), tag + ": ends with the last line", await p.last());
  ok((await p.bar()) === "" && (await p.ev(() => markT())) === "" && !(await p.page.$("[data-read]")), tag + ": nothing stays behind");
  ok(await p.ev(() => document.documentElement.scrollWidth <= innerWidth), tag + ": wider than the screen");
  await p.done();
}

// Voices: only the device's own, the best of them, also when the list is late; without one nothing is said
for (const [lang, o, want] of [
  ["en", {}, "Samantha"],
  ["pt", {}, "Android"],
  ["pt", { late: 600 }, "Android"],
  ["pt", { voices: VOICES.slice(0, 5) }, "Joana"],
  ["en", { voices: VOICES.slice(0, 1) }, null],
  ["pt", { voices: VOICES.slice(0, 4) }, null],
  ["en", { voices: [] }, null]
]) {
  const p = await open("mdma", { prefs: { lang }, ...o });
  await p.tap(".read-b");
  await p.page.waitForTimeout(o.late ? 700 : 1700 * !want + 10);
  const voice = await p.ev(() => (SAID[0] ? SAID[0].voice : null));
  ok(voice === want, `${lang}: voice ${voice} instead of ${want}`);
  if (!want) ok(/own|própria/.test(await p.toast()) && !(await p.bar()), "says why nothing is read", await p.toast());
  await p.done();
}
{
  const p = await open("mdma", { voices: null });
  ok(!(await p.page.$(".read-b")), "no button where the browser cannot speak");
  await p.done();
}

// What the reader does meanwhile
{
  const p = await open("mdma", { prefs: { meds: MINE } }),
    count = () => p.ev(() => SAID.length);
  await p.tap(".read-b");
  await p.ev(() => done(4));
  const was = await p.last();
  await p.tap(".reader button:first-child");
  ok((await p.ev(() => quiet())) && /Continue/.test(await p.bar()), "Pause", await p.bar());
  await p.tap(".reader button:first-child");
  ok((await p.last()) === was && /Pause/.test(await p.bar()), "goes on with the same line", [was, await p.last()]);
  // Another dose: the new one is read, never the old one
  await p.until("Dangers at this dose");
  await p.tap("#sec-fx .seg-btn:nth-of-type(3)");
  await p.ev(() => done());
  ok(/High/.test(await p.last()) && /High/.test(await p.ev(() => markT())), "another dose is read from its beginning", await p.last());
  // A section tapped above
  await p.ev(() => [...document.querySelectorAll(".nav-b")].find(x => x.textContent === UI.en.nMix || /Mix/.test(x.textContent)).click());
  await p.page.waitForTimeout(150);
  ok(/Combination/.test(await p.last()), "goes to the section tapped", await p.last());
  // The reader scrolls away: the page stays where it was put
  await p.page.waitForTimeout(200);
  await p.ev(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.ev(() => done(3));
  await p.page.waitForTimeout(150);
  ok((await p.ev(() => scrollY)) < 5, "does not pull a reader back who scrolled away", await p.ev(() => scrollY));
  // Emergency: silence
  const n = await count();
  await p.tap(".tab-emg");
  ok((await p.ev(() => quiet())) && (await count()) === n, "Emergency silences the voice");
  await p.ev(() => document.querySelector(".sheet button[aria-label=Close]").click());
  await p.page.waitForTimeout(500);
  await p.tap(".reader button:first-child");
  ok(!(await p.ev(() => quiet())), "and it goes on when told to");
  await p.ev(() => fault("interrupted"));
  await p.page.waitForTimeout(50);
  ok(/Continue/.test(await p.bar()), "broken off by the device: waits", await p.bar());
  await p.tap(".reader button:first-child");
  await p.ev(() => fault("synthesis-failed"));
  await p.page.waitForTimeout(50);
  ok(!(await p.bar()) && /voice/.test(await p.toast()), "a fault is told", await p.toast());
  // Another substance, another tab, another language end it
  for (const [what, s] of [
    ["another substance", ".sq-step"],
    ["another language", ".tool-lang"],
    ["another tab", ".tab:nth-of-type(2)"]
  ]) {
    await p.tap(".read-b");
    ok(!(await p.ev(() => quiet())), "reads before " + what);
    await p.tap(s);
    await p.page.waitForTimeout(500);
    ok((await p.ev(() => quiet())) && !(await p.bar()), what + " ends it", await p.bar());
  }
  ok(!/read|voice/i.test(await p.ev(() => JSON.stringify(localStorage))), "nothing is stored");
  await p.done();
}
// The end of a section says what was left out; a folded section is not read
{
  const p = await open("mdma", { prefs: { short: true } });
  await p.tap(".read-b");
  ok(await p.until("more on the page"), "says that a section has more");
  ok(!(await p.until("Class")), "a folded section is not read");
  await p.done();
}
await b.close();
end();
