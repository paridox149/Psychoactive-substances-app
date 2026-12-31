// The same journey in WebKit (Safari's engine) and Firefox. Pictures go to tools/out.   node tools/other.mjs webkit|firefox [page] [w h size lang theme layout]
import { other, engine, PREF, target, out, counter } from "./lib.mjs";
const [eng = "webkit", page0, w = "390", h = "844", size = "2", lang = "pt", theme = "dark", layout = "v"] = process.argv.slice(2);
if (!engine(eng)) {
  console.log(eng + " is not installed: npx playwright install " + eng + ", in the folder tools");
  process.exit(3);
}
const file = target(page0);
const wide = +w >= 1000;
const t0 = Date.now();
const { ok, end } = counter();
const { b, page } = await other(eng, {
  w: +w,
  h: +h,
  dpr: 1.5,
  mobile: !wide,
  file,
  prefs: PREF({ lang, theme, size: +size, layoutS: layout, layoutL: wide ? "h" : layout, rules: true })
});
const W = ms => page.waitForTimeout(ms);
await page.waitForFunction(() => document.querySelector(".hero-name") && document.fonts.status === "loaded", null, { timeout: 60000 });
await W(2500);
let n = 0;
const shot = async name => {
  await page.screenshot({ path: out(eng + "/" + String(n++).padStart(2, "0") + "-" + name + ".png"), timeout: 90000 });
};
const ev = (f, a) => page.evaluate(f, a);
const click = async (s, i = 0) => {
  await ev(([s, i]) => document.querySelectorAll(s)[i].click(), [s, i]);
};
// True as soon as the page is so, on a slow machine after some seconds: this test is about what happens, not how fast.
const soon = (f, a) =>
  page.waitForFunction(f, a, { timeout: 15000 }).then(
    () => true,
    () => false
  );
const flat = async where => {
  const r = await ev(() => {
    window.scrollTo(120, scrollY);
    const e = document.scrollingElement;
    const r = [e.scrollWidth, e.clientWidth, Math.round(scrollX), innerWidth];
    window.scrollTo(0, scrollY);
    return r;
  });
  ok(r[0] <= r[1] && r[2] === 0, where + ": nothing to the side", r);
};
const tab = async i => {
  await click(wide ? ".top .seg-btn" : ".tabs .tab", i);
  await W(1600);
};
await flat("explore");
await shot("explore");
if (layout === "v" || wide) {
  for (const y of [700, 1500, 2400, 3300, 4300]) {
    await ev(y => window.scrollTo(0, y), y);
    await W(1300);
    await shot("y" + y);
  }
  await ev(() => window.scrollTo(0, 0));
  await W(500);
} else {
  for (let i = 1; i < 8; i++) {
    await click(".nav-b", i);
    await W(1700);
    const p = await ev(() => {
      const p = document.querySelector(".pages");
      return p.scrollLeft / p.clientWidth;
    });
    ok(Math.abs(p - i) < 0.02, "page " + i + " rests in place", p);
    await shot("page" + i);
  }
  await click(".nav-b", 0);
  await W(1500);
}
const name = () => ev(() => document.querySelector(".hero-name")?.textContent);
const a = await name();
await click(".sq-step", 1);
await W(900);
ok(await soon(a => ![a, undefined].includes(document.querySelector(".hero-name")?.textContent), a), "arrow");
for (let i = 0; i < 5; i++) await click(".sq-step", 1);
await W(900);
await flat("after arrows");
if (!wide) {
  await click(".pick");
  await W(1200);
  ok(await soon(() => !!document.querySelector(".sheet")), "finder opens");
  await page.fill(".sheet input[type=search]", "cocaina");
  await W(600);
  await shot("finder");
  ok(
    await soon(() => document.querySelector(".sheet .item .item-n")?.textContent.includes("Coca")),
    "finds without accents",
    await ev(() => document.querySelector(".sheet .item .item-n")?.textContent)
  );
  await click(".sheet .item");
  await W(1800);
  ok(await soon(() => /Coca/.test(document.querySelector(".hero-name")?.textContent)), "opens it", await name());
  await shot("picked");
  ok(
    await soon(() => !document.querySelector(".sheet") && !document.documentElement.classList.contains("is-locked")),
    "panel gone, page free"
  );
}
await click(".tool-set");
await W(1000);
await shot("settings");
await page.keyboard.press("Escape");
await W(700);
ok(await soon(() => !document.querySelector(".sheet")), "settings close");
await click(wide ? ".tool-emg" : ".tab-emg");
await W(1000);
await shot("emergency");
await page.keyboard.press("Escape");
await W(700);
await click(".hero-d");
await W(1000);
await shot("zoom");
await page.keyboard.press("Escape");
await W(700);
ok(await soon(() => !document.querySelector(".zoom")), "enlarged closes");
await tab(1);
await flat("compare");
await shot("compare");
await ev(() => window.scrollTo(0, 900));
await W(1300);
await shot("compare2");
await tab(2);
await flat("mix");
await click(".node-add");
await W(900);
for (const id of ["heroin", "alcohol", "cocaine", "lsd"])
  await ev(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
await click(".sheet .btn-p");
await W(1600);
await shot("mix");
ok(await soon(() => document.querySelectorAll(".knot").length === 6), "six pairs");
await tab(3);
await flat("durations");
await shot("durations");
await tab(0);
await click(".tool-theme");
await W(1500);
await shot("theme");
ok(await soon(t => document.documentElement.dataset.look !== t, theme), "theme changes");
await click(".tool-lang");
await W(900);
await flat("other language");
ok(page.errs.length === 0, "console clean", page.errs);
console.log(eng, w + "x" + h, "size " + size, layout + ",", ((Date.now() - t0) / 1000).toFixed(0) + "s, " + n + " pictures");
await b.close();
end();
