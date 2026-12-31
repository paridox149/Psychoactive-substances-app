// Does "Ask the guide" find the right prepared answer, and are the answers complete? A second, no browser.
// node tools/ask.mjs [folder]      node tools/ask.mjs --ask psilocybin "a question" [pt]
import fs from "fs";
import path from "path";
import { load } from "./load.mjs";

const args = process.argv.slice(2),
  asking = args[0] === "--ask",
  dir = path.resolve((!asking && args[0]) || path.join(import.meta.dirname, "..")),
  have = fs.readdirSync(path.join(dir, "data/answers")).filter(f => f !== "sources.js"),
  G = load(dir, ["js/ask.js", "data/answers/sources.js", ...have.map(f => "data/answers/" + f)]),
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
  HAS = G.get("ASK_HAS").sort().join(),
  NAMES = G.get("ASK_SOURCES"),
  groups = G.get("ASK_GROUPS").map(g => g.id),
  sure = Object.keys(G.get("ASK_SURE")),
  used = new Set(),
  figures = (t, pt) =>
    [...t.replace(/5-HT\d\w/g, "").matchAll(/\d[\d.,]*\d|\d/g)]
      .map(m => (pt ? m[0].replace(/\./g, "").replace(",", ".") : m[0].replace(/,(?=\d{3})/g, "")))
      .sort()
      .join(" ");
ok(
  HAS ===
    have
      .map(f => f.replace(".js", ""))
      .sort()
      .join(),
  "ASK_HAS",
  "names every substance with answers, and no other",
  HAS
);
for (const [id, d] of Object.entries(PREPARED)) {
  ok(G.get(`!!byId("${id}")`), id, "is a substance of the guide");
  ok(/^20\d\d-\d\d-\d\d$/.test(d.checked), id, "says when it was checked");
  const seen = new Set();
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
      ok(NAMES[s], at, "has a name for its source", s);
      ok(/^(10\.\d{4,}\/\S+|https:\/\/\S+)$/.test(s), at, "has a source that can be opened", s);
    });
  }
}
for (const s of Object.keys(NAMES)) ok(used.has(s), s, "is the source of an answer");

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

// 3. Questions as people type them. [question, the answer that must come first; "" = nothing is prepared, and it must say so]
const ASKED = {
  psilocybin: {
    en: `why do the walls move when I'm on shrooms=visuals
how come i see patterns with my eyes closed=visuals
does it make you hallucinate=visuals
why did 5 minutes feel like 5 hours=time
what is ego death=ego
i felt like i was dying is that normal=ego
why do people cry on mushrooms=emotions
why does music sound so good=music
why do shrooms make me nauseous=nausea
does everyone throw up=nausea
why am i yawning so much=yawning
my pupils are huge why=pupils
why do i have a headache the day after=headache
can mushrooms give you a migraine=headache
does it raise your blood pressure=heart
is it safe with a heart condition=heart
why is my heart racing=heart
why am i shivering and sweating=heart
can i sleep after taking it=sleep
why can't i sleep afterwards=sleep
will it show up on a drug test=test
does it cause liver damage=organs
is it bad for your kidneys=organs
how long does psilocybin stay in your system=test
is it detected in urine=test
why did my mushrooms turn blue=blue
are some strains stronger than others=strength
is golden teacher stronger=strength
do heavier people need more=differs
why did i feel nothing=differs
why didn't it work the second day=tolerance
do lsd and mushrooms have cross tolerance=tolerance
how likely is a bad trip=badtrip
when does a bad trip end=hardpart
how do i stop a trip=stop
does xanax end a trip=stop
is there an antidote=stop
can you get stuck in a trip=stuck
can you be permanently high=stuck
does it damage your brain=stuck
can mushrooms cause schizophrenia=psychosis
my brother has schizophrenia is it risky for me=psychosis
can bipolar people take it=bipolar
what is hppd=flashbacks
why do i still see trails weeks later=flashbacks
has anybody ever died from shrooms=deaths
what is a lethal amount=deaths
can you overdose on mushrooms=deaths
i can't move my legs=paralysis
what is wood lovers paralysis=paralysis
how do i know if a mushroom is poisonous=poisonous
could i have eaten a death cap=poisonous
can it trigger an epileptic seizure=seizures
i have epilepsy=seizures
is it safe while pregnant=pregnancy
can i breastfeed after taking it=pregnancy
are shrooms addictive=addiction
do antidepressants block it=ssri
i take sertraline what happens=ssri
is it dangerous for a teenager=young
does it change your personality=after
how long does the afterglow last=after
does it create new neurons=brain
does it help neuroplasticity=brain
does it cure depression=depression
is it approved by the fda=depression
does it help people with cancer=illness
can it help me quit smoking=alcohol
does it help with alcoholism=alcohol
does microdosing work=microdosing
does microdosing damage heart valves=microdosing
is it better than lsd=lsd
what is the difference between acid and shrooms=lsd
does it cure baldness=
what about ibuprofen=
does it affect my contact lenses=
who discovered it=
can dogs eat it=
how do i grow them=
is it legal in brazil=
what does it taste like=
qwertz asdf=`,
    pt: `por que as paredes se mexem=visuals
por que vejo desenhos de olhos fechados=visuals
por que o tempo para=time
o que é morte do ego=ego
por que a gente chora com cogumelo=emotions
por que a música fica tão boa=music
cogumelo dá enjoo=nausea
por que vomitei=nausea
por que bocejo tanto=yawning
minha pupila está enorme=pupils
dor de cabeça no dia seguinte é normal=headache
cogumelo aumenta a pressão=heart
tenho problema no coração posso tomar=heart
não consigo dormir depois=sleep
aparece no exame toxicológico=test
faz mal para o fígado=organs
quanto tempo fica no organismo=test
por que o cogumelo ficou azul=blue
qual cepa é mais forte=strength
quem pesa mais precisa de mais=differs
não senti nada por quê=differs
por que não bateu na segunda vez=tolerance
é comum ter bad trip=badtrip
quando a bad acaba=hardpart
como cortar o efeito=stop
rivotril corta a viagem=stop
dá para ficar preso na viagem=stuck
pode deixar sequelas=stuck
pode causar esquizofrenia=psychosis
tenho bipolaridade é perigoso=bipolar
o que é hppd=flashbacks
alguém já morreu de cogumelo=deaths
não consigo mexer as pernas=paralysis
como sei se o cogumelo é venenoso=poisonous
pode dar convulsão=seizures
grávida pode usar=pregnancy
estou amamentando=pregnancy
cogumelo vicia=addiction
tomo fluoxetina o que acontece=ssri
é perigoso para adolescente=young
muda a personalidade=after
cria novos neurônios=brain
cura depressão=depression
ajuda quem tem câncer=illness
ajuda a parar de fumar=alcohol
microdose funciona mesmo=microdosing
qual a diferença entre lsd e cogumelo=lsd
serve para emagrecer=
quem descobriu=
como cultivar=
é proibido no brasil=`
  }
};
for (const [id, langs] of Object.entries(ASKED))
  for (const [l, list] of Object.entries(langs))
    for (const line of list.split("\n")) {
      const [q, to] = line.split("="),
        want = to,
        r = ask(id, q, l);
      if (want) ok(r.hits[0] === want, q, "leads to " + want, { hits: r.hits, near: r.near, unknown: r.unknown, fixed: r.fixed });
      else ok(!r.hits.length, q, "is not covered, and says so", r.hits);
    }

// 4. Danger comes first: [question, what the box must do]
const at = (q, l = "en") => ask("psilocybin", q, l);
for (const [q, l] of [["he is not breathing"], ["she had an overdose"], ["ele não respira", "pt"]]) {
  const r = at(q, l);
  ok(r.danger, q, "is read as danger", r);
  ok(!r.hits.concat(r.near).includes("visuals"), q, "is not taken for walls that breathe", [r.hits, r.near]);
}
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
  ["passei mal", "pt", ""]
])
  ok((at(q, l).mixes[0] || [""]).slice(-1)[0] === to, q, to ? "leads to the mix with " + to : "names no other substance", at(q, l).mixes);
ok(at("do antidepressants block it").mixes.every(m => m.length === 2), "antidepressants", "is one of them, not all at once", at("do antidepressants block it").mixes); // prettier-ignore
ok(at("with alcohol and xanax").mixes.join() === "psilocybin,alcohol,benzodiazepines", "two names", "are one mix", at("with alcohol and xanax").mixes); // prettier-ignore
ok(at("alusinações", "pt").fixed[0]?.[1] === "alucinações", "alusinações", "is shown as it was read, with its accents", at("alusinações", "pt").fixed); // prettier-ignore
ok(at("does it cure baldness").key.join() === "baldness", "baldness", "is what PubMed is asked for", at("does it cure baldness").key);

ok(!/Loops/.test(at("o que é paralisia", "pt").lines.map(x => x.title).join()), "paralisia", "is not found in the word para", at("o que é paralisia", "pt").lines); // prettier-ignore

console.log(bad.map(x => "  FAIL " + x).join("\n") + (bad.length ? "\n" : "") + `${pass} passed, ${bad.length} failed`);
process.exit(bad.length || !pass ? 1 : 0);
