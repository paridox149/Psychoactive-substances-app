// One picture, or several after some actions. They go to tools/out.
//   node tools/snap.mjs <name.png> <w> <h> <layout v|h> <lang> <theme> <text size 0-6> <mobile 1|0> "action;action"
// Actions: y=NUMBER (scroll), click=SELECTOR, fill=SELECTOR|TEXT, key=KEY, wait=MS, eval=CODE, shot=NAME
import { launch, phone, PREF, target, out as put } from "./lib.mjs";
const [
    name = "snap.png",
    w = "390",
    h = "844",
    layout = "v",
    lang = "en",
    theme = "dark",
    size = "2",
    mobile = "1",
    acts = "",
    dpr = "2",
    extra = "{}"
  ] = process.argv.slice(2),
  out = put(name);
const b = await launch();
const { page } = await phone(b, {
  w: +w,
  h: +h,
  dpr: +dpr,
  file: target(),
  prefs: PREF(Object.assign({ layoutS: layout, layoutL: layout, lang, theme, size: +size }, JSON.parse(extra))),
  mobile: mobile === "1"
});
await page.waitForTimeout(1500);
let n = 0;
for (const a of acts.split(";").filter(Boolean)) {
  const i = a.indexOf("="),
    k = a.slice(0, i),
    v = a.slice(i + 1);
  if (k === "y") {
    await page.evaluate(y => window.scrollTo(0, y), +v);
    await page.waitForTimeout(900);
  } else if (k === "click") {
    await page
      .locator(v)
      .first()
      .evaluate(e => e.click());
    await page.waitForTimeout(1100);
  } else if (k === "wait") await page.waitForTimeout(+v);
  else if (k === "eval") console.log(JSON.stringify(await page.evaluate(v)));
  else if (k === "key") {
    await page.keyboard.press(v);
    await page.waitForTimeout(500);
  } else if (k === "fill") {
    const [s, t] = v.split("|");
    await page.fill(s, t);
    await page.waitForTimeout(600);
  } else if (k === "shot") {
    await page.screenshot({ path: out.replace(".png", "-" + v + ".png") });
    n++;
  }
}
if (!n) await page.screenshot({ path: out });
if (page.errs.length) console.log("errs", page.errs);
await b.close();
