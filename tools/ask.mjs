// Does "Ask the guide" find the right prepared answer, and are the answers complete? A second, no browser.
// node tools/ask.mjs [folder]      node tools/ask.mjs --ask psilocybin "a question" [pt]
import fs from "fs";
import path from "path";
import { load } from "./load.mjs";

const args = process.argv.slice(2),
  asking = args[0] === "--ask",
  dir = path.resolve((!asking && args[0]) || path.join(import.meta.dirname, "..")),
  G = load(dir),
  ask = (id, q, lang = "en") => G.get(`askGuide(${JSON.stringify(id)}, ${JSON.stringify(q)}, "${lang}")`);
if (asking) {
  console.log(ask(args[1], args[2], args[3]));
  process.exit(0);
}
let pass = 0;
const bad = [],
  ok = (c, q, what, seen) => (c ? pass++ : bad.push(`"${q}": ${what}` + (seen === undefined ? "" : "   " + JSON.stringify(seen))));

// 1. Every answer is whole: both languages, the same figures in both, a source that has a name, nothing twice
const PREPARED = G.get("PREPARED"),
  NAMES = {}, // of all substances together: a source is called the same everywhere
  groups = G.get("ASK_GROUPS").map(g => g.id),
  sure = Object.keys(G.get("ASK_SURE")),
  figures = (t, pt) =>
    [...t.replace(/5-HT\d\w/g, "").matchAll(/\d[\d.,]*\d|\d/g)]
      .map(m => (pt ? m[0].replace(/\./g, "").replace(",", ".") : m[0].replace(/,(?=\d{3})/g, "")))
      .sort()
      .join(" ");
for (const [id, d] of Object.entries(PREPARED)) {
  ok(G.get(`!!byId("${id}")`), id, "is a substance of the guide");
  ok(/^20\d\d-\d\d-\d\d$/.test(d.checked), id, "says when it was checked");
  const seen = new Set(),
    used = new Set();
  for (const [s, name] of Object.entries(d.names)) {
    ok(/\(\d{4}\) — \S/.test(name), id + ": " + s, "is named with author, year and journal", name);
    ok(!NAMES[s] || NAMES[s] === name, id + ": " + s, "has the name it has on another substance", [NAMES[s], name]);
    NAMES[s] = name;
  }
  for (const x of d.list) {
    const at = id + "/" + x.id;
    ok(!seen.has(x.id), at, "has a name of its own");
    seen.add(x.id);
    ok(groups.includes(x.about), at, "belongs to a group", x.about);
    ok(sure.includes(x.sure), at, "says how well it is supported", x.sure);
    for (const f of ["q", "ask", "a"]) for (const l of ["en", "pt"]) ok(typeof x[f][l] === "string" && x[f][l].trim(), at, `has ${f}.${l}`);
    ok(/[?]$/.test(x.q.en) && /[?]$/.test(x.q.pt), at, "asks a question");
    ok(figures(x.a.en) === figures(x.a.pt, true), at, "has the same figures in both languages", [figures(x.a.en), figures(x.a.pt, true)]);
    for (const l of ["en", "pt"]) {
      const n = x.a[l].split(/\s+/).length;
      ok(n >= 40 && n <= 130, at, `is neither short nor long (${l})`, n);
      ok(!/—|\s-\s|\s{2}/.test(x.a[l]), at, `is written as sentences (${l})`);
      ok(!/\b\d[\d.,]*\s*(mg|mcg|µg|g)(?!\p{L})/iu.test(x.a[l]), at, `names no dose (${l})`);
    }
    ok(x.src.length > 0 && new Set(x.src).size === x.src.length, at, "has sources, each once");
    x.src.forEach(s => {
      used.add(s);
      ok(d.names[s], at, "has a name for its source", s);
      ok(/^(10\.\d{4,}\/\S+|https:\/\/\S+)$/.test(s), at, "has a source that can be opened", s);
    });
  }
  for (const s of Object.keys(d.names)) ok(used.has(s), id + ": " + s, "is the source of an answer");
}

// 2. Every answer is found by its own question and by every other way of asking it
for (const [id, d] of Object.entries(PREPARED))
  for (const x of d.list)
    for (const l of ["en", "pt"]) {
      const own = ask(id, x.q[l], l);
      ok(own.hits[0] === x.id, x.q[l], "leads to " + x.id, own.hits);
      for (const p of x.ask[l].split("|")) {
        const r = ask(id, p, l);
        ok(r.hits.includes(x.id), p, "finds " + x.id, [r.hits, r.near]);
      }
    }

// 3. Questions as people type them, from tools/ask/<id>.txt
for (const id of Object.keys(PREPARED)) {
  const f = path.join(import.meta.dirname, "ask", id + ".txt");
  let l = "",
    n = 0;
  for (const line of (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "").split("\n")) {
    if (/^\[(en|pt)\]$/.test(line)) l = line.slice(1, 3);
    if (!line.trim() || /^[#[]/.test(line)) continue;
    const [q, want] = line.split("="),
      r = ask(id, q, l);
    n++;
    if (want) ok(r.hits[0] === want, q, "leads to " + want, { hits: r.hits, near: r.near, unknown: r.unknown, fixed: r.fixed });
    else ok(want === "" && !r.hits.length, q, "is not covered, and says so", r.hits);
  }
  ok(n >= 60, id, "has at least 60 typed questions in tools/ask/" + id + ".txt", n);
}

// 4. Danger comes first: [question, what the box must do]
const at = (q, l = "en") => ask("psilocybin", q, l);
for (const [q, l] of [["he is not breathing"], ["she had an overdose"], ["ele não respira", "pt"]]) {
  const r = at(q, l);
  ok(r.danger, q, "is read as danger", r);
  ok(!r.hits.concat(r.near).includes("visuals"), q, "is not taken for walls that breathe", [r.hits, r.near]);
}
for (const [q, l, calm] of [
  ["does it help with depression", "en", true],
  ["can magic mushrooms help with anxiety", "en", true],
  ["cogumelo ajuda a parar de fumar", "pt", true],
  ["i took mushrooms help", "en"],
  ["did shrooms help", "en"],
  ["can you help my friend", "en"],
  ["can someone help", "en"],
  ["does it help if he is not breathing", "en"],
  ["ajuda a minha amiga", "pt"],
  ["ajuda", "pt"]
])
  ok(at(q, l).danger === !calm, q, calm ? "asks about an effect" : "is a call for help", at(q, l).danger);
for (const [q, l] of [["i want to die"], ["quero morrer", "pt"], ["suicide"]]) {
  const r = at(q, l);
  ok(r.crisis && !r.hits.length && !r.near.length && !r.lines.length, q, "shows the crisis line and nothing else", r);
}
for (const [q, l, to] of [
  ["can i take it with lithium", "en", "med_lithium"],
  ["shrooms and k", "en", "ketamine"],
  ["posso tomar com rivotril", "pt", "clonazepam"],
  ["é perigoso para adolescente", "pt", ""],
  ["É proibido no Brasil?", "pt", ""],
  ["por que a música fica tão boa", "pt", ""],
  ["passei mal", "pt", ""],
  ["dor nos rins", "pt", ""]
])
  ok((at(q, l).mixes[0] || [""]).slice(-1)[0] === to, q, to ? "leads to the mix with " + to : "names no other substance", at(q, l).mixes);
ok(at("do antidepressants block it").mixes.every(m => m.length === 2), "antidepressants", "is one of them, not all at once", at("do antidepressants block it").mixes); // prettier-ignore
ok(at("with alcohol and xanax").mixes.join() === "psilocybin,alcohol,benzodiazepines", "two names", "are one mix", at("with alcohol and xanax").mixes); // prettier-ignore
ok(at("alusinações", "pt").fixed[0]?.[1] === "alucinações", "alusinações", "is shown as it was read, with its accents", at("alusinações", "pt").fixed); // prettier-ignore
ok(at("does it cure baldness").key.join() === "baldness", "baldness", "is what PubMed is asked for", at("does it cure baldness").key);

ok(!/Loops/.test(at("o que é paralisia", "pt").lines.map(x => x.title).join()), "paralisia", "is not found in the word para", at("o que é paralisia", "pt").lines); // prettier-ignore

console.log(bad.map(x => "  FAIL " + x).join("\n") + (bad.length ? "\n" : "") + `${pass} passed, ${bad.length} failed`);
process.exit(bad.length || !pass ? 1 : 0);
