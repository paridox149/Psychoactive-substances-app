// What the new look adds: colours, lettering that fits, the start page and the way between it and the substances.
//   node tools/design.mjs && node tools/design-test.mjs [colours,ground,names,start]
import path from "path";
import { launch, phone, PREF, HERE, counter } from "./lib.mjs";
const file = path.join(HERE, "out", "design", "index.html"),
  only = (process.argv[2] || "colours,ground,names,start").split(",");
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
        need("words on what is chosen", id, v["acc-on"], v.acc, 4.5);
        if (!s.color) continue;
        ["page", "s1", "s2"].forEach(g => need("words in the colour of the page", id, v.acc, v[g], 4.5));
        need("name on the card", id, v.t1, DESIGN.lights(s.color, theme)[1], 7);
        const t = tone(s.color, theme);
        grounds.slice(0, 4).forEach(g => (need("coloured text", id, t.ink, g, 4.5), need("mark", id, t.c, g, 3), risk[theme].forEach((c, i) => need("risk " + i, id, c, g, 4.5))));
      }
    return bad;
  });
  ok(!bad.length, "every text has enough contrast, 50 substances in both themes", bad.slice(0, 12));
  await ctx.close();
};

// Text that stands on light or on a picture: the page is photographed without its text, and every text is held against the ground found there
const ground = async () => {
  const measure = async (page, sel) => {
    const list = await page.evaluate(sel => {
      const out = [];
      document.querySelectorAll(sel).forEach(e => {
        const g = document.createRange();
        g.selectNodeContents(e);
        const s = getComputedStyle(e),
          big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700);
        const free = r => [r.top + 2, r.bottom - 2].every(y => [r.left + 2, r.right - 2].every(x => e === document.elementFromPoint(x, y) || e.contains(document.elementFromPoint(x, y)) || (document.elementFromPoint(x, y) || e).contains(e))); // not under a bar
        for (const r of g.getClientRects()) if (r.width > 4 && r.top > 0 && r.bottom < innerHeight && r.left >= 0 && r.right <= innerWidth && free(r)) out.push([r.left, r.top, r.width, r.height, hexOf(s.color.match(/[\d.]+/g).slice(0, 3).map(Number)), big ? 3 : 4.5, e.textContent.slice(0, 30)]);
      });
      return out;
    }, sel);
    const mute = await page.addStyleTag({ content: "*{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important} .ico,.steps,.swap-b{visibility:hidden!important}" });
    const shot = "data:image/png;base64," + (await page.screenshot()).toString("base64");
    await mute.evaluate(e => e.remove());
    return page.evaluate(
      async ([list, shot]) => {
        const im = new Image();
        im.src = shot;
        await im.decode();
        const c = document.createElement("canvas"),
          x = c.getContext("2d", { willReadFrequently: true });
        c.width = im.width;
        c.height = im.height;
        x.drawImage(im, 0, 0);
        const bad = [];
        for (const [l, t, w, h, ink, min, text] of list) {
          const X = Math.max(0, Math.floor(l)),
            Y = Math.max(0, Math.floor(t)),
            d = x.getImageData(X, Y, Math.min(c.width - X, Math.ceil(w)), Math.min(c.height - Y, Math.ceil(h))).data,
            all = [];
          for (let i = 0; i < d.length; i += 4 * 7) all.push(contrast(ink, hexOf([d[i], d[i + 1], d[i + 2]])));
          all.sort((a, b) => a - b);
          const worst = all[Math.floor(all.length * 0.02)]; // single specks of a picture do not count
          if (worst < min) bad.push(`${text}: ${worst.toFixed(2)}`);
        }
        return [list.length, bad];
      },
      [list, shot]
    );
  };
  const one = async ([w, h, theme]) => {
    const { ctx, page } = await open({ w, h, mobile: w < 1000 }, { theme, lang: "pt" }),
      at = `${w} wide, ${theme}`;
    await page.waitForTimeout(600);
    let n = 0;
    const bad = [];
    const add = (r, where) => ((n += r[0]), r[1].forEach(b => bad.push(where + ": " + b)));
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < tall; y += h * 0.6) {
      await page.evaluate(y => scrollTo(0, y), y);
      await page.waitForTimeout(250);
      add(await measure(page, ".wall-t, .wall-s, .shelf-b span, .shelf-b small, .plate-n, .wall .cat"), "start page");
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.locator(".plate[data-id]").first().click();
    await page.waitForSelector(".poster");
    for (let i = 0; i < 50; i++) {
      await page.waitForTimeout(120);
      add(await measure(page, ".hero-name .fit > span, .hero-sub, .poster .pill, .poster .clamp, .act span, .times dt, .times dd, .dep dt, .dep dd, .ridge-x i, .nav-b, .pick-n"), await page.evaluate(() => document.querySelector(".hero-name").textContent));
      await page.evaluate(() => document.querySelector(".sq-step:last-child, .bar .sq:last-of-type").click());
    }
    ok(!bad.length, `${n} texts on light and pictures can be read, ${at}`, bad.slice(0, +process.env.SHOW || 12));
    await ctx.close();
  };
  await Promise.all([[390, 1000, "dark"], [390, 1000, "light"], [1440, 900, "dark"], [1440, 900, "light"]].map(one));
};

// Names, pictures and cards stay inside at every width and text size
const names = async () => {
  const cases = [];
  for (const lang of (process.env.LANGS || "pt,en").split(","))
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
        if (r.left < q.left || r.bottom > q.bottom + 0.5) bad.push(n.textContent + " leaves its card");
        if (r.right > q.right + 0.5 || r.top < q.top) bad.push(n.textContent + " leaves its card");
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
    if (process.env.PART === "wall") return ctx.close();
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
        if (Math.round(field.right) < Math.round(document.querySelector(".poster").getBoundingClientRect().right)) bad.push(name + ": the light does not fill the opening");
        const pic = document.querySelector(".hero-d img");
        if (!pic || !pic.complete || !pic.naturalWidth) bad.push(name + ": no picture");
        document.querySelector(".sq-step:last-child, .bar .sq:last-of-type").click();
      }
      return bad;
    });
    ok(!bad.length, "50 openings, " + at, bad.slice(0, 8));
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
    const red = async where =>
      ok((await page.evaluate(() => getComputedStyle([...document.querySelectorAll(".tool-emg, .tab-emg > i")].find(e => e.offsetWidth)).backgroundColor)) === "rgb(216, 21, 42)", at + "Emergency is red " + where);
    await red("on the start page");
    await page.evaluate(() => scrollTo(0, 700));
    await page.waitForTimeout(200);
    const was = (await see()).y;
    await page.locator('.plate[data-id="alcohol"]').evaluate(e => e.click()); // without the scrolling of Playwright's own click
    await page.waitForTimeout(1000);
    let s = await see();
    ok(s.name === "Alcohol" && s.y < 5, at + "a card opens its substance, at the top", s);
    await red("on a substance");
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
    await page.locator(".shelf-b").nth(2).click();
    await page.waitForTimeout(300);
    ok((await page.locator(".plate").count()) === 9, at + "a heading shows only its category", await page.locator(".plate").count());
    ok(!page.errs.length, at + "no errors", page.errs.slice(0, 3));
    await ctx.close();
  }
};
await Promise.all([only.includes("colours") && colours(), only.includes("start") && start()]);
if (only.includes("ground")) await ground();
if (only.includes("names")) await names();
await b.close();
end();
