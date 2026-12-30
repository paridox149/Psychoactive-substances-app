// Is a verdict of the guide milder than TripSit's? A second opinion, nothing more: TripSit rates some drugs as one group (all opioids,
// all amphetamines), and nothing here changes the guide. What is milder has to be looked at by a person, with a source.
//   node tools/tripsit.mjs                downloads TripSit's list; needs internet
//   node tools/tripsit.mjs combos.json    with a list that is already here
//   ... --all                             also where the guide is stricter
// Ends with 1 if a verdict is milder, 3 if the list could not be read.
// The data belongs to TripSit (https://github.com/TripSit/drugs, PolyForm Noncommercial 1.0.0). It is read, not copied into this repository.
import fs from "fs";
import { load } from "./load.mjs";
import { ROOT } from "./outside.mjs";

const LIST = "https://raw.githubusercontent.com/TripSit/drugs/main/combos.json";
// Entry of the guide -> name in TripSit's list. Entries that are not here have no counterpart there.
const NAME = {
  "5meo_dmt": "5-meo-xxt",
  alcohol: "alcohol",
  amphetamine: "amphetamines",
  ayahuasca: "maois",
  benzodiazepines: "benzodiazepines",
  caffeine: "caffeine",
  clonazepam: "benzodiazepines",
  cocaine: "cocaine",
  codeine: "opioids",
  crack: "cocaine",
  diphenhydramine: "diphenhydramine",
  dmt: "dmt",
  dxm: "dextromethorphan",
  fentanyl: "opioids",
  flunitrazepam: "benzodiazepines",
  ghb: "ghb/gbl",
  heroin: "opioids",
  ketamine: "ketamine",
  lsd: "lsd",
  mdma: "mdma",
  mescaline: "mescaline",
  methadone: "opioids",
  methamphetamine: "amphetamines",
  morphine: "opioids",
  nitrous: "nitrous",
  oxi: "cocaine",
  oxycodone: "opioids",
  pcp: "pcp",
  psilocybin: "mushrooms",
  sanpedro: "mescaline",
  thc: "cannabis",
  tramadol: "tramadol",
  vyvanse: "amphetamines"
};
const THEIRS = {
    "Low Risk & Synergy": 0,
    "Low Risk & No Synergy": 0,
    "Low Risk & Decrease": 0,
    Caution: 1,
    Unsafe: 2,
    Dangerous: 3
  },
  OURS = { lowrisk: 0, caution: 1, unsafe: 2, dangerous: 3 };

const args = process.argv.slice(2),
  file = args.find(a => !a.startsWith("--"));
let list;
try {
  if (file) list = JSON.parse(fs.readFileSync(file, "utf8"));
  else {
    const r = await fetch(LIST);
    if (!r.ok) throw new Error("answer " + r.status);
    list = await r.json();
  }
} catch (e) {
  console.log("not run: TripSit's list could not be read (" + (e.cause?.message || e.message) + ")");
  process.exit(3);
}
const ids = Object.keys(NAME),
  mine = load(ROOT).get(`(() => { const all = allEntities(), ids = ${JSON.stringify(ids)}, out = {};
    if (ids.some(i => !entById(i))) return null;
    ids.forEach(a => ids.forEach(b => { if (a < b) out[a + "|" + b] = comboFor(a, b, all).lvl; })); return out; })()`);
const gone = ids.filter(i => !list[NAME[i]]);
if (!mine || gone.length) {
  console.log(
    mine ? "TripSit no longer lists: " + gone.map(i => NAME[i]).join(", ") : "an entry named in this file is not in the guide any more"
  );
  process.exit(1);
}
let equal = 0,
  odd = 0;
const milder = [],
  stricter = [];
for (const [pair, level] of Object.entries(mine)) {
  const [a, b] = pair.split("|"),
    t = list[NAME[a]][NAME[b]];
  if (!t) continue; // two of the same group
  if (THEIRS[t.status] === undefined || OURS[level] === undefined) {
    odd++;
    console.log(`cannot be compared: ${a} + ${b}: ${level} here, ${t.status} there`);
    continue;
  }
  const d = OURS[level] - THEIRS[t.status],
    line = `${a} + ${b}: ${level} here, ${t.status} at TripSit${t.note ? ". " + t.note : ""}`;
  if (d < 0) milder.push(line);
  else if (d > 0) stricter.push(line);
  else equal++;
}
milder.forEach(x => console.log("MILDER " + x));
if (args.includes("--all")) stricter.forEach(x => console.log("stricter " + x));
const n = equal + milder.length + stricter.length;
console.log(
  `${n} pairs compared with TripSit: ${equal} equal, ${stricter.length} stricter, ${milder.length} milder` +
    (odd ? `, ${odd} not comparable` : "")
);
process.exit(milder.length || odd || !n ? 1 : 0);
