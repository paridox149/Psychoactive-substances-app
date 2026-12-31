// The short view: does it keep every danger of every substance in sight, and lead to everything it folds?   node tools/short.mjs [page]
import { launch, phone, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  b = await launch(),
  { ok, end } = counter(),
  SHUT = ["look", "time", "pharma", "met", "src"];
const open = async (prefs, o) => {
  const { ctx, page } = await phone(
    b,
    Object.assign({ file, dpr: 1, prefs: PREF(Object.assign({ rules: false, motion: false }, prefs)) }, o)
  );
  page.setDefaultTimeout(5000);
  await page.waitForTimeout(500);
  return {
    page,
    ev: (f, a) => page.evaluate(f, a),
    folds: () =>
      page.evaluate(() =>
        [...document.querySelectorAll(".sec-f")]
          .map(s => s.id.slice(4) + (s.querySelector(".fold-b").ariaExpanded === "true" ? "+" : "-"))
          .join(" ")
      ),
    done: async () => {
      ok(!page.errs.length, "errors: " + page.errs[0]);
      await ctx.close();
    }
  };
};
const all = on => SHUT.map(s => s + on).join(" ");

const every = ["en", "pt"].map(async lang => {
  const T = await open({ lang, short: true });
  const r = await T.ev(
    async ([lang, SHUT]) => {
      const bad = [],
        long = [],
        main = document.querySelector("#main"),
        flat = x => x.replace(/\s+/g, " ").trim(),
        // what is on the page and not folded away
        seen = () => flat(main.innerText),
        view = i => document.querySelectorAll(".view .seg-btn")[i].click(),
        turn = () => SHUT.forEach(s => document.querySelector(`#sec-${s} .fold-b`).click());
      for (const s of SUBSTANCES) {
        ReactDOM.flushSync(() => document.querySelector(".pick").click());
        document.querySelector(`.sheet .item[data-id="${s.id}"]`).click();
        await new Promise(f => setTimeout(f, 30));
        const x = xtolFor(s.id),
          pool = allEntities(),
          need = {
            warn: [s.look.warn[lang]],
            reagents: (REAGENTS[s.id] || []).map(r => r[lang]),
            harm: CHRONIC[s.id] ? [CHRONIC[s.id][lang]] : [],
            tolerance: [s.meta.tolerance[lang]].concat(x ? x.note[lang] : []),
            toxicity: [s.meta.toxicity[lang]],
            micro: s.micro ? [s.micro.char[lang]] : [],
            mixes: pool.filter(o => o.id !== s.id && comboFor(s.id, o.id, pool).lvl === "dangerous").map(o => short(o, lang)),
            emergency: [UI[lang].emgTitle]
          },
          miss = (k, l, t) => l.forEach(q => t.includes(flat(q)) || bad.push(`${s.id}, ${k}: ${q.slice(0, 60)}`));
        const t = seen();
        for (const k in need) miss(k, need[k], t);
        for (const d of [2, 1, 0]) {
          ReactDOM.flushSync(() => document.querySelectorAll("#sec-fx .seg-btn")[d].click());
          const now = seen();
          s.se.filter(e => e.d && e.l.includes(d + 1)).forEach(e => miss("danger at level " + (d + 1), e[lang], now));
        }
        const h = main.scrollHeight;
        ReactDOM.flushSync(turn);
        const opened = seen();
        ReactDOM.flushSync(turn);
        ReactDOM.flushSync(() => view(1));
        if (opened !== seen()) bad.push(s.id + ": unfolded it does not say the same as the full view");
        long.push(h / main.scrollHeight);
        ReactDOM.flushSync(() => view(0));
      }
      return { bad, long: long.sort(), n: long.length, count: SUBSTANCES.length };
    },
    [lang, SHUT]
  );
  ok(r.n === r.count, `${lang}: ${r.n} of ${r.count} substances seen`);
  ok(!r.bad.length, `${lang}: ${r.bad.length} missing, such as ${r.bad.slice(0, 4).join("; ")}`);
  ok(r.long.at(-1) < 0.9, `${lang}: a page is hardly shorter: ${r.long.at(-1)}`);
  console.log(`${lang}: the short view is ${Math.round(r.long[Math.floor(r.n / 2)] * 100)} % as long as the full one (median)`);
  await T.done();
});

const taps = (async () => {
  const T = await open({}),
    { page, ev } = T,
    wait = () => page.waitForTimeout(250),
    at = s => ev(s => document.querySelector("#sec-" + s).getBoundingClientRect().top, s),
    stored = () => ev(() => localStorage.getItem("psychoactive-guide"));
  ok(!(await T.folds()), "nothing is folded until the reader asks for it");
  // Chosen in Settings while reading further down: the same section again
  await ev(() => [...document.querySelectorAll(".nav-b")][5].click());
  await wait();
  await ev(() => document.querySelector(".tool-set").click()); // the bar with it is tucked away
  await wait();
  await page.locator(".sheet .seg-btn", { hasText: "Short view" }).tap();
  await wait();
  ok((await T.folds()) === all("-"), "Settings: the short view folds " + (await T.folds()));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  const y = await at("pharma");
  ok(y > 0 && y < 844, "the section being read is still on the screen: " + y);
  // The name of a section in the bar opens it and goes there, also at the end of the page
  for (const [i, s] of [
    [4, "time"],
    [7, "src"]
  ]) {
    await ev(i => document.querySelectorAll(".nav-b")[i].click(), i);
    await wait();
    ok((await T.folds()).includes(s + "+"), "the bar opens " + s);
    ok((await at(s)) < 844 * 0.6, "the bar goes to " + s + ": " + (await at(s)));
  }
  await ev(() => document.querySelectorAll(".bar-row .sq-step")[1].click());
  await wait();
  ok((await T.folds()) === "look- time+ pharma- met- src+", "the next substance keeps what is unfolded: " + (await T.folds()));
  // A part of a page asked for in the search
  await ev(() => document.querySelector(".pick").click());
  await page.locator(".sheet input").first().fill("ketamine half-life");
  await page.waitForTimeout(300);
  await page.locator(".sheet .ans").first().tap();
  await page.waitForTimeout(500);
  ok(
    (await T.folds()).includes("pharma+") && /half-life/i.test(await ev(() => document.querySelector("#sec-pharma").innerText)),
    "the search opens the part it leads to"
  );
  ok(
    /"short":true/.test(await stored()) && !/opened|pharma/.test(await stored()),
    "only the choice of the view is stored: " + (await stored())
  );
  // Paper shows everything
  await ev(() => window.dispatchEvent(new Event("beforeprint")));
  ok(!(await T.folds()) && (await ev(() => !!document.querySelector("#sec-met .scale"))), "paper: nothing is folded");
  await ev(() => window.dispatchEvent(new Event("afterprint")));
  ok(!!(await T.folds()), "after printing the short view is back");
  // A later visit, with what was stored. A reload would not do: from a file, Chromium sometimes forgets what a page stored just before.
  const later = await open(JSON.parse(await stored()));
  ok((await later.folds()) === all("-"), "the choice is kept, what was unfolded is not: " + (await later.folds()));
  await later.done();
  await T.done();
})();

const other = (async () => {
  const P = await open({ short: true, layoutS: "h" });
  ok(!(await P.folds()) && !(await P.page.locator(".view").count()), "swiped pages have nothing to fold and no switch");
  await P.done();
  for (const layoutL of ["h", "v"]) {
    const W = await open({ short: true, layoutL }, { w: 1440, h: 900, mobile: false });
    ok((await W.folds()) === all("-"), "computer: " + (await W.folds()));
    ok(!(await W.page.locator(".sx-all").count()), "computer: side effects are names, a click opens each");
    await W.page.locator("#sec-met .fold-b").focus();
    await W.page.keyboard.press("Enter");
    ok(
      (await W.folds()).includes("met+") && (await W.ev(() => document.activeElement.ariaExpanded)) === "true",
      "the keyboard opens a section and stays there"
    );
    await W.done();
  }
})();
await Promise.all([...every, taps, other]);
await b.close();
end();
