// Every screen and state of the guide, and how to get there. tour.mjs photographs them; pictures.mjs compares them with an earlier version.
// A new screen or a new state is added here, once, and both show it from then on.
//
// A group starts on a page that was just opened and goes through its screens in order. A screen: `name`, `open` (how to get there from
// the one before; nothing if it is already there) and `scroll` (what to scroll to its end: PAGE, or the selector of a box; without it, one
// picture). To find something, use classes and ids, never words: the screens are visited in both languages.

export const PAGE = "page";
const SHEET = ".sheet .sheet-b",
  LIST = ".sheet .list, .side .list",
  TABS = ".tabs .tab, .modes .seg-btn, .top-in .seg-btn";

// What a screen needs to get around. rest() waits until the page has answered.
export function hand(page, rest) {
  const h = {
    page,
    rest,
    count: sel => page.locator(sel).count(),
    tap: async (sel, n = 0) => {
      await page
        .locator(sel)
        .nth(n)
        .evaluate(e => e.click());
      await rest();
    },
    type: async text => {
      await page.locator(".sheet input, .side input").first().fill(text);
      await rest();
    },
    close: async () => {
      await page.keyboard.press("Escape");
      await rest();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await rest();
    },
    tab: n => h.tap(TABS, n),
    run: async (fn, x) => {
      await page.evaluate(fn, x);
      await rest();
    }
  };
  return h;
}

const unfold = async h => {
  await h.tap("#sec-fx .seg-btn", 2); // the high dose has the most to show
  await h.run(() => document.querySelectorAll('#main .link[aria-pressed="false"]').forEach(e => e.click()));
  const shut = '#main [aria-expanded="false"]:not(.met-b)'; // of the metrics only one is open at a time
  for (let i = 0; i < 4 && (await h.count(shut)); i++) await h.run(s => document.querySelectorAll(s).forEach(e => e.click()), shut);
  await h.tap("#main .met-b");
};
// The page of a substance: one long page, or in the horizontal layout of a phone one page per section.
const whole = async (h, name, open) => {
  const n = await h.count(".pages > .page");
  if (!n) return [{ name, open, scroll: PAGE }];
  return Array.from({ length: n }, (_, i) => ({
    name: (name === "explore" ? "" : name + "-") + "page" + i,
    open: async h => {
      if (!i && open) await open(h);
      await h.run(i => {
        const box = document.querySelector(".pages");
        if (!box.children[i]) throw new Error("there is no page " + i);
        box.scrollTo({ left: i * box.clientWidth, behavior: "instant" });
      }, i);
    },
    scroll: `.pages > .page:nth-child(${i + 1})`
  }));
};
const pickMix = async h => {
  for (const id of ["heroin", "alcohol", "cocaine", "mdma", "lsd"]) await h.tap(`.sheet .item[data-id="${id}"]`);
};
// The rhythm guide moves even with animations off. Without its timer it stays at the first beat.
const beat = n => h =>
  h.run(async n => {
    const real = window.setTimeout;
    window.setTimeout = () => 0;
    document.querySelectorAll(".rhy-k")[n].click();
    await new Promise(f => real(f, 60)); // until React has answered the tap
    window.setTimeout = real;
    document.querySelector(".rhy").scrollIntoView({ block: "center", behavior: "instant" });
  }, n);

// Enter reads the question at once, without the pause it otherwise waits for.
const question = q => async h => {
  await h.page.locator(".sheet input").fill(q);
  await h.page.keyboard.press("Enter");
  await h.rest();
};

export const GROUPS = {
  explore: h => whole(h, "explore"),
  // the same page with everything unfolded, at the high dose
  open: h => whole(h, "open", unfold),
  compare: () => [
    { name: "compare", open: h => h.tab(1), scroll: PAGE },
    { name: "compare-pick", open: h => h.tap(".who", 1) },
    { name: "compare-high", open: h => h.tap('.sheet .item[data-id="lanca"]').then(() => h.tap("#main .seg-btn", 2)), scroll: PAGE }
  ],
  mix: () => [
    { name: "mix-empty", open: h => h.tab(2), scroll: PAGE },
    { name: "pick", open: h => h.tap(".node-add") },
    { name: "pick-sel", open: pickMix },
    { name: "mix-full", open: h => h.tap(".sheet .btn-p"), scroll: PAGE },
    { name: "mix-pair", open: h => h.close().then(() => h.tap(".mix-b")) }
  ],
  durations: () => [{ name: "dur", open: h => h.tab(3), scroll: PAGE }],
  panels: async h => [
    { name: "finder", open: async h => (await h.count(".pick")) && h.tap(".pick"), scroll: LIST },
    { name: "finder-q", open: h => h.type("coc") },
    { name: "finder-near", open: h => h.type("ketmine") },
    { name: "finder-medicine", open: h => h.type("ritalin") },
    { name: "finder-two", open: h => h.type("lsd alcohol") },
    { name: "finder-danger", open: h => h.type("overdose") },
    { name: "finder-none", open: h => h.type("zzzz") },
    { name: "settings", open: h => h.close().then(() => h.tap(".tool-set")), scroll: SHEET },
    { name: "emg", open: h => h.close().then(() => h.tap(".sos")), scroll: SHEET },
    { name: "emg-cpr", open: beat(0) },
    { name: "emg-breath", open: beat(1) },
    {
      name: "emg-opioid",
      open: async h => {
        await h.close();
        await h.tap(".sos");
        await h.page.locator(".sheet select").first().selectOption("heroin");
        await h.rest();
        await h.run(() => document.querySelectorAll('.sheet [aria-expanded="false"]').forEach(e => e.click()));
      },
      scroll: SHEET
    },
    { name: "zoom", open: h => h.close().then(() => h.tap(".hero-d")) }
  ],
  ask: () => [
    {
      name: "ask",
      open: async h => {
        if (await h.count(".pick")) await h.tap(".pick");
        await h.tap('.sheet .item[data-id="psilocybin"], .side .item[data-id="psilocybin"]');
        await h.tap(".ask-go");
        await h.page.waitForSelector(".ask-q"); // its answers are loaded when it opens
        await h.rest();
      },
      scroll: ".sheet .list"
    },
    { name: "ask-answer", open: question("nausea"), scroll: ".sheet .list" },
    { name: "ask-danger", open: question("overdose lithium"), scroll: ".sheet .list" },
    { name: "ask-crisis", open: question("suicide") },
    { name: "ask-none", open: question("zzzz") }
  ]
};
// The page of one substance, found through the list.
export const substance = id => h =>
  whole(h, id, async h => {
    if (await h.count(".pick")) await h.tap(".pick");
    await h.tap(`.sheet .item[data-id="${id}"], .side .item[data-id="${id}"]`);
  });

// For scrolling: how long the content is, how much of it fits, how much of that the bars leave free, and where each text stands. Texts that
// occur twice are left out, so that every one of them marks one place.
export const measure = async (page, scroll) => {
  // After it moved a page itself, the app takes no notice of scrolling for up to 0.4 s, and its bar would stay as it is.
  if (scroll === PAGE || scroll.startsWith(".pages")) await page.waitForTimeout(450);
  return page.evaluate(scroll => {
    const whole = scroll === "page",
      box = whole ? document.scrollingElement : document.querySelector(scroll);
    if (!box) throw new Error("there is nothing to scroll at " + scroll);
    const view = whole ? innerHeight : box.clientHeight,
      height = box.scrollHeight,
      to = y => box.scrollTo({ top: y, behavior: "instant" }),
      rect = whole ? { top: 0, bottom: innerHeight, width: innerWidth } : box.getBoundingClientRect(),
      root = whole ? document.querySelector("#main") || document.body : box;
    to(0);
    const from = whole ? 0 : box.getBoundingClientRect().top,
      marks = {},
      twice = new Set(),
      walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
      range = document.createRange();
    for (let n; (n = walk.nextNode());) {
      const t = n.data.trim();
      if (t.length < 3 || twice.has(t) || !n.parentElement.checkVisibility({ visibilityProperty: true })) continue;
      if (t in marks) {
        delete marks[t];
        twice.add(t);
        continue;
      }
      range.selectNodeContents(n);
      const r = range.getBoundingClientRect();
      if (r.height) marks[t] = r.top - from;
    }
    // bars: what stays at the top or the bottom while the rest moves
    let top = rect.top,
      bottom = rect.bottom;
    if (height > view + 1) {
      to(Math.min(view / 2, height - view));
      for (const e of document.querySelectorAll(".app *")) {
        const p = getComputedStyle(e).position;
        if (p !== "fixed" && p !== "sticky") continue;
        const r = e.getBoundingClientRect();
        if (r.width < rect.width / 2 || !r.height || r.height > view / 2) continue;
        if (!whole && !box.contains(e)) continue;
        if (r.top <= top + 24 && r.bottom > top) top = r.bottom;
        else if (r.bottom >= bottom - 2 && r.top < bottom) bottom = r.top;
      }
      to(0);
    }
    return { view, height, max: Math.max(0, height - view), step: Math.max(80, Math.round(bottom - top - 12)), marks };
  }, scroll);
};
export const scrollTo = (page, scroll, y) =>
  page.evaluate(
    ([scroll, y]) =>
      (scroll === "page" ? document.scrollingElement : document.querySelector(scroll)).scrollTo({ top: y, behavior: "instant" }),
    [scroll, y]
  );
