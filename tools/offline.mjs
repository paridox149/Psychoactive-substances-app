// The guide without internet, and how a new version reaches the reader.   node tools/offline.mjs [folder] [group,group]
// Runs on a small server with an address that ends in .github.io, because only there does the guide keep itself on the device.
import { launchWhole, prepare, PREF, ROOT, counter, copyOf } from "./lib.mjs";
import { kept } from "./load.mjs";
import { serve } from "./serve.mjs";
import fs from "fs";
import path from "path";
const dir = path.resolve(process.argv[2] || ROOT),
  only = process.argv[3] ? process.argv[3].split(",") : null,
  net = await serve(dir),
  SITE = `http://guide.github.io:${net.port}/app/`,
  b = await launchWhole([
    "--host-resolver-rules=MAP *.github.io 127.0.0.1,MAP elsewhere.test 127.0.0.1",
    `--unsafely-treat-insecure-origin-as-secure=http://guide.github.io:${net.port},http://elsewhere.test:${net.port}`
  ]),
  { ok, end } = counter(),
  wait = ms => new Promise(f => setTimeout(f, ms));
// A folder with the site as another version
const version = (v, change) =>
  path.dirname(
    copyOf(dir, "v" + v, d => {
      for (const [f, find] of [
        ["index.html", /(<title>.* v)[\d.]+/],
        ["js/ui/helpers.js", /(const VERSION = ")[\d.]+/]
      ])
        fs.writeFileSync(d + "/" + f, fs.readFileSync(d + "/" + f, "utf8").replace(find, "$1" + v));
      if (change) change(d);
    })
  );
const NOW = /const VERSION = "([\d.]+)"/.exec(fs.readFileSync(dir + "/js/ui/helpers.js", "utf8"))[1];

async function device({ lang = "en", intro = false, at = SITE, wide = false, ...prefs } = {}) {
  const ctx = await b.newContext({
    viewport: wide ? { width: 1280, height: 800 } : { width: 390, height: 844 },
    isMobile: !wide,
    hasTouch: !wide
  });
  if (intro)
    await ctx.addInitScript(
      p => localStorage.getItem("psychoactive-guide") || localStorage.setItem("psychoactive-guide", p),
      JSON.stringify(PREF({ lang, rules: false, ...prefs }))
    );
  else await prepare(ctx, PREF({ lang, rules: false, ...prefs }));
  const page = await ctx.newPage();
  page.errs = [];
  page.lost = [];
  page.on("pageerror", e => page.errs.push(e.message));
  page.on("requestfailed", r => page.lost.push(r.url()));
  const d = {
    ctx,
    page,
    open: async (more = "") => {
      await page.goto(at + more);
      await page.waitForSelector(".app", { timeout: 8000 });
    },
    // The finished copies on the device: [name, number of files]
    copies: () =>
      page.evaluate(async () => {
        const all = [];
        for (const n of (await caches.keys()).filter(n => n.startsWith("guide "))) {
          const k = (await (await caches.open(n)).keys()).map(r => r.url);
          all.push([n.split(" ").pop(), k.filter(u => !/\?(whole|asked)$/.test(u)).length, k.some(u => u.endsWith("?whole"))]);
        }
        return all;
      }),
    saved: async (n = 1, ms = 15000) => {
      for (const t0 = Date.now(); Date.now() - t0 < ms; await wait(60)) if ((await d.copies()).some(c => +c[0] === n && c[2])) return true;
      return false;
    },
    version: () => page.evaluate(() => VERSION + " " + document.title.split(" v").pop()),
    note: () => page.evaluate(() => document.getElementById("fresh")?.innerText.replace(/\s+/g, " ") || ""),
    noted: () =>
      page.waitForSelector("#fresh button", { timeout: 15000, state: "attached" }).then(
        () => true,
        () => false
      ),
    err: () =>
      page.evaluate(() =>
        getComputedStyle(document.getElementById("err")).display === "none" ? "" : document.getElementById("err").textContent
      ),
    // Until everything asked for in the background has been answered
    calm: async () => {
      for (let n = -1; n !== net.asked.length; await wait(350)) n = net.asked.length;
    },
    close: () => ctx.close()
  };
  return d;
}
const groups = {
  // First visit, then no internet at all
  async without() {
    net.asked.length = 0;
    const d = await device();
    await d.open();
    ok(await d.saved(), "saved after the first visit");
    const list = kept(dir),
      [[, n]] = await d.copies();
    ok(n === list.length, "every file is in the copy", [n, list.length]);
    const have = await d.page.evaluate(async home => {
      const c = await caches.open((await caches.keys())[0]);
      return (await c.keys()).map(r => r.url.slice(home.length));
    }, SITE);
    ok(
      !list.some(f => f !== "index.html" && !have.includes(f)),
      "the files are those that check.mjs counts",
      list.filter(f => !have.includes(f))
    );
    await net.off();
    for (const [how, more] of [
      ["the address", ""],
      ["index.html", "index.html"],
      ["something after it", "?from=home"],
      ["#check", "#check"]
    ]) {
      d.page.lost.length = 0;
      await d.page.goto("about:blank");
      await d.open(more);
      await wait(1700);
      const e = await d.err();
      ok(more === "#check" ? /everything is complete/.test(e) : !e, "opens without internet: " + how, e);
      ok(
        !d.page.lost.filter(u => !/^http[^ ]*\/app\/(index\.html)?(\?|$)|sw\.js$/.test(u)).length,
        "no file is missing: " + how,
        d.page.lost
      );
    }
    ok(
      (await d.page.evaluate(() =>
        document.fonts.ready.then(
          () => document.fonts.check('16px "Atkinson Hyperlegible Next"') && [...document.fonts].some(f => f.status === "loaded")
        )
      )) === true,
      "the fonts are there"
    );
    ok(await d.page.evaluate(async () => (await fetch("icons/small-48.png")).ok), "the icon is there");
    await d.page.reload();
    await d.page.waitForSelector(".app");
    ok(true, "opens again after a reload");
    ok(!d.page.errs.length, "no errors", d.page.errs);
    await d.close();
    await net.on();
  },
  // The emergency part, for every substance, in both languages, without internet
  async emergency() {
    for (const lang of ["en", "pt"]) {
      const d = await device({ lang });
      await d.open();
      await d.saved();
      await net.off();
      await d.page.goto("about:blank");
      await d.open();
      const p = d.page;
      p.lost.length = 0;
      await p.evaluate(() => document.querySelector(".tab-emg").click());
      await p.waitForSelector(".sheet .emg-c");
      const r = await p.evaluate(async lang => {
        const bad = [],
          pick = document.querySelector(".sheet select"),
          set = v => {
            Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set.call(pick, v);
            pick.dispatchEvent(new Event("change", { bubbles: true }));
          },
          ids = [...pick.options].map(o => o.value);
        for (const id of ids) {
          set(id);
          await new Promise(f => setTimeout(f, 20));
          const x = id && byId(id),
            i = x ? EMERGENCY[x.emgKey || x.cat] : GENERAL,
            all = document.querySelector(".emg-c").textContent,
            place = countries(lang)[0];
          for (const t of [...i.actions[lang], ...i.signs[lang], ...RECOVERY[lang]])
            if (!all.includes(hereCall(t, place)) && !all.includes(t)) bad.push(id + ": " + t);
          const tel = [...document.querySelectorAll('.emg-c a[href^="tel:"]')].length;
          if (tel < 5) bad.push(id + ": " + tel + " numbers");
        }
        return { n: ids.length, bad };
      }, lang);
      ok(r.n === 51 && !r.bad.length, "steps, signs, position and numbers for each substance: " + lang, r);
      await p.evaluate(() => document.querySelector(".rhy-k").click());
      await wait(1300);
      ok(
        (await p.locator(".rhy-l").count()) === 1 && (await p.locator(".rhy-d").textContent()) !== "",
        "the rhythm for chest compressions runs: " + lang
      );
      ok(!p.lost.length && !p.errs.length, "nothing had to be fetched: " + lang, [p.lost, p.errs]);
      await d.close();
      await net.on();
    }
  },
  // Every tab and every substance without internet
  async pages() {
    const d = await device({ wide: true });
    await d.open();
    await d.saved();
    await net.off();
    await d.page.goto("about:blank");
    await d.open();
    const p = d.page;
    p.lost.length = 0;
    const bad = await p.evaluate(async () => {
      const bad = [],
        w = ms => new Promise(f => setTimeout(f, ms));
      for (const s of SUBSTANCES) {
        document.querySelector(`.item[data-id="${s.id}"]`).click();
        await w(60);
        if (document.querySelectorAll(".sec").length < 7 || document.querySelector(".broken")) bad.push(s.id);
      }
      return bad;
    });
    ok(!bad.length, "every substance opens", bad);
    const boxes = await p.evaluate(async () => {
      const bad = [],
        w = ms => new Promise(f => setTimeout(f, ms));
      for (const l of document.querySelectorAll('link[rel="answers"]')) {
        const id = /([^/]+)\.js$/.exec(l.href)[1];
        document.querySelector(`.item[data-id="${id}"]`).click();
        await w(300);
        document.querySelector(".ask-go").click();
        for (let i = 0; i < 20 && !document.querySelector(".ask-q"); i++) await w(100);
        if (!document.querySelector(".ask-q")) bad.push(id);
        document.querySelector(".sheet .sq").click();
        await w(400);
      }
      return bad;
    });
    ok(!boxes.length, "every question box has its answers", boxes);
    for (const i of [1, 2, 3, 0]) {
      await p.evaluate(i => document.querySelectorAll(".tabs .tab,.top .tab,[role=tablist] [role=tab],.modes button")[i]?.click(), i);
      await wait(500);
      ok(!(await p.locator(".broken").count()), "tab " + (i + 1));
    }
    ok(!p.lost.length && !p.errs.length, "nothing had to be fetched", [p.lost, p.errs]);
    await d.close();
    await net.on();
  },
  // A new version reaches the reader without clearing anything
  async update() {
    const next = version("91.0", d => {
      fs.writeFileSync(d + "/css/extra.css", "body{--extra:url(../pics/dot.png)}");
      fs.mkdirSync(d + "/pics");
      fs.copyFileSync(d + "/icons/small-48.png", d + "/pics/dot.png");
      fs.rmSync(d + "/js/check.js");
      fs.writeFileSync(d + "/js/check2.js", fs.readFileSync(dir + "/js/check.js"));
      const h = fs.readFileSync(d + "/index.html", "utf8");
      fs.writeFileSync(
        d + "/index.html",
        h
          .replace("js/check.js", "js/check2.js")
          .replace('<link rel="stylesheet" href="css/intro.css">', '$&\n  <link rel="stylesheet" href="css/extra.css">')
      );
    });
    for (const [lang, want] of [
      ["en", "Version 91.0 of the guide is ready. Later Update"],
      ["pt", "A versão 91.0 do guia está pronta. Depois Atualizar"]
    ]) {
      net.publish(dir);
      const d = await device({ lang });
      await d.open();
      await d.saved();
      await d.calm();
      net.asked.length = 0;
      await d.open("?again");
      await d.calm();
      ok(net.asked.filter(f => f !== "sw.js").join() === "index.html", "nothing new: one question to the server", net.asked);
      ok(!(await d.note()), "and no message");
      net.publish(next);
      await d.open("?new");
      ok((await d.version()) === `${NOW} ${NOW}`, "opens at once, still as before: " + lang, await d.version());
      ok(await d.noted(), "says that a new version is ready: " + lang);
      ok((await d.note()) === want, "in the reader's language", await d.note());
      const box = await d.page.evaluate(() => {
        const r = document.getElementById("fresh").getBoundingClientRect(),
          t = document.querySelector(".tabs").getBoundingClientRect();
        return { in: r.left >= 0 && r.right <= innerWidth && r.bottom <= t.top, over: document.documentElement.scrollWidth > innerWidth };
      });
      ok(box.in && !box.over, "the message is whole, above the bar at the bottom", box);
      if (lang === "en") {
        await d.page.click("#fresh button:last-child");
        await d.page.waitForFunction(() => typeof VERSION !== "undefined" && VERSION === "91.0", null, { timeout: 8000 }).catch(() => {});
        ok((await d.version()) === "91.0 91.0", "Update shows it", await d.version());
      } else {
        await d.page.click("#fresh button:first-of-type");
        ok(!(await d.note()), "Later puts the message away");
        await d.open("?next");
        ok((await d.version()) === "91.0 91.0", "the next opening shows it anyway", await d.version());
      }
      await d.calm();
      ok(!(await d.note()), "no message about the version on screen");
      const c = await d.copies();
      ok(c.length === 1 && c[0][0] === "2" && c[0][1] === kept(next).length, "one copy, the new one, with renamed and added files", c);
      await net.off();
      await d.page.goto("about:blank");
      await d.open();
      ok((await d.version()) === "91.0 91.0" && !d.page.errs.length, "and it works without internet", d.page.errs);
      await d.close();
      await net.on();
    }
  },
  // While the opening covers the page, the new version simply takes over
  async opening() {
    net.publish(dir);
    const d = await device({ intro: true });
    await d.open();
    await d.saved();
    await d.calm();
    net.publish(version("92.0"));
    await d.page.goto("about:blank");
    await d.page.goto(SITE);
    await d.page
      .waitForFunction(() => typeof VERSION !== "undefined" && VERSION === "92.0" && document.querySelector(".app"), null, {
        timeout: 12000
      })
      .catch(() => {});
    ok((await d.version()) === "92.0 92.0", "taken over during the opening", await d.version());
    await d.calm();
    ok(!(await d.note()) && !(await d.page.locator("#opening").count()), "no message, no second opening");
    // but not once the reader has touched something
    net.publish(version("93.0"));
    let go;
    const held = new Promise(f => (go = f));
    net.trouble = async rel => {
      if (rel === "js/text.js") await held;
    };
    await d.page.goto("about:blank");
    await d.page.goto(SITE);
    await d.page.waitForSelector(".op-sos");
    await d.page.click(".op-sos");
    await d.page.waitForSelector(".sheet .emg-c");
    await wait(500);
    go();
    ok(await d.noted(), "after a tap it asks instead");
    ok((await d.version()) === "92.0 92.0" && (await d.page.locator(".sheet .emg-c").count()) === 1, "and leaves the emergency steps open");
    const seen = () => d.page.evaluate(() => document.getElementById("fresh").checkVisibility());
    ok(!(await seen()), "the message does not cover them");
    await d.page.keyboard.press("Escape");
    await wait(600);
    ok(await seen(), "it shows once the panel is closed");
    net.trouble = null;
    await d.close();
  },
  // What goes wrong on the way must not cost the reader the copy that works
  async trouble() {
    net.publish(dir);
    const d = await device();
    await d.open();
    await d.saved();
    await d.calm();
    for (const [what, trouble, v] of [
      ["one file fails", rel => rel === "js/risk.js" && 503, "94.0"],
      ["one file is not there", rel => rel === "css/wide.css" && 404, "94.1"],
      ["one file breaks off", rel => rel === "js/drawings.js" && "cut", "94.2"],
      ["the connection dies half-way", rel => /^js\/ui\//.test(rel) && "hang", "94.3"]
    ]) {
      net.publish(version(v));
      net.trouble = trouble;
      await d.open("?" + v);
      await d.calm();
      ok(!(await d.note()) && (await d.version()) === `${NOW} ${NOW}`, what + ": no new version is announced");
      const c = (await d.copies()).filter(x => x[2]);
      ok(c.length === 1 && c[0][0] === "1" && c[0][1] === kept(dir).length, what + ": the old copy is whole", c);
      net.trouble = null;
      if (what.startsWith("the connection")) {
        await net.off(); // ends the waiting requests
        await net.on();
        await wait(300);
      }
    }
    // published while the copy was being made
    net.publish(version("95.0"));
    net.trouble = rel => {
      if (rel === "js/start.js" || rel === "js/ui/start.js") {
        net.trouble = null;
        net.publish(version("95.1"));
      }
    };
    await d.open("?mid");
    await d.calm();
    ok(!(await d.note()) && (await d.copies()).length === 1, "published in the middle: a mixture is not kept", await d.copies());
    await d.open("?mid2");
    ok((await d.noted()) && /95\.1/.test(await d.note()), "the next time it is fetched whole", await d.note());
    await d.open("?mid3");
    ok((await d.version()) === "95.1 95.1", "and shown", await d.version());
    await d.calm();

    // A filter answers with a page of its own, for everything or only for some files
    const wall = { head: { "content-type": "text/html" }, body: "<!DOCTYPE html><title>Blocked</title>This page is blocked." };
    for (const [what, which] of [
      ["everything", () => true],
      ["one substance", rel => rel === "data/substances/heroin.js"]
    ]) {
      net.publish(version("95.2"));
      net.trouble = rel => which(rel) && wall;
      await d.open("?wall");
      await d.calm();
      ok(!(await d.note()), "a filter that blocks " + what + ": nothing is announced", await d.note());
      await d.open("?wall2");
      ok((await d.version()) === "95.1 95.1", "a filter that blocks " + what + ": the guide still opens", await d.version());
      await d.calm();
    }
    // GitHub's network still has one old file, a moment after the publication
    const stale = {
      head: { "content-type": "application/javascript", "last-modified": new Date(net.time - 7200000).toUTCString() },
      body: fs.readFileSync(dir + "/data/emergency.js")
    };
    net.trouble = rel => rel === "data/emergency.js" && stale;
    await d.open("?stale");
    await d.calm();
    ok(!(await d.note()), "one file is still the old one: a mixture is not kept", await d.note());
    net.time -= 3600000; // an hour later different times mean nothing: they must not stop an update for good
    stale.head["last-modified"] = new Date(net.time - 7200000).toUTCString();
    await d.open("?stale2");
    ok(await d.noted(), "but only shortly after a publication");
    net.trouble = null;
    await d.open("?stale3");
    await d.calm();

    // a version that does not even open, then its repair
    net.publish(version("96.0", x => fs.appendFileSync(x + "/js/ui/app.js", "\nconst = 5;\n")));
    await d.open("?bad");
    await d.noted();
    await d.page.goto(SITE + "?bad2");
    await wait(3200);
    ok(/did not open/.test(await d.err()), "a broken version says so", await d.err());
    net.publish(version("96.1"));
    await d.page.goto(SITE + "?bad3");
    await d.saved(
      +(await d.copies())
        .map(c => c[0])
        .sort()
        .pop() + 1,
      4000
    );
    await d.calm();
    await d.open("?good");
    ok((await d.version()) === "96.1 96.1", "and its repair arrives by itself", await d.version());
    await d.close();
  },
  // Files that changed although nobody raised the version
  async forgotten() {
    net.publish(dir);
    const d = await device();
    await d.open();
    await d.saved();
    await d.calm();
    const quiet = path.dirname(copyOf(dir, "quiet", x => fs.appendFileSync(x + "/data/emergency.js", "\nvar CORRECTED = 1;\n")));
    net.publish(quiet);
    await d.open("?1");
    ok(await d.noted(), "a changed file is found by the new mark of index.html");
    ok((await d.note()).startsWith("A new version of the guide is ready."), "the message names no version", await d.note());
    await d.open("?2");
    ok(await d.page.evaluate(() => window.CORRECTED === 1), "and it arrives");
    await d.calm();
    // published again with the same content: everything is compared, nothing is announced
    net.publish();
    net.asked.length = 0;
    await d.open("?3");
    await d.calm();
    ok(net.asked.length > 80 && !(await d.note()), "the same content again: no message", [net.asked.length, await d.note()]);
    net.asked.length = 0;
    await d.open("?4");
    await d.calm();
    ok(net.asked.filter(f => f !== "sw.js").length === 1, "and afterwards one question is enough again", net.asked);
    // a server without marks: found after a day
    net.marks = false;
    await d.open("?5");
    await d.calm();
    net.publish(dir);
    await d.open("?6");
    await d.calm();
    const before = await d.note();
    await d.page.evaluate(async () => {
      const box = await caches.open((await caches.keys())[0]),
        last = (await box.keys()).find(r => r.url.endsWith("?asked"));
      await box.put(
        last,
        new Response(JSON.stringify({ at: Date.now() - 864e5 - 1000, mark: (await (await box.match(last)).json()).mark }))
      );
    });
    const cdp = await d.ctx.newCDPSession(d.page);
    await cdp.send("ServiceWorker.enable");
    await cdp.send("ServiceWorker.stopAllWorkers"); // it forgets what it knew
    await d.open("?7");
    ok(!before && (await d.noted()), "without marks it is found after a day at the latest", before);
    net.marks = true;
    await d.close();
  },
  // A poor connection: the guide opens from the device and does not wait for an answer
  async slow() {
    net.publish(dir);
    const d = await device();
    await d.open();
    await d.saved();
    await d.calm();
    net.trouble = () => "hang";
    await d.page.goto("about:blank");
    const t0 = Date.now();
    await d.open();
    ok(Date.now() - t0 < 2500, "opens although the server never answers", Date.now() - t0);
    net.trouble = null;
    await net.off();
    await net.on();
    await d.close();
    // the first visit breaks off: nothing half is kept, and the next visit makes up for it
    const n = await device();
    net.trouble = (rel, a) => rel === "js/risk.js" && net.asked.filter(f => f === "js/risk.js").length > 1 && 503;
    net.asked.length = 0;
    await n.open();
    await n.calm();
    ok(!(await n.copies()).length, "a first copy that failed leaves nothing behind", await n.copies());
    const state = () => n.page.evaluate(() => OFFLINE.state);
    ok((await state()) === "failed", "and Settings can say so", await state());
    net.trouble = rel => rel === "sw.js" && 503;
    await n.open("?nosw");
    await n.calm();
    ok((await state()) === "failed", "sw.js not reached: Settings does not blame the browser", await state());
    net.trouble = null;
    await n.open("?again");
    ok(await n.saved(), "the next visit saves it");
    await n.calm();
    ok((await state()) === "ready", "and Settings says so", await state());
    // Another site at this address clears the storage while the worker is awake
    await n.page.evaluate(async () => Promise.all((await caches.keys()).map(k => caches.delete(k))));
    await n.page.evaluate(() => OFFLINE.look());
    await wait(100);
    ok((await state()) === "failed", "storage cleared: Settings does not promise a copy", await state());
    await n.open("?cleared");
    ok(await n.saved(), "and it is made again");
    await n.calm();
    // No room for a new version
    const cdp = await n.ctx.newCDPSession(n.page),
      room = quotaSize => cdp.send("Storage.overrideQuotaForOrigin", { origin: new URL(SITE).origin, ...(quotaSize ? { quotaSize } : {}) });
    net.publish(version("90.0"));
    await room(1600000);
    await n.open("?full");
    ok(
      (await n.noted()) && /no room to save it. Free some space and open the guide again. Close$/.test(await n.note()),
      "no room for a new version: the reader is told",
      await n.note()
    );
    ok((await n.copies()).filter(c => c[2]).length === 1 && (await n.version()) === `${NOW} ${NOW}`, "and keeps the one that works");
    await room();
    await n.open("?room");
    ok((await n.noted()) && /90\.0/.test(await n.note()), "with room again it arrives", await n.note());
    await n.close();
  },
  // Coming back to an app that stayed open
  async back() {
    net.publish(dir);
    const d = await device();
    await d.open();
    await d.saved();
    await d.calm();
    net.publish(version("97.0"));
    net.asked.length = 0;
    const look = () => d.page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await look();
    await d.calm();
    ok(!net.asked.length, "looked at again after a moment: no question", net.asked);
    await d.page.evaluate(() => {
      const real = Date.now;
      Date.now = () => real() + 3700000;
    });
    await look();
    ok(await d.noted(), "after an hour it asks and finds the new version");
    await d.page.click("#fresh button:first-of-type");
    net.publish(version("97.1"));
    await d.page.evaluate(() => dispatchEvent(new Event("online")));
    ok((await d.noted()) && /97\.1/.test(await d.note()), "internet is back: it asks at once", await d.note());
    await d.close();
  },
  // Only at the public address, and only its own things
  async place() {
    net.publish(dir);
    const e = await device({ at: SITE.replace("guide.github.io", "elsewhere.test") });
    await e.open();
    await e.calm();
    const seen = d =>
      d.page.evaluate(async () =>
        [
          (await navigator.serviceWorker.getRegistrations()).length,
          (await caches.keys()).length,
          OFFLINE.state,
          document.querySelectorAll('link[rel="manifest"]').length
        ].join()
      );
    ok((await seen(e)) === "0,0,,0", "nothing is installed at another address", await seen(e));
    await e.close();
    const d = await device();
    await d.page.goto(SITE + "NOTES.md");
    await d.page.evaluate(async () => {
      await (await caches.open("someone else's")).put("/x", new Response("x"));
      await (await caches.open("guide http://guide.github.io/other/ 7")).put("/x", new Response("x"));
      document.documentElement.innerHTML = '<iframe src="index.html" style="width:390px;height:700px"></iframe>';
    });
    await wait(2500);
    ok(
      (await d.page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)) === 0,
      "nothing is installed from inside another page"
    );
    await d.open();
    await d.saved();
    net.publish(version("98.0"));
    await d.open("?1");
    await d.noted();
    await d.open("?2");
    await d.calm();
    const names = await d.page.evaluate(() => caches.keys());
    ok(
      names.includes("someone else's") && names.includes("guide http://guide.github.io/other/ 7") && names.length === 3,
      "what other sites at this address saved stays",
      names
    );
    await d.page.goto(SITE + "README.md");
    ok(/Psychoactive/.test(await d.page.textContent("body")), "other pages of the address still come from the server");
    const gone = await d.page.goto(SITE + "nothing-here");
    ok(gone.status() === 404, "and so does 'not found'", gone.status());
    await d.close();
    // stored settings are untouched by all this, and nothing about what was opened is kept
    const s = await device({ theme: "light" });
    await s.open();
    await s.saved();
    const left = await s.page.evaluate(() => Object.keys(localStorage).join() + " " + Object.keys(sessionStorage).join());
    ok(left.trim() === "psychoactive-guide", "nothing else is stored", left);
    await s.close();
  },
  // Can it be installed, with which name and picture?
  async install() {
    for (const [lang, name, small] of [
      ["en", "Psychoactive Substance Guide", "Substances"],
      ["pt", "Guia de Substâncias Psicoativas", "Substâncias"]
    ]) {
      net.publish(dir);
      const d = await device({ lang });
      await d.open();
      await d.saved();
      const cdp = await d.ctx.newCDPSession(d.page),
        m = await cdp.send("Page.getAppManifest"),
        i = await cdp.send("Page.getInstallabilityErrors");
      const j = JSON.parse(m.data);
      ok(j.name === name && j.short_name === small && !m.errors.length, "name on the home screen: " + lang, [
        j.name,
        j.short_name,
        m.errors
      ]);
      ok(
        !i.installabilityErrors.filter(x => x.errorId !== "in-incognito").length,
        "the browser finds nothing against installing it: " + lang,
        i.installabilityErrors
      );
      ok(
        (await d.page.evaluate(() => document.querySelector('meta[name="apple-mobile-web-app-title"]').content)) === small,
        "and the iPhone gets the same name: " + lang
      );
      const start = new URL(j.start_url, m.url).href;
      ok(start === SITE && new URL(j.scope, m.url).href === SITE, "it starts at the guide", start);
      // The row in Settings
      const row = () =>
        d.page.evaluate(
          t => [...document.querySelectorAll(".sheet .set")].find(e => e.querySelector(".set-l").textContent === t)?.innerText,
          lang === "pt" ? "Sem internet" : "Without internet"
        );
      await d.page.evaluate(() =>
        [...document.querySelectorAll("button")].find(b => /^(Settings|Ajustes):/.test(b.getAttribute("aria-label") || "")).click()
      );
      await d.page.waitForSelector(".sheet-set");
      ok(/Saved on this device|Salvo neste aparelho/.test(await row()), "Settings says that it is saved: " + lang, await row());
      ok(/menu/.test(await row()), "and where to install it", await row());
      await d.page.evaluate(() => {
        const e = new Event("beforeinstallprompt", { cancelable: true });
        e.prompt = () => (window.ASKED = true);
        e.userChoice = Promise.resolve({ outcome: "accepted" });
        dispatchEvent(e);
        window.HELD = e.defaultPrevented;
      });
      const key = d.page.locator(".sheet .set .btn-t", { hasText: /^(Install app|Instalar app)$/ });
      await key.click();
      await wait(200);
      ok(await d.page.evaluate(() => window.ASKED && window.HELD), "the button asks the browser to install: " + lang);
      ok(!(await key.count()), "and goes away once used");
      await d.close();
    }
  },
  // A newer sw.js, and the way to end it all
  async worker() {
    net.publish(dir);
    const d = await device();
    await d.open();
    await d.saved();
    await d.calm();
    net.publish(path.dirname(copyOf(dir, "sw", x => fs.appendFileSync(x + "/sw.js", "\nself.NEWER = 1;\n"))));
    net.trouble = rel => rel !== "sw.js" && rel !== "index.html" && 503; // the copy that is there must do
    await d.open("?1");
    await d.calm();
    await net.off();
    await d.page.goto("about:blank");
    await d.open();
    ok((await d.version()) === `${NOW} ${NOW}`, "a newer sw.js keeps the copy");
    net.trouble = null;
    await net.on();
    // sw.js and the guide change together, and the files come slowly: the newer sw.js takes over while the older one is still fetching
    net.publish(version("89.0", x => fs.appendFileSync(x + "/sw.js", "\nself.NEWER = 2;\n")));
    net.trouble = rel => (rel === "sw.js" ? null : wait(120));
    await d.open("?both");
    await d.noted();
    await d.calm();
    await d.open("?both2");
    ok((await d.version()) === "89.0 89.0", "a newer sw.js uses the copy the older one finished", await d.version());
    await d.calm();
    net.trouble = null;
    const notes = fs.readFileSync(path.join(ROOT, "notes/offline.md"), "utf8"),
      last = /```js\n([^`]*unregister[^`]*)```/.exec(notes);
    if (ok(!!last, "notes/offline.md says how to end it")) {
      net.publish(
        path.dirname(
          copyOf(dir, "end", x => {
            fs.writeFileSync(x + "/sw.js", last[1]);
            fs.rmSync(x + "/js/ui/offline.js");
            const h = x + "/index.html";
            fs.writeFileSync(h, fs.readFileSync(h, "utf8").replace('  <script defer src="js/ui/offline.js"></script>\n', ""));
          })
        )
      );
      const rest = () =>
        d.page.evaluate(async () => [(await navigator.serviceWorker.getRegistrations()).length, (await caches.keys()).length].join());
      await d.open("?2");
      for (let i = 0; i < 80 && (await rest()) !== "0,0"; i++) await wait(100); // the browser looks for a newer sw.js when it has time
      await d.open("?3");
      await d.calm();
      const left = await rest();
      ok(!d.page.errs.length, "the page works without it", d.page.errs);
      ok(left === "0,0", "the sw.js from notes/offline.md removes everything", left);
    }
    await d.close();
  }
};
for (const [name, run] of Object.entries(groups)) {
  if (only && !only.includes(name)) continue;
  const t0 = Date.now();
  try {
    await run();
  } catch (e) {
    ok(false, name + " stopped: " + (e.stack || e).toString().split("\n").slice(0, 4).join(" "));
    net.trouble = null;
    net.marks = true;
    await net.on().catch(() => {});
  }
  if (only || process.env.TIMES) console.log(name.padEnd(10), ((Date.now() - t0) / 1000).toFixed(1) + " s");
}
await b.close();
await net.off();
end();
