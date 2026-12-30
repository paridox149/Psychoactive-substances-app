// Spelling of every text the reader sees, English against an English dictionary and Portuguese against a Brazilian one (CSpell).
//   node tools/spelling.mjs
//   node tools/spelling.mjs --new     only the unknown words, one per line, to add the right ones to spelling.txt
// A right word the dictionaries lack (a substance, a plant, a researcher) belongs in spelling.txt. Look it up first: that file is what
// later mistakes are measured against. It finds words that do not exist, not a wrong word that does.
import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { createRequire } from "module";
import { load } from "./load.mjs";
import { ROOT, siteFiles } from "./outside.mjs";

// Mistakes that are known and wait for the next change of the guide's own texts. Take a line out once it is corrected there.
const WAITING = {
  antiaddição: "antiadição (ibogaine.js)",
  serotonérgico: "serotoninérgico, as in the rest of the guide (salvinorin.js)",
  serotonérgicos: "serotoninérgicos, as in the rest of the guide (muscimol.js, mdma.js)"
};

let cspell, portuguese;
try {
  const from = createRequire(import.meta.url);
  cspell = path.join(import.meta.dirname, "node_modules", "cspell", "bin.mjs");
  fs.accessSync(cspell);
  portuguese = from.resolve("@cspell/dict-pt-br/cspell-ext.json");
} catch (e) {
  console.log("not run: CSpell is not installed. In the folder tools: npm install");
  process.exit(3);
}

// Every { en, pt } in the guide's data and texts.
const S = load(ROOT),
  texts = { en: new Set(), pt: new Set() };
const take = (v, l) => {
  if (typeof v === "string") texts[l].add(v);
  else if (v && typeof v === "object") Object.values(v).forEach(x => take(x, l));
};
const walk = v => {
  if (!v || typeof v !== "object") return;
  for (const [k, x] of Object.entries(v)) k === "en" || k === "pt" ? take(x, k) : walk(x);
};
for (const [, text] of siteFiles([".js"]))
  for (const [, name] of text.matchAll(/^(?:var|let|const) (\w+) =/gm)) {
    let v;
    try {
      v = S.get(name);
    } catch (e) {
      continue; // drawing code: nothing to read
    }
    walk({ [name]: v });
  }

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "guide-spelling-")),
  right = fs
    .readFileSync(path.join(import.meta.dirname, "spelling.txt"), "utf8")
    .split("\n")
    .filter(l => l && !l.startsWith("#"));
fs.writeFileSync(
  path.join(dir, "cspell.json"),
  JSON.stringify({
    version: "0.2",
    import: [portuguese],
    words: right,
    overrides: [
      { filename: "**/en.txt", language: "en,en-GB" },
      { filename: "**/pt.txt", language: "pt-BR" }
    ]
  })
);
const unknown = [];
let broken = "";
for (const l of ["en", "pt"]) {
  const all = [...texts[l]];
  if (all.length < 1000) broken = `only ${all.length} texts found in ${l}`;
  fs.writeFileSync(path.join(dir, l + ".txt"), all.join("\n"));
  const r = spawnSync(
    process.execPath,
    [cspell, "--no-progress", "--no-summary", "--words-only", "--unique", "--config", "cspell.json", l + ".txt"],
    {
      cwd: dir,
      encoding: "utf8"
    }
  );
  // 0: nothing found, 1: words found. Anything else, or 1 without a word, means that it did not work.
  if (r.status > 1 || r.status === null || (r.status && !r.stdout.trim())) broken = (r.stderr || "CSpell stopped").trim().split("\n")[0];
  for (const w of r.stdout.split("\n").filter(Boolean)) unknown.push([l, w, all.find(t => t.includes(w)) || ""]);
}
fs.rmSync(dir, { recursive: true, force: true });
if (broken) {
  console.log("FAILED: " + broken);
  process.exit(1);
}
const fresh = unknown.filter(([, w]) => !WAITING[w.toLowerCase()]);
if (process.argv.includes("--new")) console.log([...new Set(fresh.map(x => x[1]))].join("\n"));
else {
  for (const [l, w, t] of fresh) {
    const i = t.indexOf(w);
    console.log(`  ${l}  ${w}   ...${t.slice(Math.max(0, i - 40), i + w.length + 30).replace(/\s+/g, " ")}...`);
  }
  for (const [w, to] of Object.entries(WAITING))
    console.log(unknown.some(x => x[1].toLowerCase() === w) ? `waiting: ${w} -> ${to}` : `corrected, take it out of WAITING: ${w}`);
}
console.log(`${texts.en.size} English and ${texts.pt.size} Portuguese texts read: ${fresh.length} unknown words`);
process.exit(fresh.length ? 1 : 0);
