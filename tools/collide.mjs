// Do any two texts overlap, or a text and a picture or button, on any screen? Bars that content scrolls under are their own layer.
//   node tools/collide.mjs [page] ['[{"w":360,"lang":"pt","size":2}]'] [every nth substance]
import { launch, phone, PREF, MINE, target } from "./lib.mjs";
const CASES = [
  { w: 360, lang: "pt", size: 2 },
  { w: 390, lang: "en", size: 6 },
  { w: 360, lang: "pt", size: 6, short: true, meds: MINE },
  { w: 390, lang: "pt", size: 2, lay: "h" },
  { w: 844, h: 390, lang: "pt", size: 2 },
  { w: 1280, lang: "en", size: 2, meds: MINE }
];
const file = target(process.argv[2]),
  cases = process.argv[3] ? JSON.parse(process.argv[3]) : CASES,
  step = +(process.argv[4] || 1);
const b = await launch();
const seen = new Map();
let texts = 0;
const scan = () => {
  const items = [],
    layer = e => {
      const l = e.closest(".sheet,.zoom,.toast,.chrome,.tabs,.top,.bar,.side,.cmp-bar,.call-1,.rules-b,.skip");
      return l ? l.className.toString().split(" ")[0] : "main";
    };
  const open = !!document.querySelector(".sheet,.zoom");
  const vis = (e, r) => {
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.visibility === "hidden" || s.opacity === "0") return null;
      if (s.overflowX !== "visible" || s.overflowY !== "visible") {
        const k = p.getBoundingClientRect();
        r = { l: Math.max(r.l, k.left), r: Math.min(r.r, k.right), t: Math.max(r.t, k.top), b: Math.min(r.b, k.bottom) };
        if (r.r - r.l < 1 || r.b - r.t < 1) return null;
      }
    }
    return r;
  };
  document.querySelectorAll(".app *").forEach(e => {
    if (e.closest(".vh") || e.closest(".stain")) return;
    const L = layer(e);
    if (open && !/sheet|zoom/.test(L)) return;
    const s = getComputedStyle(e);
    if (s.visibility === "hidden" || s.display === "none") return;
    const nm = (e.tagName.toLowerCase() + "." + (e.className.baseVal ?? e.className).toString().split(" ")[0]).replace(/\.$/, "");
    if (e.classList.contains("dish") || e.classList.contains("knot") || e.classList.contains("node-x") || e.classList.contains("swap-b")) {
      const r = e.getBoundingClientRect();
      const q = vis(e, { l: r.left, r: r.right, t: r.top, b: r.bottom });
      if (q) {
        const k = e.classList.contains("knot") ? 0.24 : 0.1,
          w = (q.r - q.l) * k,
          h = (q.b - q.t) * k;
        items.push({ e, L, k: "pic", n: nm, l: q.l + w, r: q.r - w, t: q.t + h, b: q.b - h });
      }
      return;
    }
    const own = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!own.length) return;
    const fs = parseFloat(s.fontSize);
    own.forEach(n => {
      const g = document.createRange();
      g.selectNodeContents(n);
      for (const r of g.getClientRects()) {
        if (r.width < 2) continue;
        const pad = Math.max(0, (r.height - fs * 0.95) / 2);
        const q = vis(e, { l: r.left + 1, r: r.right - 1, t: r.top + pad, b: r.bottom - pad });
        if (q) items.push({ e, L, k: "text", n: nm, x: n.textContent.trim().slice(0, 26), l: q.l, r: q.r, t: q.t, b: q.b });
      }
    });
  });
  items.sort((a, b) => a.t - b.t);
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const a = items[i];
    for (let j = i + 1; j < items.length && items[j].t < a.b; j++) {
      const c = items[j];
      if (a.L !== c.L || a.e === c.e || (a.k === "pic" && c.k === "pic")) continue;
      const ox = Math.min(a.r, c.r) - Math.max(a.l, c.l),
        oy = Math.min(a.b, c.b) - Math.max(a.t, c.t);
      if (ox > 1.5 && oy > 1.5) {
        if (a.k !== c.k && (a.e.contains(c.e) || c.e.contains(a.e))) continue;
        out.push(
          a.n +
            (a.x ? " “" + a.x + "”" : "") +
            " × " +
            c.n +
            (c.x ? " “" + c.x + "”" : "") +
            " " +
            Math.round(ox) +
            "×" +
            Math.round(oy) +
            " [" +
            a.L +
            "]"
        );
      }
    }
  }
  return [items.length, out];
};
for (const c of cases) {
  const m = c.w < 1000;
  const { ctx, page } = await phone(b, {
    w: c.w,
    h: c.h || 800,
    dpr: 1,
    mobile: m,
    file,
    prefs: PREF({
      lang: c.lang || "pt",
      size: c.size ?? 2,
      layoutS: c.lay || "v",
      layoutL: c.lay || "h",
      motion: false,
      rules: true,
      short: !!c.short,
      meds: c.meds || [],
      detail: c.detail || ""
    })
  });
  await page.waitForTimeout(500);
  const tag = c.w + " " + (c.lang || "pt") + " s" + (c.size ?? 2) + " " + (c.short ? "short " : "") + (c.lay || "");
  const add = async where => {
    const [n, l] = await page.evaluate(scan);
    texts += n;
    l.forEach(x => {
      if (!seen.has(x)) seen.set(x, tag + " " + where);
    });
  };
  const N = await page.evaluate(() => SUBSTANCES.length);
  for (let i = 0; i < N; i += step) {
    const n = await page.evaluate(() => document.querySelector(".hero-name").textContent);
    if (i === 0) await page.evaluate(() => document.querySelectorAll(".fold-b").forEach(x => x.click()));
    for (const d of [0, 2]) {
      await page.evaluate(d => {
        document.querySelectorAll("#sec-fx .seg-btn")[d].click();
        document.querySelectorAll("#sec-risk .seg-btn")[d].click();
      }, d);
      await page.waitForTimeout(20);
      await add(n + " " + d);
    }
    for (let k = 0; k < step; k++) await page.evaluate(() => document.querySelectorAll(".sq-step")[1].click());
    await page.waitForTimeout(25);
  }
  const tab = async i => {
    await page.evaluate(
      ([i, m]) => (m ? document.querySelectorAll(".tabs .tab") : document.querySelectorAll(".top .seg-btn"))[i].click(),
      [i, m]
    );
    await page.waitForTimeout(250);
  };
  await tab(1);
  await add("compare");
  for (const [a, bb] of [
    ["benzodiazepines", "methamphetamine"],
    ["mal", "sanpedro"],
    ["diphenhydramine", "lanmaoa"]
  ]) {
    for (const [k, id] of [
      [0, a],
      [1, bb]
    ]) {
      await page.evaluate(k => document.querySelectorAll(".who")[k].click(), k);
      await page.waitForTimeout(150);
      await page.evaluate(id => {
        const x = document.querySelector('.sheet .item[data-id="' + id + '"]');
        if (x) x.click();
        else document.querySelector(".sheet .sq").click();
      }, id);
      await page.waitForTimeout(200);
    }
    for (const d of [0, 2]) {
      await page.evaluate(d => document.querySelectorAll(".cmp-bar .seg-btn")[d].click(), d);
      await page.waitForTimeout(100);
      await add("compare " + a + "/" + bb + " " + d);
    }
  }
  await tab(2);
  await add("mix empty");
  const sets = [
    ["methamphetamine", "benzodiazepines"],
    ["mal", "diphenhydramine", "med_maoi"],
    ["methamphetamine", "benzodiazepines", "mal", "diphenhydramine"],
    ["sanpedro", "med_snri", "lanca", "flunitrazepam", "benzodiazepines"],
    ["methamphetamine", "benzodiazepines", "mal", "diphenhydramine", "med_maoi", "lanca"]
  ];
  for (const set of sets) {
    await page.evaluate(() => {
      const q = [...document.querySelectorAll(".links-c .btn-q")].pop();
      if (q) q.click();
    });
    await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelector(".node-add").click());
    await page.waitForTimeout(150);
    for (const id of set) await page.evaluate(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
    await page.evaluate(() => document.querySelector(".sheet .btn-p").click());
    await page.waitForTimeout(250);
    await add("mix of " + set.length);
  }
  await tab(3);
  await add("durations");
  await tab(0);
  for (const s of [".tool-set", m ? ".tab-emg" : ".tool-emg", ".hero-d"].concat(m ? [".pick"] : []).concat(c.meds ? [".meds .link"] : [])) {
    await page.evaluate(s => document.querySelector(s).click(), s);
    await page.waitForTimeout(250);
    await add(s);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
  }
  await ctx.close();
  console.log("done", tag);
}
await b.close();
console.log(texts + " texts and pictures compared, " + seen.size + " overlaps");
[...seen].slice(0, 60).forEach(([k, v]) => console.log("  ", k, "<-", v));
process.exit(seen.size || !texts ? 1 : 0);
