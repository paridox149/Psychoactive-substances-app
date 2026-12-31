// Accessibility rules (WCAG 2.2 AA and good practice) on every screen, by axe-core.   node tools/axe.mjs [page]
import { launch, phone, PREF, target, axeSource } from "./lib.mjs";
const file = target(process.argv[2]),
  src = axeSource();
const b = await launch();
const all = new Map();
for (const c of [
  { w: 390, h: 844, mobile: true, theme: "dark" },
  { w: 390, h: 844, mobile: true, theme: "light" },
  { w: 1440, h: 900, mobile: false, theme: "dark" },
  { w: 1440, h: 900, mobile: false, theme: "light" }
]) {
  const { ctx, page } = await phone(b, { ...c, dpr: 1, file, prefs: PREF({ theme: c.theme, motion: false, lang: "pt" }) });
  await page.waitForTimeout(500);
  await page.evaluate(src);
  const run = async where => {
    const r = await page.evaluate(async () => {
      const r = await axe.run(document, {
        resultTypes: ["violations"],
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]
      });
      return r.violations.map(v => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        n: v.nodes.length,
        ex: v.nodes
          .slice(0, 2)
          .map(n => n.target.join(" ") + " :: " + (n.any[0]?.message || n.all[0]?.message || n.none[0]?.message || "").slice(0, 170))
      }));
    });
    r.forEach(v => {
      const k = v.id;
      if (!all.has(k)) all.set(k, { ...v, where: [] });
      all.get(k).where.push((c.mobile ? "phone " : "wide ") + c.theme + " " + where + " ×" + v.n);
    });
  };
  await page.evaluate(() => document.querySelectorAll(".fold-b").forEach(b => b.click()));
  await page.waitForTimeout(200);
  await run("explore");
  const tab = async i => {
    await page.evaluate(
      ([i, m]) => (m ? document.querySelectorAll(".tabs .tab") : document.querySelectorAll(".top .seg-btn"))[i].click(),
      [i, c.mobile]
    );
    await page.waitForTimeout(300);
  };
  await tab(1);
  await run("compare");
  await tab(2);
  await page.evaluate(() => document.querySelector(".node-add").click());
  await page.waitForTimeout(250);
  await run("picker");
  for (const id of ["heroin", "alcohol", "cocaine"])
    await page.evaluate(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
  await page.evaluate(() => document.querySelector(".sheet .btn-p").click());
  await page.waitForTimeout(300);
  await run("mix");
  await tab(3);
  await run("durations");
  await tab(0);
  for (const [n, s] of [
    ["settings", ".tool-set"],
    ["emergency", ".sos"],
    ["enlarged", ".hero-d"]
  ]) {
    await page.evaluate(s => document.querySelector(s).click(), s);
    await page.waitForTimeout(300);
    await run(n);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
  }
  if (c.mobile) {
    await page.evaluate(() => document.querySelector(".pick").click());
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => document.querySelector('.item[data-id="psilocybin"]').click());
  await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelector(".ask-go").click());
  await page.waitForSelector(".ask-q");
  await page.waitForTimeout(300);
  await run("ask");
  for (const q of ["nausea", "overdose", "suicide", "lithium", "zzzz"]) {
    await page.fill(".sheet input", q);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(150);
    await run("ask " + q);
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  if (c.mobile) {
    await page.evaluate(() => document.querySelector(".pick").click());
    await page.waitForTimeout(300);
  }
  for (const q of ["overdose heroina", "suicidio", "alcool xanax heroina zzz", "ketmine meia vida", "demerol", "litio"]) {
    await page.fill(".find-q input", q);
    await page.waitForTimeout(150);
    if (!(await page.$(".ans,.ans-n,.list .item"))) throw new Error("nothing appeared for " + q);
    await run("search " + q);
  }
  await ctx.close();
}
await b.close();
for (const [k, v] of all) {
  console.log(
    `${v.impact} ${k}: ${v.help}\n   ${v.where.slice(0, 6).join(" | ")}${v.where.length > 6 ? " … +" + (v.where.length - 6) : ""}\n   ${v.ex.join("\n   ")}`
  );
}
console.log(all.size ? all.size + " kinds of violation" : "no violations");
process.exit(all.size ? 1 : 0);
