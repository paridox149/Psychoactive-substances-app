// Pictures of every screen and state, to be looked at. They go to tools/out/<name>. The screens are listed in screens.mjs.
//   node tools/tour.mjs <name> [w h] [layout v|h] [lang] [theme] [text size] [mobile 1|0] [explore,compare,mix,durations,panels]
// Only when named: open (the page of a substance with everything unfolded) or the id of any substance.
import { launch, phone, PREF, target, out } from "./lib.mjs";
import { GROUPS, substance, hand, measure, scrollTo } from "./screens.mjs";
const [name0 = "tour", wArg = "390", hArg = "844", layout = "v", lang = "en", theme = "dark", size = "2", mobile = "1", only = ""] =
  process.argv.slice(2);
const b = await launch(),
  mob = mobile === "1",
  prefs = PREF({ layoutS: layout, layoutL: layout, lang, theme, size: +size }),
  errs = [];
let n = 0;
for (const g of (only || "explore,compare,mix,durations,panels").split(",")) {
  const { ctx, page } = await phone(b, { w: +wArg, h: +hArg, dpr: mob ? 1.5 : 1, file: target(), prefs, mobile: mob }),
    h = hand(page, () => page.waitForTimeout(900));
  const shot = name => page.screenshot({ path: out(name0 + "/" + String(n++).padStart(2, "0") + "-" + name + ".png") });
  await h.rest();
  for (const s of await (GROUPS[g] || substance(g))(h)) {
    if (s.open) await s.open(h);
    if (!s.scroll) {
      await shot(s.name);
      continue;
    }
    const { max, step } = await measure(page, s.scroll);
    for (let y = 0, i = 0; ; y += step) {
      await scrollTo(page, s.scroll, Math.min(y, max));
      await page.waitForTimeout(420);
      await shot(s.name + "-" + i++);
      if (y >= max) break;
    }
  }
  errs.push(...page.errs);
  await ctx.close();
}
console.log("frames", n, "errs", errs);
await b.close();
