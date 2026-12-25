// What the new look adds: colours, lettering that fits, the start page and the way between it and the substances.
//   node tools/design.mjs && node tools/design-test.mjs [colours,names,start]
import path from "path";
import { launch, phone, PREF, HERE, counter } from "./lib.mjs";
const file = path.join(HERE, "out", "design", "index.html"),
  only = (process.argv[2] || "colours,names,start").split(",");
const b = await launch(),
  { ok, end } = counter();
const open = (o, prefs) => phone(b, Object.assign({ file, dpr: 1, prefs: PREF(Object.assign({ motion: false, rules: false }, prefs)) }, o));

// Every pair of text and ground, for all substances in both themes
const colours = async () => {
  const { ctx, page } = await open({});
  const bad = await page.evaluate(() => {
    const bad = [],
      need = (what, id, a, b, min) => contrast(a, b) < min && bad.push(`${id}: ${what} ${contrast(a, b).toFixed(2)}`);
    const risk = { dark: ["#ff6a5e", "#ff9d3f", "#ffd53d", "#58d584", "#b5b5b5"], light: ["#b30f20", "#8f4300", "#665200", "#17653a", "#555555"] };
    for (const theme of ["dark", "light"])
      for (const s of SUBSTANCES.concat({ id: "no substance" })) {
        const v = DESIGN.set(s.color, theme),
          id = s.id + ", " + theme,
          grounds = ["page", "well", "s1", "s2", "s3", "hov"].map(g => v[g]);
        grounds.forEach(g => (need("text", id, v.t1, g, 7), need("second text", id, v.t2, g, 4.5), need("notes", id, v.t3, g, 4.5)));
        need("text on the poster", id, v["on-field"], v.field, 4.5);
        if (!s.color) continue;
        need("times", id, v["on-wave"], v.wave, 4.5);
        need("buttons on the poster", id, v["on-field"], theme === "dark" ? mix(v.field, "#000000", 0.22) : mix(v.field, "#ffffff", 0.4), 4.5);
        need("name on the plate", id, "#000000", DESIGN.plate(s.color, theme), 4.5);
        const t = tone(s.color, theme);
        grounds.slice(0, 4).forEach(g => (need("coloured text", id, t.ink, g, 4.5), need("mark", id, t.c, g, 3), risk[theme].forEach((c, i) => need("risk " + i, id, c, g, 4.5))));
      }
    return bad;
  });
  ok(!bad.length, "every text has enough contrast, 50 substances in both themes", bad.slice(0, 12));
  await ctx.close();
};

// Names, pictures and plates stay inside at every width and text size
const names = async () => {
  const cases = [];
  for (const lang of ["pt", "en"])
    for (const [w, h, sizes] of [[320, 568, [2, 6]], [390, 844, [0, 2, 6]], [844, 390, [2]], [820, 1180, [2, 6]], [1024, 768, [2, 6]], [1440, 900, [2, 6]]])
      for (const size of sizes) cases.push({ lang, w, h, size });
  const one = async c => {
    const { ctx, page } = await open({ w: c.w, h: c.h, mobile: c.w < 1000 }, { lang: c.lang, size: c.size }),
      at = `${c.w}x${c.h}, text size ${c.size}, ${c.lang}`;
    await page.waitForTimeout(500);
    const wall = await page.evaluate(() => {
      const bad = [];
      document.querySelectorAll(".plate").forEach(p => {
        const n = p.querySelector(".plate-n") || p.querySelector("span"),
          r = n.getBoundingClientRect(),
          q = p.getBoundingClientRect();
        if (r.right > q.right + 0.5 || r.top < q.top) bad.push(n.textContent + " leaves its plate");
        const t = n.firstChild,
          g = document.createRange();
        for (const m of t.data.matchAll(/[^\s/-]+/g)) {
          g.setStart(t, m.index);
          g.setEnd(t, m.index + m[0].length);
          if (new Set([...g.getClientRects()].map(x => Math.round(x.top))).size > 1) bad.push(m[0] + " is broken");
        }
      });
      if (document.documentElement.scrollWidth > innerWidth) bad.push("wider than the screen");
      return bad;
    });
    ok(!wall.length, "start page, " + at, wall.slice(0, 8));
    await page.locator(".plate[data-id]").first().click();
    await page.waitForSelector(".poster");
    const bad = await page.evaluate(async () => {
      const bad = [],
        pause = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      for (let i = 0; i < SUBSTANCES.length; i++) {
        await pause();
        const h1 = document.querySelector(".hero-name"),
          box = h1.getBoundingClientRect(),
          field = document.querySelector(".poster > .field").getBoundingClientRect(),
          name = h1.textContent;
        document.querySelectorAll(".hero-name .fit > span").forEach(s => {
          const r = s.getBoundingClientRect();
          if (r.right > box.right + 1 || r.width < 40) bad.push(`${name}: ${Math.round(r.width)} of ${Math.round(box.width)}`);
          if (parseFloat(getComputedStyle(s).fontSize) < 26) bad.push(name + " is small: " + getComputedStyle(s).fontSize);
        });
        document.querySelectorAll(".times dd, .poster .hero-sub, .pick-n, .poster .act").forEach(e => e.scrollWidth > e.clientWidth + 1 && bad.push(name + ": " + e.className + " " + e.textContent + " is cut"));
        if (document.documentElement.scrollWidth > innerWidth) bad.push(name + ": wider than the screen");
        if (Math.round(field.right) < Math.round(document.querySelector(".poster").getBoundingClientRect().right)) bad.push(name + ": the field does not fill the poster");
        document.querySelector(".sq-step:last-child, .bar .sq:last-of-type").click();
      }
      return bad;
    });
    ok(!bad.length, "50 posters, " + at, bad.slice(0, 8));
    ok(!page.errs.length, "no errors, " + at, page.errs.slice(0, 3));
    await ctx.close();
  };
  for (let i = 0; i < cases.length; i += 4) await Promise.all(cases.slice(i, i + 4).map(one));
};

// From the start page to a substance and back
const start = async () => {
  for (const [w, h, mobile] of [[390, 844, true], [1440, 900, false]]) {
    const { ctx, page } = await open({ w, h, mobile }, { motion: true }),
      at = mobile ? "phone: " : "wide: ",
      see = () => page.evaluate(() => ({ home: !!document.querySelector(".wall"), name: document.querySelector(".hero-name")?.textContent, y: Math.round(scrollY) })),
      tab = async n => (await page.locator(mobile ? ".tabs .tab" : ".top .seg-btn").nth(n).click(), await page.waitForTimeout(700));
    await page.waitForTimeout(500);
    ok((await see()).home, at + "opens on the start page");
    await page.evaluate(() => scrollTo(0, 700));
    await page.waitForTimeout(200);
    const was = (await see()).y;
    await page.locator('.plate[data-id="alcohol"]').evaluate(e => e.click()); // without the scrolling of Playwright's own click
    await page.waitForTimeout(1000);
    let s = await see();
    ok(s.name === "Alcohol" && s.y < 5, at + "a plate opens its substance, at the top", s);
    await page.goBack();
    await page.waitForTimeout(900);
    s = await see();
    ok(s.home && Math.abs(s.y - was) < 60, at + "Back returns to the same place on the start page", [was, s]);
    await page.locator('.plate[data-id="alcohol"]').click();
    await page.waitForTimeout(900);
    await tab(1);
    await tab(0);
    ok((await see()).name === "Alcohol", at + "Explore returns from Compare to the open substance", await see());
    await tab(0);
    ok((await see()).home, at + "Explore again leads to the start page", await see());
    await page.evaluate(() => scrollTo(0, 0));
    const type = async t => (await page.locator(".wall .find-q input").fill(t), await page.waitForTimeout(300)),
      count = q => page.locator(q).count();
    await type("overdose");
    ok((await count(".wall .ans-sos")) === 1 && !(await count(".plate")), at + "a word of danger leads to Emergency");
    await type("ketamine");
    ok((await count(".wall .item")) === 1, at + "search finds ketamine", await count(".wall .item"));
    await page.locator(".wall .find-q input").press("Enter");
    await page.waitForTimeout(900);
    ok((await see()).name === "Ketamine", at + "Enter opens it", await see());
    await page.goBack();
    await page.waitForTimeout(700);
    if (await page.locator(".wall .find-x").count()) await page.locator(".wall .find-x").click();
    await page.locator(".plate-h").nth(2).click();
    await page.waitForTimeout(300);
    ok((await page.locator(".plate").count()) === 9, at + "a heading shows only its category", await page.locator(".plate").count());
    ok(!page.errs.length, at + "no errors", page.errs.slice(0, 3));
    await ctx.close();
  }
};
await Promise.all([only.includes("colours") && colours(), only.includes("start") && start()]);
if (only.includes("names")) await names();
await b.close();
end();
