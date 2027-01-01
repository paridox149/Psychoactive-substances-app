// Plain words on the page: does a tap on a technical term explain it, everywhere, without disturbing anything?   node tools/plain.mjs [page]
// The list of terms itself has its own test, without a browser: tools/terms.mjs
import { launch, phone, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  b = await launch(),
  { ok, end } = counter();
const CARD = ".term-card";
const open = async (o, prefs) => {
  const { ctx, page } = await phone(b, Object.assign({ file, dpr: 1, prefs: PREF(prefs) }, o));
  page.setDefaultTimeout(5000);
  await page.waitForTimeout(900);
  const T = {
    page,
    // Until the page and the card stand still
    rest: async () => {
      await page.waitForTimeout(60);
      await page.evaluate(
        () =>
          new Promise(done => {
            let same = 0,
              last = "";
            const look = () => {
              const c = document.querySelector(".term-card"),
                now = scrollY + " " + document.documentElement.scrollHeight + " " + (c && c.getBoundingClientRect().top),
                // what is still sliding into place, such as a tab that was just opened
                moving = document
                  .getAnimations()
                  .some(a => a.playState === "running" && a.timeline === document.timeline && a.effect.getTiming().iterations !== Infinity);
              same = now === last && !moving ? same + 1 : 0;
              last = now;
              if (same > 12) done();
              else requestAnimationFrame(look);
            };
            look();
          })
      );
    },
    ev: (f, a) => page.evaluate(f, a),
    go: id =>
      page.evaluate(id => ReactDOM.flushSync(() => document.querySelector(id).scrollIntoView({ block: "start", behavior: "instant" })), id),
    card: () =>
      page.evaluate(() => {
        const c = document.querySelector(".term-card"),
          w = document.querySelector(".term[data-on]");
        if (!c || !w) return null;
        const r = c.getBoundingClientRect(),
          l = [...w.getClientRects()];
        return {
          id: w.dataset.term,
          text: c.textContent,
          inside: r.left >= 0 && r.right <= document.documentElement.clientWidth + 0.5,
          over: l.some(q => q.bottom > r.top + 1 && q.top < r.bottom - 1 && q.right > r.left && q.left < r.right),
          near: Math.min(Math.abs(r.top - l[l.length - 1].bottom), Math.abs(r.bottom - l[0].top)),
          side: c.dataset.side,
          top: r.top,
          low: r.bottom,
          x: r.left + r.width / 2,
          sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth
        };
      }),
    done: () => ctx.close()
  };
  return T;
};
const phones = (async () => {
  // Every term of a page, on the narrowest screen with the largest text and on a common phone
  for (const [o, prefs, ids] of [
    [{ w: 320, h: 568 }, { lang: "pt", size: 6 }, ["mdma"]],
    [{ w: 390, h: 844 }, { lang: "en", size: 2, detail: "all" }, ["cocaine"]]
  ]) {
    const T = await open(o, prefs),
      tag = `${o.w} ${prefs.lang} s${prefs.size}`;
    for (const id of ids) {
      await T.ev(id => {
        [...document.querySelectorAll('[aria-expanded="false"]')].forEach(
          e => e.closest("#main") && !e.classList.contains("met-b") && e.click()
        );
      }, id);
      await T.rest();
      const r = await T.ev(async () => {
        const out = { n: 0, bad: [] },
          all = [...document.querySelectorAll("#main .term")];
        for (const w of all) {
          if (!w.getClientRects().length || getComputedStyle(w).visibility === "hidden") continue;
          w.scrollIntoView({ block: ["start", "center", "end"][out.n % 3], behavior: "instant" });
          ReactDOM.flushSync(() => w.click());
          const c = document.querySelector(".term-card"),
            t = TERMS.find(t => t.id === w.dataset.term),
            lang = document.documentElement.lang.slice(0, 2);
          out.n++;
          if (!c || !c.textContent.includes(t.txt[lang]) || !c.textContent.includes(t.name[lang])) {
            out.bad.push(w.textContent + ": no card or the wrong text");
            continue;
          }
          const r = c.getBoundingClientRect(),
            l = [...w.getClientRects()],
            wide = document.documentElement.clientWidth;
          if (r.left < 0 || r.right > wide + 0.5 || c.scrollWidth > c.clientWidth + 1)
            out.bad.push(w.textContent + ": wider than the screen");
          if (document.documentElement.scrollWidth > wide) out.bad.push(w.textContent + ": the page can move sideways");
          if (l.some(q => q.bottom > r.top + 1 && q.top < r.bottom - 1 && q.right > r.left && q.left < r.right))
            out.bad.push(w.textContent + ": the card covers its word");
          if (r.height < 60) out.bad.push(w.textContent + ": the card is squeezed");
        }
        out.many = document.querySelectorAll(".term-card").length;
        out.inside = [...document.querySelectorAll("button .term, a .term, .sheet .term")].length;
        out.twice = [...document.querySelectorAll("#main .sec")].flatMap(s => {
          const ids = [...s.querySelectorAll(":scope .term")].filter(x => !x.closest(".verdict, .trip")).map(x => x.dataset.term);
          return ids.filter((x, i) => ids.indexOf(x) !== i).map(x => s.id + ": " + x);
        });
        return out;
      });
      ok(r.n > 20, `${tag}: only ${r.n} terms found on the page`);
      ok(!r.bad.length, `${tag}: ${r.bad.slice(0, 5).join("; ")}`);
      ok(r.many === 1, `${tag}: ${r.many} cards open at once`);
      ok(!r.inside, `${tag}: ${r.inside} terms inside a button, a link or a panel`);
      ok(!r.twice.length, `${tag}: marked twice in one section: ${r.twice.slice(0, 5).join(", ")}`);
    }
    ok(!T.page.errs.length, tag + ": " + T.page.errs[0]);
    await T.done();
  }
})();
const taps = (async () => {
  const T = await open({}, { rules: false });
  await T.go("#sec-pharma");
  await T.rest();
  const word = T.page.locator("#sec-pharma .term"),
    y = () => T.ev(() => scrollY);
  const before = await y();
  await word.nth(1).tap();
  await T.rest();
  let c = await T.card();
  ok(c && c.inside && !c.over && c.near < 12, "a tap opens the card beside its word: " + JSON.stringify(c));
  ok((await y()) === before, "opening the card moves the page");
  await word.nth(1).tap();
  await T.rest();
  ok(!(await T.card()), "a second tap on the word closes the card");
  await word.nth(1).tap();
  await word.last().tap();
  await T.rest();
  c = await T.card();
  ok(c && c.id === (await word.last().getAttribute("data-term")), "a tap on another word shows that one");
  await T.page.locator("#sec-pharma .h2").tap();
  await T.rest();
  ok(!(await T.card()), "a tap elsewhere closes the card");
  await word.nth(1).tap();
  await T.page.locator(".term-c").tap();
  await T.rest();
  ok(!(await T.card()), "the cross closes the card");
  await word.nth(1).tap();
  await T.rest();
  const a = await T.card();
  await T.ev(() => scrollBy({ top: 60, behavior: "instant" }));
  await T.rest();
  c = await T.card();
  ok(c && Math.abs(a.top - c.top - 60) < 1.5, "the card scrolls along with its word: " + JSON.stringify([a, c]));
  // Near the lower edge the card stands above the word
  await T.page.locator("#sec-pharma .h2").tap();
  await T.ev(() => {
    const w = document.querySelectorAll("#sec-pharma .term")[5];
    scrollBy({ top: w.getBoundingClientRect().bottom - (innerHeight - 90), behavior: "instant" });
  });
  await T.rest();
  await word.nth(5).tap();
  await T.rest();
  c = await T.card();
  ok(c && c.side === "top" && !c.over && c.inside, "near the lower edge the card stands above its word: " + JSON.stringify(c));
  // Another substance, another language: the card goes with its word
  await T.ev(() => document.querySelector(".arrows button:last-child, .bar-row .sq:last-child").click());
  await T.rest();
  ok(!(await T.card()) && !(await T.page.locator(CARD).count()), "another substance closes the card");
  ok(!(await T.ev(() => JSON.stringify(Object.assign({}, localStorage)))).match(/term|receptor/i), "what was opened is stored nowhere");
  ok(!T.page.errs.length, "taps: " + T.page.errs[0]);
  await T.done();
})();
// Emergency is a panel of its own: the card opens in it, and the numbers stay free
const emergency = async (o, lang) => {
  const T = await open(o, { lang, rules: false }),
    at = "Emergency " + lang + " " + (o.w || "") + ": ";
  await T.page.locator("button", { hasText: /emerg/i }).locator("visible=true").first().click();
  await T.rest();
  await T.page.locator(".sheet select").selectOption("heroin");
  await T.rest();
  ok(!(await T.page.locator(".sheet :is(a,button) .term").count()), at + "no term in a number or a button");
  const word = T.page.locator(".sheet li .term").locator("visible=true"),
    n = await word.count(),
    free = () =>
      T.ev(() => {
        const q = document.querySelector(".call-1 .call"),
          r = q.getBoundingClientRect(),
          e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return q.contains(e);
      });
  ok(n > 4, at + "only " + n + " terms");
  for (const i of [0, n >> 1, n - 1]) {
    await word.nth(i).evaluate(e => e.scrollIntoView({ block: "center", behavior: "instant" }));
    await T.rest();
    await word.nth(i).click();
    await T.rest();
    const c = await T.card(),
      v = await T.ev(() => {
        const r = document.querySelector(".sheet-b").getBoundingClientRect();
        return [document.querySelectorAll(".term-card").length, r.top, r.bottom];
      });
    ok(c && v[0] === 1 && c.inside && !c.over && c.near < 12 && c.top >= v[1] && c.low <= v[2] + 1, at + JSON.stringify([c, v]));
    ok(await free(), at + "the number is covered");
    await T.page.keyboard.press("Escape");
    await T.rest();
    ok(!(await T.card()) && (await T.page.locator(".sheet").count()) === 1, at + "Escape closes the card alone");
  }
  if (lang === "pt") {
    const g = T.page.locator(".sheet .term", { hasText: "gorgolejando" });
    await g.evaluate(e => e.scrollIntoView({ block: "center", behavior: "instant" }));
    await T.rest();
    await g.click();
    await T.rest();
    ok(((await T.card()) || {}).id === "pt_gorgolejo", at + "gorgolejando has no explanation");
  }
  await T.page.keyboard.press("Escape");
  await T.page.keyboard.press("Escape");
  await T.page.waitForTimeout(500);
  ok(!(await T.page.locator(".sheet").count()), at + "the panel does not close");
  ok(!T.page.errs.length, at + T.page.errs[0]);
  await T.done();
};
const emg = Promise.all([emergency({}, "pt"), emergency({ w: 320 }, "pt"), emergency({ w: 1280, h: 800, mobile: false }, "en")]);
const pager = (async () => {
  const T = await open({}, { layoutS: "h", lang: "pt", rules: false });
  // A page with terms that is longer than the screen
  const n = await T.ev(() =>
    [...document.querySelectorAll(".page")].findIndex(p => p.querySelector(".read .term") && p.scrollHeight > p.clientHeight + 60)
  );
  await T.ev(n => {
    const p = document.querySelector(".pages");
    p.scrollTo({ left: p.clientWidth * n, behavior: "instant" });
  }, n);
  await T.rest();
  await T.page.locator(".page").nth(n).locator(".read .term").first().tap();
  await T.rest();
  const c = await T.card();
  ok(c && c.inside && !c.over, "horizontal layout: the card opens beside its word: " + JSON.stringify(c));
  await T.ev(n => document.querySelectorAll(".page")[n].scrollBy({ top: 50, behavior: "instant" }), n);
  await T.rest();
  ok(!(await T.card()), "horizontal layout: moving the page closes the card");
  ok(!T.page.errs.length, "horizontal layout: " + T.page.errs[0]);
  await T.done();
})();
const desk = (async () => {
  const T = await open({ w: 1280, h: 800, mobile: false }, { lang: "en" });
  await T.go("#sec-pharma");
  await T.rest();
  const word = T.page.locator("#sec-pharma .term"),
    now = () => T.ev(() => document.activeElement.dataset.term || document.activeElement.className);
  await word.nth(1).focus();
  await T.page.keyboard.press("Enter");
  await T.rest();
  const c = await T.card();
  ok(c && c.inside && !c.over, "Enter opens the card: " + JSON.stringify(c));
  ok((await now()) === "term-card", "the card has the focus, so that it is read out");
  await T.page.keyboard.press("Escape");
  await T.rest();
  ok(!(await T.card()) && (await now()) === c.id, "Escape closes the card and returns to the word");
  await T.page.keyboard.press("Space");
  await T.rest();
  ok(!!(await T.card()), "the space bar opens it too");
  await T.page.keyboard.press("Tab");
  await T.rest();
  ok(!(await T.card()) && (await now()) === (await word.nth(2).getAttribute("data-term")), "Tab goes on to the next word");
  for (const [tab, sel] of [
    [1, ".vs .term"],
    [2, null]
  ]) {
    await T.page.locator(".top-in .seg-btn").nth(tab).click();
    await T.rest();
    if (sel) {
      await T.page.locator(sel).first().click();
      await T.rest();
      const c = await T.card();
      ok(c && c.inside && !c.over, "Compare: a term opens its card: " + JSON.stringify(c));
    } else ok(!(await T.page.locator(CARD).count()), "another tab closes the card");
  }
  ok(!T.page.errs.length, "computer: " + T.page.errs[0]);
  await T.done();
})();
await Promise.all([phones, taps, emg, pager, desk]);
await b.close();
end();
