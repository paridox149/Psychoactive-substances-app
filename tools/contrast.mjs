// Contrast of every text on every substance page, in both themes, by axe-core.   node tools/contrast.mjs [page] [width] [height]
import { launch, phone, PREF, MINE, target, axeSource, openTrip } from "./lib.mjs";
const file = target(process.argv[2]),
  W = +(process.argv[3] || 390),
  H = +(process.argv[4] || 844),
  src = axeSource();
const b = await launch();
const bad = new Map();
let n = 0;
for (const theme of ["dark", "light"]) {
  const { ctx, page } = await phone(b, {
    w: W,
    h: H,
    mobile: W < 1000,
    dpr: 1,
    file,
    prefs: PREF({ theme, motion: false, rules: false, meds: MINE })
  });
  await page.waitForTimeout(400);
  await page.evaluate(src);
  await page.evaluate(() => document.querySelectorAll(".fold-b,.lvg-b[aria-expanded=false]").forEach(b => b.click()));
  const N = await page.evaluate(() => SUBSTANCES.length);
  for (let i = 0; i < N; i++) {
    await page.evaluate(() => {
      document.querySelectorAll("#sec-fx .seg-btn")[2].click();
    });
    await page.waitForTimeout(40);
    await openTrip(page);
    const r = await page.evaluate(async () => {
      const r = await axe.run(".app", { runOnly: ["color-contrast"] });
      return [
        document.querySelector(".hero-name").textContent,
        r.violations.flatMap(v =>
          v.nodes.map(
            n => n.target.join(" ") + " " + n.any[0].message.replace(/Element has insufficient color contrast of /, "").slice(0, 110)
          )
        ),
        r.passes.reduce((s, p) => s + p.nodes.length, 0)
      ];
    });
    n += r[2];
    r[1].forEach(x => bad.set(theme + " " + r[0] + " " + x, 1));
    await page.evaluate(() => document.querySelectorAll(".sq-step")[1].click());
    await page.waitForTimeout(40);
  }
  await ctx.close();
}
await b.close();
console.log("text elements passing:", n, "failing:", bad.size);
[...bad.keys()].slice(0, 25).forEach(x => console.log(" ", x));
process.exit(bad.size || !n ? 1 : 0);
