// "My medicines": does every substance page begin with what the guide says about each of them, and does the list stay as the reader left it?
//   node tools/meds.mjs [page]
import { launch, phone, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  b = await launch(),
  { ok, end } = counter();
const open = async (prefs, o) => {
  const { ctx, page } = await phone(
    b,
    Object.assign({ file, dpr: 1, prefs: PREF(Object.assign({ rules: false, motion: false }, prefs)) }, o)
  );
  page.setDefaultTimeout(5000);
  await page.waitForTimeout(500);
  return {
    page,
    ev: (f, a) => page.evaluate(f, a),
    wait: () => page.waitForTimeout(300),
    card: () => page.evaluate(() => document.querySelector(".meds")?.innerText.replace(/\s+/g, " ") || ""),
    kept: () => page.evaluate(() => JSON.parse(localStorage.getItem("psychoactive-guide")).meds.join()),
    done: async () => {
      ok(!page.errs.length, "errors: " + page.errs[0]);
      await ctx.close();
    }
  };
};
const mine = ".sheet .item[aria-pressed=true]",
  item = id => `.sheet .item[data-id="${id}"]`;

// Every substance with every medicine, in both languages and both views: the same verdict and words as in Mix, the worst first.
const every = [
  ["en", false],
  ["pt", true]
].map(async ([lang, short_]) => {
  const all = await open({ lang });
  const ids = await all.ev(() => MY_MEDICINES);
  await all.done();
  const T = await open({ lang, short: short_, meds: ids });
  const r = await T.ev(async lang => {
    const bad = [],
      flat = x => x.replace(/\s+/g, " ").trim(),
      pool = allEntities(),
      order = ["dangerous", "unsafe", "caution", "unknown", "lowrisk"],
      levels = {};
    let n = 0;
    for (const s of SUBSTANCES) {
      ReactDOM.flushSync(() => document.querySelector(".pick").click());
      document.querySelector(`.sheet .item[data-id="${s.id}"]`).click();
      await new Promise(f => setTimeout(f, 30));
      const card = document.querySelector(".meds"),
        rows = [...card.querySelectorAll(".med-r")],
        want = MY_MEDICINES.filter(id => id !== s.id),
        at = rows.map(e => order.findIndex(l => COMBO_LEVELS[l][lang] === e.querySelector("em").innerText));
      for (const id of want) {
        const c = comboFor(s.id, id, pool),
          name = short(entById(id), lang),
          row = rows.find(e => e.querySelector(".mix-n").firstChild.data === name),
          seen = row && flat(row.innerText);
        levels[c.lvl] = 1 + (levels[c.lvl] || 0);
        if (seen !== flat(name + " " + COMBO_LEVELS[c.lvl][lang] + " " + c[lang])) bad.push(`${s.id} + ${id}: ${seen}`);
        else n++;
      }
      if (rows.length !== want.length) bad.push(`${s.id}: ${rows.length} rows for ${want.length} medicines`);
      if (at.some((l, i) => l < 0 || (i && l < at[i - 1]))) bad.push(s.id + ": not the worst first");
      const own = MY_MEDICINES.includes(s.id),
        note = flat(card.innerText).includes(UI[lang].medsSelf.replace("{x}", short(s, lang)));
      if (own !== note) bad.push(`${s.id}: ${own ? "does not say" : "says"} that it is one of the medicines`);
      if (!flat(card.innerText).includes(UI[lang].medsStop)) bad.push(s.id + ": nothing about stopping a medicine");
      if (card.previousElementSibling.className !== "sos" || !(card.compareDocumentPosition(document.querySelector(".sec")) & 4))
        bad.push(s.id + ": not between the emergency button and the first section");
    }
    return { bad, n, levels, count: SUBSTANCES.length * MY_MEDICINES.length - MY_MEDICINES.filter(byId).length };
  }, lang);
  ok(r.n === r.count && !r.bad.length, `${lang}: ${r.n} of ${r.count} pairs right; ${r.bad.slice(0, 4).join("; ")}`);
  ok(r.levels.unknown > 0, `${lang}: no pair without data was seen, so nothing shows how one reads`);
  console.log(`${lang}: ${r.n} pairs, ${JSON.stringify(r.levels)}`);
  await T.done();
});

const taps = (async () => {
  const T = await open({}),
    { page, ev, wait } = T,
    go = id =>
      ev(id => {
        ReactDOM.flushSync(() => document.querySelector(".pick").click());
        document.querySelector(`.sheet .item[data-id="${id}"]`).click();
      }, id).then(wait);
  ok(!(await T.card()), "no card before the reader has chosen anything");
  await page.locator("#sec-mix .link", { hasText: "Add my medicines" }).tap();
  await wait();
  ok(
    (await ev(() => document.querySelectorAll(".sheet .item").length)) === (await ev(() => MY_MEDICINES.length)),
    "the panel offers the medicines and nothing else"
  );
  // A name on the box finds its group; what the guide does not have is said, never left out silently
  const type = async t => {
    await page.locator(".sheet input").fill(t);
    await wait();
    return ev(() => document.querySelector(".sheet .find").innerText.replace(/\s+/g, " "));
  };
  ok(/SSRI/.test(await type("zoloft")), "zoloft finds the SSRI");
  ok(
    /not in this guide.*not mean it is safe/.test(await type("quetiapine")),
    "a medicine the guide does not have: " + (await type("quetiapine"))
  );
  ok(
    /Not in this list.*does not mean that mixing it is safe/.test(await type("mdma")),
    "a substance that is no medicine: " + (await type("mdma"))
  );
  await type("sertraline xanax");
  await page.keyboard.press("Enter");
  await wait();
  ok((await T.kept()).split(",").sort().join() === "benzodiazepines,med_ssri", "two names and Enter: both are kept: " + (await T.kept()));
  await type("");
  await page.locator(item("med_lithium")).tap();
  await page.locator(item("benzodiazepines")).tap();
  ok(
    (await page.locator(mine).count()) === 2 && (await T.kept()) === "med_ssri,med_lithium",
    "a tap adds, a second one removes: " + (await T.kept())
  );
  await page.locator(".sheet .btn-p").tap();
  await page.waitForTimeout(500);
  ok(/now starts with the warnings/.test(await ev(() => document.querySelector(".toast").innerText)), "Done says where they are");
  ok(!(await page.locator("#sec-mix .link", { hasText: "my medicines" }).count()), "the button in Mixing has done its work");
  await go("thc");
  ok(/Lithium Unresearched/.test(await T.card()), "a pair without data reads as unresearched: " + (await T.card()));
  ok(/Three or more/.test(await T.card()), "two medicines and a substance make three");
  const all = await ev(() => localStorage.getItem("psychoactive-guide"));
  ok(!/thc|quetiapine|mdma/.test(all), "nothing that was opened or typed is stored: " + all);
  // Another tab of the guide added one meanwhile: a change here keeps it
  await ev(() => {
    const p = JSON.parse(localStorage.getItem("psychoactive-guide"));
    localStorage.setItem("psychoactive-guide", JSON.stringify({ ...p, meds: p.meds.concat("tramadol") }));
  });
  await page.locator(".meds .link").tap();
  await wait();
  await page.locator(item("med_ssri")).tap();
  ok((await T.kept()) === "med_lithium,tramadol", "what another tab added is kept: " + (await T.kept()));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  // Settings: remove all, with a way back
  await ev(() => document.querySelector(".tool-set").click());
  await wait();
  const row = page.locator(".sheet .set", { hasText: "My medicines" });
  ok(/Lithium, Tramadol/.test(await row.innerText()), "Settings names them: " + (await row.innerText()));
  await row.locator("button", { hasText: "Remove all" }).tap();
  await wait();
  ok((await T.kept()) === "" && !(await T.card()), "Remove all removes them from the device and the page");
  await page.locator(".toast button").tap();
  await wait();
  ok((await T.kept()) === "med_lithium,tramadol" && /Tramadol/.test(await T.card()), "Undo brings them back");
  await row.locator("button", { hasText: "Change my medicines" }).tap();
  await wait();
  ok((await page.locator(mine).count()) === 2 && (await page.locator(".sheet").count()) === 1, "Settings leads to the list");
  await page.locator(item("tramadol")).tap();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  ok(/Lithium/.test(await T.card()) && !/Tramadol/.test(await T.card()), "one taken off there is gone from the page");
  const later = await open(JSON.parse(await ev(() => localStorage.getItem("psychoactive-guide"))));
  ok(/Lithium/.test(await later.card()), "a later visit has them");
  await later.done();
  await T.done();
})();

const other = (async () => {
  const J = await open({ meds: ["nope", "mdma", "med_ssri", "med_ssri", 7] });
  ok(
    (await J.ev(() => document.querySelectorAll(".med-r").length)) === 1,
    "what does not belong in the list is ignored: " + (await J.card())
  );
  await J.ev(() => window.dispatchEvent(new Event("beforeprint")));
  await J.page.emulateMedia({ media: "print" });
  ok(/SSRI/.test(await J.card()) && !/Change/.test(await J.card()), "paper has the warnings, without the button: " + (await J.card()));
  await J.done();
  const P = await open({ meds: ["med_ssri"], layoutS: "h" });
  ok(await P.ev(() => !!document.querySelector(".page:first-child .meds")), "swiped pages: on the first one");
  await P.done();
  for (const layoutL of ["h", "v"]) {
    const W = await open({ meds: ["med_ssri"], layoutL }, { w: 1440, h: 900, mobile: false });
    await W.page.locator(".meds .link").focus();
    await W.page.keyboard.press("Enter");
    await W.wait();
    await W.page.locator(item("med_maoi")).focus();
    await W.page.keyboard.press("Enter");
    await W.page.keyboard.press("Escape");
    await W.page.waitForTimeout(500);
    ok(/MAOI/.test(await W.card()), "computer: added with the keyboard");
    ok(await W.ev(() => !!document.activeElement.closest(".meds")), "and the focus is back on the card");
    await W.done();
  }
})();
await Promise.all([...every, taps, other]);
await b.close();
end();
