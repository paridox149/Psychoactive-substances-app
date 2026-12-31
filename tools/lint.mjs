// Walks every substance and every mode and looks for what is wider than the screen, cut text, labels outside their box and buttons too low
// for a finger.
//   node tools/lint.mjs [page] ['[{"w":390,"lang":"pt","size":2,"lay":"v","theme":"dark","mobile":true}]']
import { launch, phone, PREF, target } from "./lib.mjs";
const CASES = [
  { w: 320, lang: "pt", size: 2 },
  { w: 390, lang: "en", size: 2 },
  { w: 320, lang: "pt", size: 0 },
  { w: 390, lang: "pt", size: 6 },
  { w: 390, lang: "pt", size: 2, lay: "h" },
  { w: 844, h: 390, lang: "pt", size: 2 },
  { w: 1280, h: 800, lang: "pt", size: 2, lay: "h", mobile: false },
  { w: 1440, h: 900, lang: "en", size: 2, lay: "v", mobile: false }
];
const file = target(process.argv[2]),
  cases = process.argv[3] ? JSON.parse(process.argv[3]) : CASES;
const b = await launch();
const seen = new Map();
const check = () => {
  const W = document.documentElement.clientWidth,
    out = [];
  const nameOf = e => {
    const c = (typeof e.className === "string" ? e.className : e.className?.baseVal || "").split(" ")[0];
    return e.tagName.toLowerCase() + (c ? "." + c : "");
  };
  {
    const n = document.querySelector(".hero-name"),
      d = document.querySelector(".hero-d");
    if (n && d && n.getClientRects().length) {
      const g = document.createRange();
      g.selectNodeContents(n);
      const q = d.getBoundingClientRect();
      for (const r of g.getClientRects())
        if (r.right > q.left + 2 && r.left < q.right - 2 && r.bottom > q.top + 4 && r.top < q.bottom - 4) {
          out.push("NAME under specimen “" + n.textContent + "” " + Math.round(r.right - q.left));
          break;
        }
      if (g.getBoundingClientRect().right > W - 6) out.push("NAME near the edge “" + n.textContent + "”");
    }
  }
  if (document.scrollingElement.scrollWidth > W) out.push("PAGE wider: " + document.scrollingElement.scrollWidth + "/" + W);
  document.querySelectorAll(".app *").forEach(e => {
    if (e.closest("svg") && e.tagName !== "text") return;
    const s = getComputedStyle(e);
    if (s.visibility === "hidden" || s.display === "none") return;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (
      e.closest(".slides") ||
      e.closest(".stain") ||
      e.closest(".lay i") ||
      e.closest(".vh") ||
      (e.closest(".pages") && (r.left >= W || r.right <= 0))
    )
      return;
    let hid = false;
    for (let p = e; p && p.classList; p = p.parentElement)
      if (p.classList.contains("fold") && getComputedStyle(p).visibility === "hidden") hid = true;
    if (hid) return;
    // On phones and tablets a finger needs 44px. The pill and the signs of the web have a larger field than what is seen, or no room for one.
    if (W < 1000 && e.matches("button,select,input,.call,.call-o a") && !e.matches(".pill,.knot,.node-x") && r.height < 43.5)
      out.push("LOW " + nameOf(e) + " " + r.height.toFixed(1));
    if (W < 1000 && e.matches(".find-q input") && parseFloat(s.fontSize) < 16) out.push("SMALL TEXT in the search field: " + s.fontSize);
    if ((r.right > W + 1 || r.left < -1) && !e.closest(".dish") && !e.classList.contains("toast"))
      out.push("OFF " + nameOf(e) + " " + Math.round(r.left) + ".." + Math.round(r.right));
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own) return;
    if (e.tagName === "text") {
      const c = e.closest(".card");
      if (c) {
        const k = c.getBoundingClientRect();
        if (r.left < k.left + 1 || r.right > k.right - 1) out.push("CHART LABEL past card: " + e.textContent);
      }
      return;
    }
    if ((s.overflowX === "hidden" || s.overflowX === "clip") && e.scrollWidth > e.clientWidth + 1 && s.textOverflow !== "ellipsis")
      out.push("CUT " + nameOf(e) + " “" + e.textContent.trim().slice(0, 40) + "”");
    if (s.textOverflow === "ellipsis" && e.scrollWidth > e.clientWidth + 1)
      out.push("ELLIPSIS " + nameOf(e) + " “" + e.textContent.trim().slice(0, 40) + "”");
    const rg = document.createRange();
    rg.selectNodeContents(e);
    const t = rg.getBoundingClientRect();
    const box = e.closest("button,.card,.fold-w,.verdict,.glance>div,td,.call,.lay,.hazards,.proof,.micro,.rules");
    if (box) {
      const k = box.getBoundingClientRect();
      if (t.width && (t.right > k.right + 1 || t.left < k.left - 1))
        out.push("TEXT past its box: " + nameOf(e) + " in " + nameOf(box) + " “" + e.textContent.trim().slice(0, 40) + "”");
    }
  });
  return out;
};
for (const c of cases) {
  const { ctx, page } = await phone(b, {
    w: c.w,
    h: c.h || 740,
    dpr: 1,
    file,
    mobile: c.mobile !== false,
    prefs: PREF({
      lang: c.lang,
      size: c.size,
      layoutS: c.lay || "v",
      layoutL: c.lay || "h",
      theme: c.theme || "dark",
      motion: false,
      rules: true,
      detail: "all"
    })
  });
  await page.waitForTimeout(400);
  const tag = c.w + " " + c.lang + " s" + c.size + " " + (c.lay || "v");
  const add = (l, where) =>
    l.forEach(x => {
      const k = x;
      if (!seen.has(k)) seen.set(k, []);
      const a = seen.get(k);
      if (a.length < 3) a.push(tag + " " + where);
    });
  await page.evaluate(() => document.querySelectorAll(".fold-b").forEach(b => b.click()));
  await page.waitForTimeout(150);
  const N = await page.evaluate(() => SUBSTANCES.length);
  for (let i = 0; i < N; i++) {
    const n = await page.evaluate(() => document.querySelector(".hero-name").textContent);
    add(await page.evaluate(check), n);
    for (const d of [1, 2]) await page.evaluate(d => document.querySelectorAll("#sec-fx .seg-btn")[d].click(), d);
    add(await page.evaluate(check), n + " high");
    await page.evaluate(() => {
      document.querySelectorAll("#sec-fx .seg-btn")[0].click();
      document.querySelectorAll(".sq-step")[1].click();
    });
    await page.waitForTimeout(25);
  }
  const tab = async i => {
    await page.evaluate(
      ([i, m]) => {
        (m ? document.querySelectorAll(".tabs .tab") : document.querySelectorAll(".top .seg-btn"))[i].click();
      },
      [i, c.mobile !== false]
    );
    await page.waitForTimeout(250);
  };
  await tab(1);
  add(await page.evaluate(check), "compare");
  await tab(2);
  add(await page.evaluate(check), "mix empty");
  await page.evaluate(() => document.querySelector(".node-add").click());
  await page.waitForTimeout(200);
  add(await page.evaluate(check), "mix picker");
  for (const id of ["lsa", "benzodiazepines", "methamphetamine", "flunitrazepam", "med_maoi", "diphenhydramine"])
    await page.evaluate(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
  await page.evaluate(() => document.querySelector(".sheet .btn-p").click());
  await page.waitForTimeout(250);
  add(await page.evaluate(check), "mix of six");
  await tab(3);
  add(await page.evaluate(check), "durations");
  await tab(0);
  for (const s of [".tool-set", ".sos", ".hero-d"].concat(c.mobile !== false ? [".pick"] : [])) {
    await page.evaluate(s => document.querySelector(s).click(), s);
    await page.waitForTimeout(250);
    add(await page.evaluate(check), s);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => (document.querySelector(".side") ? 0 : document.querySelector(".pick").click()));
  await page.waitForTimeout(250);
  await page.evaluate(() => document.querySelector('.item[data-id="psilocybin"]').click());
  await page.waitForTimeout(250);
  await page.evaluate(() => document.querySelector(".ask-go").click());
  await page.waitForSelector(".ask-q");
  await page.waitForTimeout(250);
  add(await page.evaluate(check), "ask");
  for (const q of ["nausea", "overdose lithium", "zzzz"]) {
    await page.fill(".sheet input", q);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(150);
    add(await page.evaluate(check), "ask " + q);
  }
  if (page.errs.length) add(page.errs, "console");
  await ctx.close();
  console.log("done", tag);
}
await b.close();
console.log("\n" + seen.size + " distinct findings");
for (const [k, v] of [...seen].sort()) console.log(" ", k, " <-", v.join(" | "));
process.exit(seen.size ? 1 : 0);
