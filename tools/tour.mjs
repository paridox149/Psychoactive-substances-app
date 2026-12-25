// Pictures of every screen and state, to be looked at. They go to tools/out/<name>.
//   node tools/tour.mjs <name> [w h] [layout v|h] [lang] [theme] [text size] [mobile 1|0] [explore,compare,mix,durations,panels]
import { launch, phone, PREF, target, out } from "./lib.mjs";
const [name0 = "tour", wArg = "390", hArg = "844", layout = "v", lang = "en", theme = "dark", size = "2", mobile = "1", only = ""] =
  process.argv.slice(2);
const file = target();
const w = +wArg,
  h = +hArg;
const b = await launch();
const P = PREF({ layoutS: layout, layoutL: layout, lang, theme, size: +size });
const { page } = await phone(b, { w, h, dpr: mobile === "1" ? 1.5 : 1, file, prefs: P, mobile: mobile === "1" });
await page.waitForTimeout(900);
let n = 0;
const shot = async name => {
  const f = out(name0 + "/" + String(n++).padStart(2, "0") + "-" + name + ".png");
  await page.screenshot({ path: f });
};
const want = k => !only || only.split(",").includes(k);
const scrollAll = async (tag, max = 40) => {
  const H = await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
  const st = Math.round(h * 0.74);
  let i = 0;
  for (let y = 0; ; y += st) {
    await page.evaluate(y => window.scrollTo(0, y), Math.min(y, H));
    await page.waitForTimeout(420);
    await shot(tag + "-" + i++);
    if (y >= H || i > max) break;
  }
};
if (want("explore")) {
  if (layout === "h" && mobile === "1") {
    const c = await page.evaluate(() => document.querySelector(".pages")?.children.length || 0);
    for (let i = 0; i < c; i++) {
      await page.evaluate(i => {
        const b = document.querySelector(".pages");
        b.scrollTo({ left: i * b.clientWidth, behavior: "instant" });
      }, i);
      await page.waitForTimeout(700);
      await shot("page" + i);
    }
  } else await scrollAll("explore");
}
const click = async sel => {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(350);
  await page
    .locator(sel)
    .first()
    .evaluate(e => e.click());
  await page.waitForTimeout(900);
};
const mode = async i => {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  if (mobile === "1")
    await page
      .locator(".tabs .tab")
      .nth(i)
      .evaluate(e => e.click());
  else
    await page
      .locator(".modes .seg-btn, .top-in .seg-btn")
      .nth(i)
      .evaluate(e => e.click());
  await page.waitForTimeout(1300);
};
if (want("compare")) {
  await mode(1);
  await scrollAll("compare");
}
if (want("mix")) {
  await mode(2);
  await scrollAll("mix-empty");
  await page
    .locator(".node-add")
    .first()
    .evaluate(e => e.click());
  await page.waitForTimeout(900);
  await shot("pick");
  for (const id of ["heroin", "alcohol", "cocaine", "mdma", "lsd"]) {
    const e = page.locator('.sheet .item[data-id="' + id + '"]');
    if (await e.count()) {
      await e.evaluate(x => x.click());
      await page.waitForTimeout(120);
    }
  }
  await page.waitForTimeout(400);
  await shot("pick-sel");
  await page
    .locator(".sheet .btn-p")
    .first()
    .evaluate(e => e.click());
  await page.waitForTimeout(1200);
  await scrollAll("mix-full");
}
if (want("durations")) {
  await mode(3);
  await scrollAll("dur");
}
if (want("panels")) {
  await mode(0);
  if (mobile === "1") {
    await click(".pick");
    await shot("finder");
    await page.fill(".sheet input", "coc");
    await page.waitForTimeout(500);
    await shot("finder-q");
    await page.fill(".sheet input", "zzzz");
    await page.waitForTimeout(400);
    await shot("finder-none");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }
  await click(".tool-set");
  await shot("settings");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await click(".sos");
  await shot("emg");
  await page.evaluate(() => {
    document.querySelector(".sheet-b").scrollTop = 500;
  });
  await page.waitForTimeout(400);
  await shot("emg2");
  await page.evaluate(() => {
    document.querySelector(".sheet-b").scrollTop = 1200;
  });
  await page.waitForTimeout(400);
  await shot("emg3");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await click(".hero-d");
  await shot("zoom");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
}
console.log("frames", n, "errs", page.errs);
await b.close();
