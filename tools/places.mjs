// Emergency in other countries, for every substance and both languages: the numbers in the steps must be the ones on the buttons.   node tools/places.mjs [page]
import { launch, prepare, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]);
const b = await launch(),
  { ok, end } = counter();
for (const [tz, num] of [
  ["America/Sao_Paulo", "192"],
  ["America/New_York", "911"],
  ["Europe/Lisbon", "112"],
  ["UTC", null],
  ["Asia/Tokyo", null]
])
  for (const lang of ["pt", "en"]) {
    const ctx = await b.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1.5,
      isMobile: true,
      hasTouch: true,
      timezoneId: tz
    });
    await prepare(ctx, PREF({ lang, rules: false, motion: false }));
    const page = await ctx.newPage();
    await page.goto("file://" + file);
    await page.waitForTimeout(600);
    await page.evaluate(() => document.querySelector(".tab-emg").click());
    await page.waitForTimeout(400);
    const want = num || (lang === "pt" ? "192" : "911");
    const ids = await page.evaluate(() => [...document.querySelectorAll(".sheet select option")].map(o => o.value));
    for (const id of ids) {
      await page.selectOption(".sheet select", id);
      await page.waitForTimeout(15);
      const r = await page.evaluate(() => {
        const t = s => [...document.querySelectorAll(s)].map(e => e.textContent).join(" | ");
        return { top: document.querySelector(".call-1 .call strong").textContent, steps: t(".emg-do li,.emg-i ul li,.hazards .se-d") };
      });
      const where = [tz, lang, id || "nothing chosen"].join(" ");
      const m = (r.steps.match(/\b(192|193|911|112)\b/g) || []).filter(x => x !== want);
      ok(r.top === want && !m.length && !(/SAMU/.test(r.steps) && want !== "192"), where, {
        "first button": r.top,
        wanted: want,
        "other numbers in the steps": m
      });
    }
    await page.selectOption(".sheet select", "");
    await page.waitForTimeout(50);
    const o = await page.evaluate(() => [
      document.querySelector(".call-w").textContent,
      document.querySelector(".call-o").innerText.replace(/\n/g, " "),
      Math.round(document.querySelector(".call-o").getBoundingClientRect().bottom)
    ]);
    console.log(tz.padEnd(18), lang, o.join(" | "));
    await ctx.close();
  }
await b.close();
end();
