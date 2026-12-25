// How the guide behaves on a phone (real touch events) and on a wide screen.   node tools/behave.mjs [page] [group,group]
import { launch, phone, PREF, target, counter } from "./lib.mjs";
const file = target(process.argv[2]),
  only = (process.argv[3] || "").split(",").filter(Boolean);
const b = await launch();
const { ok, end } = counter();
const group = async (name, o, fn) => {
  if (only.length && !only.includes(name)) return;
  const t0 = Date.now();
  const { ctx, page } = await phone(b, Object.assign({ file, prefs: PREF(Object.assign({ rules: false }, o.prefs || {})) }, o));
  const cdp = await ctx.newCDPSession(page);
  await page.waitForTimeout(900);
  const T = {
    page,
    cdp,
    w: ms => page.waitForTimeout(ms),
    ev: (f, a) => page.evaluate(f, a),
    click: async (s, n = 0) => {
      await page.locator(s).nth(n).click({ timeout: 5000 });
      await page.waitForTimeout(650);
    },
    drag: async (x0, y0, x1, y1, { steps = 10, ms = 14, hold = 0, noend } = {}) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
      for (let i = 1; i <= steps; i++) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: x0 + ((x1 - x0) * i) / steps, y: y0 + ((y1 - y0) * i) / steps }]
        });
        await page.waitForTimeout(ms);
      }
      if (hold) await page.waitForTimeout(hold);
      if (!noend) await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    },
    name: () => page.evaluate(() => document.querySelector(".hero-name")?.textContent),
    active: () => page.evaluate(() => document.querySelector(".nav-b[aria-current]")?.textContent)
  };
  try {
    await fn(T);
  } catch (e) {
    ok(false, name + " stopped", e.message.split("\n")[0]);
  }
  ok(page.errs.length === 0, name + ": console clean", page.errs);
  await ctx.close();
  console.log(name.padEnd(14), ((Date.now() - t0) / 1000).toFixed(1) + "s");
};

await group("lock", {}, async T => {
  const n0 = await T.name();
  let peak = 0;
  const probe = async () => {
    const v = await T.ev(
      () =>
        Math.abs(scrollX) +
        Math.abs(visualViewport.offsetLeft) +
        Math.abs(document.querySelector(".app").getBoundingClientRect().left) +
        Math.abs(document.querySelector(".flow").getBoundingClientRect().left)
    );
    peak = Math.max(peak, v);
  };
  for (const [y] of [[330], [420], [600], [700]])
    for (const d of [
      [350, 60],
      [60, 350]
    ]) {
      await T.drag(d[0], y, d[1], y, { steps: 8, noend: true });
      await probe();
      await T.cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await T.w(120);
      await probe();
    }
  await T.ev(() => window.scrollTo(0, 1400));
  await T.w(300);
  await T.drag(350, 400, 60, 380, { steps: 8 });
  await probe();
  await T.w(300);
  ok(peak === 0, "sideways drags move nothing", peak);
  ok((await T.name()) === n0, "sideways drag does not change the substance", await T.name());
  for (let i = 1; i < 4; i++) {
    await T.ev(() => window.scrollTo(0, 0));
    await T.click(".tabs .tab", i);
    await T.drag(350, 500, 60, 500, { steps: 8 });
    await probe();
  }
  ok(peak === 0, "other modes stay locked", peak);
});

await group("tabs", {}, async T => {
  for (const lang of ["en", "pt"])
    for (let i = 0; i < 8; i++) {
      await T.ev(i => document.querySelectorAll(".nav-b")[i].click(), i);
      await T.w(1500);
      const r = await T.ev(i => {
        const id = ["look", "fx", "risk", "mix", "time", "pharma", "met", "src"][i],
          h = document.querySelector("#sec-" + id + " .h2").getBoundingClientRect(),
          nav = document.querySelector(".nav-w").getBoundingClientRect(),
          max = document.scrollingElement.scrollHeight - innerHeight;
        return {
          top: Math.round(h.top - nav.bottom),
          end: scrollY >= max - 4,
          on: document.querySelector(".nav-b[aria-current]") === document.querySelectorAll(".nav-b")[i],
          vis: h.top >= nav.bottom - 1 && h.bottom < innerHeight - 60
        };
      }, i);
      ok(r.on, "tab " + i + " stays marked", r);
      ok(r.vis, "heading " + i + " in view", r);
      if (!r.end) ok(r.top >= 4 && r.top < 60, "heading " + i + " just under the tabs", r);
      if (i === 7 && lang === "en") {
        await T.ev(() => window.scrollTo(0, 0));
        await T.w(400);
        await T.click(".tool-lang");
        await T.w(500);
      }
    }
});

await group("tuck", {}, async T => {
  const st = () =>
    T.ev(() => {
      const c = document.querySelector(".app").className.match(/tuck-(\d)/);
      return c ? +c[1] : 0;
    });
  ok((await st()) === 0, "bars shown at top");
  await T.drag(200, 650, 200, 300, { steps: 14 });
  await T.w(700);
  ok((await st()) === 2, "reading down leaves only the tabs", await st());
  await T.drag(200, 300, 200, 480, { steps: 12 });
  await T.w(700);
  ok((await st()) === 1, "scrolling up brings the picker back", await st());
  const pk = await T.ev(() => {
    const r = document.querySelector(".pick").getBoundingClientRect();
    return [Math.round(r.top), Math.round(r.bottom)];
  });
  ok(pk[0] >= 0 && pk[1] < 70, "picker fully visible", pk);
  await T.ev(() => window.scrollTo(0, 0));
  await T.w(700);
  ok((await st()) === 0, "all bars at the top", await st());
  const t = await T.ev(() => {
    const r = document.querySelector(".tabs").getBoundingClientRect();
    return [Math.round(r.bottom), innerHeight];
  });
  ok(t[0] === t[1], "tab bar rests on the bottom edge", t);
});

await group("step", {}, async T => {
  const list = await T.ev(() => {
    document.querySelector(".pick").click();
    return new Promise(r =>
      setTimeout(() => r([...document.querySelectorAll(".sheet .item")].map(x => x.querySelector(".item-n").firstChild.textContent)), 600)
    );
  });
  await T.click(".sheet-a .sq");
  await T.w(300);
  const n0 = await T.name(),
    i0 = list.indexOf(n0);
  await T.click(".sq-step", 1);
  await T.w(300);
  ok((await T.name()) === list[i0 + 1], "next", [await T.name(), list[i0 + 1]]);
  await T.ev(() => {
    const x = document.querySelectorAll(".sq-step")[1];
    x.click();
    x.click();
    x.click();
  });
  await T.w(1200);
  ok((await T.name()) === list[i0 + 4], "three quick taps move three", [await T.name(), list[i0 + 4]]);
  await T.ev(() => document.querySelectorAll(".nav-b")[4].click());
  await T.w(1400);
  const a0 = await T.active();
  await T.ev(() => document.querySelectorAll(".sq-step")[1].click());
  await T.w(1200);
  ok((await T.active()) === a0, "arrows keep the section", [a0, await T.active()]);
  const y = await T.ev(() => Math.round(document.querySelector("#sec-time .h2").getBoundingClientRect().top));
  ok(y > 30 && y < 140, "section still at the top", y);
});

await group("sheet", {}, async T => {
  const open = () => T.ev(() => !!document.querySelector(".sheet"));
  await T.click(".pick");
  ok(await open(), "finder opens");
  await T.drag(200, 110, 200, 520, { steps: 12 });
  await T.w(500);
  ok(!(await open()), "pulling the header down closes it");
  await T.click(".pick");
  await T.drag(200, 110, 200, 150, { steps: 8, ms: 40, hold: 200 });
  await T.w(600);
  ok(await open(), "a short pull springs back");
  const tr = await T.ev(() => getComputedStyle(document.querySelector(".sheet")).transform);
  ok(tr === "none" || tr === "matrix(1, 0, 0, 1, 0, 0)", "back in place", tr);
  await T.ev(() => {
    const l = document.querySelector(".sheet .list");
    l.scrollTop = 0;
  });
  await T.w(100);
  await T.drag(200, 500, 200, 800, { steps: 12 });
  await T.w(600);
  ok(!(await open()), "pulling the list down at its top closes it");
  await T.click(".pick");
  await T.ev(() => {
    document.querySelector(".sheet .list").scrollTop = 600;
  });
  await T.w(100);
  await T.drag(200, 450, 200, 600, { steps: 10 });
  await T.w(500);
  ok(await open(), "pulling a scrolled list only scrolls it");
  const sc = await T.ev(() => document.querySelector(".sheet .list").scrollTop);
  ok(sc < 600 && sc > 200, "list scrolled", sc);
  const y0 = await T.ev(() => scrollY);
  await T.drag(200, 60, 200, 20, { steps: 5 });
  await T.w(200);
  ok((await T.ev(() => scrollY)) === y0, "page behind does not scroll");
  await T.ev(() => document.querySelector(".veil").click());
  await T.w(60);
  await T.ev(() => document.querySelector(".tool-set").click());
  await T.w(700);
  ok(
    await T.ev(() => document.querySelectorAll(".sheet").length === 1 && !!document.querySelector(".sheet-set")),
    "reopening another panel at once works"
  );
  await T.w(400);
  ok(await T.ev(() => !!document.querySelector(".sheet-set")), "and it stays open");
  await T.page.keyboard.press("Escape");
  await T.w(500);
  ok(!(await open()), "Escape closes");
  ok(await T.ev(() => !document.documentElement.classList.contains("is-locked")), "page unlocked");
});

await group("find", {}, async T => {
  await T.click(".pick");
  const first = async q => {
    await T.page.fill(".sheet input", q);
    await T.w(250);
    return T.ev(() => [...document.querySelectorAll(".sheet .item")].slice(0, 3).map(x => x.dataset.id));
  };
  ok((await first("cocaina"))[0] === "cocaine", "cocaina", await first("cocaina"));
  ok((await first("lanca"))[0] === "lanca", "lanca");
  ok((await first("COC"))[0] === "cocaine", "COC ranks the name first");
  ok((await first("mushroom")).length > 0, "mushroom");
  ok((await first("  lsd "))[0] === "lsd", "spaces");
  ok((await first("rivotril"))[0] === "clonazepam", "brand name", await first("rivotril"));
  ok((await first("opioide")).length > 0, "Portuguese class in English mode");
  ok((await first("zzzz")).length === 0, "nothing found");
  await T.click(".none .btn-t");
  ok(
    (await T.ev(() => document.querySelectorAll(".sheet .item").length)) === (await T.ev(() => SUBSTANCES.length)),
    "clear brings all back"
  );
  await T.page.fill(".sheet input", "ket");
  await T.w(200);
  await T.page.keyboard.press("Enter");
  await T.w(900);
  ok((await T.name()) === "Ketamine", "Enter opens the first hit", await T.name());
  ok((await T.ev(() => document.querySelector(".hero-name").getBoundingClientRect().top)) < 330, "its name is in view");
});

await group("saved", {}, async T => {
  await T.click(".act-save");
  ok(await T.ev(() => document.querySelector(".act-save").hasAttribute("data-on")), "saved");
  ok((await T.ev(() => JSON.parse(localStorage["psychoactive-guide"]).saved.join())) === (await T.ev(() => SUBSTANCES[0].id)), "kept");
  await T.click(".sq-step", 1);
  await T.click(".pick");
  ok(await T.ev(() => [...document.querySelectorAll(".cat")].some(c => /Saved/.test(c.textContent))), "saved filter");
  ok((await T.ev(() => document.querySelectorAll(".late button").length)) === 1, "recent list");
  await T.ev(() => [...document.querySelectorAll(".cat")].find(c => /Saved/.test(c.textContent)).click());
  await T.w(300);
  ok((await T.ev(() => document.querySelectorAll(".sheet .item").length)) === 1, "filter shows one");
  await T.click(".sheet .item");
  await T.w(500);
  ok((await T.name()) === (await T.ev(() => SUBSTANCES[0].name.en)), "opens it");
  await T.click(".act-save");
  await T.w(200);
  await T.click(".toast button");
  ok(await T.ev(() => document.querySelector(".act-save").hasAttribute("data-on")), "undo");
  const keys = await T.ev(() => Object.keys(JSON.parse(localStorage["psychoactive-guide"])).join());
  ok(!/recent|sel/.test(keys), "opened substances are not stored", keys);
});

await group("back", {}, async T => {
  const st = () =>
    T.ev(() => ({
      sheet: !!document.querySelector(".sheet:not(.is-out)"),
      mode: document.querySelector(".tab[aria-current]").textContent,
      len: history.length,
      url: location.href
    }));
  const u0 = (await st()).url;
  await T.click(".tabs .tab", 1);
  await T.click(".who");
  ok((await st()).sheet, "chooser open");
  await T.page.goBack().catch(() => {});
  await T.w(700);
  let s = await st();
  ok(!s.sheet && s.mode === "Compare", "Back closes the panel first", s);
  await T.page.goBack().catch(() => {});
  await T.w(900);
  s = await st();
  ok(s.mode === "Explore", "then returns to Explore", s);
  ok(s.url === u0, "address never changes", s.url);
});

await group("compare", {}, async T => {
  await T.click(".sq-step", 1);
  await T.w(300);
  const n = await T.name();
  await T.click(".act-compare");
  await T.w(900);
  ok(
    (await T.ev(() => document.querySelector(".sheet .h3").textContent)) === `Compare ${n} with`,
    "asks what to compare with",
    await T.ev(() => document.querySelector(".sheet .h3")?.textContent)
  );
  await T.ev(() => document.querySelector('.sheet .item[data-id="lsd"]').click());
  await T.w(800);
  const w = () => T.ev(() => [...document.querySelectorAll(".who strong")].map(x => x.textContent));
  ok((await w()).join() === n + ",LSD", "both sides set", await w());
  await T.click(".swap-b");
  ok((await w()).join() === "LSD," + n, "swap", await w());
  await T.click(".who", 0);
  await T.ev(n => [...document.querySelectorAll(".sheet .item")].find(x => x.textContent.startsWith(n)).click(), n);
  await T.w(700);
  ok(new Set(await w()).size === 2, "never the same on both sides", await w());
  await T.ev(() => window.scrollTo(0, 1500));
  await T.w(400);
  const s = await T.ev(() => {
    const r = document.querySelector(".cmp-bar .seg").getBoundingClientRect();
    return [Math.round(r.top), document.querySelector(".cmp-bar").className];
  });
  ok(s[0] >= 0 && s[0] < 20 && /stuck/.test(s[1]), "dose control stays in reach", s);
});

await group("mix", {}, async T => {
  await T.click(".act-mix");
  await T.w(900);
  ok(await T.ev(() => !!document.querySelector(".sheet .tick")), "picker opens with the substance in");
  for (const id of ["heroin", "alcohol", "med_ssri", "cocaine", "mdma", "lsd", "thc"])
    await T.ev(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
  await T.w(400);
  ok(/Up to 6/.test(await T.ev(() => document.querySelector(".toast").textContent)), "limit message");
  await T.click(".sheet .btn-p");
  await T.w(700);
  ok((await T.ev(() => document.querySelectorAll(".node").length)) === 6, "six nodes");
  ok((await T.ev(() => document.querySelectorAll(".knot").length)) === 15, "fifteen pairs");
  await T.ev(() => document.querySelector(".node-x").click());
  await T.w(800);
  ok((await T.ev(() => document.querySelectorAll(".node").length)) === 5, "remove");
  await T.click(".toast button");
  await T.w(700);
  ok((await T.ev(() => document.querySelectorAll(".node").length)) === 6, "undo");
  await T.ev(() => document.querySelector(".btn-q").click());
  await T.w(700);
  ok((await T.ev(() => document.querySelectorAll(".node-add").length)) === 2, "cleared");
});

await group("pager", { prefs: { layoutS: "h" } }, async T => {
  const pos = () =>
    T.ev(() => {
      const p = document.querySelector(".pages");
      return p.scrollLeft / p.clientWidth;
    });
  await T.drag(340, 500, 60, 495, { steps: 8, ms: 10 });
  await T.w(900);
  ok(Math.abs((await pos()) - 1) < 0.02, "one swipe, one page", await pos());
  ok((await T.active()) === "Effects", "tab follows", await T.active());
  await T.ev(() => document.querySelectorAll(".nav-b")[4].click());
  await T.w(1300);
  ok(Math.abs((await pos()) - 4) < 0.02, "tab opens its page", await pos());
  await T.click(".sq-step", 1);
  await T.w(900);
  ok(Math.abs((await pos()) - 4) < 0.02 && (await T.active()) === "Over time", "arrows keep the page", [await pos(), await T.active()]);
  await T.page.setViewportSize({ width: 430, height: 780 });
  await T.w(700);
  ok(Math.abs((await pos()) - 4) < 0.02, "resizing keeps the page", await pos());
  await T.click(".tool-lang");
  await T.w(900);
  ok(Math.abs((await pos()) - 4) < 0.02, "language keeps the page", await pos());
  await T.click(".tool-lay");
  await T.w(1200);
  ok(!(await T.ev(() => !!document.querySelector(".pages"))), "back to vertical");
  const y = await T.ev(() => Math.round(document.querySelector("#sec-time .h2").getBoundingClientRect().top));
  ok(y > 30 && y < 160, "same section after changing layout", y);
});

await group("size", {}, async T => {
  await T.ev(() => document.querySelectorAll(".nav-b")[2].click());
  await T.w(1400);
  await T.ev(() => window.scrollBy(0, -60));
  await T.w(500);
  await T.ev(() => document.querySelector(".tool-set").click());
  await T.w(700);
  await T.click(".size-b", 1);
  await T.click(".size-b", 1);
  await T.page.keyboard.press("Escape");
  await T.w(700);
  const y = await T.ev(() => Math.round(document.querySelector("#sec-risk .h2").getBoundingClientRect().top));
  ok(y > 20 && y < 240, "larger text keeps the section", y);
});

await group("emergency", {}, async T => {
  await T.click(".tab-emg");
  const t = await T.ev(() => ({
    sel: document.querySelector(".sheet select").value,
    first: document.querySelector(".call-1 strong").textContent,
    pos: getComputedStyle(document.querySelector(".call-1")).position,
    all: [...document.querySelectorAll(".call")].map(a => a.getAttribute("href")).join()
  }));
  ok(t.sel === "", "nothing assumed before the reader chooses", t.sel);
  ok(t.all.split(",").length === 7, "all seven numbers present", t.all);
  await T.ev(() => {
    document.querySelector(".sheet-b").scrollTop = 700;
  });
  await T.w(300);
  const r = await T.ev(() => document.querySelector(".call-1 a").getBoundingClientRect().top);
  ok(r > 60 && r < 300, "number stays in view", r);
  await T.ev(() => {
    const s = document.querySelector(".sheet select");
    const set = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
    set.call(s, "heroin");
    s.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await T.w(500);
  ok(/naloxone/i.test(await T.ev(() => document.querySelector(".emg-do ol").textContent)), "steps change with the substance");
  await T.ev(() => [...document.querySelectorAll(".rhy-k")][0].click());
  await T.w(2600);
  const b = await T.ev(() => [document.querySelector(".rhy-d")?.textContent, document.querySelector(".rhy-t")?.textContent]);
  ok(b[0] === "Push" && /0:0[2-3]/.test(b[1]), "rhythm runs with a timer", b);
});

await group("wide", { w: 1440, h: 900, dpr: 1, mobile: false }, async T => {
  const vis = () => T.ev(() => document.querySelector(".hero-name")?.textContent);
  await T.page.keyboard.press("/");
  ok((await T.ev(() => document.activeElement.tagName)) === "INPUT", "/ goes to the search");
  await T.page.keyboard.type("keta");
  await T.w(300);
  await T.page.keyboard.press("ArrowDown");
  ok((await T.ev(() => document.activeElement.dataset.id)) === "ketamine", "down goes to the list");
  await T.page.keyboard.press("Enter");
  await T.w(900);
  ok((await vis()) === "Ketamine", "Enter opens");
  await T.page.keyboard.press("Escape");
  await T.page.keyboard.press("ArrowRight");
  await T.w(900);
  const n = await vis();
  ok(n !== "Ketamine", "right arrow steps", n);
  await T.page.keyboard.press("2");
  await T.w(900);
  ok(await T.ev(() => !!document.querySelector(".duo")), "2 opens Compare");
  await T.page.keyboard.press("e");
  await T.w(600);
  ok(await T.ev(() => !!document.querySelector(".sheet-emg")), "E opens Emergency");
  await T.page.keyboard.press("Escape");
  await T.w(500);
  await T.page.keyboard.press("1");
  await T.w(900);
  for (let i = 0; i < 8; i++) {
    await T.ev(i => document.querySelectorAll(".nav-b")[i].click(), i);
    await T.w(1400);
    const r = await T.ev(i => {
      const id = ["look", "fx", "risk", "mix", "time", "pharma", "met", "src"][i],
        h = document.querySelector("#sec-" + id + " .h2").getBoundingClientRect(),
        bar = document.querySelector(".bar").getBoundingClientRect();
      return {
        gap: Math.round(h.top - bar.bottom),
        on: document.querySelectorAll(".nav-b")[i].getAttribute("aria-current") === "true",
        end: scrollY >= document.scrollingElement.scrollHeight - innerHeight - 4
      };
    }, i);
    ok(r.on, "wide tab " + i, r);
    ok(r.gap >= 0 && (r.end || r.gap < 80), "wide heading " + i, r);
  }
  const w0 = await T.ev(() => document.querySelector(".main")?.getBoundingClientRect().left);
  await T.ev(() => document.querySelector(".tool-set").click());
  await T.w(500);
  ok((await T.ev(() => document.querySelector(".main").getBoundingClientRect().left)) === w0, "opening a panel does not shift the page");
});
await b.close();
end();
