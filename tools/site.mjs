// What only matters for a site of separate files: a missing or broken file, and adding a substance.   node tools/site.mjs [folder]
import { launch, prepare, PREF, ROOT, counter, copyOf } from "./lib.mjs";
import { load } from "./load.mjs";
import fs from "fs";
const dir = process.argv[2] || ROOT,
  b = await launch(),
  { ok, end } = counter(),
  N = load(dir).get("SUBSTANCES.length"),
  M = load(dir).get("MEDS.length");
const copy = (name, f) => copyOf(dir, name, f);
const see = async (file, o = {}, wait = ".app") => {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await prepare(ctx, PREF(Object.assign({ rules: false }, o)));
  const page = await ctx.newPage();
  page.errs = [];
  page.on("pageerror", e => page.errs.push(e.message));
  await page.goto("file://" + file);
  if (wait) await page.waitForSelector(wait, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(wait ? 2300 : 3600);
  return {
    ctx,
    page,
    note: () =>
      page.evaluate(() => ({
        app: !!document.querySelector(".app"),
        text: document.getElementById("err").textContent,
        shown: getComputedStyle(document.getElementById("err")).display !== "none",
        n: typeof SUBSTANCES === "undefined" ? 0 : SUBSTANCES.length
      }))
  };
};
{
  const f = copy("missing", d => fs.rmSync(d + "/data/substances/lsd.js"));
  const s = await see(f);
  const n = await s.note();
  ok(n.app && n.n === N - 1 && n.shown && /Not loaded: lsd\./.test(n.text), "one substance file missing", n);
  await s.page.locator("#err").click();
  ok(!(await s.note()).shown, "the note goes away with a tap");
  await s.ctx.close();
}
{
  const f = copy("broken", d =>
    fs.writeFileSync(d + "/data/substances/kanna.js", fs.readFileSync(d + "/data/substances/kanna.js", "utf8").replace("cat:", "cat"))
  );
  const s = await see(f, { lang: "pt" });
  const n = await s.note();
  ok(n.app && n.n === N - 1 && /Não carregou: kanna/.test(n.text), "one substance file with a typing mistake", n);
  await s.ctx.close();
}
{
  const f = copy("gone", d => fs.rmSync(d + "/js/ui/charts.js"));
  const s = await see(f);
  const n = await s.note();
  ok(n.app && n.shown && /Not loaded: js\/ui\/charts\.js/.test(n.text), "missing js/ui/charts.js", n);
  await s.ctx.close();
}
for (const [file, lang, want] of [
  ["js/vendor/react.production.min.js", "pt", /não abriu[\s\S]*192[\s\S]*react/],
  ["data/shared.js", "en", /shared\.js/],
  ["js/ui/start.js", "en", /start\.js/]
]) {
  const f = copy("gone", d => fs.rmSync(d + "/" + file));
  const s = await see(f, { lang }, null);
  const n = await s.note();
  ok(!n.app && n.shown && want.test(n.text), "missing " + file, n);
  await s.ctx.close();
}
{
  const f = copy("typo", d => fs.appendFileSync(d + "/js/ui/app.js", "\nconst = 5;\n"));
  const s = await see(f, {}, null);
  const n = await s.note();
  ok(!n.app && n.shown && /did not open/.test(n.text), "typing mistake in the code", n.text);
  await s.ctx.close();
}
{
  // one more substance: one file and one line
  const f = copy("new", d => {
    const t = fs
      .readFileSync(d + "/data/substances/kanna.js", "utf8")
      .replace('id: "kanna"', 'id: "testleaf"')
      .replace('name: { en: "Kanna", pt: "Kanna" }', 'name: { en: "Testleaf", pt: "Folha-teste" }')
      .replace(/aka: \[[^\]]*\]/, 'aka: ["tl9"]');
    fs.writeFileSync(d + "/data/substances/testleaf.js", t);
    const h = fs.readFileSync(d + "/index.html", "utf8"),
      l = '  <script defer src="data/substances/kanna.js"></script>\n';
    fs.writeFileSync(d + "/index.html", h.replace(l, l + l.replace("kanna", "testleaf")));
  });
  const s = await see(f + "#check");
  let n = await s.note();
  ok(
    n.n === N + 1 &&
      n.text.includes(`${N + 1} substances, ${M} medicines, ${((N + 1 + M) * (N + 2 + M)) / 2} pairs: everything is complete`),
    "#check accepts a complete new substance",
    n.text
  );
  await s.page.locator("#err").click();
  const p = s.page,
    w = ms => p.waitForTimeout(ms);
  await p.tap(".pick");
  await w(700);
  await p.locator(".sheet input[type=search]").fill("tl9");
  await w(400);
  ok(
    (await p.evaluate(() => [...document.querySelectorAll(".sheet .item")].map(e => e.dataset.id).join())) === "testleaf",
    "found by its other name"
  );
  await p.tap(".sheet .item");
  await w(1200);
  ok((await p.evaluate(() => document.querySelector("main h1").textContent)) === "Testleaf", "opens");
  ok(await p.evaluate(() => document.querySelectorAll(".sec").length >= 8 && !document.querySelector(".broken")), "all sections drawn");
  await p.tap(".act-mix");
  await w(1200);
  await p.evaluate(() => document.querySelector('.sheet .item[data-id="tramadol"]')?.click());
  await w(200);
  await p.keyboard.press("Escape");
  await w(700);
  const mix = await p.evaluate(
    () =>
      [...document.querySelectorAll(".node>span:last-child")].map(e => e.textContent).join() +
      " " +
      document.querySelector(".verdict-l")?.textContent
  );
  ok(/Testleaf,Tramadol (Risky|Dangerous)/.test(mix), "gets verdicts by its properties", mix);
  await p.evaluate(() => document.querySelectorAll(".tabs .tab")[3].click());
  await w(900);
  ok(await p.evaluate(() => /Testleaf/.test(document.querySelector(".solo,main").textContent)), "in Durations");
  ok(!p.errs.length, "no errors", p.errs);
  await s.ctx.close();
}
{
  const f = copy("half", d => {
    const q = d + "/data/substances/kanna.js";
    fs.writeFileSync(
      q,
      fs
        .readFileSync(q, "utf8")
        .replace(/pt: "Kanna"/, 'pt: ""')
        .replace('"sero_strong"', '"sero_strnog"')
        .replace(/toxScore: \d/, "toxScore: 9")
        .replace('k: "powder"', 'k: "dust"')
        .replace(/m: \[0, /, "m: [")
    );
  });
  const s = await see(f + "#check");
  const n = await s.note();
  ok(
    /problem/.test(n.text) &&
      ["kanna.name: text missing", "unknown property sero_strnog", "toxScore", "no drawing called dust", "m needs 21"].every(x =>
        n.text.includes(x)
      ),
    "#check names what is missing",
    n.text
  );
  await s.ctx.close();
}
await b.close();
end();
