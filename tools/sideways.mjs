// In the vertical layout the page never moves sideways: measures what sticks out and really drags a finger across the page.   node tools/sideways.mjs [page]
import { launch, phone, PREF, MINE, target, counter } from "./lib.mjs";
const file = target(process.argv[2]);
const b = await launch(),
  { ok, end } = counter();
const sizes = [
  [320, 568],
  [360, 740],
  [375, 667],
  [390, 844],
  [412, 915],
  [430, 932]
];
for (const [w, h] of sizes)
  for (const size of [2, 6])
    for (const lang of ["pt", "en"]) {
      const { page, ctx } = await phone(b, { w, h, file, prefs: PREF({ size, lang, meds: size === 6 ? MINE : [] }) });
      await page.waitForTimeout(500);
      const cdp = await ctx.newCDPSession(page);
      const probe = () =>
        page.evaluate(() => {
          const s = document.scrollingElement,
            v = window.visualViewport;
          return {
            sw: s.scrollWidth,
            cw: s.clientWidth,
            iw: innerWidth,
            bw: document.body.scrollWidth,
            x: Math.round(scrollX),
            vx: Math.round(v.pageLeft),
            vs: +v.scale.toFixed(3),
            off: Math.round(v.offsetLeft)
          };
        });
      const out = [];
      const H = await page.evaluate(() => document.scrollingElement.scrollHeight);
      let maxX = 0,
        wide = new Map();
      for (let y = 0; y < H; y += Math.round(h * 0.7)) {
        await page.evaluate(y => window.scrollTo(0, y), y);
        await page.waitForTimeout(60);
        // elements that stick out of the screen and are not inside their own clipping/scrolling box
        const res = await page.evaluate(() => {
          const W = document.documentElement.clientWidth,
            r = [];
          document.querySelectorAll(".app *").forEach(e => {
            const b = e.getBoundingClientRect();
            if (!b.width || !b.height || b.bottom < 0 || b.top > innerHeight) return;
            if (b.right > W + 1 || b.left < -1) {
              let p = e.parentElement,
                clipped = false;
              while (p && p !== document.body) {
                const o = getComputedStyle(p).overflowX;
                if (o !== "visible") {
                  clipped = true;
                  break;
                }
                p = p.parentElement;
              }
              if (!clipped)
                r.push(
                  (e.tagName + "." + (e.className.baseVal ?? e.className)).slice(0, 60) +
                    " " +
                    Math.round(b.left) +
                    ".." +
                    Math.round(b.right)
                );
            }
          });
          return r;
        });
        res.forEach(k => wide.set(k.replace(/ -?\d+\.\..*/, ""), k));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(100);
      const before = await probe();
      // drag the finger left, then diagonally
      const drag = async (x0, y0, x1, y1) => {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
        const n = 12;
        let peak = 0;
        for (let i = 1; i <= n; i++) {
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [{ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n }]
          });
          await page.waitForTimeout(16);
          const p = await probe();
          peak = Math.max(peak, Math.abs(p.vx));
        }
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await page.waitForTimeout(250);
        return peak;
      };
      const p1 = await drag(w * 0.8, h * 0.75, w * 0.2, h * 0.75),
        p2 = await drag(w * 0.8, h * 0.75, w * 0.3, h * 0.4),
        after = await probe();
      const where = w + "x" + h + " text size " + size + " " + lang,
        still = q => q.sw <= q.cw && q.x === 0 && q.vx === 0 && q.vs === 1;
      ok(still(before) && still(after), where + ": the page is as wide as the screen", [before, after]);
      ok(p1 === 0 && p2 === 0, where + ": dragging moves nothing sideways", [p1, p2]);
      ok(!wide.size, where + ": nothing sticks out", [...wide.values()].slice(0, 8));
      await ctx.close();
    }
await b.close();
end();
