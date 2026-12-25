// Tests of the preview of the living backgrounds.   node tools/preview.mjs && node tools/preview-test.mjs [data,look,still,flash,read,hands]
import path from "path";
import { launch, phone, PREF, target, axeSource, counter } from "./lib.mjs";
import { load } from "./load.mjs";
const file = path.join(import.meta.dirname, "out", "preview", "index.html"),
  parts = (process.argv[2] || "data,look,still,flash,read,hands").split(","),
  { ok, end } = counter();
const b = await launch();
const open = (o = {}) => phone(b, { dpr: 1, file, ...o, prefs: PREF(o.prefs || {}) });
const noise = e => !/GL Driver Message/.test(e); // Chromium without a graphics card remarks on reading pixels
const wait = (page, ms) => page.waitForTimeout(ms);
// Chooses a substance and a dose level by the page's own buttons
const pick = (page, id, dose) =>
  page.evaluate(([i, d]) => (document.querySelectorAll(".pv-chip")[Object.keys(LIVING).indexOf(i)].click(), document.querySelectorAll(".pv-live .seg-btn")[d].click()), [id, dose]);
const IDS = ["lsd", "psilocybin", "dmt", "cocaine", "benzodiazepines"];

const tests = {
  /* What is written is what the guide says */
  async data() {
    const g = load(path.resolve(import.meta.dirname, "..")),
      truth = g.get(`Object.fromEntries(${JSON.stringify(IDS)}.map(id => { const s = byId(id); return [id, {
        group: { en: catLbl(s.cat, "en"), pt: catLbl(s.cat, "pt") }, unit: s.unit, by: s.doses.map(d => Object.fromEntries(METRICS.map(m => [m.id, mv(d, m.id)]))),
        range: s.doses.map(d => ({ en: rangeText(d.range, "en"), pt: rangeText(d.range, "pt") })), fx: s.doses.map(d => d.fx) }]; }))`);
    for (const lang of ["en", "pt"]) {
      const { ctx, page } = await open({ prefs: { lang, motion: false } });
      for (const id of IDS)
        for (const d of [0, 1, 2]) {
          await pick(page, id, d);
          await wait(page, 60);
          const seen = await page.evaluate(id => ({
              range: document.querySelector(".pv-stack .is-on b").textContent, unit: document.querySelector(".pv-stack .is-on small").textContent,
              fx: document.querySelector(".pv-stack .is-on .read").textContent, group: document.querySelector(".pv-hero .pill").textContent,
              rate: document.querySelector(".pv-rate b").textContent, by: LIVING[id].by, drawn: STAGES.living.now.look === LIVING[id].look, much: STAGES.living.now.much
            }), id),
            t = truth[id];
          ok(seen.range === t.range[d][lang] && seen.unit === t.unit[lang] && seen.fx === t.fx[d][lang] && seen.group === t.group[lang], [lang, id, d, "dose, effects and group are the guide's"].join(" "), seen);
          ok(seen.rate.endsWith(" " + t.by[d][seen.by] + "/5") && seen.drawn && Math.abs(seen.much - t.by[d][seen.by] / 5) < 0.001, [lang, id, d, "the background follows the rating"].join(" "), seen);
        }
      await ctx.close();
    }
  },

  /* Never wider than the screen, nothing cut off, no errors */
  async look() {
    const jobs = [];
    for (const [w, h, mobile] of [[320, 568, true], [360, 740, true], [390, 844, true], [430, 932, true], [844, 390, true], [820, 1180, true], [1000, 700, false], [1440, 900, false], [1920, 1080, false]])
      for (const lang of ["en", "pt"]) jobs.push([w, h, mobile, lang, lang === "en" ? "dark" : "light"]);
    const one = async ([w, h, mobile, lang, theme]) => {
      const { ctx, page } = await open({ w, h, mobile, prefs: { lang, theme } });
      for (const id of IDS) {
        const name = [w, lang, theme, id].join(" ");
        await pick(page, id, 1);
        await wait(page, 120);
        const r = await page.evaluate(() => {
          const out = [];
          document.querySelectorAll(".pv *").forEach(e => {
            if (!e.checkVisibility || !e.checkVisibility({ visibilityProperty: true }) || e.closest(".specimen,canvas,.vh")) return;
            const r = e.getBoundingClientRect();
            if (r.width && (r.left < -1 || r.right > innerWidth + 1) && !e.matches("canvas,.pv-live")) out.push("outside: " + e.className);
            if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).overflowX !== "visible" && !e.matches("select,.app")) out.push("cut: " + (e.className || e.tagName));
          });
          const box = s => document.querySelector(s).getBoundingClientRect(),
            d = box(".pv-hero .hero-d"), t = box(".pv-hero .hero-t"), c = box(".pv-pick");
          if (!(t.top >= d.bottom || t.left >= d.right)) out.push("the name lies on the picture");
          if (c.bottom > d.top) out.push("the buttons lie on the picture");
          const small = [...document.querySelectorAll(".pv button")].filter(e => e.checkVisibility({ visibilityProperty: true })).map(e => [e.getBoundingClientRect(), e.textContent || e.ariaLabel]).filter(([r]) => Math.min(r.width, r.height) < 38 && r.width);
          return { wide: document.documentElement.scrollWidth - innerWidth, out: [...new Set(out)].slice(0, 5), small: small.map(x => [x[1], Math.round(x[0].width), Math.round(x[0].height)]).slice(0, 4), tall: document.documentElement.scrollHeight };
        });
        ok(r.wide <= 0, name + ": not wider than the screen", r.wide);
        ok(!r.out.length, name + ": nothing outside or cut off", r.out);
        ok(!r.small.length, name + ": everything to tap is large enough", r.small);
      }
      ok(!page.errs.filter(noise).length, [w, lang].join(" ") + ": no errors", page.errs.filter(noise));
      await ctx.close();
    };
    for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(one));
  },

  /* With reduced motion, or Animations off, everything stands still; out of view nothing is drawn */
  async still() {
    const one = async (name, o) => {
      const { ctx, page } = await open(o);
      for (const id of IDS) {
        await pick(page, id, 2);
        await wait(page, 400);
        const x = await page.screenshot();
        await page.mouse.move(40, 300);
        await wait(page, 700);
        ok(x.equals(await page.screenshot()), name + ": " + id + " stands still");
        ok(await page.evaluate(id => STAGES.living.now.look === LIVING[id].look && document.querySelector(".pv-live>canvas").style.opacity === "1", id), name + ": " + id + " is shown");
      }
      await ctx.close();
    };
    await Promise.all([one("reduced motion", { reduced: true }), one("Animations off", { prefs: { motion: false } })]);
    const { ctx, page } = await open({ h: 500 });
    const drawn = () =>
      page.evaluate(async () => {
        const a = STAGES.living.now.phase;
        await new Promise(r => setTimeout(r, 700));
        return STAGES.living.now.phase - a;
      });
    ok((await drawn()) > 0, "it moves");
    await page.evaluate(() => {
      document.querySelector(".pv").style.paddingBottom = "200vh";
      scrollTo(0, 1e5);
    });
    await wait(page, 300);
    ok((await drawn()) === 0, "out of view nothing is drawn");
    await page.evaluate(() => scrollTo(0, 0));
    await wait(page, 300);
    ok((await drawn()) > 0, "back in view it goes on");
    await page.locator(".tools .tool").first().click();
    await wait(page, 200);
    ok((await drawn()) === 0, "the button turns the animation off");
    await page.locator(".tools .tool").first().click();
    ok((await drawn()) > 0, "and on again");
    await ctx.close();
  },

  /* Flashing, as in tools/opening.md: no spot of 8 px gets lighter by 0.1 of relative luminance more than twice in any second.
     Every look at every dose, both themes, at its fastest, with the eyes looking about; nothing is left out */
  async flash() {
    const [only, seconds] = [process.env.ONLY, +(process.env.SECONDS || 5)]; // ONLY=cocaine SECONDS=20 looks longer at one
    const one = async (theme, ids) => {
      const { ctx, page } = await open({ prefs: { theme } });
      for (const id of ids.filter(i => !only || i === only)) {
        const said = [];
        for (const dose of [0, 1, 2]) {
          await page.evaluate(() => (STAGES.living.now.held = true));
          await pick(page, id, dose);
          await wait(page, 100);
          const r = await page.evaluate(async ([seconds, fps]) => {
            const LIN = Float32Array.from({ length: 256 }, (_, i) => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)),
              c = document.querySelector(".pv-live>canvas"),
              w = c.clientWidth, h = Math.min(520, c.clientHeight), W = w >> 3, H = h >> 3,
              x = Object.assign(document.createElement("canvas"), { width: w, height: h }).getContext("2d", { willReadFrequently: true }),
              n = W * H, lo = new Float32Array(n), hi = new Float32Array(n), way = new Int8Array(n), ups = Array.from({ length: n }, () => []);
            let most = 0, span = 0, many = 0;
            for (let t = 0; t < seconds * fps; t++) {
              STAGES.living.at(40 + t / fps, { eye: [w * (0.5 + 0.6 * Math.sin(t / 25)), h * (0.4 + 0.5 * Math.cos(t / 18))] });
              x.drawImage(c, 0, 0, c.clientWidth, c.clientHeight);
              const d = x.getImageData(0, 0, W * 8, H * 8).data, m = new Float32Array(n);
              for (let j = 0, p = 0; j < H * 8; j++) for (let i = 0; i < W * 8; i++, p += 4) m[(j >> 3) * W + (i >> 3)] += (0.2126 * LIN[d[p]] + 0.7152 * LIN[d[p + 1]] + 0.0722 * LIN[d[p + 2]]) / 64;
              for (let k = 0; k < n; k++) {
                const v = m[k];
                if (!t) lo[k] = hi[k] = v;
                if (way[k] >= 0 && v > hi[k]) hi[k] = v;
                if (way[k] <= 0 && v < lo[k]) lo[k] = v;
                if (way[k] !== 1 && v - lo[k] >= 0.1) {
                  ups[k].push(t);
                  way[k] = 1;
                  hi[k] = v;
                } else if (way[k] !== -1 && hi[k] - v >= 0.1) {
                  way[k] = -1;
                  lo[k] = v;
                }
                span = Math.max(span, hi[k] - lo[k]);
              }
            }
            ups.forEach(u => {
              const q = Math.max(0, ...u.map((t, i) => u.slice(i).filter(z => z < t + fps).length));
              most = Math.max(most, q);
              if (q > 2) many++;
            });
            return [most, many, +span.toFixed(2)];
          }, [seconds, 20]);
          said.push(r);
          ok(r[0] <= 2, `${theme}: ${id}, dose ${dose + 1} does not flash`, r);
        }
        console.log(`  ${theme} ${id}: [most in a second, spots above two, greatest difference] ${JSON.stringify(said)}`);
      }
      await ctx.close();
    };
    await Promise.all(["dark", "light"].flatMap(t => [one(t, IDS.slice(0, 3)), one(t, IDS.slice(3))]));
  },

  /* Text can be read: axe on the whole page, and the text over the backgrounds against the pixels really behind it */
  async read() {
    const one = async (theme, lang, w, mobile) => {
      const { ctx, page } = await open({ w, h: 900, mobile, prefs: { theme, lang, motion: false } });
      await page.evaluate(axeSource());
      for (const id of IDS) {
        for (const dose of [0, 1, 2]) {
          await pick(page, id, dose);
          await wait(page, 120);
          const low = await page.evaluate(async () => {
            const LIN = i => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4),
              lum = c => 0.2126 * LIN(c[0]) + 0.7152 * LIN(c[1]) + 0.0722 * LIN(c[2]),
              c = document.querySelector(".pv-live>canvas"),
              box = c.getBoundingClientRect(),
              x = Object.assign(document.createElement("canvas"), { width: Math.round(box.width), height: Math.round(box.height) }).getContext("2d", { willReadFrequently: true });
            let worst = [99];
            for (const phase of [2, 9, 17.3, 31, 52, 77]) {
              STAGES.living.at(phase);
              x.drawImage(c, 0, 0, x.canvas.width, x.canvas.height);
              document.querySelectorAll(".pv-live .hero-name,.pv-live .hero-sub,.pv-live .pv-stack .is-on b,.pv-live .pv-stack .is-on small,.pv-live .pv-stack .is-on .read").forEach(e => {
                const r = e.getBoundingClientRect(),
                  ink = lum(getComputedStyle(e).color.match(/[\d.]+/g).map(Number)),
                  d = x.getImageData(Math.max(0, r.left - box.left), r.top - box.top, Math.max(1, Math.min(r.width, box.width)), Math.max(1, r.height)).data;
                for (let i = 0; i < d.length; i += 4) {
                  const l = lum([d[i], d[i + 1], d[i + 2]]),
                    k = (Math.max(l, ink) + 0.05) / (Math.min(l, ink) + 0.05);
                  if (k < worst[0]) worst = [+k.toFixed(2), e.className || e.tagName, e.textContent.slice(0, 30), phase];
                }
              });
            }
            STAGES.living.now.held = false;
            return worst;
          });
          ok(low[0] >= 4.5, `${theme} ${lang} ${w}: text over ${id}, dose ${dose + 1}`, low);
          if (process.env.SAY) console.log(theme, w, id, dose, low.join(" | "));
        }
        const r = await page.evaluate(async () => {
          const r = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] });
          return r.violations.map(v => v.id + ": " + v.nodes.map(n => n.target.join(" ") + " " + n.failureSummary.split("\n")[1]).slice(0, 3).join(" / "));
        });
        ok(!r.length, `${theme} ${lang} ${w}: axe finds nothing (${id})`, r);
      }
      await ctx.close();
    };
    await Promise.all([one("dark", "en", 390, true), one("light", "pt", 390, true), one("light", "en", 1280, false), one("dark", "pt", 1280, false)]);
  },

  /* Real fingers and keys */
  async hands() {
    const { ctx, page } = await open({ prefs: { motion: true } });
    const now = () => page.evaluate(() => { const n = STAGES.living.now; return { look: n.look, veil: n.veil, much: n.much, eye: n.eye }; });
    await page.locator(".pv-chip").nth(2).tap();
    await wait(page, 2500);
    ok((await now()).look === "dmt" && (await now()).veil === 0, "a tap changes the background", await now());
    await page.locator(".pv-chip").first().tap();
    await page.locator(".pv-live .seg-btn").nth(2).tap();
    await wait(page, 5000);
    ok(Math.abs((await now()).much - 1) < 0.05, "a tap on High dose makes it stronger", await now());
    await page.touchscreen.tap(20, 330);
    await wait(page, 1800);
    const left = (await now()).eye[0];
    await page.touchscreen.tap(370, 330);
    await wait(page, 1800);
    ok((await now()).eye[0] > left + 60, "the eyes follow the finger", [left, (await now()).eye]);
    await page.setViewportSize({ width: 390, height: 620 });
    const y = await page.evaluate(() => scrollY);
    const cdp = await ctx.newCDPSession(page);
    const finger = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y }] });
    await finger("touchStart", 300);
    for (let i = 1; i <= 12; i++) {
      await finger("touchMove", 300 - i * 20);
      await wait(page, 16);
    }
    await finger("touchEnd");
    await wait(page, 300);
    ok((await page.evaluate(() => scrollY)) > y + 100, "a finger on the picture scrolls the page");
    await page.evaluate(() => scrollTo(0, 0));
    await page.locator(".pv-chip").nth(1).focus();
    await page.keyboard.press("Enter");
    ok((await page.locator('.pv-chip[aria-pressed="true"]').innerText()) === "Psilocybin", "by keyboard too");
    await page.locator(".tools .tool").nth(1).tap();
    ok((await page.evaluate(() => document.documentElement.dataset.look)) === "light", "light theme");
    await page.locator(".tools .tool").nth(2).tap();
    ok((await page.locator("h1").innerText()) === "Fundos vivos", "Portuguese");
    ok(await page.evaluate(() => localStorage.length === 1 && JSON.parse(localStorage["psychoactive-guide"]).lang === "en"), "nothing is stored");
    ok(!page.errs.filter(noise).length, "no errors", page.errs.filter(noise));
    await ctx.close();
    // A phone that saves its battery shows 30 pictures a second: the background must stay sharp all the same
    const z = await b.newContext({ viewport: { width: 390, height: 844 } });
    await z.addInitScript(() => {
      let t = 0;
      window.requestAnimationFrame = f => setTimeout(() => f((t += 33.4)), 4);
      window.cancelAnimationFrame = clearTimeout;
    });
    const low = await z.newPage();
    await low.goto("file://" + file);
    await low.waitForFunction(() => STAGES.living.now.phase > 12, null, { timeout: 60000 });
    ok((await low.evaluate(() => STAGES.living.scale)) === 1, "at 30 pictures a second it stays sharp", await low.evaluate(() => STAGES.living.scale));
    await z.close();
    // Without WebGL a still glow is shown, and it is said
    const q = await b.newContext({ viewport: { width: 390, height: 844 } });
    await q.addInitScript(() => {
      const old = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : old.call(this, k, ...a); };
    });
    const p = await q.newPage();
    await p.goto("file://" + file);
    await wait(p, 800);
    ok((await p.locator(".pv-live.is-still").count()) === 1 && (await p.locator(".pv-rate").innerText()).includes("still glow"), "without WebGL a still glow is shown");
    await q.close();
  }
};
for (const t of parts) {
  const t0 = Date.now();
  await tests[t]();
  console.log(t + ": " + ((Date.now() - t0) / 1000).toFixed(0) + " s");
}
await b.close();
end();
