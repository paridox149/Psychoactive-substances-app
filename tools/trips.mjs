// What the trip would look like: the button, the text it loads, every dose and version, and a file that does not arrive.   node tools/trips.mjs [page]
import path from "path";
import { launch, phone, PREF, target, counter } from "./lib.mjs";
import { load } from "./load.mjs";
const file = target(process.argv[2]),
  S = load(path.dirname(file)),
  TRIPS = S.get("TRIPS"),
  b = await launch(),
  { ok, end } = counter();
const flat = x => x.replace(/\s+/g, " ").trim();
const go = (page, id) =>
  page.evaluate(async id => {
    ReactDOM.flushSync(() => document.querySelector(".pick").click());
    document.querySelector(`.sheet .item[data-id="${id}"]`).click();
    await new Promise(f => setTimeout(f, 60));
  }, id);
const tap = (page, sel, n = 0) =>
  page.evaluate(
    async ([sel, n]) => {
      document.querySelectorAll(sel)[n].click();
      await new Promise(f => setTimeout(f, 60));
    },
    [sel, n]
  );
const seen = async page => flat(await page.evaluate(() => (document.querySelector(".trip-in") || { innerText: "" }).innerText));

const read = ["en", "pt"].map(async lang => {
  const { ctx, page } = await phone(b, { file, dpr: 1, prefs: PREF({ lang, rules: false, motion: false }) });
  page.setDefaultTimeout(5000);
  ok(!(await page.evaluate(() => Object.keys(TRIPS).length)), "a text was loaded before its button was pressed");
  await go(page, "lsd");
  ok(TRIPS.lsd || !(await page.locator(".trip").count()), "a button without a text");
  for (const [id, d] of Object.entries(TRIPS)) {
    await go(page, id);
    ok(!(await seen(page)), `${id}: open before it was pressed`);
    await tap(page, ".trip .btn-t");
    await page.waitForSelector(".trip-l");
    for (const [i, x] of d.doses.entries()) {
      await tap(page, "#sec-fx .fx > .seg .seg-btn", i); // the text stays open when the dose changes
      const ways = x.story ? ["story"] : ["good", "mixed", "bad"];
      for (const [n, way] of ways.entries()) {
        if (!x.story) await tap(page, ".trip .seg-btn", n);
        const text = await seen(page);
        for (const t of [d.scene, ...Object.values(x.parts), ...x[way], ...d.notes])
          ok(text.includes(flat(t[lang])), `${lang} ${id} ${i} ${way}`, t[lang]);
      }
      ok(!!x.story === !(await page.locator(".trip .seg").count()), `${id} ${i}: the choice of versions`);
    }
    ok(await page.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth), `${lang} ${id}: wider than the screen`);
    await tap(page, ".trip .btn-t");
    ok(!(await seen(page)), `${id}: does not close`);
  }
  ok(!page.errs.length, "errors: " + page.errs[0]);
  await ctx.close();
});

// The file does not arrive: the page says so, and the second try works.
const lost = async () => {
  const id = Object.keys(TRIPS)[0],
    { ctx, page } = await phone(b, { file, dpr: 1, prefs: PREF({ rules: false, motion: false }) });
  page.setDefaultTimeout(5000);
  await page.evaluate(() => {
    const head = document.head,
      real = head.append;
    head.append = s => {
      head.append = real;
      s.src = "data/trips/missing.js";
      real.call(head, s);
    };
  });
  await go(page, id);
  await tap(page, ".trip .btn-t");
  await page.waitForSelector(".trip [role=alert]");
  await tap(page, ".trip .link");
  await page.waitForSelector(".trip-l");
  ok((await seen(page)).includes(flat(TRIPS[id].scene.en)), "the second try shows the text");
  await ctx.close();
};
await Promise.all([...read, lost()]);
await b.close();
end();
