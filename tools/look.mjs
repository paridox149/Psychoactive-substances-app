// Shows and tests one living background while it is being made, without the guide around it.
//   node tools/look.mjs sheet thc            tools/out/looks/thc.png: low, medium and high in six moments, dark; add "light" for the light theme
//   node tools/look.mjs sheet thc dark 1     one dose only, larger: ten moments, half a second apart, to judge the movement
//   SIZE=1440x900 node tools/look.mjs sheet thc   the same on a computer screen
//   node tools/look.mjs page thc             the same background behind the real page, all three doses, dark and light
//   node tools/look.mjs check thc            compiles, moves, differs between the doses, does not jump or flash, is not too slow; ends with 0 or 1
//   node tools/look.mjs all [thc dmt ...]    one small picture of each background, to compare them with each other; MOMENT=30 DOSE=2 THEME=light
import fs from "fs";
import path from "path";
import { launch, phone, PREF, ROOT, counter } from "./lib.mjs";
const own = path.join(ROOT, "js", "backgrounds"),
  out = path.join(import.meta.dirname, "out", "looks"),
  [task, ...rest] = process.argv.slice(2),
  has = fs
    .readdirSync(own)
    .map(f => f.replace(/\.js$/, ""))
    .filter(f => f !== "shared");
if (!["sheet", "page", "check", "all"].includes(task) || (task !== "all" && !has.includes(rest[0]))) {
  console.log("node tools/look.mjs sheet|page|check|all <substance>, one of: " + has.join(" "));
  process.exit(1);
}
fs.mkdirSync(out, { recursive: true });
const color = {};
new Function(
  "substance",
  fs
    .readdirSync(path.join(ROOT, "data", "substances"))
    .map(f => fs.readFileSync(path.join(ROOT, "data", "substances", f), "utf8"))
    .join("\n")
)(s => (color[s.id] = s.color));
const b = await launch();

// A page with nothing but the painter
async function bench(ids) {
  const page = await b.newPage({ viewport: { width: 400, height: 400 } }),
    errs = [];
  page.on("console", m => !/GL Driver Message/.test(m.text()) && errs.push(m.text()));
  page.on("pageerror", e => errs.push(e.message));
  await page.setContent("<canvas id=c></canvas>");
  await page.addScriptTag({ content: "const React = { memo: f => f }, rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));" });
  // OFF draws the picture as it is one or more pixels further on: only what depends on how the pixels are paired then changes
  const text = ["shared", ...ids]
      .map(i => path.join(own, i + ".js"))
      .map(f => fs.readFileSync(f, "utf8"))
      .join("\n")
      .replace(/gl_FragCoord/g, "(gl_FragCoord + vec4(OFF, OFF, 0., 0.))")
      .replace("uniform vec2 R, C;", "uniform float OFF; $&"),
    paint = fs
      .readFileSync(path.join(ROOT, "js", "ui", "backdrop.js"), "utf8")
      .replace("gl.uniform2f(at.D,", 'gl.uniform1f(gl.getUniformLocation(prog, "OFF"), window.OFF || 0);\n      $&');
  await page.addScriptTag({ content: text + "\n" + paint });
  await page.evaluate(() => {
    const c = document.getElementById("c"),
      art = backdropPainter(c);
    // o: look, color, light, dose, from, wave (0 to 1), t (seconds), w, h (size of the screen), k (pixels of the picture for one of the screen), mid (0 to 1)
    window.paint = o => {
      while (art.prepare(o.look) === null);
      if (!art.prepare(o.look)) return false;
      const W = Math.round(o.w * o.k),
        H = Math.round(o.h * o.k),
        unit = Math.min(140, 76 + 0.05 * o.w) * o.k,
        [x, y] = o.mid || [o.w > 700 ? 0.24 : 0.84, 0.31];
      if (c.width !== W || c.height !== H) Object.assign(c, { width: W, height: H });
      const at = [W * 0.3, H * 0.6],
        far = Math.hypot(Math.max(at[0], W - at[0]), Math.max(at[1], H - at[1])) + 2 * unit,
        v = o.wave ?? 1;
      art.draw({
        look: o.look,
        color: o.color,
        page: o.light ? "#f5f3fa" : "#0f0b19",
        light: o.light,
        phase: o.t * (LOOKS[o.look].pace || 1),
        unit,
        x: x * W,
        y: y * H,
        wave: [...at, v >= 1 ? 1e5 : (v * v * (3 - 2 * v) * 0.75 + v * 0.25) * far - unit, unit * 0.6],
        to: o.dose,
        from: o.from ?? o.dose
      });
      return true;
    };
    window.shot = o => (paint(o) ? c.toDataURL() : "");
  });
  return { page, errs };
}
const save = async (pics, cols, name, w) => {
  const p = await b.newPage({ viewport: { width: (w + 6) * cols, height: 400 } });
  await p.setContent(
    `<body style="margin:0;background:#777;display:grid;gap:6px;font:14px sans-serif;color:#fff;grid-template-columns:repeat(${cols},${w}px)">` +
      pics.map(([s, t]) => `<div><img style="width:${w}px;display:block" src="${s}">${t || ""}</div>`).join("")
  );
  await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(out, name), fullPage: true });
  console.log(path.join(out, name));
};
const { page, errs } = task === "page" ? {} : await bench(task === "all" ? (rest.length ? rest : has) : [rest[0]]);
const id = rest[0],
  [w, h] = (process.env.SIZE || "390x780").split("x").map(Number),
  base = { look: id, color: color[id], w, h, k: 1 };

if (task === "sheet") {
  const light = rest.includes("light"),
    one = rest.slice(1).find(x => /^[123]$/.test(x)),
    pics = [];
  for (const dose of one ? [one - 1] : [0, 1, 2])
    for (let i = 0; i < (one ? 10 : 6); i++) {
      const t = one ? 20 + i * 0.5 : [8, 9, 11, 20, 47, 110][i];
      pics.push([await page.evaluate(o => shot(o), { ...base, light, dose, t }), `dose ${dose + 1}, ${t} s`]);
    }
  await save(
    pics,
    w > 700 ? 3 : one ? 5 : 6,
    id + (one ? "-" + one : "") + (light ? "-light" : "") + (w > 700 ? "-wide" : "") + ".png",
    w > 700 ? 640 : one ? 380 : 300
  );
  if (errs.length) console.log(errs.join("\n"));
}

if (task === "all") {
  const pics = [];
  for (const look of rest.length ? rest : has)
    for (const dose of process.env.DOSE ? [process.env.DOSE - 1] : [0, 1, 2])
      pics.push([
        await page.evaluate(o => shot(o), {
          ...base,
          look,
          color: color[look],
          dose,
          light: process.env.THEME === "light",
          t: +(process.env.MOMENT || 20),
          k: 0.6
        }),
        look + " " + (dose + 1)
      ]);
  await save(
    pics,
    process.env.DOSE ? 10 : 9,
    ["all", process.env.DOSE, process.env.THEME, w > 700 && "wide"].filter(Boolean).join("-") + ".png",
    200
  );
  if (errs.length) console.log(errs.join("\n"));
}

if (task === "page") {
  const pics = [];
  for (const theme of ["dark", "light"]) {
    const { ctx, page } = await phone(b, { dpr: 1, h: 780, file: path.join(ROOT, "index.html"), prefs: PREF({ theme, rules: false }) });
    for (const dose of [0, 1, 2]) {
      await page.evaluate(
        async ([id, dose]) => {
          const name = splitName(byId(id).name.en)[0],
            rest = ms => new Promise(r => setTimeout(r, ms));
          for (let i = 0; i < SUBSTANCES.length && document.querySelector(".hero-name").textContent !== name; i++) {
            document.querySelectorAll(".sq-step")[1].click();
            await rest(40);
          }
          document.querySelectorAll("#sec-fx .seg-btn")[dose].click();
          await rest(1500);
          BACKDROP.at(20);
        },
        [id, dose]
      );
      for (const y of dose === 2 ? [0, 420] : [0]) {
        await page.evaluate(y => scrollTo(0, y), y);
        await page.waitForTimeout(500);
        pics.push(["data:image/png;base64," + (await page.screenshot()).toString("base64"), theme + ", dose " + (dose + 1)]);
      }
      await page.evaluate(() => scrollTo(0, 0));
    }
    await ctx.close();
  }
  await save(pics, 4, id + "-page.png", 390);
}

if (task === "check") {
  const { ok, end } = counter();
  ok(await page.evaluate(o => paint(o), { ...base, dose: 0, t: 1 }), "it compiles", errs);
  if (errs.length) end();
  // Speed: against the background of LSD at a high dose, which runs well enough on a phone
  const ref = await bench(["lsd"]),
    cost = (p, o) =>
      p.evaluate(o => {
        const px = new Uint8Array(4),
          gl = document.getElementById("c").getContext("webgl"),
          n = [];
        for (let i = 0; i < 9; i++) {
          const a = performance.now();
          paint({ ...o, t: 10 + i });
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // waits until it is drawn
          n.push(performance.now() - a);
        }
        return n.sort((x, y) => x - y)[3];
      }, o);
  const lsd = await cost(ref.page, { ...base, look: "lsd", color: color.lsd, dose: 2 });
  for (const dose of [0, 1, 2]) {
    const own = await cost(page, { ...base, dose });
    console.log(`  dose ${dose + 1}: ${(own / lsd).toFixed(2)} times the work of LSD high`);
    ok(own < lsd * 2.4, `dose ${dose + 1} is not too slow for a phone`, +(own / lsd).toFixed(2));
  }
  // Movement and difference: how much the picture changes in two seconds, and from dose to dose
  const seen = await page.evaluate(o => {
    const c = document.getElementById("c"),
      s = Object.assign(document.createElement("canvas"), { width: 65, height: 130 }).getContext("2d", { willReadFrequently: true });
    const look = p => (paint({ ...o, ...p, k: 0.5 }), s.drawImage(c, 0, 0, 65, 130), s.getImageData(0, 0, 65, 130).data.slice());
    const off = (a, b) => a.reduce((n, v, i) => n + Math.abs(v - b[i]), 0) / (a.length * 0.75);
    const at = [0, 1, 2].map(dose => [20, 22, 60].map(t => look({ dose, t })));
    return {
      moves: at.map(a => +off(a[0], a[1]).toFixed(1)),
      later: at.map(a => +off(a[0], a[2]).toFixed(1)),
      doses: [
        [0, 1],
        [1, 2],
        [0, 2]
      ].map(([a, b]) => +off(at[a][0], at[b][0]).toFixed(1)),
      light: at.map(a => +(a[0].reduce((n, v, i) => (i % 4 < 3 ? n + v : n), 0) / (65 * 130 * 3)).toFixed(0))
    };
  }, base);
  console.log(
    `  change in two seconds ${seen.moves.join(" ")}; between the doses 1-2 2-3 1-3: ${seen.doses.join(" ")}; mean brightness of 255: ${seen.light.join(" ")}`
  );
  seen.moves.forEach((m, i) => ok(m >= 1, `dose ${i + 1} moves`, m));
  seen.doses.forEach((m, i) => ok(m > 14, `the doses ${["1 and 2", "2 and 3", "1 and 3"][i]} look different`, m));
  // Lines that flicker: fwidth goes wrong where a value jumps, for example where atan starts over, and there draws a line that comes and goes
  const seams = await page.evaluate(o => {
    const c = document.getElementById("c"),
      gl = c.getContext("webgl"),
      W = o.w,
      H = o.h,
      A = new Uint8Array(W * H * 4),
      B = new Uint8Array(W * H * 4),
      said = [];
    for (const dose of [0, 1, 2]) {
      let worst = [0, 0, 0];
      for (const t of [8, 23, 47, 75, 110, 611]) {
        for (const [off, to] of [
          [0, A],
          [1, B]
        ]) {
          window.OFF = off;
          paint({ ...o, dose, t });
          gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, to);
        }
        const rows = new Uint32Array(H),
          cols = new Uint32Array(W);
        let all = 0;
        for (let y = 10; y < H - 10; y++)
          // the rim is left out: there the smoothing has no neighbours
          for (let x = 10; x < W - 10; x++) {
            const i = (y * W + x) * 4,
              j = i - W * 4 - 4;
            if (Math.max(Math.abs(A[i] - B[j]), Math.abs(A[i + 1] - B[j + 1]), Math.abs(A[i + 2] - B[j + 2])) > 24)
              (all++, rows[y]++, cols[x]++);
          }
        const line = Math.max(...rows, ...cols);
        if (line > worst[0]) worst = [line, all, t];
      }
      said.push(worst);
    }
    window.OFF = 0;
    return said;
  }, base);
  seams.forEach(([line, all, t], i) =>
    ok(line < 45 && all < 2500, `dose ${i + 1}: no flickering line`, `${line} pixels in one line, ${all} in all, at second ${t}`)
  );
  // Jumps: a value that starts over (fract, floor, mod) and takes the picture with it. The two minutes are looked through in steps of a fifth of a
  // second; where most changes, the step is halved twelve times. Movement gets smaller with it, a jump does not. An edge that moves on by one row
  // of pixels is still a change, but a thin one: so only pixels count that change together with all their neighbours, 8 or more in a spot of 36
  const jumps = await page.evaluate(o => {
    const gl = document.getElementById("c").getContext("webgl"),
      k = 0.36,
      W = Math.round(o.w * k),
      H = Math.round(o.h * k),
      B = 6,
      bw = (W / B) | 0,
      bh = (H / B) | 0;
    const grab = (dose, t) => {
      const px = new Uint8Array(W * H * 4);
      paint({ ...o, k, dose, t });
      gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
      return px;
    };
    const spots = (a, b) => {
      // of every spot: how much it changed; and how many of its pixels did together with all their neighbours
      const sum = new Float32Array(bw * bh),
        other = new Uint8Array(W * H),
        whole = new Uint8Array(bw * bh * 4);
      for (let y = 0; y < bh * B; y++)
        for (let x = 0; x < bw * B; x++) {
          const i = (y * W + x) * 4,
            d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
          sum[((y / B) | 0) * bw + ((x / B) | 0)] += d;
          other[y * W + x] = d > 3;
        }
      for (let y = 1; y < H - 1; y++)
        for (let x = 1; x < W - 1; x++) {
          const i = y * W + x;
          if (!other[i] || !other[i - 1] || !other[i + 1] || ![i - W, i + W].every(k => other[k] && other[k - 1] && other[k + 1])) continue;
          for (const [q, dx, dy] of [0, 1, 2, 3].map(q => [q, (q & 1) * 3, (q >> 1) * 3])) {
            // four grids of spots, half a spot apart
            const sx = ((x + dx) / B) | 0,
              sy = ((y + dy) / B) | 0;
            if (sx < bw && sy < bh) whole[q * bw * bh + sy * bw + sx]++;
          }
        }
      const at = whole.indexOf(Math.max(...whole)) % (bw * bh);
      return {
        most: Math.max(...sum),
        all: sum.reduce((n, v) => n + v, 0),
        jumped: whole.filter(v => v >= 8).length,
        at: [((at % bw) + 0.5) / bw, 1 - (((at / bw) | 0) + 0.5) / bh].map(v => +v.toFixed(2))
      };
    };
    return [0, 1, 2].map(dose => {
      const steps = [],
        found = [];
      for (let i = 0, a = grab(dose, 6); i < 620; i++) {
        const b = grab(dose, 6 + (i + 1) / 5);
        steps.push({ t: 6 + i / 5, ...spots(a, b) });
        a = b;
      }
      for (const { t } of new Set(
        ["most", "all", "jumped"].flatMap(by =>
          steps
            .slice()
            .sort((x, y) => y[by] - x[by])
            .slice(0, 12)
        )
      )) {
        let lo = t,
          hi = t + 0.2,
          a = grab(dose, lo),
          b = grab(dose, hi);
        for (let i = 0; i < 12; i++) {
          const m = (lo + hi) / 2,
            c = grab(dose, m);
          if (spots(a, c).all >= spots(c, b).all) ((hi = m), (b = c));
          else ((lo = m), (a = c));
        }
        const end = spots(a, b);
        if (end.jumped) found.push(`second ${lo.toFixed(3)} at ${end.at.join(" ")} of the width and height`);
      }
      return found;
    });
  }, base);
  jumps.forEach((found, i) => ok(!found.length, `dose ${i + 1}: nothing jumps`, found.slice(0, 6)));
  // Flashing. WCAG 2.3.1 allows three flashes in a second. Here no spot of 8 px may get lighter by 0.1 of relative luminance more than twice in
  // a second, nor turn to a saturated red; three times is accepted in at most 4 spots of the 4656 on the screen, more than three nowhere
  const flash = await page.evaluate(
    async ([base, quick]) => {
      const LIN = Float32Array.from({ length: 256 }, (_, i) => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)),
        gl = document.getElementById("c").getContext("webgl"),
        said = [];
      const look = (o, start, long) => {
        const W = 48,
          H = 97,
          n = W * H,
          fps = 20,
          px = new Uint8Array(W * 4 * H * 4 * 4);
        const track = step => ({
            step,
            lo: new Float32Array(n),
            hi: new Float32Array(n),
            way: new Int8Array(n),
            ups: Array.from({ length: n }, () => [])
          }),
          light = track(0.1),
          red = track(20 / 320);
        const put = (q, k, v, t) => {
          if (!t) q.lo[k] = q.hi[k] = v;
          if (q.way[k] >= 0 && v > q.hi[k]) q.hi[k] = v;
          if (q.way[k] <= 0 && v < q.lo[k]) q.lo[k] = v;
          if (q.way[k] !== 1 && v - q.lo[k] >= q.step) (q.ups[k].push(t), (q.way[k] = 1), (q.hi[k] = v));
          else if (q.way[k] !== -1 && q.hi[k] - v >= q.step) ((q.way[k] = -1), (q.lo[k] = v));
        };
        for (let t = 0; t < long * fps; t++) {
          paint({
            ...o,
            t: start + t / fps,
            w: W * 8,
            h: H * 8,
            k: 0.5,
            ...(o.from === undefined ? {} : { wave: Math.min(1, t / fps / 1.5) })
          });
          gl.readPixels(0, 0, W * 4, H * 4, gl.RGBA, gl.UNSIGNED_BYTE, px);
          for (let k = 0; k < n; k++) {
            let R = 0,
              G = 0,
              B = 0;
            for (let j = 0; j < 4; j++)
              for (let i = 0; i < 4; i++) {
                const p = ((((k / W) | 0) * 4 + j) * W * 4 + (k % W) * 4 + i) * 4;
                R += LIN[px[p]];
                G += LIN[px[p + 1]];
                B += LIN[px[p + 2]];
              }
            R /= 16;
            G /= 16;
            B /= 16;
            put(light, k, 0.2126 * R + 0.7152 * G + 0.0722 * B, t);
            put(red, k, R / (R + G + B + 1e-6) >= 0.8 ? Math.max(0, R - G - B) : 0, t);
          }
        }
        const worst = q => q.ups.map(u => Math.max(0, ...u.map((t, i) => u.slice(i).filter(z => z < t + fps).length)));
        const l = worst(light),
          r = worst(red),
          m = Math.max(...l, ...r),
          at = l.indexOf(m) < 0 ? r.indexOf(m) : l.indexOf(m);
        return [m, l.filter((v, i) => v > 2 || r[i] > 2).length, [(at % W) / W, 1 - ((at / W) | 0) / H].map(v => +v.toFixed(2))];
      };
      for (const lightTheme of [false, true]) {
        for (const dose of [0, 1, 2])
          for (const [start, mid] of quick
            ? [[20], [90, [0.1, 0.8]]]
            : [[8], [40, [0.1, 0.2]], [90, [0.9, 0.8]], [200, [0.1, 0.8]], [400], [900, [0.5, 0.5]]])
            said.push([
              `${lightTheme ? "light" : "dark"}, dose ${dose + 1}, from second ${start}`,
              ...look({ ...base, light: lightTheme, dose, mid }, start, 5)
            ]);
        for (const [from, dose] of [
          [0, 2],
          [2, 0],
          [0, 1],
          [1, 2]
        ])
          said.push([
            `${lightTheme ? "light" : "dark"}, dose ${from + 1} to ${dose + 1}`,
            ...look({ ...base, light: lightTheme, from, dose }, 40, 1.8)
          ]);
      }
      return said;
    },
    [base, !!process.env.QUICK]
  );
  flash.forEach(([what, most, spots, at]) =>
    ok(
      most <= 2 || (most === 3 && spots < 5),
      `${what}: no spot flashes`,
      `${most} times a second in ${spots} spots, the worst at ${at.join(" ")} of the width and height`
    )
  );
  ok(!errs.length, "no errors", errs);
  await b.close();
  end();
}
await b.close();
