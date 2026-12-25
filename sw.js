/* ===== The guide without internet =====
   Keeps one complete copy of the guide on the device and opens the guide from it: at once, with a poor connection or with none.
   js/ui/offline.js starts it, at the public address only.

   No list of files to look after: the copy is index.html and everything that index.html and the styles name. A file loaded in any other
   way would be missing without internet; node tools/check.mjs reports it.

   Each time the guide is opened, this asks in the background whether index.html is still the same. GitHub gives it a new mark (ETag)
   whenever the site is published. If it changed, and after a day in any case, every file is asked for again. If one differs, a new copy
   is made, and it takes the place of the old one only when it is whole. The next opening shows it: nobody has to clear
   anything, and a page is never put together from two versions.

   This runs on the readers' devices until it is replaced. Taking it out of the site does not take it off their devices: NOTES.md,
   "Without internet". */
const HOME = self.registration.scope,
  MINE = "guide " + HOME + " ", // the storage is shared with every other site at this address: only names that begin like this are ours
  SEAL = HOME + "?whole", // goes into a copy last; a copy without it was never finished. Then nothing in it is written again
  ASKED = HOME + "?asked", // except this: when all files were last compared, and the mark index.html had on the server
  MINUTE = 60000,
  DAY = 1440 * MINUTE;

// The files of our own that a page or a style names, as full addresses.
const named = (text, at, find) =>
  [...text.matchAll(find)].map(m => new URL(m[1], at).href.split("#")[0]).filter(u => u.startsWith(HOME) && u !== HOME);
const inPage = html => named(html.replace(/<!--[^]*?-->/g, ""), HOME, /<(?:script|link|img)\b[^>]*?\s(?:src|href)="([^"]+)"/gi);
const inStyle = (css, at) => named(css.replace(/\/\*[^]*?\*\//g, ""), at, /(?:url\(\s*|@import\s+)["']?(?!data:)([^"')\s]+)/gi);

/* ===== The copy in use ===== */
let now = null;
const number = name => +name.slice(MINE.length);
async function copy() {
  if (now) return now;
  const names = (await caches.keys()).filter(n => n.startsWith(MINE)).sort((a, b) => number(b) - number(a));
  for (const name of names) {
    const box = await caches.open(name);
    if (await box.match(SEAL)) return (now = { name, box });
  }
  return null;
}
const asked = (box, page) => box.put(ASKED, new Response(JSON.stringify({ at: Date.now(), mark: page.mark })));

/* ===== Is there a newer one? ===== */
// A file as the server has it now. The browser's own store only spares the download of what did not change.
async function ask(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok || r.redirected) throw new Error(url + ": " + r.status);
  const say = name => r.headers.get(name) || "",
    f = {
      type: say("content-type"),
      mark: (say("etag") || say("last-modified")).replace(/^W\//, ""),
      time: Date.parse(say("last-modified")),
      now: Date.parse(say("date")), // the server's clock: the reader's may be wrong
      body: await r.arrayBuffer()
    };
  // Filters in schools, companies and some networks answer with a page of their own as if it were the file.
  if (url === HOME ? !TITLE.test(text(f)) : /^text\/html/i.test(f.type)) throw new Error(url + ": not ours");
  return f;
}
const TITLE = /<title>[^<]* v([\d.]+)</;
const put = (box, url, f) => box.put(url, new Response(f.body, { headers: { "content-type": f.type } }));
const text = f => new TextDecoder().decode(f.body);
function equal(a, b) {
  const x = new Uint8Array(a),
    y = new Uint8Array(b);
  return x.length === y.length && x.every((n, i) => n === y[i]);
}
async function same(old, url, f) {
  const r = await old.box.match(url);
  return !!r && equal(await r.arrayBuffer(), f.body);
}
// GitHub's network may hand out old files for ten minutes after a publication, each for itself. All files of one publication carry the same
// time, give or take seconds. So while the newest is that fresh, none may be older. Later the times do not matter.
function mixed(files) {
  const times = files.map(f => f.time).filter(t => t > 0),
    newest = Math.max(...times);
  return files[0].now - newest < 20 * MINUTE && newest - Math.min(...times) > MINUTE;
}
async function tellAll(message) {
  for (const c of await self.clients.matchAll({ type: "window" })) c.postMessage(message);
}
async function look() {
  if (now && !(await caches.has(now.name))) now = null; // another site at this address, or the reader, cleared the storage
  const old = await copy();
  for (const n of await caches.keys()) if (n.startsWith(MINE) && (!old || n !== old.name)) await caches.delete(n);

  const page = await ask(HOME);
  if (old) {
    const last = await old.box.match(ASKED),
      { at, mark } = last ? await last.json() : {};
    if (mark === page.mark && Math.abs(Date.now() - at) < DAY && (await same(old, HOME, page))) return;
  }

  const files = new Map([[HOME, page]]);
  for (let next = inPage(text(page)); next.length;) {
    const got = await Promise.all([...new Set(next)].map(async u => [u, await ask(u)]));
    got.forEach(([u, f]) => files.set(u, f));
    next = got.flatMap(([u, f]) => (/\.css(\?|$)/.test(u) ? inStyle(text(f), u) : [])).filter(u => !files.has(u));
  }
  // Published while this was running, or a moment ago: the files may be of two versions. The next opening tries again.
  const again = await ask(HOME);
  if (again.mark !== page.mark || !equal(again.body, page.body) || mixed([...files.values()])) throw new Error("just published");

  if (old && (await old.box.keys()).filter(r => ![SEAL, ASKED].includes(r.url)).length === files.size) {
    const all = await Promise.all([...files].map(([u, f]) => same(old, u, f)));
    if (all.every(Boolean)) return asked(old.box, page);
  }
  const name = MINE + (old ? number(old.name) + 1 : 1),
    box = await caches.open(name);
  try {
    await Promise.all([...files].map(([u, f]) => put(box, u, f)));
    await asked(box, page);
    await box.put(SEAL, new Response("whole"));
  } catch (e) {
    await caches.delete(name);
    if (old && e.name === "QuotaExceededError") await tellAll({ full: true }); // the reader keeps the old version and should know
    throw e;
  }
  now = { name, box }; // the old one goes at the next look: a page may still be loading from it
  if (old) await tellAll({ guide: TITLE.exec(text(page))[1] });
}
let busy = null;
const check = () =>
  busy ||
  (busy = look().finally(() => {
    busy = null;
  }));
const quietly = () => check().catch(() => {}); // no connection: the copy stays as it is

/* ===== Answering ===== */
const from = new Map(); // which copy a page was opened from, so that all its files come from the same one
async function answer(e, url, opening) {
  try {
    const c = (!opening && from.get(e.clientId)) || (await copy());
    if (opening && c && e.resultingClientId) from.set(e.resultingClientId, c);
    const r = c && (await c.box.match(url));
    if (r) return r;
  } catch (x) {}
  return fetch(e.request);
}
self.addEventListener("fetch", e => {
  const url = e.request.url.split("#")[0],
    opening = e.request.mode === "navigate";
  if (e.request.method !== "GET" || !url.startsWith(HOME)) return;
  if (opening) {
    if (![HOME, HOME + "index.html"].includes(url.split("?")[0])) return;
    e.respondWith(answer(e, HOME, true));
    e.waitUntil(quietly());
  } else e.respondWith(answer(e, url));
});
self.addEventListener("message", e => {
  if (e.data === "check") e.waitUntil(quietly());
});

self.addEventListener("install", e => {
  self.skipWaiting(); // nothing to wait for: the copy, not this file, decides which version is shown
  e.waitUntil(copy().then(c => c || check()));
});
self.addEventListener("activate", e => {
  now = null; // the sw.js before this one may have finished a newer copy since the installation
  e.waitUntil(self.clients.claim());
});
