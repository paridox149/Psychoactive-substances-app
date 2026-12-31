// Keyboard use: walks the page with Tab and looks at each stop: is it in view, clear of the bars, and is its ring whole? Then the focus after actions.   node tools/keys.mjs [page]
import { launch, phone, PREF, MINE, target, counter } from "./lib.mjs";
const file = target(process.argv[2]);
const b = await launch();
const { ok, end } = counter();
const look = () => {
  const e = document.activeElement;
  if (!e || e === document.body) return { n: "BODY" };
  const n =
    (e.tagName.toLowerCase() + "." + (e.className || "").toString().split(" ").slice(0, 2).join(".")).replace(/\.$/, "") +
    " “" +
    (e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 22) +
    "”";
  const s = getComputedStyle(e),
    r = e.getBoundingClientRect();
  const o = s.outlineStyle === "none" ? 0 : parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset);
  const R = { l: r.left - o, t: r.top - o, r: r.right + o, b: r.bottom + o };
  const issues = [];
  if (s.outlineStyle === "none" && !/inset/.test(s.boxShadow) && !e.matches("main,h1")) issues.push("no ring");
  if (o > 0)
    for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const c = getComputedStyle(p);
      if (c.overflowX !== "visible" || c.overflowY !== "visible") {
        if (p.classList.contains("app") || p === document.body) continue;
        const k = p.getBoundingClientRect(),
          m = parseFloat(c.overflowClipMargin) || 0;
        const cut = [
          R.l < k.left - m - 0.6 && c.overflowX !== "visible" ? "left" : "",
          R.r > k.right + m + 0.6 && c.overflowX !== "visible" ? "right" : "",
          R.t < k.top - m - 0.6 && c.overflowY !== "visible" ? "top" : "",
          R.b > k.bottom + m + 0.6 && c.overflowY !== "visible" ? "bottom" : ""
        ].filter(Boolean);
        if (cut.length) {
          issues.push("ring cut " + cut.join("+") + " by ." + (p.className || p.tagName).toString().split(" ")[0]);
          break;
        }
      }
    }
  const bar = e.closest(".top,.chrome,.tabs,.bar,.sheet,.side,.zoom");
  if (!bar) {
    const x = Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2));
    for (const y of [r.top + 3, r.bottom - 3]) {
      if (y < 0 || y > innerHeight) {
        if (r.height < innerHeight * 0.7) issues.push("off screen y=" + Math.round(y));
        break;
      }
      const t = document.elementFromPoint(x, y);
      if (t && !(t === e || e.contains(t) || t.contains(e))) {
        const by = t.closest(".top,.chrome,.tabs,.bar,.cmp-bar");
        if (by) {
          issues.push("under ." + by.className.split(" ")[0]);
          break;
        }
      }
    }
  } else if (r.bottom < 0 || r.top > innerHeight) issues.push("off screen");
  return { n, issues };
};
for (const [w, h, lay, name] of [
  [1440, 900, "h", "wide"],
  [1000, 700, "h", "narrow wide"],
  [390, 844, "v", "phone"],
  [390, 844, "h", "phone pager"]
]) {
  const { ctx, page } = await phone(b, {
    w,
    h,
    dpr: 1,
    mobile: w < 1000,
    file,
    prefs: PREF({ rules: false, layoutS: lay, layoutL: lay, motion: false, meds: MINE })
  });
  await page.waitForTimeout(700);
  const seen = new Map();
  let n = 0,
    first = "";
  const walk = async (key, max) => {
    for (let i = 0; i < max; i++) {
      await page.keyboard.press(key);
      if (i % 6 === 0) await page.waitForTimeout(30);
      const r = await page.evaluate(look);
      n++;
      if (!first) first = r.n;
      if (r.n === "BODY") break;
      (r.issues || []).forEach(x => {
        if (!seen.has(r.n + ": " + x)) seen.set(r.n + ": " + x, key);
      });
    }
  };
  await walk("Tab", w >= 1000 ? 190 : 150);
  await walk("Shift+Tab", 60);
  console.log(name, n, "stops, first:", first);
  ok(/skip/.test(first), name + ": first stop is the skip link", first);
  ok(
    !seen.size,
    name + ": every stop is in view, clear of the bars, with a whole ring",
    [...seen].map(([k, v]) => v + " " + k)
  );
  ok(!page.errs.length, name + " console", page.errs);
  await ctx.close();
}
{
  const { ctx, page } = await phone(b, { w: 1440, h: 900, dpr: 1, mobile: false, file, prefs: PREF({ rules: false, motion: false }) });
  await page.waitForTimeout(700);
  const act = () =>
    page.evaluate(() => {
      const a = document.activeElement;
      return a
        ? a.tagName + "." + a.className.toString().split(" ")[0] + " " + (a.getAttribute("aria-label") || a.textContent).slice(0, 30)
        : null;
    });
  const w = ms => page.waitForTimeout(ms);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await w(100);
  ok(/^MAIN/.test(await act()), "skip link lands in the content", await act());
  await page.keyboard.press("Tab");
  ok(/nav-b/.test(await act()), "then the section tabs", await act());
  await page.evaluate(() => {
    const x = document.querySelector(".side .list");
    x.scrollTop = 99999;
  });
  await w(200);
  const last = await page.evaluate(() => {
    const i = document.querySelectorAll(".side .item");
    const r = i[i.length - 1].getBoundingClientRect();
    return [Math.round(r.bottom), innerHeight, i[i.length - 1].textContent];
  });
  ok(last[0] <= last[1], "last entry of the side list can be reached", last);
  const nm = () => page.evaluate(() => document.querySelector(".hero-name")?.textContent);
  const a = await nm();
  await page.keyboard.press("Shift+ArrowRight");
  await w(150);
  ok((await nm()) === a, "Shift+arrow leaves the substance alone");
  await page.keyboard.press("ArrowRight");
  await w(300);
  ok((await nm()) !== a, "arrow moves on");
  ok(
    await page.evaluate(() => document.querySelector(".app>.vh[role=status]").textContent).then(async x => x.startsWith(await nm())),
    "the new name is announced"
  );
  await page.evaluate(() => document.querySelector(".act-mix").focus());
  await page.keyboard.press("Enter");
  await w(700);
  ok(!/BODY/.test(await act()), "Mix check opens with focus in the panel", await act());
  for (const id of ["heroin", "alcohol"]) {
    await page.evaluate(id => document.querySelector('.sheet .item[data-id="' + id + '"]').focus(), id);
    await page.keyboard.press("Enter");
    await w(80);
  }
  await page.evaluate(() => document.querySelector(".sheet .btn-p").focus());
  await page.keyboard.press("Enter");
  await w(700);
  ok(/BUTTON/.test(await act()), "after Done focus is on a button of the mix", await act());
  await page.evaluate(() => document.querySelectorAll(".node-x")[0].focus());
  await page.keyboard.press("Enter");
  await w(300);
  ok(/node-x/.test(await act()), "after Remove: the next Remove", await act());
  await page.evaluate(() => [...document.querySelectorAll(".btn-q")].pop().focus());
  await page.keyboard.press("Enter");
  await w(300);
  ok(/Add to the mix/.test(await act()), "after Clear all: Add", await act());
  await page.keyboard.press("Enter");
  await w(500);
  for (const id of ["lsd", "mdma"]) {
    await page.evaluate(id => document.querySelector('.sheet .item[data-id="' + id + '"]').focus(), id);
    await page.keyboard.press("Enter");
    await w(80);
  }
  await page.keyboard.press("Escape");
  await w(600);
  await page.evaluate(() => [...document.querySelectorAll(".links .btn-t")].pop().focus());
  await page.keyboard.press("Enter");
  await w(700);
  ok(/^H1/.test(await act()), "after Open X: its name", await act());
  await page.keyboard.press("/");
  await page.keyboard.type("2cb");
  await w(300);
  ok(
    /result/.test(await page.evaluate(() => document.querySelector(".find .vh").textContent)),
    "result count is announced",
    await page.evaluate(() => document.querySelector(".find .vh").textContent)
  );
  await page.keyboard.press("Enter");
  await w(700);
  ok((await nm()) === "2C-B", "search and Enter open the match", await nm());
  await page.evaluate(() => document.querySelector("#sec-time").scrollIntoView());
  await w(300);
  const lab = await page.evaluate(() => [...document.querySelectorAll("#sec-time svg[role=img]")].map(x => x.getAttribute("aria-label")));
  console.log(lab.map(x => "   chart: " + x.slice(0, 170)).join("\n"));
  ok(lab.length === 2 && lab.every(x => /\d/.test(x)), "charts read out figures");
  await ctx.close();
}
await b.close();
end();
