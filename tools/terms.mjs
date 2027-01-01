// Are the technical terms explained in plain words, and found where they should be? A second, no browser.
//   node tools/terms.mjs [folder]            the test
//   node tools/terms.mjs --where <id> [pt]   every text in which a term is found
import path from "path";
import { load } from "./load.mjs";

const args = process.argv.slice(2),
  asking = args[0] === "--where",
  G = load(path.resolve((!asking && args[0]) || path.join(import.meta.dirname, ".."))),
  TERMS = G.get("TERMS"),
  split = (list, lang) => G.get(`${JSON.stringify(list)}.map(t => splitTerms(t, "${lang}"))`);

// Every text a reader can meet, with the place it comes from
const texts = [],
  walk = (o, at) => {
    if (!o || typeof o !== "object") return;
    if (!Array.isArray(o) && "en" in o && "pt" in o) {
      if (typeof o.en === "string") texts.push([at, o.en, o.pt]);
      else if (Array.isArray(o.en)) o.en.forEach((x, i) => texts.push([at + "." + i, x, o.pt[i]]));
    }
    for (const k in o) if (k !== "sources" && k !== "firstUse") walk(o[k], at + "." + k);
  };
G.get("SUBSTANCES").forEach(s => walk(s, s.id));
for (const t of ["REAGENTS", "CHRONIC", "LASTING", "MEDS", "XTOL_GROUPS", "PROP_LABELS", "LASTING_REASON"]) walk(G.get(t), t);
walk(G.get("TRIPS"), "trips");
for (const id in G.get("TRIPS")) walk([G.get("TRIPS")[id].sources], "trips." + id);
for (const t of ["GENERAL", "EMERGENCY", "ANY_CASE", "RECOVERY"]) walk(G.get(t), t);
const UI = G.get("UI");
for (const k in UI.en) if (typeof UI.en[k] === "string") texts.push(["UI." + k, UI.en[k], UI.pt[k]]);
G.get(
  `Object.values(allEntities().reduce((o, a, i, all) => {
  all.slice(i).forEach(b => { const v = comboFor(a.id, b.id, all); if (v && v.en) o[v.en] = [a.id + "+" + b.id, v.en, v.pt]; });
  return o;
}, {}))`
).forEach(t => texts.push(t));
G.get(
  `SUBSTANCES.flatMap(s => [0, 1, 2].flatMap(d => {
  const en = riskProfile(s, "en", d), pt = riskProfile(s, "pt", d);
  return ["physR", "toxR", "depR"].map(k => [s.id + ".risk." + d + "." + k, en[k], pt[k]]);
}))`
).forEach(t => texts.push(t));

if (asking) {
  const n = args[2] === "pt" ? 2 : 1;
  split(
    texts.map(t => t[n]),
    n === 2 ? "pt" : "en"
  ).forEach(
    (p, i) =>
      p.some(x => x.id === args[1]) &&
      console.log(texts[i][0] + ": " + p.map(x => (x.id === args[1] ? `[${x.text}]` : x.text || x)).join(""))
  );
  process.exit(0);
}

let pass = 0;
const bad = [],
  ok = (c, what) => (c ? pass++ : bad.push(what));

// Each term is complete, and no spelling belongs to two of them
const LONGEST = 280;
TERMS.forEach((t, i) => {
  ok(/^[a-z0-9_]+$/.test(t.id) && TERMS.findIndex(x => x.id === t.id) === i, t.id + ": id must be small letters and used once");
  // A word with termPt() belongs to the Portuguese texts alone.
  for (const l of t.words.en ? ["en", "pt"] : ["pt"]) {
    ok(t.name[l] && t.name[l].trim() && t.words[l] && t.txt[l] && t.txt[l].trim(), `${t.id}: something is missing in ${l}`);
    ok(
      /[.!?]$/.test(t.txt[l]) && t.txt[l].length <= LONGEST,
      `${t.id}: the ${l} text must end with a full stop and have at most ${LONGEST} letters`
    );
    ok(!/[—]|  |^\s|\s$/.test(t.txt[l]), `${t.id}: a dash or a stray space in the ${l} text`);
    t.words[l].split("|").forEach(w => {
      ok(w && w === w.trim(), `${t.id}: an empty spelling or a stray space in ${l}`);
      const also = TERMS.find(x => x !== t && x.words[l].split("|").some(y => y.toLowerCase() === w.toLowerCase()));
      ok(!also, `"${w}" (${l}) belongs to ${t.id} and to ${also && also.id}`);
    });
  }
});

// An explanation must not need another explanation. These words may stand in one, because the sentence itself makes them clear.
const CLEAR = (
  "serotonin dopamine noradrenaline adrenaline acetylcholine histamine benzodiazepine reuptake toxicity acute chronic " +
  // Names of drugs, given as examples
  "pt_ghb pt_fentanil pt_tramadol pt_dxm pt_diazepam pt_psilocibina pt_shulgin " +
  // Explained in the same card
  "pt_paranoia"
).split(" ");
for (const l of ["en", "pt"])
  split(
    TERMS.map(t => t.txt[l]),
    l
  ).forEach((p, i) =>
    p.forEach(x =>
      ok(!x.id || x.id === TERMS[i].id || CLEAR.includes(x.id), `${TERMS[i].id}: its ${l} text uses another term, "${x.text}"`)
    )
  );

// Every term is met somewhere. A term nobody can meet is a spelling mistake, or its text is gone.
const used = { en: new Set(), pt: new Set() },
  spelled = { en: new Set(), pt: new Set() };
["en", "pt"].forEach((l, n) =>
  split(
    texts.map(t => t[n + 1]),
    l
  ).forEach(p => p.forEach(x => x.id && (used[l].add(x.id), spelled[l].add(x.text.toLowerCase()))))
);
TERMS.forEach(t => ok(used.en.has(t.id) || used.pt.has(t.id), t.id + ": found in no text of the guide, in neither language"));

// [language, text, the terms found in it]
[
  ["en", "GABA-A positive allosteric modulator (α1-selective)", "gaba_a modulator alpha1"],
  ["en", "Mu-opioid receptor full agonist", "mu full_agonist"],
  ["en", "Mu-opioid partial agonist + adrenergic effects", "mu partial_agonist adrenergic"],
  ["en", "At sub-anaesthetic doses it feels different", ""],
  ["en", "Its non-serotonergic mechanism", "mechanism"],
  ["en", "root bark from NE Brazil", ""],
  ["en", "Dopamine / NE / serotonin reuptake inhibitor", "dopamine noradrenaline serotonin reuptake"],
  ["en", "4–8 hours (IR); 10–12h (XR)", "immediate_release slow_release"],
  ["en", "High; arrhythmia, MI, stroke", "arrhythmia mi"],
  ["en", "a serotonin-syndrome risk", "serotonin_syndrome"],
  ["pt", "Comum na primeira hora, na mescalina e nas outras", ""],
  ["pt", "Liberador de serotonina / dopamina / NA", "releaser serotonin dopamine noradrenaline"],
  ["pt", "então ir atrás do efeito", ""],
  ["pt", "Um som alto de vento ou um tom agudo", ""],
  ["pt", "Dor aguda que passa em minutos", ""],
  ["pt", "Essa velocidade de subida e descida", ""],
  ["pt", "ansiedade e crises de pânico", ""],
  ["pt", "Agonista do receptor opioide kappa", "agonist kappa"],
  ["pt", "Delírios e paranoia", "delusion pt_paranoia"],
  ["pt", "Ronco ou gorgolejo", "pt_gorgolejo"],
  ["en", "Ronco ou gorgolejo", ""],
  ["pt", "Delírio completo.", "delirium"],
  ["pt", "Depressor do SNC (benzodiazepínico de alta potência)", "depressant cns benzodiazepine potency"]
].forEach(c => {
  const got = split([c[1]], c[0])[0]
    .filter(x => x.id)
    .map(x => x.id)
    .join(" ");
  ok(got === c[2], `"${c[1]}": found ${got || "nothing"}, expected ${c[2] || "nothing"}`);
});
// Nothing of a text gets lost or changed, and with a list of what was marked before, a term is marked once
["en", "pt"].forEach((l, n) =>
  split(
    texts.map(t => t[n + 1]),
    l
  ).forEach((p, i) => ok(p.map(x => x.text || x).join("") === texts[i][n + 1], texts[i][0] + ": the pieces are not the text"))
);
ok(G.get(`splitTerms("Opioid, opioids", "en", new Set()).filter(x => x.id).length`) === 1, "a term is marked twice although it was seen");

const idle = l => TERMS.flatMap(t => t.words[l].split("|").filter(w => !spelled[l].has(w.toLowerCase())));
for (const l of ["en", "pt"]) {
  const one = TERMS.filter(t => !used[l].has(t.id)).map(t => t.id);
  if (args.includes("--idle") || process.env.IDLE)
    console.log(`${l}: spellings no text uses: ${idle(l).join(", ")}\n${l}: terms no text uses: ${one.join(", ")}`);
}
console.log(`${TERMS.length} terms, ${texts.length} texts in both languages`);
console.log(bad.length ? bad.length + " problem(s)\n  " + bad.join("\n  ") : pass + " checks passed");
process.exit(bad.length ? 1 : 0);
