// Tests of the preview of the visual ideas.   node tools/preview.mjs && node tools/preview-test.mjs [data,look,still,flash,read,hands]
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
const show = async (page, id) => {
  await page.evaluate(id => document.getElementById(id).scrollIntoView({ behavior: "instant" }), id);
  await wait(page, 350);
};

const tests = {
  /* The numbers and verdicts are those of the guide */
  async data() {
    const g = load(path.resolve(import.meta.dirname, "..")),
      truth = g.get(`(() => { const p = allEntities(); return {
        ids: SUBSTANCES.map(s => s.id),
        sim: DOSES.map((_, di) => SUBSTANCES.map(a => SUBSTANCES.map(b => { // as in js/ui/compare.js
          const rel = METRICS.map(m => ({ a: mv(a.doses[di], m.id), b: mv(b.doses[di], m.id) })).filter(x => Math.max(x.a, x.b) > 0);
          return rel.length ? Math.round(100 - (rel.reduce((s, x) => s + Math.abs(x.a - x.b), 0) / (rel.length * 5)) * 100) : 100; }))),
        pairs: Object.fromEntries(p.flatMap((a, i) => p.slice(0, i + 1).map(b => [[a.id, b.id].sort().join("+"), comboFor(a.id, b.id, p)]))),
        steps: RECOVERY, mech: Object.fromEntries(SUBSTANCES.map(s => [s.id, s.meta.mechanism])) }; })()`);
    const { ctx, page } = await open({ w: 1280, h: 900, mobile: false });
    const mine = await page.evaluate(() => ({
      sim: GALAXY.far.map(d => d.map(r => r.map(likeness))),
      pairs: PAIRS.at.flatMap((r, i) => r.map((c, j) => [[PAIRS.all[i].id, PAIRS.all[j].id].sort().join("+"), c])),
      total: PAIRS.total,
      near: GALAXY.near,
      far: GALAXY.far
    }));
    ok(JSON.stringify(mine.sim) === JSON.stringify(truth.sim), "all likenesses at all dose levels are those of Compare");
    ok(mine.near.every((d, k) => d.every((l, i) => l.every((j, n) => !n || mine.far[k][i][l[n - 1]] <= mine.far[k][i][j]))), "the most alike come first");
    ok(mine.pairs.length === 1540 && mine.total === 1540 && Object.keys(truth.pairs).length === 1540, "1,540 pairs", mine.pairs.length);
    const off = mine.pairs.filter(([k, c]) => JSON.stringify([c.lvl, c.en, c.pt]) !== JSON.stringify([truth.pairs[k].lvl, truth.pairs[k].en, truth.pairs[k].pt]));
    ok(!off.length, "every verdict and reason is that of Mix", off.slice(0, 3));
    // What the guide itself shows on its own page
    const G = await phone(b, { w: 1280, h: 900, dpr: 1, mobile: false, file: target(), prefs: PREF({ motion: false }) });
    for (const [x, y] of [["lsd", "mal"], ["cocaine", "methamphetamine"], ["heroin", "fentanyl"], ["caffeine", "alcohol"]]) {
      const pick = async id => {
        await wait(G.page, 250);
        await G.page.evaluate(id => [...document.querySelectorAll(".sheet .item, .side .item")].reverse().find(e => e.innerText.trim().startsWith(short(byId(id), "en"))).click(), id);
        await wait(G.page, 250);
      };
      await G.page.evaluate(() => [...document.querySelectorAll(".seg-btn")].find(e => e.textContent.trim() === "Compare").click());
      await wait(G.page, 250);
      for (const [n, id] of [[0, x], [1, y]]) {
        await G.page.locator(".who").nth(n).click();
        await pick(id);
      }
      const said = await G.page.locator(".sim-v").first().innerText(),
        who = await G.page.locator(".who strong").allInnerTexts(),
        di = await G.page.evaluate(() => [...document.querySelectorAll('.seg-btn[aria-checked="true"]')].map(e => ["low", "medium", "high"].findIndex(d => e.textContent.toLowerCase().startsWith(d))).find(i => i >= 0));
      ok(parseInt(said) === mine.sim[di][truth.ids.indexOf(x)][truth.ids.indexOf(y)], "the guide's own page says the same for " + x + " and " + y, [said, di, who]);
      console.log("  the guide's own page:", who.join(" and "), said.trim());
    }
    await G.ctx.close();
    // On the screen
    for (const lang of ["en", "pt"]) {
      const q = await open({ w: 390, prefs: { lang, motion: false } });
      const seen = await q.page.evaluate(() => [...document.querySelectorAll(".pv-steps button span")].map(e => e.textContent));
      ok(JSON.stringify(seen) === JSON.stringify(truth.steps[lang]), lang + ": the five steps are the words of the guide");
      for (const id of ["lsd", "cocaine", "benzodiazepines", "lanmaoa"]) {
        await q.page.evaluate(id => [...document.querySelectorAll("#brain .pv-chip")][Object.keys(BRAIN).indexOf(id)].click(), id);
        ok((await q.page.locator(".pv-tech strong").innerText()) === truth.mech[id][lang], lang + ": technical name of " + id);
      }
      // choosing in the two lists gives the verdict of the guide, whatever comes first
      for (const [x, y] of [["alcohol", "ghb"], ["ghb", "alcohol"], ["caffeine", "caffeine"], ["ssri", "mdma"], ["lithium", "lsd"]]) {
        const r = await q.page.evaluate(
          async ([x, y]) => {
            const find = id => PAIRS.all.findIndex(s => s.id === id);
            if (find(x) < 0 || find(y) < 0) return null;
            const set = (n, v) => {
              const s = document.querySelectorAll(".pv-pick select")[n];
              Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(s, v);
              s.dispatchEvent(new Event("change", { bubbles: true }));
            };
            set(0, find(x));
            await new Promise(r => setTimeout(r, 60));
            // the first list may have become the second: put what is missing in the other one
            const now = [...document.querySelectorAll(".pv-pick select")].map(s => +s.value);
            set(now[0] === find(x) ? 1 : 0, find(y));
            await new Promise(r => setTimeout(r, 60));
            return [document.querySelector(".verdict-l").textContent, document.querySelector(".verdict-r").textContent, document.querySelector(".verdict-k").textContent];
          },
          [x, y]
        );
        const t = truth.pairs[[x, y].sort().join("+")];
        if (t && r) ok(r[1] === t[lang], lang + ": reason of " + x + " and " + y, r);
        else ok(!["alcohol", "caffeine"].includes(x), "unknown id in this test", [x, y]);
      }
      await q.ctx.close();
    }
    await ctx.close();
  },

  /* Never wider than the screen, nothing cut off, no errors */
  async look() {
    const jobs = [];
    for (const [w, h, mobile] of [[320, 568, true], [360, 740, true], [390, 844, true], [430, 932, true], [844, 390, true], [820, 1180, true], [1000, 700, false], [1440, 900, false], [1920, 1080, false]])
      for (const lang of ["en", "pt"]) jobs.push([w, h, mobile, lang, lang === "en" ? "dark" : "light"]);
    const one = async ([w, h, mobile, lang, theme]) => {
      const name = [w, lang, theme].join(" "),
        { ctx, page } = await open({ w, h, mobile, prefs: { lang, theme } });
      for (const id of ["galaxy", "backgrounds", "brain", "map", "recovery"]) await show(page, id);
      const r = await page.evaluate(() => {
        const out = [];
        document.querySelectorAll(".pv *").forEach(e => {
          if (!e.checkVisibility || !e.checkVisibility({ visibilityProperty: true }) || e.closest(".specimen,canvas,.vh,.fold,.tabs-i")) return;
          const r = e.getBoundingClientRect();
          if (r.width && (r.left < -1 || r.right > innerWidth + 1) && !e.matches("canvas,.pv-sky,.pv-live")) out.push("outside: " + e.className);
          if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).overflowX !== "visible" && !e.matches("select,.app")) out.push("cut: " + (e.className || e.tagName));
        });
        const small = [...document.querySelectorAll(".pv button,.pv select,.pv a.tab")].filter(e => e.checkVisibility({ visibilityProperty: true })).map(e => [e.getBoundingClientRect(), e.textContent || e.ariaLabel]).filter(([r]) => Math.min(r.width, r.height) < 38 && r.width);
        return { wide: document.documentElement.scrollWidth - innerWidth, out: [...new Set(out)].slice(0, 5), small: small.map(x => [x[1], Math.round(x[0].width), Math.round(x[0].height)]).slice(0, 4) };
      });
      ok(r.wide <= 0, name + ": not wider than the screen", r.wide);
      ok(!r.out.length, name + ": nothing outside or cut off", r.out);
      ok(!r.small.length, name + ": everything to tap is large enough", r.small);
      ok(!page.errs.filter(noise).length, name + ": no errors", page.errs.filter(noise));
      await ctx.close();
    };
    for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(one));
  },

  /* With reduced motion, or Animations off, everything stands still; out of view nothing is drawn */
  async still() {
    const frames = page =>
      page.evaluate(async () => {
        const all = () => [...document.querySelectorAll("canvas")].map(c => c.toDataURL().length + c.toDataURL().slice(-3000));
        const a = all();
        await new Promise(r => setTimeout(r, 900));
        const z = all();
        return a.map((x, i) => x === z[i]);
      });
    for (const [name, o] of [["reduced motion", { reduced: true }], ["Animations off", { prefs: { motion: false } }]]) {
      const { ctx, page } = await open(o);
      for (const id of ["galaxy", "backgrounds", "brain", "map", "recovery"]) {
        await show(page, id);
        const x = await page.screenshot();
        await wait(page, 900);
        ok(x.equals(await page.screenshot()), name + ": " + id + " stands still");
      }
      // a still picture of the last step shows its end
      await page.locator(".pv-steps button").nth(4).click();
      await wait(page, 200);
      const same = await page.evaluate(() => {
        const c = document.querySelector("#recovery canvas"),
          d = STAGES.recoveryAt(5, 1, c.width, c.height),
          x = c.getContext("2d").getImageData(0, 0, c.width, c.height).data,
          y = d.getContext("2d").getImageData(0, 0, c.width, c.height).data;
        let n = 0;
        for (let i = 3; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) > 40) n++;
        return n / (x.length / 4);
      });
      ok(same < 0.02, name + ": a step shows its end at once", same);
      await ctx.close();
    }
    // Drawn only in view: requestAnimationFrame is counted while the reader looks at something else
    const { ctx, page } = await open();
    await show(page, "map");
    await wait(page, 700);
    const n = await page.evaluate(async () => {
      let n = 0;
      const old = requestAnimationFrame;
      window.requestAnimationFrame = f => (n++, old(f));
      await new Promise(r => setTimeout(r, 800));
      window.requestAnimationFrame = old;
      return n;
    });
    ok(n < 5, "while only the map is in view nothing is drawn", n);
    await show(page, "galaxy");
    await page.locator('.tools .tool').first().click();
    await wait(page, 300);
    const f = await frames(page);
    ok(f.every(Boolean), "the button turns all animations off", f);
    await page.locator('.tools .tool').first().click();
    await wait(page, 300);
    ok((await frames(page))[0] === false, "and on again");
    await ctx.close();
  },

  /* Flashing. A change counts from 0.1 of relative luminance, as in tools/opening.md, and may come at most twice in any second:
     - for every patch of 24 px (about 4 mm on a phone);
     - for every spot of 8 px, except where small dots drift past one another. Those spots together must stay under 2,182 px², a tenth of
       the area from which WCAG 2.3.1 speaks of a flash (a quarter of 341 x 256 px). */
  async flash() {
    const one = async theme => {
      const { ctx, page } = await open({ prefs: { theme } });
      await show(page, "backgrounds");
      const r = await page.evaluate(async () => {
        const LIN = Float32Array.from({ length: 256 }, (_, i) => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)),
          CELL = 8,
          page = PAINT[document.documentElement.dataset.look].s1,
          tmp = document.createElement("canvas"),
          x = tmp.getContext("2d", { willReadFrequently: true });
        // mean luminance of cells of 8 px
        const cells = (c, w, h) => {
          tmp.width = w;
          tmp.height = h;
          x.fillStyle = page;
          x.fillRect(0, 0, w, h);
          x.drawImage(c, 0, 0, w, h);
          const d = x.getImageData(0, 0, w, h).data,
            W = Math.floor(w / CELL),
            out = new Float32Array(W * Math.floor(h / CELL));
          for (let j = 0; j < Math.floor(h / CELL) * CELL; j++)
            for (let i = 0; i < W * CELL; i++) {
              const p = 4 * (j * w + i);
              out[Math.floor(j / CELL) * W + Math.floor(i / CELL)] += (0.2126 * LIN[d[p]] + 0.7152 * LIN[d[p + 1]] + 0.0722 * LIN[d[p + 2]]) / 64;
            }
          return out;
        };
        // the most rises (or falls) of 0.1 or more within one second, over all cells
        const patches = (frames, W) =>
          frames.map(f => {
            const H = f.length / W,
              out = [];
            for (let j = 0; j + 3 <= H; j++) for (let i = 0; i + 3 <= W; i++) out.push([0, 1, 2].reduce((s, a) => s + f[(j + a) * W + i] + f[(j + a) * W + i + 1] + f[(j + a) * W + i + 2], 0) / 9);
            return out;
          });
        const worst = (frames, fps) => {
          let most = 0,
            span = 0,
            busy = new Uint16Array(frames.length); // in how many spots a third change comes within the second that begins here
          for (let k = 0; k < frames[0].length; k++) {
            let lo = frames[0][k],
              hi = lo,
              way = 0,
              ups = [],
              mn = lo,
              mx = lo;
            frames.forEach((f, t) => {
              const v = f[k];
              mn = Math.min(mn, v);
              mx = Math.max(mx, v);
              if (way >= 0 && v > hi) hi = v;
              if (way <= 0 && v < lo) lo = v;
              if (way !== 1 && v - lo >= 0.1) (ups.push(t), (way = 1), (hi = v));
              else if (way !== -1 && hi - v >= 0.1) ((way = -1), (lo = v));
            });
            span = Math.max(span, mx - mn);
            const from = ups.filter((t, i) => ups[i + 2] < t + fps);
            from.forEach(t => {
              for (let q = Math.max(0, t - 2); q < Math.min(frames.length, t + fps); q++) busy[q]++;
            });
            ups.forEach((t, i) => (most = Math.max(most, ups.slice(i).filter(q => q < t + fps).length)));
          }
          return [most, +span.toFixed(3), 64 * Math.max(...busy)];
        };
        const out = {};
        for (const id of ["lsd", "cocaine", "benzodiazepines"])
          for (let s = 0; s < 3; s++) {
            const L = PLANS[id].steps[s].L,
              f = [];
            for (let t = 0; t < L + 1; t += 1 / 24) f.push(cells(STAGES.brainAt(id, s, t % L), 360, 372));
            out["brain " + id + " " + (s + 1)] = [worst(patches(f, 45), 24)[0], ...worst(f, 24)];
          }
        // Living backgrounds, at the greatest strength, faster than they ever run
        const c = document.querySelector(".pv-live>canvas"),
          chips = [...document.querySelectorAll(".pv-live .pv-chip")];
        document.querySelectorAll(".pv-live .seg-btn")[2].click();
        for (let i = 0; i < 3; i++) {
          chips[i].click();
          await new Promise(r => setTimeout(r, 120));
          const f = [];
          for (let t = 0; t < 72; t++) {
            STAGES.living.at(3 + t / 20);
            f.push(cells(c, 200, 280));
          }
          out["background " + chips[i].textContent] = [worst(patches(f, 25), 20)[0], ...worst(f, 20)];
          STAGES.living.now.held = false;
        }
        for (let s = 1; s < 6; s++) {
          const f = [];
          for (let t = 0; t <= MOVE[s - 1]; t += 1 / 24) f.push(cells(STAGES.recoveryAt(s, t / MOVE[s - 1], 360, 300), 360, 300));
          out["recovery " + s] = [worst(patches(f, 45), 24)[0], ...worst(f, 24)];
        }
        return out;
      });
      for (const k in r) ok(r[k][0] <= 2 && (k.startsWith("background") ? r[k][1] <= 1 : r[k][3] < 2182), theme + ": " + k + " does not flash", r[k]);
      console.log("  " + theme + ": [most changes in a second in a patch, in a spot, greatest difference, px² where a spot changes more than twice]: " + JSON.stringify(r));
      await ctx.close();
    };
    await Promise.all([one("dark"), one("light")]);
  },

  /* Text can be read: axe on the whole page, and the text over the living backgrounds against the pixels really behind it */
  async read() {
    const one = async (theme, lang, w, mobile) => {
      const { ctx, page } = await open({ w, h: 900, mobile, prefs: { theme, lang, motion: false } });
      await page.evaluate(axeSource());
      await page.locator(".fold-b").click();
      await page.evaluate(() => STAGES.galaxyPick(4));
      await wait(page, 300);
      for (const dose of [0, 1, 2])
        for (const id of [0, 1, 2]) {
          await page.evaluate(([i, d]) => (document.querySelectorAll(".pv-live .pv-chip")[i].click(), document.querySelectorAll(".pv-live .seg-btn")[d].click()), [id, dose]);
          await show(page, "backgrounds");
          const low = await page.evaluate(
            async id => {
              const LIN = i => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4),
                lum = c => 0.2126 * LIN(c[0]) + 0.7152 * LIN(c[1]) + 0.0722 * LIN(c[2]),
                c = document.querySelector(".pv-live>canvas"),
                box = c.getBoundingClientRect(),
                tmp = document.createElement("canvas"),
                x = tmp.getContext("2d", { willReadFrequently: true });
              let worst = [99];
              for (const phase of [2, 9, 17.3]) {
                STAGES.living.at(phase);
                tmp.width = Math.round(box.width);
                tmp.height = Math.round(box.height);
                x.drawImage(c, 0, 0, tmp.width, tmp.height);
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
              return worst;
            },
            id
          );
          ok(low[0] >= 4.5, `${theme} ${lang} ${w}: text over background ${id + 1}, dose ${dose + 1}`, low);
          if (process.env.SAY) console.log(theme, w, id, dose, low.join(" | "));
        }
      for (const id of [0, 1, 2, 3]) {
        await page.locator("#brain .pv-chip").nth(id).click();
        const r = await page.evaluate(async () => {
          const r = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] });
          return r.violations.map(v => v.id + ": " + v.nodes.map(n => n.target.join(" ") + " " + n.failureSummary.split("\n")[1]).slice(0, 3).join(" / "));
        });
        ok(!r.length, `${theme} ${lang} ${w}: axe finds nothing (${id + 1})`, r);
      }
      await ctx.close();
    };
    await Promise.all([one("dark", "en", 390, true), one("light", "pt", 390, true), one("light", "en", 1280, false), one("dark", "pt", 1280, false)]);
  },

  /* Real fingers and keys */
  async hands() {
    const { ctx, page } = await open({ prefs: { motion: true } }),
      cdp = await ctx.newCDPSession(page);
    const touch = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
    const stroke = async (from, to, steps = 12, rest = 100) => {
      await touch("touchStart", from);
      for (let i = 1; i <= steps; i++) {
        await touch("touchMove", from.map((p, k) => p.map((v, a) => v + ((to[k][a] - v) * i) / steps)));
        await wait(page, 16);
      }
      await wait(page, rest); // a finger that stops before it leaves does not throw
      await touch("touchEnd", []);
    };
    const box = async s => page.locator(s).boundingBox();
    // The galaxy
    await show(page, "galaxy");
    const sky = await box(".pv-sky canvas"),
      mid = [sky.x + sky.width / 2, sky.y + sky.height / 2],
      look = () => page.evaluate(() => document.querySelector(".pv-sky canvas").toDataURL().length);
    const y0 = await page.evaluate(() => scrollY);
    await stroke([[mid[0] - 30, mid[1]], [mid[0] + 30, mid[1]]], [[mid[0] - 130, mid[1]], [mid[0] + 130, mid[1]]]);
    const names = await page.evaluate(() => visualViewport.scale);
    ok(names === 1, "two fingers zoom the galaxy, not the page", names);
    await stroke([mid], [[mid[0] + 60, mid[1] - 90]]);
    ok((await page.evaluate(() => scrollY)) === y0, "dragging the galaxy does not scroll the page");
    ok((await look()) > 0, "the galaxy is drawn");
    await page.locator(".pv-zoom .tool").nth(2).click();
    await wait(page, 1100);
    // every star can be found: tapping where it is opens its card
    const at = await page.evaluate(() => {
      const c = document.querySelector(".pv-sky canvas"),
        U = Math.min(c.clientWidth / 0.76, c.clientHeight / 0.86);
      return GALAXY.spots[1].map(p => [c.clientWidth / 2 + p[0] * U, c.clientHeight / 2 + p[1] * U]);
    });
    let hit = 0,
      tries = 0;
    for (const i of [4, 11, 20, 23, 33, 36, 45]) {
      tries++;
      await page.evaluate(() => STAGES.galaxyPick(-1));
      await page.locator("#galaxy .pv-zoom .tool").nth(2).click();
      await wait(page, 1000);
      await page.touchscreen.tap(sky.x + at[i][0], sky.y + at[i][1]);
      await wait(page, 250);
      const [seen, want] = await page.evaluate(i => [document.querySelector(".pv-card strong")?.textContent, short(SUBSTANCES[i], "en")], i);
      if (seen === want) hit++;
      else console.log("  tapped", want, "opened", seen);
    }
    ok(hit === tries, "a tap opens the star that was tapped", [hit, tries]);
    await page.locator(".pv-near button").first().click();
    await wait(page, 200);
    ok(await page.locator(".pv-card").count(), "the neighbour opens");
    await page.locator(".pv-card .sq").click();
    ok(!(await page.locator(".pv-card").count()), "the card closes");
    // The map
    await show(page, "map");
    const m = await box(".pv-map canvas"),
      where = (i, j) => page.evaluate(([i, j]) => STAGES.pairsAt(i, j), [i, j]),
      label = () => page.locator(".verdict-k").innerText(),
      want = (i, j) => page.evaluate(([i, j]) => (i === j ? short(PAIRS.all[i], "en") + ": more of the same" : short(PAIRS.all[j], "en") + " + " + short(PAIRS.all[i], "en")), [i, j]);
    const before = await page.evaluate(() => scrollY);
    await stroke([[m.x + 100, m.y + 300]], [[m.x + 100, m.y + 180]]);
    ok((await page.evaluate(() => scrollY)) > before + 60, "with the whole map in view a finger still scrolls the page");
    await show(page, "map");
    for (const [i, j] of [[50, 3], [30, 30], [54, 54], [24, 10]]) {
      await page.locator(".pv-map .tool").nth(2).click();
      await wait(page, 900);
      const p = await where(i, j);
      await page.touchscreen.tap(m.x + p[0], m.y + p[1]);
      await wait(page, 900);
      ok((await label()) === (await want(i, j)), "a tap on the map finds its pair", [await label(), i, j]);
      const q = await where(i, j);
      ok(q[0] > 122 && q[0] < m.width && q[1] > 104 && q[1] < m.height, "and it is in view after coming closer", q);
      await page.touchscreen.tap(m.x + q[0], m.y + q[1]);
      await wait(page, 100);
      ok((await label()) === (await want(i, j)), "a tap on the large sign keeps it", await label());
    }
    await page.locator(".pv-map canvas").focus();
    const was = await label();
    await page.keyboard.press("ArrowUp");
    await wait(page, 100);
    ok((await label()) !== was, "the arrow keys move from pair to pair", await label());
    await page.locator(".pv-lvls button").first().click();
    ok((await page.locator('.pv-lvls button[aria-pressed="true"]').count()) === 1, "one verdict alone can be shown");
    // The recovery position by hand and by itself
    await show(page, "recovery");
    const on = () => page.evaluate(() => [...document.querySelectorAll(".pv-steps button")].findIndex(e => e.hasAttribute("aria-current")) + 1);
    await page.locator(".pv-steps button").nth(1).click();
    ok((await on()) === 2, "a tap on a step shows it");
    await page.locator(".pv-rec .tool").nth(2).click();
    ok((await on()) === 3, "next");
    await page.locator(".pv-rec .tool").nth(0).click();
    ok((await on()) === 2, "previous");
    await page.locator(".pv-rec .tool").nth(1).click();
    await wait(page, 6500);
    ok((await on()) === 2, "paused, it waits");
    await page.locator(".pv-rec .tool").nth(1).click();
    await wait(page, 6500);
    ok((await on()) === 3, "it goes on by itself, one step at a time", await on());
    // The brain goes on by itself too
    await show(page, "brain");
    await page.locator("#brain .pv-step").first().click();
    await wait(page, 7600);
    const st = await page.evaluate(() => [...document.querySelectorAll("#brain .pv-step")].findIndex(e => e.hasAttribute("aria-current")) + 1);
    ok(st === 2, "the brain animation goes on to step 2", st);
    // Tabs, theme, language
    await page.locator(".tab").nth(3).click();
    await wait(page, 1200);
    ok(await page.evaluate(() => Math.abs(document.getElementById("map").getBoundingClientRect().top) < 60), "a tab leads to its idea");
    ok((await page.locator('.tab[aria-current="true"]').innerText()) === "Map", "and is marked");
    await page.locator(".tools .tool").nth(1).click();
    ok((await page.evaluate(() => document.documentElement.dataset.look)) === "light", "light theme");
    await page.locator(".tools .tool").nth(2).click();
    ok((await page.locator("#map h2").innerText()).includes("Mapa"), "Portuguese");
    ok(await page.evaluate(() => localStorage.length === 1 && Object.keys(localStorage)[0] === "psychoactive-guide" && JSON.parse(localStorage["psychoactive-guide"]).lang === "en"), "nothing is stored");
    ok(!page.errs.filter(noise).length, "no errors", page.errs.filter(noise));
    await ctx.close();
  }
};
for (const t of parts) {
  const t0 = Date.now();
  await tests[t]();
  console.log(t + ": " + ((Date.now() - t0) / 1000).toFixed(0) + " s");
}
await b.close();
end();
