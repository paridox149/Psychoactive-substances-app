// Harder cases: quick taps, interrupted movements, reading position, defaults, and what is left at rest.   node tools/behave2.mjs [page] [group,group]
import { launch, phone, PREF, target, counter, copyOf } from "./lib.mjs";
import path from "path";
import fs from "fs";
const file = target(process.argv[2]),
  only = (process.argv[3] || "").split(",").filter(Boolean);
const b = await launch();
const { ok, end } = counter();
const group = async (name, o, fn) => {
  if (only.length && !only.includes(name)) return;
  const t0 = Date.now();
  const { ctx, page } = await phone(b, Object.assign({ file, dpr: 1, prefs: PREF(Object.assign({ rules: false }, o.prefs || {})) }, o));
  const cdp = await ctx.newCDPSession(page);
  await page.waitForTimeout(900);
  const T = {
    page,
    cdp,
    w: ms => page.waitForTimeout(ms),
    ev: (f, a) => page.evaluate(f, a),
    at: async (s, n = 0) =>
      page.evaluate(
        ([s, n]) => {
          const r = document.querySelectorAll(s)[n].getBoundingClientRect();
          return [r.left + r.width / 2, r.top + r.height / 2];
        },
        [s, n]
      ),
    tapAt: async (x, y) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    },
    tap: async (s, n = 0) => {
      const p = await T.at(s, n);
      await T.tapAt(...p);
    },
    drag: async (x0, y0, x1, y1, { steps = 8, ms = 12 } = {}) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y: y0 }] });
      for (let i = 1; i <= steps; i++) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: x0 + ((x1 - x0) * i) / steps, y: y0 + ((y1 - y0) * i) / steps }]
        });
        await page.waitForTimeout(ms);
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    },
    name: () => page.evaluate(() => document.querySelector(".hero-name")?.textContent),
    active: () => page.evaluate(() => document.querySelector(".nav-b[aria-current]")?.textContent),
    tab: () => page.evaluate(() => document.querySelector(".tab[aria-current]").textContent)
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

await group("taps", {}, async T => {
  const ids = await T.ev(() => {
    document.querySelector(".pick").click();
    return new Promise(r =>
      setTimeout(() => {
        const l = [...document.querySelectorAll(".sheet .item .item-n")].map(x => x.firstChild.textContent);
        document.querySelector(".sheet .sq").click();
        setTimeout(() => r(l), 500);
      }, 500)
    );
  });
  const p = await T.at(".sq-step", 1);
  for (let i = 0; i < 6; i++) {
    await T.tapAt(...p);
    await T.w(130);
  }
  await T.w(700);
  ok((await T.name()) === ids[6], "six quick taps move six", [await T.name(), ids[6]]);
  await T.tap(".tabs .tab", 1);
  await T.w(140);
  await T.tap(".tabs .tab", 2);
  await T.w(1200);
  ok((await T.tab()) === "Mix", "a tab tapped during a transition wins", await T.tab());
  await T.tap(".tabs .tab", 0);
  await T.w(900);
});

await group("closing", {}, async T => {
  for (const [s, open] of [
    [".sheet", ".pick"],
    [".zoom", ".hero-d"]
  ]) {
    await T.tap(open);
    await T.w(800);
    const r = await T.ev(
      s =>
        new Promise(res => {
          const e = document.querySelector(s),
            out = [];
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
          const t0 = performance.now();
          const f = () => {
            const x = document.querySelector(s);
            if (!x || performance.now() - t0 > 900) {
              res({ out, ms: performance.now() - t0 });
              return;
            }
            const c = getComputedStyle(x);
            out.push(s === ".zoom" ? +(+c.opacity).toFixed(2) : Math.round(new DOMMatrix(c.transform).m42));
            requestAnimationFrame(f);
          };
          requestAnimationFrame(f);
        }),
      s
    );
    const mid = r.out.filter(v => (s === ".zoom" ? v > 0.05 && v < 0.95 : v > 10 && v < 700));
    ok(mid.length >= 2, s + " plays its closing movement", r);
  }
});

await group("pages", { prefs: { layoutS: "h" } }, async T => {
  const pos = () =>
    T.ev(() => {
      const p = document.querySelector(".pages");
      return p.scrollLeft / p.clientWidth;
    });
  let off = 0;
  for (let i = 0; i < 5; i++) {
    await T.drag(340, 500, 120, 498, { steps: 5, ms: 8 });
    await T.w(90 + i * 30);
    await T.tap(".tabs .tab", 1);
    await T.w(700);
    await T.tap(".tabs .tab", 0);
    await T.w(1100);
    const p = await pos();
    if (Math.abs(p - Math.round(p)) > 0.02) off++;
    const a = await T.ev(() => [...document.querySelectorAll(".nav-b")].findIndex(x => x.getAttribute("aria-current")));
    if (a !== Math.round(p)) off += 10;
  }
  ok(off === 0, "never rests between pages, marker agrees", off);
  await T.ev(() => document.querySelectorAll(".nav-b")[0].click());
  await T.w(900);
  await T.ev(() => document.querySelectorAll(".nav-b")[6].click());
  await T.w(160);
  await T.ev(() => document.querySelectorAll(".sq-step")[1].click());
  await T.w(1300);
  ok(Math.abs((await pos()) - 6) < 0.02 && (await T.active()) === "Metrics", "arrow during a long jump still lands on the tapped tab", [
    await pos(),
    await T.active()
  ]);
  await T.ev(() => {
    document.querySelectorAll(".nav-b")[3].click();
  });
  await T.w(1200);
  await T.drag(200, 600, 200, 250);
  await T.w(500);
  const y = () => T.ev(() => document.querySelectorAll(".page")[3].scrollTop);
  ok((await y()) > 150, "page scrolled", await y());
  await T.ev(() => document.querySelectorAll(".nav-b")[3].click());
  await T.w(800);
  ok((await y()) === 0, "tapping the marked tab goes to its top", await y());
  await T.ev(() => document.querySelectorAll(".nav-b")[0].click());
  await T.w(900);
  await T.ev(() => {
    document.querySelectorAll(".page")[0].scrollTop = 40;
  });
  await T.w(200);
  await T.ev(() => document.querySelectorAll(".sq-step")[1].click());
  await T.w(700);
  ok(
    (await T.ev(() => document.querySelectorAll(".page")[0].scrollTop)) === 40,
    "arrows leave the first page where it was",
    await T.ev(() => document.querySelectorAll(".page")[0].scrollTop)
  );
  const op = await T.ev(() => {
    const p = document.querySelector(".pages");
    p.style.scrollSnapType = "none";
    p.scrollTo({ left: p.clientWidth * 0.5, behavior: "instant" });
    return new Promise(r =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          r([...document.querySelectorAll(".page-in")].slice(0, 2).map(x => +(+getComputedStyle(x).opacity).toFixed(2)))
        )
      )
    );
  });
  ok(op[0] < 0.95 && op[1] < 0.95, "pages recede while swiping", op);
});

await group("verdict", {}, async T => {
  await T.ev(() => document.querySelectorAll(".nav-b")[3].click());
  await T.w(1300);
  await T.ev(() => document.querySelectorAll(".lvg-b")[2].click());
  await T.w(700);
  await T.ev(() => {
    const c = [...document.querySelectorAll(".lvg.is-open")].pop().querySelectorAll(".chip-b");
    const x = c[c.length - 1];
    x.scrollIntoView({ block: "center", behavior: "instant" });
  });
  await T.w(400);
  await T.ev(() => {
    const c = [...document.querySelectorAll(".lvg.is-open")].pop().querySelectorAll(".chip-b");
    c[c.length - 1].click();
  });
  await T.w(1500);
  const r = await T.ev(() => {
    const v = document.querySelector("#sec-mix .verdict-l").getBoundingClientRect(),
      c = document.querySelector(".chrome").getBoundingClientRect();
    return { v: Math.round(v.top), bars: Math.round(c.bottom), h: innerHeight };
  });
  ok(r.v >= r.bars && r.v < r.h - 120, "the verdict is in full view", r);
});

await group("mixpair", {}, async T => {
  await T.ev(() => document.querySelector(".act-mix").click());
  await T.w(1300);
  for (const id of ["heroin", "alcohol", "lsd"]) await T.ev(id => document.querySelector('.sheet .item[data-id="' + id + '"]').click(), id);
  await T.ev(() => document.querySelector(".sheet .btn-p").click());
  await T.w(700);
  const v = () => T.ev(() => [document.querySelector(".verdict-k").textContent, document.querySelector(".verdict-p")?.textContent]);
  const w = await v();
  ok(w[0] === "Highest risk in this mix", "starts with the worst pair", w);
  const k = await T.ev(() => {
    const x = document.querySelectorAll(".knot");
    const y = [...x].find(z => /LSD/.test(z.title) && /Mescaline/.test(z.title));
    y.click();
    return y.title;
  });
  await T.w(500);
  const s = await v();
  ok(s[0] === "Selected pair" && k.startsWith(s[1]), "a tapped pair explains itself", [k, s]);
  await T.ev(() => [...document.querySelectorAll(".node-x")].find(x => /LSD/.test(x.getAttribute("aria-label"))).click());
  await T.w(600);
  const e = await v();
  ok(e[0] === "Highest risk in this mix", "back to the worst pair once it is gone", e);
  ok((await T.ev(() => document.querySelectorAll(".dim").length)) === 0, "nothing left dimmed");
});

await group("return", {}, async T => {
  await T.ev(() => window.scrollTo(0, 2100));
  await T.w(500);
  await T.ev(() => window.scrollBy(0, -120));
  await T.w(400);
  const y = await T.ev(() => scrollY);
  await T.tap(".tabs .tab", 3);
  await T.w(900);
  ok((await T.ev(() => scrollY)) === 0, "a new tab starts at its top");
  await T.tap(".tabs .tab", 0);
  await T.w(900);
  ok(Math.abs((await T.ev(() => scrollY)) - y) < 3, "Explore is where it was left", [y, await T.ev(() => scrollY)]);
  await T.tap(".tabs .tab", 0);
  await T.w(1200);
  ok((await T.ev(() => scrollY)) === 0, "tapping it again goes to the top", await T.ev(() => scrollY));
});

await group("defaults", { prefs: { lang: "pt" } }, async T => {
  ok(/^Guia de Substâncias Psicoativas v\d/.test(await T.page.title()), "page title in Portuguese", await T.page.title());
  await T.tap(".tab-emg");
  await T.w(700);
  ok((await T.ev(() => document.querySelector(".sheet select").value)) === "", "nothing preselected at first");
  await T.page.keyboard.press("Escape");
  await T.w(500);
  await T.tap(".sq-step", 1);
  await T.w(500);
  await T.tap(".tab-emg");
  await T.w(700);
  ok(
    (await T.ev(() => document.querySelector(".sheet select").value)) === (await T.ev(() => SUBSTANCES[1].id)),
    "after choosing, the substance is preselected",
    await T.ev(() => document.querySelector(".sheet select").value)
  );
  await T.page.keyboard.press("Escape");
  await T.w(500);
  const w = await T.ev(() => [...document.querySelectorAll(".risk")].map(r => r.textContent.slice(0, 40)));
  ok(
    !/Dependência(Alto|Baixo|Moderado|Nenhum(?!a))|Toxicidade aguda(Alto|Baixo|Moderado|Nenhum(?!a))/.test(w.join("|")),
    "gender agrees",
    w
  );
});

await group("reading", {}, async T => {
  await T.ev(() => window.scrollTo(0, 2600));
  await T.w(600);
  const f = () =>
    T.ev(() => {
      const c = document.querySelector(".nav-w").getBoundingClientRect().bottom + 70;
      let best = null;
      document.querySelectorAll(".flow p,.flow h2,.flow h3,.flow .risk-h,.flow .lvg-b").forEach(e => {
        const r = e.getBoundingClientRect();
        if (r.height && r.top <= c && r.bottom >= c - 60 && getComputedStyle(e).visibility !== "hidden") best = e;
      });
      return best ? { t: best.textContent.slice(0, 30), y: Math.round(best.getBoundingClientRect().top) } : null;
    });
  const a = await f();
  await T.ev(() => document.querySelector(".tool-set").click());
  await T.w(700);
  await T.ev(() => {
    document.querySelectorAll(".size-b")[1].click();
  });
  await T.w(300);
  await T.ev(() => {
    document.querySelectorAll(".size-b")[1].click();
  });
  await T.w(300);
  await T.page.keyboard.press("Escape");
  await T.w(600);
  const y = await T.ev(t => {
    const e = [...document.querySelectorAll(".flow p,.flow h2,.flow h3,.flow .risk-h,.flow .lvg-b")].find(
      x => x.textContent.slice(0, 30) === t
    );
    return Math.round(e.getBoundingClientRect().top);
  }, a.t);
  ok(y > -120 && y < 420, "the same lines stay on screen after two size steps", [a, y]);
});

await group("chart", {}, async T => {
  await T.ev(() => document.querySelectorAll(".nav-b")[4].click());
  await T.w(1700);
  const mark = () =>
    T.ev(() => {
      const c = document.querySelector("#sec-time .plot circle");
      return c ? +c.getAttribute("cx") : null;
    });
  await T.ev(() => document.querySelector(".play").click());
  await T.w(1500);
  await T.ev(() => document.querySelector(".play").click());
  await T.w(200);
  const a = await mark();
  ok(a !== null && a > 60, "pause keeps the marker", a);
  await T.w(400);
  ok((await mark()) === a, "and it stands still");
  await T.tap(".play");
  await T.w(500);
  const c = await mark();
  ok(c > a && c < a + 90, "play carries on from there", [a, c]);
  await T.tap(".play");
  const g = await T.ev(() => {
    const r = document.querySelector("#sec-time .plot").getBoundingClientRect();
    return [r.left, r.top, r.width, r.height];
  });
  await T.tapAt(g[0] + g[2] - 14, g[1] + 60);
  await T.w(300);
  const tip = await T.ev(() => {
    const t = document.querySelector(".tip").getBoundingClientRect(),
      c = document.querySelector("#sec-time .card").getBoundingClientRect();
    return [t.left - c.left, c.right - t.right];
  });
  ok(tip[0] >= 0 && tip[1] >= 0, "tooltip stays inside the card", tip);
  await T.tapAt(g[0] + 36, g[1] + 60);
  await T.w(300);
  await T.tapAt(200, g[1] - 60);
  await T.w(300);
  ok(await T.ev(() => !document.querySelector(".tip")), "a tap elsewhere clears it");
});

await group("still", { reduced: true }, async T => {
  await T.ev(() => window.scrollTo(0, 1500));
  await T.w(400);
  const n = await T.ev(() =>
    document
      .getAnimations()
      .filter(a => a.playState === "running")
      .map(a => a.animationName || a.transitionProperty)
  );
  ok(n.length === 0, "reduced motion: nothing moves", n);
  const inv = await T.ev(() => {
    window.scrollTo(0, 99999);
    return [...document.querySelectorAll(".sec>*,.sp,.steps i.on")].filter(
      e => getComputedStyle(e).opacity === "0" || getComputedStyle(e).transform === "matrix(0, 0, 0, 1, 0, 0)"
    ).length;
  });
  ok(inv === 0, "and nothing stays hidden", inv);
});
await group("off", { prefs: { motion: false } }, async T => {
  const n = await T.ev(() => document.getAnimations().filter(a => a.playState === "running").length);
  ok(n === 0, "animations off: nothing moves", n);
  await T.ev(() => window.scrollTo(0, 99999));
  await T.w(300);
  const inv = await T.ev(
    () => [...document.querySelectorAll(".sec>*,.sp,.steps i.on")].filter(e => getComputedStyle(e).opacity === "0").length
  );
  ok(inv === 0, "nothing hidden", inv);
});
await group("rest", {}, async T => {
  const H = await T.ev(() => document.scrollingElement.scrollHeight);
  for (let y = 0; y < H; y += 500) {
    await T.ev(y => window.scrollTo(0, y), y);
    await T.w(160);
  }
  await T.w(900);
  const inv = await T.ev(() =>
    [...document.querySelectorAll(".sec>*,.sp,.steps i.on,.reag-s,.dist i")]
      .filter(e => {
        const c = getComputedStyle(e);
        return (+c.opacity < 1 && !e.closest(".dim")) || c.transform !== "none";
      })
      .map(e => e.className)
      .slice(0, 5)
  );
  ok(inv.length === 0, "after reading through, everything rests fully visible", inv);
  const loops = await T.ev(() =>
    document
      .getAnimations()
      .filter(a => a.playState === "running" && a.effect.getTiming().iterations === Infinity)
      .map(a => a.animationName)
  );
  ok(loops.length === 0, "no endless animation on the substance page", loops);
});
await group("landzoom", { w: 740, h: 360 }, async T => {
  await T.ev(() => document.querySelector(".hero-d").click());
  await T.w(800);
  const r = await T.ev(() => {
    const z = document.querySelector(".zoom"),
      b = z.querySelector(".btn-t");
    z.scrollTop = 9999;
    const k = b.getBoundingClientRect();
    const top = () => {
      z.scrollTop = 0;
      return z.querySelector(".dish").getBoundingClientRect().top;
    };
    return { b: Math.round(k.bottom), h: innerHeight, t: Math.round(top()) };
  });
  ok(r.b <= r.h && r.t >= 0, "enlarged specimen: Close can be reached on its side", r);
});
{
  // a drawing error must not take Emergency down
  const dir = path.dirname(file),
    hk = /(function CompareView\([^)]*\) ?\{)/;
  if (!hk.test(fs.readFileSync(path.join(dir, "js/ui/compare.js"), "utf8")))
    ok(false, "function CompareView was not found in js/ui/compare.js");
  else {
    const f2 = copyOf(dir, "boom", d => {
      const cf = path.join(d, "js/ui/compare.js");
      fs.writeFileSync(cf, fs.readFileSync(cf, "utf8").replace(hk, '$1 if(window.__boom) throw new Error("boom");'));
    });
    const { ctx, page } = await phone(b, { file: f2, dpr: 1, prefs: PREF({ rules: false }) });
    await page.evaluate(() => {
      window.__boom = true;
    });
    await page.locator(".tabs .tab").nth(1).click();
    await page.waitForTimeout(900);
    const r = await page.evaluate(() => ({
      msg: document.querySelector(".broken")?.innerText.slice(0, 60),
      tabs: !!document.querySelector(".tabs"),
      tel: document.querySelectorAll('.broken a[href^="tel:"]').length === Object.values(CALLS).flat().length
    }));
    ok(r.msg && r.tabs && r.tel, "an error leaves the tabs and the numbers standing", r);
    await page.locator(".tab-emg").click();
    await page.waitForTimeout(700);
    ok(await page.evaluate(() => !!document.querySelector(".sheet-emg")), "Emergency still opens");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    await page.locator(".tabs .tab").nth(0).click();
    await page.waitForTimeout(900);
    ok(await page.evaluate(() => !!document.querySelector(".hero-name")), "and Explore recovers");
    await ctx.close();
    console.log("safety");
  }
}
await b.close();
end();
