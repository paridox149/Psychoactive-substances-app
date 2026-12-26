// Compares pictures of every screen before and after a change, so that visual mistakes show up by themselves.
//   node tools/pictures.mjs                      this copy against the place where its branch left main (on main: the last commit)
//   node tools/pictures.mjs <before> [<after>]   each a commit, a branch or a folder with a copy of the site; after is this copy by default
//   ... --views phone-en,computer                only these views (VIEWS below)
//   ... --screens explore,panels,heroin,every    only these: groups of screens.mjs, ids of substances, `every` substance, or those whose
//                                                file `changed`
//   ... --out <name>                             a folder of its own in tools/out, for two comparisons at the same time
//   ... --anyway                                 also when no file of the site changed
// Ends with 0: nothing differs; 1: there are differences, look at them; 2: a screen no longer opens or the page reports an error.
//
// Both versions are opened side by side and taken through the same steps (screens.mjs). A picture counts as different only if it still is
// after a pause, and pictures are lined up by their texts: what a change above only pushed down is not reported again.
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { launch, phone, PREF, ROOT, out } from "./lib.mjs";
import { GROUPS, substance, hand, measure, scrollTo } from "./screens.mjs";

// Between them: phone, tablet and computer, both languages, both themes, all layouts, smallest and largest text.
const PHONE = { w: 390, h: 844 };
const VIEWS = {
  "phone-en": { ...PHONE },
  "phone-pt": { ...PHONE, lang: "pt", theme: "light", saved: ["lsd", "heroin"] },
  "phone-large": { ...PHONE, lang: "pt", size: 6 },
  "phone-small": { w: 320, h: 568, size: 0, theme: "light" },
  "phone-pages": { ...PHONE, layoutS: "h", theme: "light" },
  "phone-turned": { w: 844, h: 390, layoutS: "h", lang: "pt" },
  tablet: { w: 820, h: 1180, lang: "pt" },
  computer: { w: 1440, h: 900, mobile: false },
  "computer-pt": { w: 1280, h: 800, mobile: false, lang: "pt", theme: "light", layoutL: "v" }
};
const EVERY = ["phone-en", "phone-pt"], // the views that show all substances
  CHANGED = [...EVERY, "computer"]; // and those whose own file changed
const FAINT = 3; // differences of up to 3 of 255 steps of a colour cannot be seen

const stop = text => {
  console.log(text);
  process.exit(2);
};

/* ===== What to compare ===== */
const args = process.argv.slice(2),
  opt = {},
  refs = [];
while (args.length) {
  const a = args.shift();
  if (a === "--anyway") opt.anyway = true;
  else if (["--views", "--screens", "--out"].includes(a)) opt[a.slice(2)] = args.shift() || stop(a + " needs a value");
  else if (a.startsWith("--")) stop("unknown: " + a);
  else refs.push(a);
}
const git = (...a) => execFileSync("git", ["-C", ROOT, ...a], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "guide-pictures-"));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
const leftMain = () => {
  for (const main of ["origin/main", "main"])
    try {
      return git("merge-base", "HEAD", main).toString().trim();
    } catch (e) {}
  return "HEAD";
};
// A copy of the version, so that nothing changes under the comparison while it runs.
const version = (ref, name) => {
  const to = path.join(temp, name),
    from = path.resolve(ref);
  if (fs.existsSync(path.join(from, "index.html"))) {
    fs.cpSync(from, to, { recursive: true, filter: f => !/[\\/](tools|\.git)$/.test(path.relative(from, f) && f) });
    return { dir: to, title: from === ROOT ? "this copy" : from };
  }
  let title;
  try {
    title = git("log", "-1", "--format=%h %s", ref, "--").toString().trim();
    fs.mkdirSync(to);
    execFileSync("tar", ["-x", "-C", to], { input: git("archive", ref) });
  } catch (e) {
    stop(`"${ref}" is neither a commit nor a folder with an index.html`);
  }
  return { dir: to, title };
};
const before = version(refs[0] || leftMain(), "before"),
  after = version(refs[1] || ROOT, "after");
const files = dir =>
  fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(f => f.isFile())
    .map(f => path.relative(dir, path.join(f.parentPath || f.path, f.name)))
    .filter(f => !/^(tools|\.git)[\\/]|^\.|\.md$/.test(f));
const trees = [before.dir, after.dir].map(d => new Set(files(d)));
const changed = [...new Set([...trees[0], ...trees[1]])]
  .filter(f => !trees.every(s => s.has(f)) || !fs.readFileSync(path.join(before.dir, f)).equals(fs.readFileSync(path.join(after.dir, f))))
  .sort();
console.log("before: " + before.title + "\nafter:  " + after.title);
if (!changed.length && !opt.anyway) {
  console.log("The two versions have the same files. There is nothing to compare.");
  process.exit(0);
}
console.log(
  "files that differ: " + (changed.slice(0, 12).join(", ") || "none") + (changed.length > 12 ? " and " + (changed.length - 12) : "")
);

const idOf = f => (/^data[\\/]substances[\\/](.+)\.js$/.exec(f) || [])[1],
  ids = [...trees[1]].map(idOf).filter(Boolean),
  news = changed.map(idOf).filter(id => id && ids.includes(id));
const views = opt.views ? opt.views.split(",") : Object.keys(VIEWS);
for (const v of views) if (!VIEWS[v]) stop(`there is no view "${v}"; there are: ${Object.keys(VIEWS).join(", ")}`);
const jobs = [];
const add = (view, group) => jobs.some(j => j.view === view && j.group === group) || jobs.push({ view, group });
for (const view of views)
  for (const s of opt.screens ? opt.screens.split(",") : [...Object.keys(GROUPS), "changed", "every"]) {
    if (GROUPS[s] || ids.includes(s)) add(view, s);
    else if (s === "changed") (opt.views || CHANGED.includes(view)) && news.forEach(id => add(view, id));
    else if (s === "every") (opt.views || EVERY.includes(view)) && ids.forEach(id => add(view, id));
    else stop(`there is no "${s}"; there are: ${Object.keys(GROUPS).join(", ")}, changed, every, and the ids of the substances`);
  }

if (!jobs.length) stop("There is nothing to look at: no substance changed.");

/* ===== In the browser ===== */
// Where two pictures differ: the share of the picture, and boxes around the places. If the difference is too faint to be seen, no boxes.
// moved: the content stands at another height than before. Curves are then drawn a trace differently, so a pixel only counts if it lies
// outside of the range of the nine around the same place in the other picture.
const lookAt = async ([a, b, faint, moved]) => {
  const pixels = async s => {
    const i = await createImageBitmap(await (await fetch("data:image/png;base64," + s)).blob()),
      c = new OffscreenCanvas(i.width, i.height).getContext("2d");
    c.drawImage(i, 0, 0);
    return { i, c, d: c.getImageData(0, 0, i.width, i.height).data };
  };
  const [A, B] = await Promise.all([pixels(a), pixels(b)]),
    W = B.i.width,
    H = B.i.height,
    S = 16,
    cols = Math.ceil(W / S),
    cells = new Map(),
    mask = new ImageData(W, H);
  const off = (X, Y, x, y) => {
    let d = 0;
    for (let c = 0; c < 3; c++) {
      let lo = 255,
        hi = 0;
      for (let j = Math.max(0, y - 1); j <= Math.min(H - 1, y + 1); j++)
        for (let i = Math.max(0, x - 1); i <= Math.min(W - 1, x + 1); i++) {
          const v = Y[(j * W + i) * 4 + c];
          if (v < lo) lo = v;
          if (v > hi) hi = v;
        }
      const v = X[(y * W + x) * 4 + c];
      d = Math.max(d, v - hi, lo - v);
    }
    return d;
  };
  for (let p = 0, k = 0; k < W * H; p += 4, k++) {
    const d = Math.max(Math.abs(A.d[p] - B.d[p]), Math.abs(A.d[p + 1] - B.d[p + 1]), Math.abs(A.d[p + 2] - B.d[p + 2]));
    if (d <= faint) continue;
    const x = k % W,
      y = (k / W) | 0;
    if (moved && Math.max(off(A.d, B.d, x, y), off(B.d, A.d, x, y)) <= faint) continue;
    mask.data.set([255, 0, 170, 255], p);
    const c = ((y / S) | 0) * cols + ((x / S) | 0),
      q = cells.get(c);
    if (!q) cells.set(c, [x, y, x, y, 1]);
    else cells.set(c, [Math.min(q[0], x), q[1], Math.max(q[2], x), y, q[4] + 1]);
  }
  // cells that touch belong together; in moved content a few single pixels mean nothing
  const boxes = [];
  let n = 0;
  while (cells.size) {
    const [first] = cells.keys(),
      todo = [first],
      box = [W, H, 0, 0];
    let count = 0;
    while (todo.length) {
      const c = todo.pop(),
        q = cells.get(c);
      if (!q) continue;
      cells.delete(c);
      count += q[4];
      box[0] = Math.min(box[0], q[0]);
      box[1] = Math.min(box[1], q[1]);
      box[2] = Math.max(box[2], q[2] + 1);
      box[3] = Math.max(box[3], q[3] + 1);
      for (const dy of [-1, 0, 1])
        for (const dx of [-1, 0, 1]) {
          const x = (c % cols) + dx;
          if (x >= 0 && x < cols) todo.push(c + dy * cols + dx);
        }
    }
    if (moved && count < 12) continue;
    n += count;
    boxes.push(box);
  }
  boxes.sort((a, b) => (b[2] - b[0]) * (b[3] - b[1]) - (a[2] - a[0]) * (a[3] - a[1]));
  // before | after | after, pale, with what changed in pink
  const gap = 12,
    c = new OffscreenCanvas(W * 3 + gap * 2, H),
    g = c.getContext("2d"),
    m = new OffscreenCanvas(W, H);
  m.getContext("2d").putImageData(mask, 0, 0);
  g.fillStyle = "#888";
  g.fillRect(0, 0, c.width, H);
  g.drawImage(A.i, 0, 0);
  g.drawImage(B.i, W + gap, 0);
  const x = (W + gap) * 2;
  g.drawImage(B.i, x, 0);
  g.fillStyle = "rgba(255,255,255,.72)";
  g.fillRect(x, 0, W, H);
  g.drawImage(m, x, 0);
  g.strokeStyle = "#d0006f";
  g.lineWidth = 2;
  for (const b of boxes) g.strokeRect(x + b[0] - 4, b[1] - 4, b[2] - b[0] + 8, b[3] - b[1] + 8);
  const bytes = new Uint8Array(await (await c.convertToBlob({ type: "image/jpeg", quality: 0.88 })).arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return { share: n / (W * H), boxes, picture: btoa(s) };
};
// What is at these places: the smallest element around each box, as "#section element.class". Its size tells which version names it better.
const nameAt = boxes =>
  boxes.map(([x0, y0, x1, y1]) => {
    let e = document.elementFromPoint((x0 + x1) / 2, (y0 + y1) / 2);
    const holds = r => r.left <= x0 + 2 && r.top <= y0 + 2 && r.right >= x1 - 2 && r.bottom >= y1 - 2;
    while (e && e.parentElement && !holds(e.getBoundingClientRect())) e = e.parentElement;
    if (!e || e === document.documentElement || e === document.body || e.id === "root") return { name: "the whole page", size: 1e9 };
    const cls = e => (typeof e.className === "string" ? e.className : e.className.baseVal || "").trim().split(/\s+/)[0],
      one = e => (e.id && !/^g[a-z0-9]{4,}$/.test(e.id) ? "#" + e.id : e.localName + (cls(e) ? "." + cls(e) : "")),
      r = e.getBoundingClientRect();
    let own = e;
    while (own.closest("svg") && own.localName !== "svg") own = own.parentElement; // a drawing is named as a whole
    while (!cls(own) && !own.id && own.parentElement) own = own.parentElement;
    const place = own.parentElement && own.parentElement.closest("[id^=sec-],.sheet,.zoom,.chrome,.top,.side,nav,.hero,#main");
    return { name: (place && !own.id ? one(place) + " " : "") + one(own), size: r.width * r.height };
  });

// Content is seldom pushed down by a whole number of pixels, and half a pixel is enough to draw every letter differently. So the version
// before is moved by the rest, and both stand on the same pixels.
const nudge = (page, scroll, rest) =>
  page.evaluate(
    ([scroll, rest]) => {
      const e = scroll === "page" ? document.querySelector("#main") : document.querySelector(scroll).firstElementChild;
      if (!e) return;
      e.style.paddingTop = "";
      if (rest) e.style.paddingTop = parseFloat(getComputedStyle(e).paddingTop) + rest + "px";
    },
    [scroll, rest]
  );

/* ===== One group of screens in one view, both versions side by side ===== */
const pictures = [],
  moves = [],
  trouble = [],
  todo = jobs.slice(),
  dir = path.dirname(out((opt.out || "pictures") + "/x"));
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
const said = e => String(e.message || e).split("\n")[0];
const sleep = ms => new Promise(f => setTimeout(f, ms));
const soon = p => Promise.race([p, sleep(15000).then(() => Promise.reject(new Error("nothing after 15 seconds")))]);
// The living background stands still here, but a new one fades in first. The version before may have none.
const settle = async page => {
  await page.evaluate(() => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(f, 40)))));
  await page.waitForFunction(() => typeof BACKDROP === "undefined" || !BACKDROP.busy, null, { timeout: 8000 });
};
const snap = page => page.screenshot({ animations: "disabled" });

async function visit(browser, lab, { view, group }) {
  const { w, h, mobile = true, ...prefs } = VIEWS[view],
    dpr = mobile ? 2 : 1; // whole numbers only: a page scrolls by whole pixels, and at 1.5 every other step would blur the lines differently
  const pages = await Promise.allSettled(
    [before, after].map(v =>
      soon(phone(browser, { w, h, dpr, mobile, reduced: true, file: path.join(v.dir, "index.html"), prefs: PREF(prefs) }))
    )
  );
  pages.forEach((p, i) => {
    if (p.status === "rejected") trouble.push(`the version ${i ? "after" : "before"} does not open: ${said(p.reason)}`);
  });
  if (pages.some(p => p.status === "rejected")) {
    todo.length = 0; // nor will it anywhere else
    return;
  }
  const [A, B] = pages.map(p => hand(p.value.page, () => settle(p.value.page)));
  for (const x of [A, B]) x.page.setDefaultTimeout(4000);
  const note = (name, state, more) => pictures.push({ view, group, name, state, ...more });
  const keep = (name, picture) => {
    const file = view + "-" + name + ".jpg";
    fs.writeFileSync(path.join(dir, file), picture);
    return file;
  };
  // A picture of something that only one version has: "new" or "gone".
  const alone = async (name, state = "new") => {
    const { page } = state === "new" ? B : A;
    await settle(page);
    note(name, state, { file: keep(name, await page.screenshot({ animations: "disabled", type: "jpeg", quality: 88 })) });
  };
  const pair = async (name, moved = false) => {
    let a, b, a0, b0, steady;
    for (let i = 0; ; i++) {
      [a, b] = await Promise.all([snap(A.page), snap(B.page)]);
      if (a.equals(b)) return note(name, "same");
      steady = i > 0 && a.equals(a0) && b.equals(b0);
      if (steady || i === 4) break;
      [a0, b0] = [a, b];
      await sleep(300); // longer than any timer of the page that follows a tap or a scroll
    }
    const { share, boxes, picture } = await lab.evaluate(lookAt, [a.toString("base64"), b.toString("base64"), FAINT, moved]);
    if (!boxes.length) return note(name, "same", { faint: true });
    const at = boxes.slice(0, 12).map(b => b.map(x => x / dpr)),
      [n0, n1] = await Promise.all([A, B].map(x => x.page.evaluate(nameAt, at)));
    const where = [...new Set(n1.map((n, i) => (n0[i].size < n.size * 0.7 ? n0[i].name : n.name)))];
    note(name, "differs", { share, where, steady, file: keep(name, Buffer.from(picture, "base64")) });
  };

  const lists = await Promise.all([A, B].map(x => (GROUPS[group] || substance(group))(x)));
  for (const s of lists[0]) if (!lists[1].some(t => t.name === s.name)) note(s.name, "gone");
  let lost = false; // true once the version before could not follow
  for (const s of lists[1]) {
    const open = async x => s.open && s.open(x),
      r = await Promise.allSettled([lost ? 0 : open(A), open(B)]);
    if (r[1].status === "rejected") {
      const old = lost || r[0].status === "rejected";
      trouble.push(
        `${view}: "${s.name}" does not open${old ? " in either version, is tools/screens.mjs up to date?" : " any more"}: ${said(r[1].reason)}`
      );
      break;
    }
    if (r[0].status === "rejected") lost = true;
    if (!s.scroll) {
      await (lost ? alone(s.name) : pair(s.name));
      continue;
    }
    const mb = await measure(B.page, s.scroll),
      ma = lost ? null : await measure(A.page, s.scroll).catch(() => null);
    let n = 0;
    const next = () => s.name + "-" + n++;
    const go = async (x, y) => {
      await scrollTo(x.page, s.scroll, y);
      await settle(x.page);
    };
    if (!ma) {
      for (let y = 0; ; y += mb.step) {
        await go(B, Math.min(y, mb.max));
        await alone(next());
        if (y >= mb.max) break;
      }
      continue;
    }
    // How far each text moved, from top to bottom.
    const marks = Object.keys(ma.marks)
      .filter(t => t in mb.marks)
      .map(t => ({ t, a: ma.marks[t], b: mb.marks[t], by: Math.round((mb.marks[t] - ma.marks[t]) * 64) / 64 })) // the browser measures in 64ths
      .sort((x, y) => x.a - y.a);
    const seen = new Set([0]);
    marks.forEach((m, i) => {
      const by = Math.round(m.by),
        last = i ? marks[i - 1] : { by: 0, t: "" };
      if (seen.has(by)) return;
      seen.add(by);
      if (Math.abs(m.by - last.by) > 2) moves.push({ view, name: s.name, by: Math.round(m.by - last.by), from: last.t, to: m.t });
    });
    // How far most of what is on the screen moved; k says in which version y is meant. Nothing there that both have: null.
    let by = 0;
    const shift = (k, y) => {
      const votes = new Map();
      for (const m of marks) if (m[k] >= y && m[k] < y + ma.view) votes.set(m.by, (votes.get(m.by) || 0) + 1);
      if (!votes.size) return null;
      let best = by;
      for (const [d, v] of votes) if (v > (votes.get(best) || 0)) best = d;
      return best;
    };
    // Both pages from top to bottom. The version after leads; where that would skip something of the version before, that one does.
    const step = Math.min(ma.step, mb.step),
      clamp = (y, max) => Math.max(0, Math.min(y, max));
    let doneA = 0,
      doneB = 0; // down to here each has been seen
    const both = async (ya, yb) => {
      await nudge(A.page, s.scroll, by - Math.round(by));
      await Promise.all([go(A, ya), go(B, yb)]);
      await pair(next(), ya !== yb);
      doneA = Math.max(doneA, ya + step);
      doneB = Math.max(doneB, yb + step);
    };
    const only = async (x, y) => {
      await go(x, y);
      await alone(next(), x === B ? "new" : "gone");
      if (x === B) doneB = y + step;
      else doneA = y + step;
    };
    await both(0, 0);
    const leftA = () => doneA < ma.max + step - 8,
      leftB = () => doneB < mb.max + step - 8;
    while (leftA() || leftB()) {
      if (leftB()) {
        const y = Math.min(doneB, mb.max),
          d = shift("b", y);
        const ya = d === null ? 0 : clamp(Math.round(y - d), ma.max),
          yb = clamp(Math.round(ya + d), mb.max);
        if (d === null || yb < y - 8) {
          await only(B, y);
          continue;
        }
        if (ya <= doneA + 8 || !leftA()) {
          by = d;
          await both(ya, yb);
          continue;
        }
      }
      const y = Math.min(doneA, ma.max),
        d = shift("a", y);
      const yb = d === null ? 0 : clamp(Math.round(y + d), mb.max),
        ya = clamp(Math.round(yb - d), ma.max);
      if (d === null || ya < y - 8) await only(A, y);
      else {
        by = d;
        await both(ya, yb);
      }
    }
    await nudge(A.page, s.scroll, 0);
  }
  const old = new Set(A.page.errs);
  // Chromium without a graphics card remarks on the speed of WebGL; that says nothing about the page.
  for (const e of B.page.errs) if (!old.has(e) && !e.includes("GL Driver Message")) trouble.push(`${view}, ${group}: ${e.split("\n")[0]}`);
  await Promise.all([A, B].map(x => x.page.context().close()));
}

/* ===== All of them, on as many browsers as there are processors, up to four ===== */
const t0 = Date.now(),
  workers = Math.min(4, os.availableParallelism(), jobs.length);
await Promise.all(
  Array.from({ length: workers }, async () => {
    const browser = await launch(),
      lab = await browser.newPage();
    for (let j; (j = todo.shift());) await visit(browser, lab, j).catch(e => trouble.push(`${j.view}, ${j.group}: stopped: ${said(e)}`));
    await browser.close();
  })
);

/* ===== The result ===== */
const order = (a, b) =>
  jobs.findIndex(j => j.view === a.view && j.group === a.group) - jobs.findIndex(j => j.view === b.view && j.group === b.group);
pictures.sort(order);
const count = s => pictures.filter(p => p.state === s).length,
  differ = pictures.filter(p => p.state === "differs"),
  groups = new Map();
for (const p of differ) for (const w of p.where) groups.set(w, (groups.get(w) || []).concat(p));
const byPlace = [...groups]
  .map(([where, list]) => ({ where, list: list.sort((a, b) => b.share - a.share) }))
  .sort((a, b) => b.list[0].share - a.list[0].share);
const moved = new Map();
for (const m of moves) {
  const k = `${m.by > 0 ? "+" : ""}${m.by} px ${m.from ? `between "${m.from.slice(0, 40)}" and` : "above"} "${m.to.slice(0, 40)}"`;
  moved.set(k, (moved.get(k) || new Set()).add(m.view + "/" + m.name));
}
const wrong = [...new Set(trouble)],
  seconds = Math.round((Date.now() - t0) / 1000),
  code = wrong.length ? 2 : pictures.some(p => p.state !== "same") ? 1 : 0;
const pc = x => (x * 100 < 0.1 ? "under 0.1" : (x * 100).toFixed(1)) + " %",
  some = (l, n) => l.slice(0, n).join(", ") + (l.length > n ? " and " + (l.length - n) + " more" : ""),
  total = `${pictures.length} pictures: ${count("same")} the same, ${count("differs")} differ, ${count("new")} new, ${count("gone")} gone`;
console.log("");
const say = (title, lines, max = 40) => {
  if (!lines.length) return;
  console.log(title + " (" + lines.length + ")");
  for (const l of lines.slice(0, max)) console.log("  " + l);
  if (lines.length > max) console.log("  ... and " + (lines.length - max) + " more, in result.json");
  console.log("");
};
say("ERRORS", wrong);
say(
  "Where something changed: pictures, largest change, examples",
  byPlace.map(
    g =>
      `${g.where}: ${g.list.length}, ${pc(g.list[0].share)}: ${some(
        g.list.map(p => p.file),
        3
      )}`
  )
);
say(
  "Longer or shorter",
  [...moved].map(([k, v]) => k + ": " + some([...v], 3)),
  20
);
say(
  "Only in the version after",
  pictures.filter(p => p.state === "new").map(p => p.file),
  20
);
say(
  "Only in the version before",
  pictures.filter(p => p.state === "gone").map(p => p.file || p.view + "/" + p.name),
  20
);
say(
  "Never came to rest, so the difference may only be movement",
  differ.filter(p => !p.steady).map(p => p.file),
  20
);
const faint = pictures.filter(p => p.faint).length;
if (faint) console.log(`${faint} of the same ones differ by traces that cannot be seen.`);
console.log(`${total} (${seconds} s)`);
if (code) console.log("pictures and report.html: " + path.relative(process.cwd(), dir));

fs.writeFileSync(
  path.join(dir, "result.json"),
  JSON.stringify(
    {
      before: before.title,
      after: after.title,
      changed,
      total,
      seconds,
      trouble: wrong,
      groups: byPlace.map(g => ({ where: g.where, files: g.list.map(p => p.file) })),
      moves,
      pictures
    },
    null,
    1
  )
);
// One file that can be sent and opened anywhere. From 12 MB on, pictures are only named; all of them are in the folder.
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`),
  inside = new Set();
let weight = 0;
const figure = p => {
  if (!inside.has(p.file) && weight > 12e6) return `<li>${esc(p.file)}, in the folder</li>`;
  if (inside.has(p.file)) return `<li><a href="#${esc(p.file)}">${esc(p.file)}</a>, shown above</li>`;
  inside.add(p.file);
  const data = fs.readFileSync(path.join(dir, p.file)).toString("base64");
  weight += data.length;
  return `<li id="${esc(p.file)}">${esc(p.view)}, ${esc(p.name)}${p.share ? ", " + pc(p.share) + " of the picture" : ""}<br><img loading="lazy" alt="" src="data:image/jpeg;base64,${data}"></li>`;
};
const part = (title, list) => (list.length ? `<h2>${esc(title)}</h2><ul>${list.map(figure).join("")}</ul>` : "");
fs.writeFileSync(
  path.join(dir, "report.html"),
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Picture comparison</title>
<style>body{font:16px/1.5 system-ui,sans-serif;margin:0 auto;max-width:80rem;padding:1.5rem 1rem;color:#1c1826;background:#fff}h1{font-size:1.5rem;margin:0}h2{font-size:1.05rem;margin:2rem 0 .5rem;overflow-wrap:anywhere}ul{list-style:none;padding:0;margin:0}li{margin:0 0 1.2rem;overflow-wrap:anywhere}img{max-width:100%;border:1px solid #ccc;margin-top:.3rem}.bad{color:#a3002b}</style>
<h1>Picture comparison</h1><p>Before: ${esc(before.title)}<br>After: ${esc(after.title)}<br>${esc(total)}</p>
<p>Each row: before, after, and after once more with every change in pink.</p>
${wrong.length ? `<h2 class="bad">Errors</h2><ul>${wrong.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
${moved.size ? `<h2>Longer or shorter</h2><ul>${[...moved].map(([k, v]) => `<li>${esc(k)}: ${esc(some([...v], 6))}</li>`).join("")}</ul>` : ""}
${byPlace.map(g => part(g.where + " (" + g.list.length + ")", g.list)).join("\n")}
${part(
  "Only in the version after",
  pictures.filter(p => p.state === "new")
)}
${part(
  "Only in the version before",
  pictures.filter(p => p.state === "gone" && p.file)
)}
</html>\n`
);
process.exit(code);
