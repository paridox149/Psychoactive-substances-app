// Tests of the living backgrounds behind the real page.   node tools/backdrop.mjs [folder] [same,scroll,still,flash,read,hands]
//   same    the page is laid out as without them: every element at the same place, with the same size and the same text; WIDTHS=390+844
//           limits it to some screens
//   scroll  scrolling does not move the art
//   still   it stands still when it should
//   flash   nothing flashes (SECONDS=20 looks longer, START=90 at another moment)
//   read    every text can be read over what is really behind it
//   hands   real fingers and keys, a slow phone, a file that arrives late or never, no WebGL, a graphics chip that refuses a picture, waiting
//           under the opening
// Two substances are looked at, about six minutes. ONLY=thc+dmt chooses others, ONLY=all takes all 50 (hours: flash and read take a minute
// each for one substance). BEFORE=folder compares with an earlier version of the guide instead of with this one without backgrounds.
// One background alone, faster and closer: node tools/look.mjs
import fs from "fs";
import path from "path";
import { launch, phone, PREF, target, copyOf, axeSource, counter } from "./lib.mjs";
const args = process.argv.slice(2),
  PARTS = "same,scroll,still,flash,read,hands".split(","),
  asked = args.find(a => a.split(",").every(p => PARTS.includes(p))),
  file = target(args.find(a => a !== asked)),
  dir = path.dirname(file),
  IDS = fs
    .readdirSync(path.join(dir, "js/backgrounds"))
    .map(f => f.replace(/\.js$/, ""))
    .filter(i => i !== "shared"), // every substance with a background
  parts = (asked || process.env.PARTS || PARTS.join(",")).split(","), // PARTS=same,still: for run.mjs, which passes no names on
  { ok, end } = counter();
// The guide as it would be without the backgrounds: with them, nothing on the page may stand anywhere else
const without = copyOf(dir, "bare-" + process.pid, d => {
  const cut = (f, find, n) => {
    const text = fs.readFileSync(path.join(d, f), "utf8");
    if (text.match(find)?.length !== n) throw new Error(`${f}: expected ${n} lines of the backgrounds, found ${text.match(find)?.length}`);
    fs.writeFileSync(path.join(d, f), text.replace(find, ""));
  };
  cut("index.html", /.*"(css\/backdrop\.css|js\/ui\/backdrop\.js|js\/backgrounds\/\w+\.js)".*\n/g, 3 + IDS.length);
  cut("js/ui/app.js", /.*h\(Backdrop,.*\n/g, 1);
});
process.on("exit", () => fs.rmSync(path.dirname(without), { recursive: true, force: true }));
const guide = process.env.BEFORE ? target(process.env.BEFORE) : without;
const b = await launch();
const open = (o = {}) => phone(b, { dpr: 1, file, ...o, prefs: PREF({ rules: false, ...(o.prefs || {}) }) });
const wait = (page, ms) => page.waitForTimeout(ms);
const SOME = process.env.ONLY === "all" ? IDS : (process.env.ONLY || "lsd+psilocybin").split("+");
// Chooses a substance by the guide's own arrows, and a dose by its own buttons
const pick = (page, id, dose) =>
  page.evaluate(
    async ([id, dose]) => {
      const rest = ms => new Promise(r => setTimeout(r, ms)),
        want = Object.values(byId(id).name).map(n => splitName(n)[0]),
        there = () => want.includes(document.querySelector(".hero-name").textContent);
      for (let i = 0; i < SUBSTANCES.length && !there(); i++) {
        const old = document.querySelector(".hero-name").textContent;
        document.querySelectorAll(".sq-step")[1].click();
        for (let j = 0; j < 100 && document.querySelector(".hero-name").textContent === old; j++) await rest(10);
      }
      if (!there()) throw new Error(id + " was not found");
      const s = document.querySelectorAll("#sec-fx .seg-btn");
      if (s[dose]) s[dose].click();
      await rest(60);
    },
    [id, dose]
  );
// Waits until the background shows what was chosen
const shown = (page, id, dose) =>
  page.waitForFunction(
    ([i, d]) => BACKDROP.now.look === i && BACKDROP.now.shown === 1 && BACKDROP.now.to === d && BACKDROP.now.wave === 1,
    [id, dose],
    { timeout: 30000 }
  );

const tests = {
  /* Every element of the page is where it is without the background, as large, and says the same. On the other tabs every pixel is the same */
  async same() {
    const every = page =>
      page.evaluate(() => {
        const all = [...document.querySelectorAll("body *:not(.alive):not(script)")].map(e => {
          const r = e.getBoundingClientRect(),
            s = getComputedStyle(e);
          return [
            // Margins are left out: they show in the places, and Chromium reports an automatic one now as its width, now as 0.
            // The box of a heading ends where its words end, which nobody can see
            e.tagName + "." + (e.className.baseVal ?? e.className),
            +r.left.toFixed(2),
            +r.top.toFixed(2),
            e.matches(".h2,.hero-name") ? "" : +r.width.toFixed(2),
            +r.height.toFixed(2),
            s.fontSize,
            s.fontWeight,
            s.color,
            s.borderColor,
            s.padding,
            s.opacity,
            s.zIndex,
            s.position,
            s.display,
            e.children.length ? "" : e.textContent
          ].join("|");
        });
        const d = document.scrollingElement;
        return { all, size: [d.scrollWidth, d.scrollHeight, scrollX, scrollY].join() };
      });
    const jobs = [];
    for (const [w, h, mobile] of [
      [320, 568, true],
      [390, 844, true],
      [430, 932, true],
      [844, 390, true],
      [820, 1180, true],
      [1440, 900, false]
    ])
      if (!process.env.WIDTHS || process.env.WIDTHS.split("+").includes(String(w)))
        for (const [lang, theme, layout] of [
          ["en", "dark", "v"],
          ["pt", "light", "h"],
          ["pt", "dark", "h"],
          ["en", "light", "v"]
        ])
          jobs.push([w, h, mobile, lang, theme, layout]);
    let many = 0;
    const one = async ([w, h, mobile, lang, theme, layout]) => {
      const o = { w, h, mobile, prefs: { lang, theme, layoutS: layout, layoutL: layout, motion: false } },
        [p, g] = await Promise.all([open(o), open({ ...o, file: guide })]),
        both = f => Promise.all([f(p.page), f(g.page)]),
        name = [w + "x" + h, lang, theme, layout === "v" ? "one page" : "pages"].join(" ");
      const compare = async what => {
        const [x, y] = await both(every),
          off = x.all.flatMap((e, i) => (e === y.all[i] ? [] : [[e, y.all[i]]]));
        many += x.all.length;
        ok(x.all.length === y.all.length && !off.length && x.size === y.size, `${name}: ${what} is laid out as without it`, [
          x.all.length,
          y.all.length,
          x.size,
          y.size,
          off.length,
          off.slice(0, 2)
        ]);
      };
      const pixels = async what => {
        let same = false;
        for (let i = 0; i < 4 && !same; i++) {
          // both are drawn anew: how the browser smooths an edge depends a little on what it had drawn there before
          await both(page => page.evaluate(() => (document.querySelector(".app").style.display = "none")));
          await both(page => wait(page, 150));
          await both(page => page.evaluate(() => (document.querySelector(".app").style.display = "")));
          await both(page => wait(page, 300));
          const [x, y] = await both(page => page.screenshot());
          same = x.equals(y);
        }
        ok(same, `${name}: ${what} is the same in every pixel`);
      };
      // the two open on different substances, so both go the same way. The first page of all may keep a "Read more" it no longer needs
      for (const id of ["dmt", "lsd"]) await both(page => pick(page, id, 0));
      const bare = await p.page.evaluate(ids => (SUBSTANCES.find(s => !ids.includes(s.id)) || {}).id, IDS); // none, once every one has its background
      if (bare) {
        await both(page => pick(page, bare, 0));
        await both(page => wait(page, 300));
        await pixels("a substance without a background");
      }
      for (const id of SOME)
        for (const dose of [0, 1, 2]) {
          await both(page => pick(page, id, dose));
          await shown(p.page, id, dose);
          await compare(id + " " + (dose + 1));
          ok(await p.page.evaluate(() => "alive" in document.documentElement.dataset), `${name}: ${id} ${dose + 1} has its background`);
          if (dose !== 2) continue;
          // The guide keeps its head still for a moment after a change. On a slow machine one of the two can still be in that moment when the
          // page is scrolled, and its head then stays: from the top again
          for (let i = 0; i < 4; i++) {
            await both(page =>
              page.evaluate(() => (scrollTo(0, 0), document.querySelectorAll(".page-in,.main").forEach(e => (e.scrollTop = 0))))
            );
            await both(page => wait(page, 1000));
            await both(page =>
              page.evaluate(() => (scrollTo(0, 700), document.querySelectorAll(".page-in,.main").forEach(e => (e.scrollTop = 500))))
            );
            await both(page => wait(page, 600)); // the head of the page has gone out of the way
            const [x, y] = await both(page => page.evaluate(() => document.querySelector(".app").className));
            if (x === y) break;
          }
          await compare(id + ", scrolled");
          await both(page =>
            page.evaluate(() => (scrollTo(0, 0), document.querySelectorAll(".page-in,.main").forEach(e => (e.scrollTop = 0))))
          );
        }
      for (const n of [1, 2, 3]) {
        await both(page =>
          page.evaluate(n => (document.querySelectorAll(".tab")[n] || document.querySelectorAll(".top .seg-btn")[n]).click(), n)
        );
        await both(page => wait(page, 500));
        await compare("tab " + (n + 1));
        await pixels("tab " + (n + 1));
      }
      ok(!p.page.errs.length, name + ": no errors", p.page.errs);
      await Promise.all([p.ctx.close(), g.ctx.close()]);
    };
    for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(one));
    console.log(`  ${many} elements compared`);
  },

  /* With reduced motion, or Animations off, it stands still but still follows the dose; under a panel it pauses; after two minutes it rests */
  async still() {
    const one = async (name, o) => {
      const { ctx, page } = await open(o);
      for (const id of SOME) {
        let old = null;
        for (const dose of [0, 1, 2]) {
          await pick(page, id, dose);
          await shown(page, id, dose);
          await wait(page, 250);
          const x = await page.screenshot();
          await page.mouse.move(40, 300);
          await wait(page, 500);
          ok(x.equals(await page.screenshot()), `${name}: ${id} ${dose + 1} stands still`);
          ok(!old || !x.equals(old), `${name}: ${id} ${dose + 1} looks different from the dose below`);
          old = x;
        }
      }
      await ctx.close();
    };
    await Promise.all([one("reduced motion", { reduced: true }), one("Animations off", { prefs: { motion: false } })]);
    const { ctx, page } = await open();
    const moved = ms =>
      page.evaluate(async ms => {
        const a = BACKDROP.now.phase;
        await new Promise(r => setTimeout(r, ms));
        return BACKDROP.now.phase - a;
      }, ms);
    await pick(page, "lsd", 1);
    await shown(page, "lsd", 1);
    ok((await moved(700)) > 0.02, "it moves");
    await page.locator(".tab-emg").click();
    await wait(page, 700);
    ok((await moved(700)) === 0, "under the emergency panel it pauses");
    await page.keyboard.press("Escape");
    await wait(page, 700);
    ok((await moved(700)) > 0.02, "and goes on after it");
    await page.locator(".tab").nth(1).click();
    await wait(page, 700);
    ok(
      (await page.locator("canvas.alive").count()) === 0 && !(await page.evaluate(() => "alive" in document.documentElement.dataset)),
      "on another tab there is no background"
    );
    await page.locator(".tab").first().click();
    await wait(page, 1500);
    ok((await moved(700)) > 0.02, "back on the substance it is there again");
    await page.evaluate(() => {
      const real = performance.now.bind(performance); // two minutes pass at once
      performance.now = () => real() + 121000;
    });
    await wait(page, 6000);
    ok((await moved(700)) === 0, "after two minutes without a touch it rests");
    await page.mouse.move(200, 300);
    await wait(page, 700);
    ok((await moved(700)) > 0, "a touch wakes it");
    await ctx.close();
  },

  /* Scrolling does nothing to the art: with the clock held, and without the parts that make way for text, every pixel stays the same however far
     the page has been scrolled, in both layouts; and while a finger scrolls it for real, the middle of the art does not move */
  async scroll() {
    const art = page =>
      page.evaluate(async () => {
        BACKDROP.hold(true);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); // the last picture before the stop may still change the size
        BACKDROP.at(20);
        const c = document.querySelector("canvas.alive"),
          x = Object.assign(document.createElement("canvas"), { width: c.width, height: c.height }).getContext("2d");
        x.drawImage(c, 0, 0);
        return c.width + " " + x.canvas.toDataURL();
      });
    const one = async (w, h, mobile, layout) => {
      const { ctx, page } = await open({ w, h, mobile, prefs: { layoutS: layout, layoutL: layout } }),
        cdp = await ctx.newCDPSession(page);
      for (const id of SOME)
        for (const dose of [0, 1, 2]) {
          const name = `${w}x${h} ${layout === "v" ? "one page" : "pages"}: ${id} ${dose + 1}`;
          await page.evaluate(() => BACKDROP.hold(false));
          await pick(page, id, dose);
          await shown(page, id, dose);
          const top = await art(page);
          for (const y of [160, 420, 1500]) {
            const far = await page.evaluate(async y => {
              scrollTo(0, y);
              document.querySelectorAll(".page").forEach(e => (e.scrollTop = y));
              await new Promise(r => setTimeout(r, 350));
              return Math.max(scrollY, ...[...document.querySelectorAll(".page")].map(e => e.scrollTop));
            }, y);
            const now = await art(page);
            ok(far > 100 && now === top, `${name} is the same after scrolling ${y} px`, [far, top.slice(0, 4), now.slice(0, 4)]);
          }
          if (layout === "h" && mobile) {
            await page.evaluate(() => document.querySelectorAll(".nav-b")[2].click());
            await wait(page, 900);
            ok((await art(page)) === top, `${name} is the same on another page`);
            await page.evaluate(() => document.querySelectorAll(".nav-b")[0].click());
            await wait(page, 900);
          }
          await page.evaluate(() => (scrollTo(0, 0), document.querySelectorAll(".page").forEach(e => (e.scrollTop = 0))));
          if (!mobile || dose !== 1) continue;
          await page.evaluate(() => {
            BACKDROP.hold(false);
            window.seen = [];
            const look = () => (
              seen.push([...BACKDROP.now.mid.slice(0, 2), scrollY || document.querySelector(".page")?.scrollTop || 0]),
              (window.due = requestAnimationFrame(look))
            );
            look();
          });
          const finger = (type, y) =>
            cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: w * 0.3, y }] });
          for (let n = 0; n < 3; n++) {
            await finger("touchStart", h * 0.75);
            for (let i = 1; i <= 10; i++) {
              await finger("touchMove", h * (0.75 - i * 0.045));
              await wait(page, 16);
            }
            await finger("touchEnd");
            await wait(page, 60);
          }
          const moved = await page.evaluate(
            () => (cancelAnimationFrame(due), [Math.max(...seen.map(s => s[2])), new Set(seen.map(s => s[0] + "," + s[1])).size])
          );
          ok(moved[0] > 200 && moved[1] === 1, `${name}: under a scrolling finger its middle stays`, moved);
          await page.evaluate(() => (scrollTo(0, 0), document.querySelectorAll(".page").forEach(e => (e.scrollTop = 0))));
        }
      ok(!page.errs.length, `${w}x${h} ${layout}: no errors`, page.errs);
      await ctx.close();
    };
    await Promise.all([one(390, 760, true, "v"), one(390, 760, true, "h"), one(844, 390, true, "v"), one(1440, 900, false, "v")]);
  },

  /* Flashing. WCAG 2.3.1 allows three flashes in a second. Here no spot of 8 px gets lighter by 0.1 of relative luminance more than twice in any
     second, and none turns to a saturated red more than twice; three times is accepted in single spots, together at most 0.1 % of the screen. Every look at every dose and the change between
     doses, both themes, on the picture itself without the page that covers most of it */
  async flash() {
    const seconds = +(process.env.SECONDS || 5);
    const one = async (theme, ids) => {
      const { ctx, page } = await open({ prefs: { theme, motion: false } });
      for (const id of ids) {
        const said = [];
        for (const [from, dose] of [
          [0, 0],
          [1, 1],
          [2, 2],
          [0, 2],
          [2, 0],
          [0, 1],
          [1, 2]
        ]) {
          await pick(page, id, dose);
          await shown(page, id, dose);
          const look = mid =>
            page.evaluate(
              async ([seconds, fps, from, to, mid, start]) => {
                const LIN = Float32Array.from({ length: 256 }, (_, i) =>
                    (i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4
                  ),
                  c = document.querySelector("canvas.alive"),
                  w = c.clientWidth,
                  h = c.clientHeight,
                  W = w >> 3,
                  H = h >> 3,
                  x = Object.assign(document.createElement("canvas"), { width: w, height: h }).getContext("2d", {
                    willReadFrequently: true
                  }),
                  n = W * H;
                const track = step => ({
                  step,
                  lo: new Float32Array(n),
                  hi: new Float32Array(n),
                  way: new Int8Array(n),
                  ups: Array.from({ length: n }, () => [])
                });
                const light = track(0.1),
                  red = track(20 / 320),
                  waving = from !== to,
                  last = waving ? 1.8 : seconds;
                const put = (q, k, v, t) => {
                  if (!t) q.lo[k] = q.hi[k] = v;
                  if (q.way[k] >= 0 && v > q.hi[k]) q.hi[k] = v;
                  if (q.way[k] <= 0 && v < q.lo[k]) q.lo[k] = v;
                  if (q.way[k] !== 1 && v - q.lo[k] >= q.step) (q.ups[k].push(t), (q.way[k] = 1), (q.hi[k] = v));
                  else if (q.way[k] !== -1 && q.hi[k] - v >= q.step) ((q.way[k] = -1), (q.lo[k] = v));
                };
                document.querySelector("main").style.visibility = "hidden";
                const m = new Float32Array(n),
                  R = new Float32Array(n),
                  G = new Float32Array(n),
                  B = new Float32Array(n);
                for (let t = 0; t < last * fps; t++) {
                  BACKDROP.at(
                    start + (t / fps) * (LOOKS[BACKDROP.now.look].pace || 1),
                    waving
                      ? { from, to, wave: Math.min(1, t / fps / 1.5), at: [w * 0.3, h * 0.6] }
                      : mid
                        ? { mid: [w * mid[0], h * mid[1], w] }
                        : {}
                  );
                  x.drawImage(c, 0, 0, w, h);
                  const d = x.getImageData(0, 0, W * 8, H * 8).data;
                  [m, R, G, B].forEach(a => a.fill(0));
                  for (let j = 0, p = 0; j < H * 8; j++)
                    for (let i = 0; i < W * 8; i++, p += 4) {
                      const k = (j >> 3) * W + (i >> 3);
                      R[k] += LIN[d[p]] / 64;
                      G[k] += LIN[d[p + 1]] / 64;
                      B[k] += LIN[d[p + 2]] / 64;
                    }
                  for (let k = 0; k < n; k++) {
                    put(light, k, 0.2126 * R[k] + 0.7152 * G[k] + 0.0722 * B[k], t);
                    put(red, k, R[k] / (R[k] + G[k] + B[k] + 1e-6) >= 0.8 ? Math.max(0, R[k] - G[k] - B[k]) : 0, t);
                  }
                }
                document.querySelector("main").style.visibility = "";
                const most = q => {
                  const all = q.ups.map(u => Math.max(0, ...u.map((t, i) => u.slice(i).filter(z => z < t + fps).length))),
                    top = Math.max(...all);
                  return top === 3 && all.filter(v => v > 2).length <= n / 1000 ? 2.5 : top; // a few single spots with three
                };
                return [most(light), most(red)];
              },
              [seconds, 20, from, dose, mid, +(process.env.START || 40)]
            );
          // the middle of the art stands elsewhere on another screen, so its other parts are looked at too
          const all = [await look(null)];
          if (from === dose)
            for (const mid of [
              [0.1, 0.2],
              [0.9, 0.8],
              [0.1, 0.8]
            ])
              all.push(await look(mid));
          await page.evaluate(() => (BACKDROP.now.mid = null));
          const r = [0, 1].map(i => Math.max(...all.map(a => a[i])));
          said.push(r.join("/"));
          ok(r[0] < 3 && r[1] < 3, `${theme}: ${id}, dose ${from + 1}${from === dose ? "" : " to " + (dose + 1)} does not flash`, r);
        }
        console.log(`  ${theme} ${id}: most in a second, light/red, doses 1, 2, 3 and the changes 1-3, 3-1, 1-2, 2-3: ${said.join(" ")}`);
      }
      await ctx.close();
    };
    await Promise.all(
      ["dark", "light"].flatMap(t => [
        one(
          t,
          SOME.filter((_, i) => i % 2)
        ),
        one(
          t,
          SOME.filter((_, i) => !(i % 2))
        )
      ])
    );
  },

  /* Every text on the page against the pixels that are really behind it: the page is photographed without its letters */
  async read() {
    const LARGE = 3,
      NORMAL = 4.5;
    const one = async (theme, lang, w, h, mobile) => {
      const { ctx, page } = await open({ w, h, mobile, prefs: { theme, lang, motion: false, rules: mobile } });
      await page.evaluate(axeSource());
      for (const id of SOME)
        for (const dose of [0, 1, 2]) {
          await pick(page, id, dose);
          await shown(page, id, dose);
          let worst = [99],
            n = 0;
          const tall = await page.evaluate(() => document.scrollingElement.scrollHeight);
          for (let y = 0, turn = 0; y < Math.min(tall, 4200); y += h - 200, turn++) {
            await page.evaluate(y => scrollTo(0, y), y);
            await wait(page, 60);
            for (const phase of [9 + turn * 13, 47 + turn * 7]) {
              // the picture is held while it is photographed, so the page must not have moved under it: on a busy computer it may still be settling.
              // The head slides a moment after the scrolling, so it must stand still from before the photograph until the letters have been measured
              const where = () =>
                page.evaluate(() =>
                  [
                    scrollY,
                    ...[...document.querySelectorAll("main h2,main h3,main .btn-t,.chrome,.chrome *,.top,.bar")].map(
                      e => e.getBoundingClientRect().top
                    )
                  ].join()
                );
              let r;
              for (let old = "", now = "", k = 0; k < 9 && (!k || old !== now); k++) {
                await page.evaluate(p => BACKDROP.at(p), phase);
                old = await where();
                const png = (
                  await page.screenshot({
                    // the line under a term belongs to its letters
                    style:
                      "*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration-color:transparent!important}svg{visibility:hidden!important}"
                  })
                ).toString("base64");
                r = await page.evaluate(
                  async ([png, LARGE, NORMAL]) => {
                    const LIN = i => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4),
                      lum = c => 0.2126 * LIN(c[0]) + 0.7152 * LIN(c[1]) + 0.0722 * LIN(c[2]),
                      img = new Image();
                    img.src = "data:image/png;base64," + png;
                    await img.decode();
                    const x = Object.assign(document.createElement("canvas"), { width: innerWidth, height: innerHeight }).getContext("2d", {
                      willReadFrequently: true
                    });
                    x.drawImage(img, 0, 0, innerWidth, innerHeight);
                    const one = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", {
                        willReadFrequently: true
                      }),
                      rgba = color => {
                        one.clearRect(0, 0, 1, 1);
                        one.fillStyle = color;
                        one.fillRect(0, 0, 1, 1);
                        const d = one.getImageData(0, 0, 1, 1).data;
                        return [d[0], d[1], d[2], d[3] / 255];
                      };
                    let worst = [99],
                      n = 0;
                    const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT),
                      range = document.createRange();
                    for (let t; (t = walker.nextNode());) {
                      const e = t.parentElement;
                      if (
                        !t.data.trim() ||
                        !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
                        e.closest("svg,.vh,select,[disabled]")
                      )
                        continue;
                      range.selectNodeContents(t);
                      const s = getComputedStyle(e),
                        size = parseFloat(s.fontSize),
                        need = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700) ? LARGE : NORMAL,
                        c = rgba(s.color);
                      for (const r of range.getClientRects()) {
                        if (r.width < 2 || r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) continue;
                        const under = y => {
                          // something that stays in place while the page moves, such as the head, covers this spot
                          let at = document.elementFromPoint(r.left + r.width / 2, y);
                          while (at && !at.contains(e) && !/sticky|fixed/.test(getComputedStyle(at).position)) at = at.parentElement;
                          return at && !at.contains(e);
                        };
                        if (under(r.top - 3)) continue; // the edge of the head would be measured with it
                        const free = [r.top + 1, r.top + r.height / 2, r.bottom - 1].every(y => {
                          const at = document.elementFromPoint(r.left + r.width / 2, y);
                          return at && (e.contains(at) || at.contains(e));
                        });
                        if (!free) continue; // under the head of the page
                        const d = x.getImageData(r.left, r.top, Math.max(1, r.width), Math.max(1, r.height)).data;
                        n++;
                        // a letter is read against what surrounds it: the worst of all spots of 3 x 3 px
                        const W = Math.max(1, Math.floor(r.width)),
                          H = Math.max(1, Math.floor(r.height));
                        for (let j = 1; j < H - 1; j += 2)
                          for (let i = 1; i < W - 1; i += 2) {
                            let b = [0, 0, 0];
                            for (let v = -1; v < 2; v++)
                              for (let u = -1; u < 2; u++) {
                                const p = ((j + v) * Math.max(1, Math.trunc(r.width)) + i + u) * 4;
                                b[0] += d[p];
                                b[1] += d[p + 1];
                                b[2] += d[p + 2];
                              }
                            b = b.map(z => z / 9);
                            const a = c[3] ?? 1,
                              ink = lum([0, 1, 2].map(k => c[k] * a + b[k] * (1 - a))),
                              l = lum(b),
                              k = ((Math.max(l, ink) + 0.05) / (Math.min(l, ink) + 0.05)) * (NORMAL / need);
                            if (k < worst[0])
                              worst = [
                                +k.toFixed(2),
                                e.className || e.tagName + " in ." + e.parentElement.className,
                                t.data.slice(0, 40),
                                Math.round(r.left + i),
                                Math.round(r.top + j)
                              ];
                          }
                      }
                    }
                    return [worst, n];
                  },
                  [png, LARGE, NORMAL]
                );
                now = await where();
              }
              n += r[1];
              if (r[0][0] < worst[0]) worst = [...r[0], "scrolled " + y, "phase " + phase];
            }
          }
          ok(worst[0] >= NORMAL && n > 40, `${theme} ${lang} ${w}: ${id}, dose ${dose + 1}: every text can be read`, worst);
          if (process.env.SAY) console.log(" ", theme, w, id, dose + 1, n, worst.join(" | "));
          await page.evaluate(() => scrollTo(0, 0));
        }
      const r = await page.evaluate(async () => {
        const r = await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] });
        return r.violations.map(
          v =>
            v.id +
            ": " +
            v.nodes
              .map(n => n.target.join(" "))
              .slice(0, 3)
              .join(" / ")
        );
      });
      ok(!r.length, `${theme} ${lang} ${w}: axe finds nothing`, r);
      await ctx.close();
    };
    await Promise.all([
      one("dark", "en", 390, 844, true),
      one("light", "pt", 390, 844, true),
      one("light", "en", 1440, 900, false),
      one("dark", "pt", 1440, 900, false)
    ]);
  },

  /* Real fingers and keys */
  async hands() {
    const { ctx, page } = await open();
    const now = () =>
      page.evaluate(() => {
        const n = BACKDROP.now;
        return { look: n.look, to: n.to, wave: +n.wave.toFixed(2), at: n.at };
      });
    await pick(page, "lsd", 0);
    await shown(page, "lsd", 0);
    await page.locator("#sec-fx .seg-btn").nth(2).scrollIntoViewIfNeeded();
    const box = await page.locator("#sec-fx .seg-btn").nth(2).boundingBox();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await wait(page, 250);
    const n = await now();
    ok(
      n.to === 2 && Math.hypot(n.at[0] - box.x - box.width / 2, n.at[1] - box.y - box.height / 2) < 3,
      "a tap on High changes the background, starting at the finger",
      n
    );
    await shown(page, "lsd", 2);
    await page.locator("#sec-fx .seg-btn").nth(1).focus();
    await page.keyboard.press("Enter");
    await shown(page, "lsd", 1);
    ok(true, "by keyboard too");
    await page.evaluate(() => scrollTo(0, 0));
    await wait(page, 600);
    await page.locator(".sq-step").last().click();
    await wait(page, 2500);
    ok((await now()).look !== "lsd", "another substance has another background, or none", await now());
    await page.evaluate(() => scrollTo(0, 0));
    await wait(page, 300);
    const y = await page.evaluate(() => scrollY),
      cdp = await ctx.newCDPSession(page),
      finger = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y }] });
    await finger("touchStart", 600);
    for (let i = 1; i <= 12; i++) {
      await finger("touchMove", 600 - i * 20);
      await wait(page, 16);
    }
    await finger("touchEnd");
    await wait(page, 300);
    ok((await page.evaluate(() => scrollY)) > y + 100, "a finger scrolls the page");
    ok(
      await page.evaluate(() =>
        [...Array(40)].every((_, i) => !document.elementsFromPoint(10 + i * 9, 150 + i * 15).some(e => e.matches(".alive")))
      ),
      "the background takes no touch"
    );
    ok(!page.errs.length, "no errors", page.errs);
    await ctx.close();
    // A mouse that moves over the art leaves no trace in it
    const m = await open({ w: 1440, h: 900, mobile: false });
    await m.page.addStyleTag({ content: ".art-only body *{visibility:hidden!important} .art-only .alive{visibility:visible!important}" });
    for (const id of SOME) {
      await pick(m.page, id, 2);
      await shown(m.page, id, 2);
      await m.page.evaluate(id => (document.documentElement.classList.add("art-only"), (LOOKS[id].pace = 1e-30)), id); // the art alone, its clock stopped
      let same = false; // right after a change the picture still settles a little, so it has a few tries. What follows a mouse fails them all
      for (let n = 0; n < 5 && !same; n++) {
        await m.page.mouse.move(300, 300);
        await wait(m.page, 1200);
        const calm = await m.page.screenshot();
        let going = true;
        const move = (async () => {
          for (let i = 0; going; i++) await m.page.mouse.move(700 + 300 * Math.sin(i / 9), 450, { steps: 2 });
        })();
        await wait(m.page, 700);
        const busy = await m.page.screenshot(); // while the mouse is moving
        going = false;
        await move;
        same = calm.equals(busy);
      }
      ok(same, id + ": nothing follows the mouse");
      await m.page.evaluate(() => document.documentElement.classList.remove("art-only"));
    }
    await m.ctx.close();
    // A phone that saves its battery shows 30 pictures a second: the background must stay sharp all the same
    const z = await b.newContext({ viewport: { width: 390, height: 844 } });
    await z.addInitScript(() => {
      window.INTRO = false;
      let t = 0;
      window.requestAnimationFrame = f => setTimeout(() => f((t += 33.4)), 4);
      window.cancelAnimationFrame = clearTimeout;
    });
    const low = await z.newPage();
    await low.goto("file://" + file);
    await low.waitForFunction(() => BACKDROP.now && BACKDROP.now.phase > 12, null, { timeout: 90000 });
    ok(
      (await low.evaluate(() => BACKDROP.scale)) === 1,
      "at 30 pictures a second it stays sharp",
      await low.evaluate(() => BACKDROP.scale)
    );
    await z.close();
    // Without WebGL, or with a graphics chip that refuses a picture, the page is as it would be without the backgrounds, glow and all
    const plain = async (f, no) => {
      const q = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" }),
        said = [];
      await q.addInitScript(no => {
        window.INTRO = false;
        const old = HTMLCanvasElement.prototype.getContext,
          give = WebGLRenderingContext.prototype.shaderSource;
        if (no === "webgl")
          HTMLCanvasElement.prototype.getContext = function (k, ...a) {
            return /webgl/.test(k) ? null : old.call(this, k, ...a);
          };
        else
          WebGLRenderingContext.prototype.shaderSource = function (s, text) {
            give.call(this, s, text.includes(no) ? "refused" : text);
          };
      }, no);
      const p = await q.newPage();
      p.on("pageerror", e => said.push(e.message));
      await p.goto("file://" + f);
      await p.waitForSelector(".hero-name");
      await pick(p, "lsd", 2);
      await wait(p, 600);
      // drawn anew: how the browser smooths an edge depends a little on what it had drawn there before
      await p.evaluate(() => (document.querySelector(".app").style.display = "none"));
      await wait(p, 150);
      await p.evaluate(() => (document.querySelector(".app").style.display = ""));
      await wait(p, 300);
      const pic = await p.screenshot();
      await q.close();
      return { pic, said };
    };
    const still = await plain(without, "webgl");
    for (const [no, what] of [
      ["webgl", "without WebGL"],
      ["vec4 high(", "with a picture that the graphics chip refuses"],
      ["sampler2D", "with the smoothing refused"]
    ]) {
      const r = await plain(file, no);
      ok(r.pic.equals(still.pic), what + " every pixel is as without the backgrounds");
      ok(!r.said.length, what + " there is no error", r.said.slice(0, 2));
    }
    // The file of a background arrives after the guide has opened, or never
    const lost = copyOf(dir, "lost-" + process.pid, d => fs.rmSync(path.join(d, "js/backgrounds/mescaline.js"))),
      l = await phone(b, { dpr: 1, file: lost, prefs: PREF({ rules: false }) });
    await wait(l.page, 2500);
    const see = () =>
      l.page.evaluate(() => ({
        alive: "alive" in document.documentElement.dataset,
        glow: getComputedStyle(document.querySelector(".hero > .stain")).visibility,
        note: getComputedStyle(document.getElementById("err")).display
      }));
    const never = await see();
    ok(
      !never.alive && never.glow === "visible" && never.note === "none",
      "a background that never arrives: the still glow, and no alarm",
      never
    );
    await l.page.addScriptTag({ url: "file://" + path.join(dir, "js/backgrounds/mescaline.js") });
    await shown(l.page, "mescaline", 0).catch(() => {});
    const late = await see();
    ok(late.alive && late.glow === "hidden", "a background that arrives late appears by itself", late);
    await l.ctx.close();
    fs.rmSync(path.dirname(lost), { recursive: true, force: true });
    // Under the opening nobody sees the background: it draws one picture and waits. When the opening makes way, it moves
    const o = await b.newContext({ viewport: { width: 390, height: 844 } });
    await o.addInitScript(() => {
      window.drawn = 0;
      const old = WebGLRenderingContext.prototype.drawArrays;
      WebGLRenderingContext.prototype.drawArrays = function (...a) {
        if (this.canvas.className === "alive") window.drawn++;
        return old.apply(this, a);
      };
    });
    const first = await o.newPage(),
      state = () =>
        first.evaluate(() => ({
          drawn,
          opening: document.documentElement.classList.contains("is-opening"),
          there: document.documentElement.dataset.alive === ""
        }));
    await first.goto("file://" + file);
    await first.waitForFunction(() => window.drawn > 1, null, { timeout: 60000 });
    await wait(first, 500);
    const one = await state();
    await wait(first, 700);
    const two = await state();
    ok(one.opening && two.opening && two.there && two.drawn === one.drawn, "under the opening it draws one picture and waits", [one, two]);
    await first.waitForFunction(() => !document.documentElement.classList.contains("is-opening"), null, { timeout: 60000 });
    await wait(first, 1500);
    const then = await state();
    ok(then.there && then.drawn > two.drawn + 10, "after the opening it moves", [two, then]);
    await o.close();
  }
};
for (const t of parts) {
  const t0 = Date.now();
  await tests[t]();
  console.log(t + ": " + ((Date.now() - t0) / 1000).toFixed(0) + " s");
}
await b.close();
end();
