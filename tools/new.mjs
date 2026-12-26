// Starts a new substance: an empty file with every field, its line in index.html, and the new count in the texts.
//   node tools/new.mjs <id> <group> [--after <id>]      for example: node tools/new.mjs dpt psychedelic --after dmt
// Then fill it in (NOTES.md, "A substance"); node tools/check.mjs lists what is still missing, node tools/changes.mjs lists its verdicts.
import fs from "fs";
import path from "path";
import { load } from "./load.mjs";

const root = path.resolve(import.meta.dirname, ".."),
  [id, cat, , after] = process.argv.slice(2).filter(a => a !== "--root");
const S = load(root),
  known = S.get("SUBSTANCES.map(s => [s.id, s.cat])"),
  groups = S.get("CATS.map(c => c.id)");
const stop = t => {
  console.log(t);
  process.exit(1);
};
if (!/^[a-z0-9_]+$/.test(id || "")) stop("node tools/new.mjs <id> <group> [--after <id>]. The id: small letters, digits, _");
if (known.concat(S.get("MEDS.map(m => [m.id])")).some(k => k[0] === id)) stop(id + " exists already");
if (!groups.includes(cat)) stop("groups: " + groups.join(", "));
const place = after || known.filter(k => k[1] === cat).pop()?.[0] || known[known.length - 1][0];
if (!known.some(k => k[0] === place)) stop("no substance called " + place);

const T = `{ en: "", pt: "" }`,
  metrics = S.get("METRICS.map(m => m.key || m.id)"),
  keys = n => S.get(`Object.keys(${n})`).join(", ");
const dose = l => `    {
      id: "${l}",
      range: "",
      fx: ${T},
      m: []
    }`;
const facts = ["cls", "mechanism", "onset", "peak", "duration", "halfLife", "roa", "tolerance", "toxicity", "firstUse", "legal"];
const text = `// ${id}. What each field means: NOTES.md, "A substance".
substance({
  id: "${id}",
  cat: "${cat}",
  color: "",
  name: ${T},
  aka: [],
  unit: ${T},
  desc: ${T},
  look: {
    // k: ${keys("SPECIMEN")}
    forms: [{ k: "", c: "", en: "", pt: "" }],
    en: "",
    pt: "",
    warn: ${T}
  },
  // m, from 0 to 5 in this order: ${metrics.join(", ")}
  doses: [
${["low", "med", "high"].map(dose).join(",\n")}
  ],
  se: [{ l: "123", d: 0, en: ["", ""], pt: ["", ""] }],
  timeUnit: "h",
  timeline: [{ t: "0", low: 0, med: 0, high: 0 }],
  meta: {
${facts.map(f => `    ${f}: ${T},`).join("\n")}
    durationMin: null,
    dep: null,
    toxScore: null
  },
  reagents: [],
  // ${keys("PROP_LABELS")}
  mixing: [],
  // kind: ${keys("CHRONIC_KIND")}
  longTerm: { sev: null, kind: "", en: "", pt: "" },
  // kind: ${keys("LASTING_REASON")}
  lasting: { sev: null, kind: "" },
  sources: [{ ref: "", url: "", desc: ${T} }]
});
`;
fs.writeFileSync(path.join(root, "data/substances", id + ".js"), text);
const edit = (f, change) => {
  const p = path.join(root, f),
    t = fs.readFileSync(p, "utf8"),
    n = change(t);
  if (n !== t) fs.writeFileSync(p, n);
  return n !== t;
};
const line = x => `  <script defer src="data/substances/${x}.js"></script>\n`;
if (!edit("index.html", t => t.replace(line(place), line(place) + line(id))))
  stop("the line of " + place + " was not found in index.html; add it by hand");
for (const f of ["index.html", "README.md", "NOTES.md"])
  edit(f, t => t.replace(/\d+(\s+(?:psychoactive substances|substâncias psicoativas))/g, known.length + 1 + "$1"));
console.log(`data/substances/${id}.js, after ${place} in the list; the texts now say ${known.length + 1} substances.
Still by hand, where it applies: cross-tolerance groups in data/shared.js; pairs that need their own verdict in js/combinations.js.
Its page has a still glow until it gets a living background, js/backgrounds/${id}.js: tools/backgrounds.md.`);
