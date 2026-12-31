// "Share": does a link lead to exactly what was shared, and does nothing of it stay behind?
//   node tools/share.mjs [page]
import { launch, phone, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  b = await launch(),
  { ok, end } = counter();
// menu: "ok" the phone's own Share menu, "closed" the reader closes it, "refused" the browser refuses it. deaf: no clipboard at all.
const open = async (hash, { prefs, menu, deaf, ...o } = {}) => {
  const { ctx, page } = await phone(b, { file, dpr: 1, prefs: PREF({ rules: false, motion: false, ...prefs }), ...o });
  await ctx.addInitScript(
    ([menu, deaf]) => {
      window.SENT = [];
      window.COPIED = [];
      Object.defineProperty(navigator, "share", {
        value:
          menu &&
          (async x => (
            SENT.push(x),
            menu === "ok" || Promise.reject(new DOMException("", menu === "closed" ? "AbortError" : "NotAllowedError"))
          ))
      });
      Object.defineProperty(navigator, "clipboard", { value: deaf ? undefined : { writeText: async x => void COPIED.push(x) } });
      if (deaf) document.execCommand = () => deaf === "old" && !!COPIED.push(document.activeElement.value);
    },
    [menu, deaf]
  );
  await page.goto("about:blank");
  await page.goto("file://" + file + (hash || ""));
  await page.waitForSelector(".app");
  await page.waitForTimeout(200);
  return {
    page,
    ev: (f, a) => page.evaluate(f, a),
    now: () =>
      page.evaluate(() => {
        const p = PLACE.now();
        return { mode: p.mode, sel: p.selId, mix: p.mixIds.join(), cmp: p.cmp.a + "," + p.cmp.b, chose: p.chose, hash: location.hash };
      }),
    toast: () => page.evaluate(() => document.querySelector(".toast").innerText.trim()),
    done: async () => {
      ok(!page.errs.length, "errors: " + page.errs[0]);
      await ctx.close();
    }
  };
};
const SITE = "https://paridox149.github.io/Psychoactive-substances-app/";

// From the button to the page it opens, in both languages
const both = [
  ["en", "", ".act-share", "#explore=mescaline", "Mescaline: Psychoactive Substance Guide", { mode: "explore", sel: "mescaline" }],
  [
    "pt",
    "#explore=5meo_dmt",
    ".act-share",
    "#explore=5meo_dmt",
    "5-MeO-DMT: Guia de Substâncias Psicoativas",
    { mode: "explore", sel: "5meo_dmt" }
  ],
  ["en", "#mix=mdma+med_ssri+alcohol", ".share", "#mix=mdma+med_ssri+alcohol", null, { mode: "mix", mix: "mdma,med_ssri,alcohol" }],
  [
    "pt",
    "#compare=lsd+cocaine",
    ".share",
    "#compare=lsd+cocaine",
    "LSD vs. Cocaína: Guia de Substâncias Psicoativas",
    { mode: "compare", cmp: "lsd,cocaine" }
  ]
].map(async ([lang, hash, sel, url, text, want]) => {
  const T = await open(hash, { menu: "ok", prefs: { lang, meds: ["med_lithium"] } });
  await T.page.tap(sel);
  const sent = await T.ev(() => SENT[0]);
  ok(sent?.url === SITE + url && sent.text && (!text || sent.text === text), "what is sent: " + url, sent);
  ok(!(await T.ev(() => COPIED.length)), "the Share menu is enough, nothing is copied");
  await T.done();
  const N = await open(new URL(sent.url).hash, { prefs: { lang } }),
    now = await N.now();
  ok(
    Object.keys(want).every(k => now[k] === want[k]),
    "the link opens the same: " + url,
    now
  );
  ok(!now.hash && !now.chose, "the address is clean, and nobody is said to have taken it", now);
  ok(!/mdma|cocaine|5meo/.test(await N.ev(() => JSON.stringify({ ...localStorage, ...sessionStorage }))), "nothing is stored");
  await N.done();
});
await Promise.all(both);

// Every substance and medicine, and what must be refused as a whole
{
  const T = await open();
  const bad = await T.ev(() => {
    const read = x => {
        history.replaceState(null, "", "#" + x);
        const r = linked();
        history.replaceState(null, "", location.pathname);
        return r;
      },
      out = [];
    for (const s of SUBSTANCES) if (read(new URL(linkTo("explore", [s.id])).hash.slice(1)).selId !== s.id) out.push(s.id);
    for (const e of allEntities().slice(1)) if (read(`mix=mescaline+${e.id}`).mixIds?.[1] !== e.id) out.push("mix " + e.id);
    for (const x of ["mix=mdma%2Balcohol", "mix=mdma alcohol", "mix=mdma+alcohol.", "mix=mdma,alcohol"])
      if (read(x).mixIds?.join() !== "mdma,alcohol") out.push(x);
    for (const x of [
      "explore=",
      "explore=nope",
      "explore=med_ssri",
      "explore=mdma+lsd",
      "mix=mdma",
      "mix=mdma+nope+alcohol",
      "mix=mdma+mdma",
      "mix=lsd+mdma+thc+ghb+alcohol+dmt+dxm",
      "compare=mdma",
      "compare=mdma+med_ssri",
      "compare=mdma+mdma",
      "compare=a+b",
      "mix=%E0%A4%A",
      "explore=constructor"
    ])
      if (read(x) !== false) out.push("not refused: " + x);
    for (const x of ["", "check", "main", "explore"]) if (read(x) !== null) out.push("not a link: " + x);
    return out;
  });
  ok(!bad.length, "links read wrongly", bad);
  await T.done();
}
const refused = ["en", "pt"].map(async lang => {
  const T = await open("#mix=mdma+nope", { prefs: { lang } });
  await T.page.waitForTimeout(1600);
  const now = await T.now();
  ok(now.mode === "explore" && !now.mix && !now.hash, "a mix that is not whole is not shown", now);
  ok(
    (await T.ev(() => document.getElementById("err").innerText)) === (await T.ev(l => UI[l].linkBad, lang)),
    "and the reader is told: " + lang
  );
  await T.done();
});
await Promise.all(refused);

// A link put into the address while the guide is open, with a panel over the page; then Back still works
{
  const T = await open("#mix=mdma+alcohol");
  await T.page.click(".node-add, .links .btn-t");
  await T.page.waitForSelector(".sheet");
  await Promise.all([T.page.waitForEvent("load"), T.ev(() => void (location.hash = "#compare=lsd+thc"))]);
  await T.page.waitForSelector(".app .duo");
  await T.page.waitForTimeout(300);
  const now = await T.now();
  ok(now.mode === "compare" && now.cmp === "lsd,thc" && !now.hash, "a link into an open guide", now);
  await T.page.goBack();
  await T.page.waitForTimeout(400);
  ok((await T.now()).mode === "explore", "Back leads to Explore");
  await T.done();
}

// Copying: computers, a refused menu, a browser without a clipboard; and a menu that was closed
const copying = [
  [{ mobile: false, w: 1280, h: 800, menu: "ok" }, "shareOk", 1],
  [{ menu: "refused" }, "shareOk", 1],
  [{}, "shareOk", 1],
  [{ deaf: "old" }, "shareOk", 1],
  [{ deaf: true }, "shareNo", 0],
  [{ menu: "closed" }, "", 0]
].map(async ([o, said, copied]) => {
  const T = await open("#explore=lsd", o);
  await T.page.focus(".act-share");
  await T.page.keyboard.press("Enter");
  await T.page.waitForTimeout(400);
  const list = await T.ev(() => COPIED),
    name = JSON.stringify(o);
  ok(list.length === copied && list.every(x => x === SITE + "#explore=lsd"), "copied: " + name, list);
  ok((await T.toast()) === (said && (await T.ev(k => UI.en[k], said))), "said: " + name, await T.toast());
  ok(await T.ev(() => document.activeElement.matches(".act-share")), "the button keeps the focus: " + name);
  await T.done();
});
await Promise.all(copying);
await b.close();
end();
