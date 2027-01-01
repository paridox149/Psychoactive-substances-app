// Is everything complete and in its place? A second or two, no browser.   node tools/check.mjs [folder]
import fs from "fs";
import path from "path";
import { load, kept } from "./load.mjs";

const dir = path.resolve(process.argv[2] || path.join(import.meta.dirname, "..")),
  html = fs.readFileSync(path.join(dir, "index.html"), "utf8"),
  bad = [];
const under = d =>
  fs.readdirSync(path.join(dir, d), { withFileTypes: true }).flatMap(f => (f.isDirectory() ? under(d + "/" + f.name) : [d + "/" + f.name]));
const listed = [...html.matchAll(/<(?:script|link)[^>]*\s(?:src|href)="([^"]+)"/g)].map(m => m[1]),
  present = ["css", "data", "js"].flatMap(under).filter(f => /\.(js|css)$/.test(f));

// Files: each one exists, is listed in index.html exactly once, and reads as JavaScript
for (const f of listed) if (!fs.existsSync(path.join(dir, f))) bad.push("index.html names " + f + ", which does not exist");
for (const f of new Set(listed)) if (listed.filter(x => x === f).length > 1) bad.push("index.html names " + f + " more than once");
for (const f of present) if (!listed.includes(f)) bad.push(f + " is not in index.html, so the guide never loads it");

// Without internet: sw.js keeps what index.html and the styles name. Every other file of the site would be missing then, without a word.
const manifests = fs.readdirSync(dir).filter(f => f.endsWith(".webmanifest")),
  icons = [];
for (const f of manifests) {
  let m = {};
  try {
    m = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  } catch (e) {
    bad.push(f + " cannot be read: " + e.message);
  }
  for (const k of ["name", "short_name", "description", "lang", "start_url", "display"]) if (!m[k]) bad.push(f + " has no " + k);
  for (const i of m.icons || []) {
    icons.push(i.src);
    const at = path.join(dir, i.src),
      png = fs.existsSync(at) ? fs.readFileSync(at) : null;
    if (!png) bad.push(`${f} names ${i.src}, which does not exist`);
    else if (`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}` !== i.sizes) bad.push(`${f}: ${i.src} is not ${i.sizes}`);
  }
  if (!html.includes(`"${f}"`)) bad.push(f + " is not in index.html");
}
// What a messenger shows with a link: it needs whole addresses, and the site needs neither without internet.
const picture = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1] || "";
let offline = [];
if (!fs.existsSync(path.join(dir, "sw.js"))) bad.push("sw.js is missing: the guide would not work without internet");
else {
  offline = kept(dir);
  // Everything in the folder belongs to the site, except what is only for whoever changes it.
  const site = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(f => !/^\.|^(tools|notes|node_modules)$|\.md$|^LICENSE/.test(f.name))
    .flatMap(f => (f.isDirectory() ? under(f.name) : [f.name]));
  for (const f of site)
    if (
      !offline.includes(f) &&
      !icons.includes(f) &&
      !manifests.includes(f) &&
      !present.includes(f) &&
      f !== "sw.js" &&
      !picture.endsWith("/" + f)
    )
      bad.push(f + " would be missing without internet: neither index.html nor a style names it (notes/offline.md)");
  for (const f of offline)
    if (!listed.includes(f) && !fs.existsSync(path.join(dir, f)))
      bad.push(f + " is named by the site but does not exist; sw.js could not finish its copy");
}
for (const f of ["index.html", ...listed.filter(f => f.endsWith(".css"))]) {
  if (!fs.existsSync(path.join(dir, f))) continue;
  const far = fs
    .readFileSync(path.join(dir, f), "utf8")
    .match(/(?:<(?:script|link|img)\b[^>]*?\s(?:src|href)="|url\(\s*["']?|@import\s+["'])(?:https?:)?\/\/[^"')\s]+/i);
  if (far) bad.push(`${f} loads something from another address, which is missing without internet: ${far[0].slice(0, 120)}`);
}

let S = null;
try {
  S = load(dir);
} catch (e) {
  bad.push("a file does not run: " + (e.stack || e).toString().split("\n").slice(0, 3).join(" "));
}
if (S) {
  // The guide's own check: every entry complete, both languages, all pairs
  S.get("checkData(true)").forEach(x => bad.push(x));
  // One file for one substance, with the same name
  const ids = S.get("SUBSTANCES.map(s => s.id)");
  for (const f of present.filter(f => f.startsWith("data/substances/"))) {
    const id = path.basename(f, ".js");
    if (listed.includes(f) && !ids.includes(id)) bad.push(f + " holds no substance with the id " + id);
  }
  // Living backgrounds: each belongs to a substance and has three pictures. One without is no mistake, it keeps a still glow.
  const alive = present.filter(f => f.startsWith("js/backgrounds/") && f !== "js/backgrounds/shared.js").map(f => path.basename(f, ".js")),
    plain = ids.filter(i => !alive.includes(i));
  for (const id of alive) {
    const code = fs.readFileSync(path.join(dir, "js/backgrounds", id + ".js"), "utf8");
    if (!ids.includes(id)) bad.push(`js/backgrounds/${id}.js belongs to no substance`);
    if (!new RegExp(`LOOKS(\\.${id}|\\["${id}"\\]) = \\{`).test(code)) bad.push(`js/backgrounds/${id}.js does not add itself to LOOKS`);
    for (const level of ["low", "mid", "high"])
      if (!new RegExp(`vec4 ${level}\\(vec2 \\w+\\)`).test(code)) bad.push(`js/backgrounds/${id}.js has no picture ${level}()`);
  }
  if (alive.length && plain.length) console.log("without a living background, so with a still glow: " + plain.join(", "));
  // What the trip would look like: a substance of the guide, a text for each of its doses, everything in both languages, named sources
  const both = (v, at) => {
    if (v && typeof v === "object" && ("en" in v || "pt" in v)) {
      for (const l of ["en", "pt"]) if (typeof v[l] !== "string" || !v[l].trim()) bad.push(`${at} has no text in ${l}`);
      if (/\d\s?(?:mg|µg|g|ml)\b/i.test(v.en + " " + v.pt)) bad.push(`${at} names an amount: doses belong to data/substances/`);
    }
    if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) both(x, at + "." + k);
  };
  const TRIPS = S.get("TRIPS"),
    [PARTS, WAYS] = S.get("[TRIP_PARTS, TRIP_WAYS]");
  for (const f of present.filter(f => f.startsWith("data/trips/"))) {
    const id = path.basename(f, ".js"),
      d = TRIPS[id],
      s = S.get("SUBSTANCES").find(s => s.id === id);
    if (!d || !s) {
      bad.push(`${f} holds no texts for a substance with the id ${id}`);
      continue;
    }
    if (d.doses.length !== s.doses.length) bad.push(`${f} has ${d.doses.length} doses, the substance ${s.doses.length}`);
    d.doses.forEach((x, i) => {
      const parts = Object.keys(x.parts),
        ways = Object.keys(x).filter(k => k !== "parts");
      if (!parts.length || parts.some(k => !PARTS.includes(k))) bad.push(`${f}: dose ${i} has an unknown part among ${parts}`);
      if (ways.join() !== "story" && ways.join() !== WAYS.join()) bad.push(`${f}: dose ${i} needs story, or ${WAYS}, not ${ways}`);
      for (const k of ways) if (!x[k].length || x[k].some(y => !y.at)) bad.push(`${f}: dose ${i}, ${k}: every step needs its time`);
    });
    if (!d.scene || !d.notes.length || !d.sources.length) bad.push(`${f} lacks the scene, the notes or the sources`);
    for (const x of d.sources) if (!/^https:\/\//.test(x.url) || !x.ref) bad.push(`${f}: a source without name or address`);
    both(d, f);
  }
  // Shared links and their picture lead to the same address, and the picture is there
  const site = S.get("SITE");
  if (!picture.startsWith(site) || !fs.existsSync(path.join(dir, picture.slice(site.length))))
    bad.push(`index.html: og:image is "${picture}", which is not a file of ${site} (js/ui/share.js)`);
  // The version is the same everywhere
  const v = S.get("VERSION"),
    title = /<title>.* v([\d.]+)<\/title>/.exec(html);
  if (!title || title[1] !== v) bad.push(`version: ${v} in js/ui/helpers.js, ${title ? title[1] : "none"} in the title of index.html`);
  const notes = path.join(dir, "notes/history.md");
  if (fs.existsSync(notes) && !fs.readFileSync(notes, "utf8").includes("\n- " + v + ","))
    bad.push(`version ${v} has no line in notes/history.md`);
  // The number of substances is written in some texts
  const n = ids.length;
  for (const f of ["index.html", "README.md", "NOTES.md"]) {
    if (!fs.existsSync(path.join(dir, f))) continue;
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    for (const m of text.matchAll(/(\d+)\s+(?:psychoactive substances|substâncias psicoativas)/g))
      if (+m[1] !== n) bad.push(`${f} says "${m[0].replace(/\s+/g, " ")}", there are ${n}`);
  }
  console.log(
    `version ${v}: ${n} substances, ${S.get("MEDS.length")} medicines, ${listed.length} files, ${offline.length} kept for use without internet`
  );
}
console.log(bad.length ? bad.length + " problem(s)\n  " + bad.join("\n  ") : "everything is complete");
process.exit(bad.length ? 1 : 0);
