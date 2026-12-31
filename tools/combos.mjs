// Does the combination checker ever call something safe without evidence? A second, no browser.   node tools/combos.mjs [folder]
import path from "path";
import { load } from "./load.mjs";

const G = load(path.resolve(process.argv[2] || path.join(import.meta.dirname, ".."))),
  RANK = G.get("COMBO_RANK"),
  verdict = (a, b) => G.get(`comboFor(${JSON.stringify(a)}, ${JSON.stringify(b)}, allEntities())`);
let pass = 0;
const bad = [],
  ok = (c, what, seen) => (c ? pass++ : bad.push(what + (seen === undefined ? "" : "   " + JSON.stringify(seen)))),
  ids = G.get("allEntities().map(x => x.id)"),
  level = (a, b, l) => {
    const v = verdict(a, b);
    ok(ids.includes(a) && ids.includes(b), `${a} or ${b} is not in the guide`);
    ok(v.lvl === l, `${a} + ${b} must be ${l}`, v.lvl);
  };

/* A pair no rule matches: a substance the guide does not know has no properties, so nothing can fire. */
for (const [a, b] of [
  ["caffeine", "not_in_the_guide"],
  ["not_in_the_guide", "caffeine"],
  ["not_in_the_guide", "also_not"]
]) {
  const v = verdict(a, b);
  ok(v.lvl === "unknown", `no rule for ${a} + ${b}: the verdict must be unknown`, v.lvl);
  ok(
    /not a sign of safety/.test(v.en) && /não é sinal de segurança/.test(v.pt),
    "no rule: the text must say this is no sign of safety",
    v.en
  );
}
// An unknown partner never hides the minimum of a very dangerous substance.
for (const id of Object.keys(G.get("COMBO_FLOOR"))) {
  const v = verdict(id, "not_in_the_guide"),
    f = G.get("COMBO_FLOOR." + id + ".floor");
  ok(RANK[v.lvl] >= RANK[f], `${id} + something unknown must be at least ${f}`, v.lvl);
}

/* Known dangerous pairs, whichever way round they are asked. */
for (const p of [
  "alcohol ghb",
  "alcohol flunitrazepam",
  "alcohol heroin",
  "alcohol methadone",
  "fentanyl flunitrazepam",
  "heroin flunitrazepam",
  "cocaine fentanyl",
  "ghb ketamine",
  "mdma tramadol",
  "ayahuasca med_ssri",
  "lsd med_lithium"
])
  level(...p.split(" "), "dangerous");

/* Studied and found to be of low risk; and pairs with too little evidence, which must not pass for one. */
level("caffeine", "nicotine", "lowrisk");
level("caffeine", "rape_snuff", "unknown");
level("med_lithium", "thc", "unknown");
level("nicotine", "rape_snuff", "caution");

/* Every pair there is. */
const all = G.get(`(() => {
  const e = allEntities(), out = [];
  e.forEach((a, i) => e.slice(i).forEach(b => {
    const k = [a.id, b.id].sort().join("|"), v = comboFor(a.id, b.id, e), w = comboFor(b.id, a.id, e), r = a.id === b.id ? null : evalCombo(a.id, b.id);
    out.push({
      k, l: v.lvl, en: v.en, pt: v.pt, src: v.src, same: v.lvl === w.lvl && v.en === w.en && v.pt === w.pt,
      least: [
        ["its own entry", a.id === b.id ? (REDOSE[a.id] || {}).lvl : (COMBO_OVERRIDE[k] || {}).lvl],
        ["the rules", r && SEV_TO_LVL[r.sev]],
        ["the minimum of " + a.id, (COMBO_FLOOR[a.id] || {}).floor],
        ["the minimum of " + b.id, (COMBO_FLOOR[b.id] || {}).floor],
        ["the minimum of the pair", (PAIR_FLOOR[k] || {}).lvl]
      ].filter(x => x[1])
    });
  }));
  return out;
})()`);
for (const p of all) {
  ok(RANK[p.l] !== undefined, p.k + ": no such level", p.l);
  ok(!!p.en && !!p.pt, p.k + ": the verdict has no explanation in both languages");
  ok(p.same, p.k + ": another answer when the two are swapped");
  ok(p.l !== "lowrisk" || /^https:\/\//.test(p.src || ""), p.k + ": low risk without a source that says so");
  for (const [who, l] of p.least) ok(RANK[p.l] >= RANK[l], `${p.k}: ${p.l}, milder than ${who} (${l})`);
}
ok(!Object.values(G.get("SEV_TO_LVL")).includes("lowrisk"), "a rule can call a pair low risk");
ok(RANK.unknown > RANK.lowrisk, "unknown must count as worse than low risk");
// The mixer puts the worst pair first: its order must be that of the ranks.
const order = G.get("LEVELS");
ok(order.length === 5 && order.every((l, i) => !i || RANK[order[i - 1]] > RANK[l]), "the lists do not go from worst to mildest", order);

const n = l => all.filter(p => p.l === l).length;
console.log(
  bad.map(x => "  FAIL " + x + "\n").join("") +
    Object.keys(RANK)
      .map(l => `${l} ${n(l)}`)
      .join(", ") +
    ` of ${all.length} pairs`
);
console.log(`${pass} passed, ${bad.length} failed`);
process.exit(bad.length || !pass ? 1 : 0);
