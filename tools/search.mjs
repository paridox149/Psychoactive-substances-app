// Does the search understand what people type? A few seconds, no browser.   node tools/search.mjs [folder]   node tools/search.mjs --ask "words"
import path from "path";
import { load } from "./load.mjs";

const args = process.argv.slice(2),
  asking = args[0] === "--ask",
  G = load(path.resolve((!asking && args[0]) || path.join(import.meta.dirname, ".."))),
  read = (q, lang = "en") => G.get(`readQuery(${JSON.stringify(q)}, "${lang}")`),
  list = (q, lang = "en") => G.get(`filterSort(${JSON.stringify(q)}, "all", "${lang}", "default", []).map(s => s.id)`);
if (asking) {
  console.log(read(args[1], args[2]), list(args[1], args[2]).join(" "));
  process.exit(0);
}
let pass = 0;
const bad = [],
  ok = (c, q, what, seen) => (c ? pass++ : bad.push(`"${q}": ${what}` + (seen === undefined ? "" : "   " + JSON.stringify(seen))));

// [typed, what must come of it]. first: the first in the list; guess: only as "Did you mean"; mix: the first mix offered, guessed when it
// starts with ?; sos: Emergency, for this substance, "" for something else, null for nothing named; part: section and label;
// talk: with or without the crisis line; not: names the guide does not cover; unread: words not understood; med: a medicine is listed
const CASES = [
  // Typing mistakes
  ...[
    "ketmine:ketamine",
    "coccaine:cocaine",
    "mdna:mdma",
    "psylocybin:psilocybin",
    "heroine:heroin",
    "psilocibin:psilocybin",
    "extasy:mdma",
    "canabis:thc",
    "marihuana:thc",
    "fentynal:fentanyl",
    "phentanyl:fentanyl",
    "metamphetamine:methamphetamine",
    "amfetamin:amphetamine",
    "xannax:benzodiazepines",
    "zanax:benzodiazepines",
    "vallium:benzodiazepines",
    "klonapin:clonazepam",
    "oxycotin:oxycodone",
    "percaset:oxycodone",
    "ibogane:ibogaine",
    "salva:salvinorin",
    "ayuhuasca:ayahuasca",
    "aiahuasca:ayahuasca",
    "kratum:kratom",
    "quetamina:ketamine",
    "metadone:methadone",
    "alchohol:alcohol",
    "nicotene:nicotine",
    "caffiene:caffeine",
    "tramadoll:tramadol",
    "masculine:mescaline",
    "zolpiden:zolpidem",
    "difenidramna:diphenhydramine",
    "cocaína:cocaine",
    "macoña:thc",
    "maconia:thc",
    "heroinna:heroin",
    "liquid extacy:ghb",
    "magic mushrums:psilocybin"
  ]
    .map(x => x.split(":"))
    .map(([q, id]) => [q, /^(cocaína|marihuana|psilocibin|amfetamin)$/.test(q) ? { first: id } : { guess: id }]),
  // While a word is still being typed
  ["ket", { first: "ketamine" }],
  ["ketmi", { guess: "ketamine" }],
  ["COC", { first: "cocaine" }],
  ["alcohol xan", { mix: "alcohol+benzodiazepines" }],
  // Medicines
  ["ritalin", { med: "med_stim" }],
  ["sertraline", { med: "med_ssri" }],
  ["ssri", { med: "med_ssri" }],
  ["antidepressant", { med: "med_maoi" }],
  ["antidepressivo", { med: "med_snri" }],
  ["fluvoxamine", { med: "med_ssri" }],
  ["lithium", { med: "med_lithium" }],
  ["zolof", { med: "med_ssri" }],
  ["sertralin", { med: "med_ssri" }],
  ["prozak", { med: "med_ssri", guess: null }],
  ["lorazepam", { first: "benzodiazepines" }],
  ["beer", { first: "alcohol" }],
  ["cerveja", { first: "alcohol" }],
  // Names without an entry are said so, never replaced by a neighbour
  ["vicodin", { not: "Hydrocodone", none: true }],
  ["mda", { not: "MDA", none: true }],
  ["mephedrone", { not: "Mephedrone", none: true }],
  ["mephadrone", { not: "Mephedrone", none: true }],
  ["1p-lsd", { not: "1P-LSD", none: true }],
  ["4-aco-dmt", { not: "4-AcO-DMT", none: true }],
  ["3 meo pcp", { not: "3-MeO-PCP", none: true }],
  ["2ci", { not: "2C-I", none: true }],
  ["tylenol", { not: "Paracetamol" }],
  ["escaline", { not: "Escaline" }],
  ["trazodone", { not: "Trazodone", none: true }],
  ["esketamine", { not: "Esketamine", none: true }],
  ["vicodn", { not: "Hydrocodone", none: true }],
  // Two names or more
  ["alcohol xanax", { mix: "alcohol+benzodiazepines" }],
  ["weed and lsd", { mix: "thc+lsd" }],
  ["mdma + ssri", { mix: "mdma+med_ssri" }],
  ["coke/booze", { mix: "cocaine+alcohol" }],
  ["álcool e maconha", { mix: "alcohol+thc" }],
  ["cocaína com álcool", { mix: "cocaine+alcohol" }],
  ["can i mix magic mushrooms with weed?", { mix: "psilocybin+thc" }],
  ["posso misturar rivotril com cerveja", { mix: "clonazepam+alcohol" }],
  ["alcohol xanax and heroin", { mix: "alcohol+benzodiazepines+heroin" }],
  ["alcohol and k", { mix: "alcohol+ketamine" }],
  ["alchohol and xanx", { mix: "?alcohol+benzodiazepines" }],
  ["alcohol ketmine", { mix: "?alcohol+ketamine" }],
  ["2cb ghb", { mix: "cb2+ghb" }],
  ["5 meo dmt and lsd", { mix: "5meo_dmt+lsd" }],
  ["liquid ecstasy and alcohol", { mix: "ghb+alcohol" }],
  ["pink cocaine weed", { mix: "cb2+thc" }],
  ["antidepressant and mdma", { mix: "med_maoi+mdma", mixes: 3 }],
  ["speed and alcohol", { mixes: 2 }],
  ["cocaine coke", { mixes: 0, first: "cocaine" }],
  ["crack cocaine", { mixes: 0, first: "crack" }],
  ["crystal meth", { mixes: 0, first: "methamphetamine" }],
  ["san pedro", { mixes: 0, first: "sanpedro" }],
  ["alcohol vicodin", { mixes: 0, not: "Hydrocodone", first: "alcohol" }],
  ["alcohol tilidine", { mixes: 0, unread: "tilidine", first: "alcohol" }],
  ["alcohol xanax tilidine", { mix: "alcohol+benzodiazepines", unread: "tilidine" }],
  ["alcool e", { mixes: 0, first: "alcohol" }],
  // Danger
  ["overdose", { sos: null }],
  ["overdoze", { sos: null }],
  ["cant wake up", { sos: null }],
  ["can’t wake him up", { sos: null }],
  ["won't wake up", { sos: null }],
  ["breathing", { sos: null }],
  ["not breathing", { sos: null }],
  ["naloxone", { sos: null }],
  ["narcan", { sos: null }],
  ["bad trip", { sos: null }],
  ["unconcious", { sos: null }],
  ["seizure", { sos: null }],
  ["siezure", { sos: null }],
  ["friend passed out", { sos: null }],
  ["não acorda", { sos: null }],
  ["nao respira", { sos: null }],
  ["não está respirando", { sos: null }],
  ["desmaiou", { sos: null }],
  ["overdose de heroína", { sos: "heroin" }],
  ["naloxona", { sos: null }],
  ["viagem ruim", { sos: null }],
  ["convulsão", { sos: null }],
  ["passando mal", { sos: null }],
  ["dor no peito", { sos: null }],
  // The crisis line comes with these, and only with these
  ["i want to die", { sos: null, talk: true }],
  ["quero morrer", { sos: null, talk: true }],
  ["suicide", { sos: null, talk: true }],
  ["suicidal thoughts", { sos: null, talk: true }],
  ["sucide", { sos: null, talk: true }],
  ["suicídio", { sos: null, talk: true }],
  ["I don’t want to live anymore", { sos: null, talk: true }],
  ["não quero mais viver", { sos: null, talk: true }],
  ["self-harm", { sos: null, talk: true }],
  ["tomei tudo que tinha e quero morrer", { sos: null, talk: true }],
  ["me cortar", { sos: null, talk: true }],
  ["cvv", { sos: null, talk: true }],
  ["188", { sos: null, talk: true }],
  ["988", { sos: null, talk: true }],
  ["crisis line", { sos: null, talk: true }],
  ["alcohol xanax suicide", { sos: "", talk: true, mixes: 0 }],
  ["alcohol suicide", { sos: "alcohol", talk: true }],
  ["police", { sos: null, talk: false }],
  ["polícia", { sos: null, talk: false }],
  ["190", { sos: null, talk: false }],
  ["he is dying", { sos: null, talk: false }],
  ["heroin overdose", { sos: "heroin", talk: false }],
  ["ketamine", { first: "ketamine", talk: false }],
  ["cocaine overdose", { sos: "cocaine", first: "cocaine" }],
  ["overdose on weed", { sos: "thc" }],
  ["vicodin overdose", { sos: "", not: "Hydrocodone" }],
  ["alcohol xanax not breathing", { sos: "", mix: "alcohol+benzodiazepines" }],
  ["overdose tilidine", { unread: "tilidine", sos: null }],
  ["overd", { sos: null }],
  // Parts of a page
  ["half-life", { part: "pharma/half", of: null }],
  ["half life", { part: "pharma/half", of: null }],
  ["meia-vida", { part: "pharma/half", of: null }],
  ["ketamine half-life", { part: "pharma/half", of: "ketamine", first: "ketamine" }],
  ["how long does lsd last", { part: "pharma/dur", of: "lsd", first: "lsd" }],
  ["quanto tempo dura o lsd", { part: "pharma/dur", of: "lsd" }],
  ["mdma reagent", { part: "look/reagTitle", of: "mdma" }],
  ["is weed addictive", { part: "risk/rDep", of: "thc" }],
  ["lsd dose", { part: "fx/doseR", of: "lsd" }],
  ["efeitos da cetamina", { part: "fx/fxT", of: "ketamine" }],
  ["ketamine interactions", { part: "mix/comboTitle", of: "ketamine" }],
  // Plain searches stay as they were
  ["opioid", { first: "kratom", quiet: true }],
  ["opioids", { first: "kratom", quiet: true }],
  ["opioide", { quiet: true }],
  ["mushroom", { first: "psilocybin", quiet: true }],
  ["cogumelos", { first: "psilocybin", quiet: true }],
  ["lanca", { first: "lanca", quiet: true }],
  ["2cb", { first: "cb2", quiet: true }],
  ["  lsd ", { first: "lsd", quiet: true }],
  ["rivotril", { first: "clonazepam", quiet: true }],
  ["meth", { quiet: true }],
  ["acid", { first: "lsd", quiet: true }],
  ["见手青", { first: "lanmaoa", quiet: true }],
  ["zzzz", { none: true, quiet: true }],
  ["qwertyuiop", { none: true, quiet: true }],
  ["", { quiet: true }],
  ["???", { none: true, quiet: true }]
];
for (const lang of ["en", "pt"])
  for (const [q, x] of CASES) {
    const r = read(q, lang),
      l = list(q, lang),
      sure = l.filter(id => !r.guess.includes(id)),
      say = (c, what, seen) => ok(c, q + " (" + lang + ")", what, seen);
    if (x.first) say(sure[0] === x.first, "lists " + x.first + " first", sure.slice(0, 4));
    if (x.guess) say(l[0] === x.guess && r.guess.includes(x.guess), "asks: did you mean " + x.guess, [l.slice(0, 4), r.guess]);
    if (x.none) say(l.length === 0, "lists nothing", l);
    if (x.med) say(r.score[x.med] > 0, "finds " + x.med, r.score);
    if ("not" in x)
      say(
        r.absent.some(a => a.en.startsWith(x.not)),
        "says that " + x.not + " is not covered",
        r.absent
      );
    if (x.mix) {
      const m = r.mixes[0];
      say(m && (m.guess ? "?" : "") + m.ids.join("+") === x.mix, "offers the mix " + x.mix, r.mixes);
    }
    if ("mixes" in x) say(r.mixes.length === x.mixes, x.mixes + " mixes", r.mixes);
    if ("sos" in x) say(r.danger && r.about === x.sos, "leads to Emergency", [r.danger, r.about]);
    else say(!r.danger, "is no word of danger");
    if ("talk" in x) say(r.crisis === x.talk, x.talk ? "shows the crisis line" : "does not show the crisis line");
    if (x.part)
      say(r.parts[0] && r.parts[0].to + "/" + r.parts[0].label === x.part && r.parts[0].id === x.of, "leads to " + x.part, r.parts);
    if (x.unread) say(r.unknown.join() === x.unread, "names the word it did not understand", r.unknown);
    else say(!r.unknown.length || x.none, "understands every word", r.unknown);
    if (x.quiet) say(!r.mixes.length && !r.parts.length && !r.absent.length && !r.danger && !r.guess.length, "nothing but the list", r);
  }

// Every name in the guide finds its own entry, without a guess, a warning or a word that stays unexplained
const S = G.get("SUBSTANCES.concat(MEDS).map(s => ({ id: s.id, names: [s.name.en, s.name.pt].concat(s.aka, MORE[s.id] || []) }))");
for (const s of S)
  for (const n of s.names) {
    const r = read(n);
    ok(r.score[s.id] > 0 && !r.guess.includes(s.id), n, "finds " + s.id, r.score);
    ok(!r.danger && !r.crisis && !r.unknown.length, n, "is read as a name only", [r.danger, r.unknown]);
    ok(!r.mixes.length, n, "is one name, not a mix", r.mixes);
    if (!/^(tylenol 3|.*(allyl|allil|lalil).*)$/i.test(n)) ok(!r.absent.length, n, "is not reported as missing", r.absent);
  }
// Names without an entry never lead silently to one
for (const a of G.get("WORDS.absent"))
  for (const n of [a[0], a[1], ...a[2].split("|")].filter(Boolean)) {
    const r = read(n);
    ok(
      r.absent.some(x => x.en === a[0] && !x.guess && x.t),
      n,
      "says it is not covered",
      r.absent
    );
    ok(!r.guess.length, n, "guesses nothing", r.guess);
    ok(!r.danger, n, "is no word of danger");
  }

// Typing mistakes made by rule in every name of five letters or more: the right entry is among what is offered
let tried = 0,
  lost = [],
  astray = [];
const abc = "abcdefghijklmnopqrstuvwxyz";
let seed = 7;
const roll = n => (seed = (seed * 16807) % 2147483647) % n;
for (const s of S)
  for (const n of new Set(s.names.map(x => x.toLowerCase().replace(/\s*\(.*/, "")))) {
    if (n.length < 5 || !/^[a-zà-ú ]+$/.test(n)) continue;
    const made = new Set();
    for (let k = 0; k < 8; k++) {
      const i = 1 + roll(n.length - 2);
      if (k % 4 === 0) made.add(n.slice(0, i) + n.slice(i + 1));
      else if (k % 4 === 1) made.add(n.slice(0, i) + abc[roll(26)] + n.slice(i + 1));
      else if (k % 4 === 2) made.add(n.slice(0, i) + abc[roll(26)] + n.slice(i));
      else made.add(n.slice(0, i) + n[i + 1] + n[i] + n.slice(i + 2));
    }
    for (const q of made) {
      if (q.trim().length < 4) continue;
      const r = read(q);
      tried++;
      if (!(r.score[s.id] > 0)) lost.push(q + " (" + n + ")");
      else {
        const top = Object.keys(r.score).sort((a, b) => r.score[b] - r.score[a])[0];
        if (r.score[top] > r.score[s.id]) astray.push(q + " → " + top + ", not " + s.id);
      }
    }
  }
const share = (1 - lost.length / tried) * 100;
ok(share > 95, "typing mistakes", `the right entry is offered for ${share.toFixed(1)} % of ${tried}`, lost.slice(0, 25));
if (process.env.SHOW) console.log(lost.join("\n") + "\n\n" + astray.join("\n"));

console.log(
  bad.map(x => "  FAIL " + x).join("\n") +
    (bad.length ? "\n" : "") +
    `${tried} typing mistakes: the right entry offered for ${share.toFixed(1)} %, first for ${((1 - (lost.length + astray.length) / tried) * 100).toFixed(1)} %`
);
console.log(`${pass} passed, ${bad.length} failed`);
process.exit(bad.length || !pass ? 1 : 0);
