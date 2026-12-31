// What a change does to the content, compared with an earlier version. Nothing may change by accident, and no verdict may get milder.
//   node tools/changes.mjs                 this copy against the last commit (git)
//   node tools/changes.mjs <commit>        against that commit, for example HEAD~3 or b6ec827
//   node tools/changes.mjs <folder>        against another copy of the site
//   ... --all                              every line instead of the first ones
// It ends with an error if a verdict, a pair text or a risk score got milder or a warning disappeared, so that it is looked at on purpose.
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { load } from "./load.mjs";

const args = process.argv.slice(2),
  all = args.includes("--all"),
  ref = args.find(a => !a.startsWith("--")) || "HEAD",
  root = path.resolve(import.meta.dirname, "..");
let before = path.resolve(ref),
  temp = null;
if (!fs.existsSync(path.join(before, "index.html"))) {
  temp = before = fs.mkdtempSync(path.join(os.tmpdir(), "guide-before-"));
  const tar = execFileSync("git", ["-C", root, "archive", ref, "index.html", "js", "data"], { maxBuffer: 1 << 28 });
  execFileSync("tar", ["-x", "-C", before], { input: tar });
}
const A = load(before),
  B = load(root);
if (temp) fs.rmSync(temp, { recursive: true, force: true });

const short = x => {
  const s = typeof x === "string" ? x : (JSON.stringify(x) ?? "nothing");
  return s.length > 110 && !all ? s.slice(0, 107) + "..." : s;
};
const diff = (a, b, at, list) => {
  if (a === b) return list;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") {
    list.push([at, a, b]);
    return list;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at ? at + "." + k : k, list);
  return list;
};
let alarms = 0;
const print = (title, list, line) => {
  if (!list.length) return;
  console.log("\n" + title + " (" + list.length + ")");
  (all ? list : list.slice(0, 25)).forEach(x => console.log("  " + line(x)));
  if (!all && list.length > 25) console.log("  ... and " + (list.length - 25) + " more (--all)");
};
const change = ([at, a, b]) => `${at}: ${short(a)}  ->  ${short(b)}`;

/* ===== Substances and medicines, field by field ===== */
const byId = l => Object.fromEntries(l.map(x => [x.id, x]));
const lists = [A, B].map(S => byId(S.get("SUBSTANCES").concat(S.get("MEDS")))),
  [old, now] = lists;
const added = Object.keys(now).filter(id => !old[id]),
  gone = Object.keys(old).filter(id => !now[id]);
if (added.length) console.log("new: " + added.join(", "));
if (gone.length) {
  alarms += gone.length;
  console.log("REMOVED: " + gone.join(", "));
}
const fields = Object.keys(now)
  .filter(id => old[id])
  .flatMap(id => diff(old[id], now[id], id, []));
const isDose = at => /\.doses\.\d+\.range|\.unit\.|\.micro\b/.test(at);
print(
  "Amounts",
  fields.filter(f => isDose(f[0])),
  change
);
print(
  "Other fields of substances",
  fields.filter(f => !isDose(f[0])),
  change
);
const dangers = s => (s.se || []).filter(x => x.d).length;
const lostDanger = Object.keys(now).filter(id => old[id] && dangers(now[id]) < dangers(old[id]));
alarms += lostDanger.length;
print("FEWER side effects marked as dangers", lostDanger, id => `${id}: ${dangers(old[id])} -> ${dangers(now[id])}`);

/* ===== Shared tables and the words of the interface ===== */
const TABLES =
  "METRICS SECTIONS CATS XTOL_GROUPS REAGENTS PROPS CHRONIC CHRONIC_KIND LASTING LASTING_REASON EMERGENCY CALLS PLACES ANY_CASE GENERAL RECOVERY EMG_SRC EMG_SRC_ALL EMG_CHECKED CALL_SRC PROP_LABELS COMBO_LEVELS COMBO_OVERRIDE_RAW REDOSE COMBO_FLOOR PAIR_FLOOR_RAW UI";
const get = (S, n) => {
  try {
    return S.get(n);
  } catch (e) {
    return undefined;
  }
};
for (const n of TABLES.split(" ")) print(n, diff(get(A, n), get(B, n), "", []), change);

/* ===== Every pair: verdict and text ===== */
const RANK = { lowrisk: 0, unknown: 1, caution: 2, unsafe: 3, dangerous: 4 };
const PAIRS = `(() => { const all = allEntities(), out = {}; all.forEach((a, i) => all.slice(i).forEach(b => {
  const v = comboFor(a.id, b.id, all); out[[a.id, b.id].sort().join(" + ")] = [v.lvl, v.en, v.pt]; })); return out; })()`;
const pa = A.get(PAIRS),
  pb = B.get(PAIRS),
  both = Object.keys(pb).filter(k => pa[k]);
const milder = both.filter(k => RANK[pb[k][0]] < RANK[pa[k][0]]),
  stricter = both.filter(k => RANK[pb[k][0]] > RANK[pa[k][0]]),
  reworded = both.filter(k => pb[k][0] === pa[k][0] && (pb[k][1] !== pa[k][1] || pb[k][2] !== pa[k][2]));
alarms += milder.length;
const verdict = k => `${k}: ${pa[k][0]} -> ${pb[k][0]}`;
print("MILDER verdicts", milder, verdict);
print("Stricter verdicts", stricter, verdict);
print("Same verdict, other words", reworded, k => `${k}: ${short(pa[k][1])}  ->  ${short(pb[k][1])}`);
const fresh = Object.keys(pb).filter(k => !pa[k] && added.some(id => k.split(" + ").includes(id)));
for (const id of added) {
  const mine = fresh.filter(k => k.split(" + ").includes(id)),
    by = l => mine.filter(k => pb[k][0] === l).map(k => k.split(" + ").find(x => x !== id) || id);
  console.log("\nVerdicts of " + id + ", to be read one by one");
  for (const l of ["dangerous", "unsafe", "caution", "lowrisk", "unknown"])
    if (by(l).length) console.log(`  ${l} (${by(l).length}): ${by(l).join(", ")}`);
}

/* ===== Risk bars ===== */
const RISK = `Object.fromEntries(SUBSTANCES.flatMap(s => [0, 1, 2].map(d => { const r = riskProfile(s, "en", d); return [s.id + " " + ["low", "medium", "high"][d], [r.phys, r.dep, r.tox, r.last]]; })))`;
const ra = A.get(RISK),
  rb = B.get(RISK),
  names = ["physical harm", "dependence", "acute toxicity", "lasting mental harm"];
const risk = Object.keys(rb)
  .filter(k => ra[k])
  .flatMap(k => names.map((n, i) => [k + ", " + n, ra[k][i], rb[k][i]]).filter(x => JSON.stringify(x[1]) !== JSON.stringify(x[2])));
const lower = risk.filter(x => typeof x[1] === "number" && x[2] < x[1]);
alarms += lower.length;
print("LOWER risk bars", lower, change);
print(
  "Other risk bars",
  risk.filter(x => !lower.includes(x)),
  change
);

const total = fields.length + risk.length + milder.length + stricter.length + reworded.length + added.length + gone.length;
console.log(
  `\n${both.length} pairs and ${Object.keys(rb).length * 4} risk bars compared with ${ref}: ${total ? "" : "content identical, "}${alarms ? alarms + " point(s) to look at (in capitals above)" : "nothing got milder"}`
);
process.exit(alarms ? 1 : 0);
