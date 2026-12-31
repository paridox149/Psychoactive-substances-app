/* ===== Ask the guide =====
   Finds, for a question typed on a substance's page, the prepared answer in data/answers/ and the lines of the page that fit it. Nothing
   is written here by a machine: a reader only ever sees text that was prepared and checked, or is told that there is none. The question is
   read on the device and never stored. No drawing in this file; try it with   node tools/ask.mjs --ask psilocybin "your question"

   prepared(id, {checked, names, list}): the answers for one substance. checked is the day the sources were last read. names: the sources,
   {DOI: "Author et al. (year) — Journal"}, or a web address where there is no DOI. Each answer has
     id      its own short name
     about   its group, see ASK_GROUPS
     q       the question, {en, pt}
     ask     other ways to ask it, {en, pt}, separated by |. Not shown; capitals, accents, plurals and small slips do not matter
     a       the answer, {en, pt}, about 60 to 110 words. It never says anything milder than the page does
     sure    how well it is supported, see ASK_SURE
     src     its sources, as they stand in names
     sos     true when the answer describes something that can become an emergency: the way to Emergency is then shown with it */
const PREPARED = {};
function prepared(id, d) {
  PREPARED[id] = d;
}
const ASK_GROUPS = [
  { id: "effects", en: "What you see and feel", pt: "O que se vê e se sente" },
  { id: "body", en: "Body", pt: "Corpo" },
  { id: "hard", en: "Difficult trips and lasting problems", pt: "Viagens difíceis e problemas duradouros" },
  { id: "mind", en: "Mind and lasting problems", pt: "Mente e problemas duradouros" },
  { id: "danger", en: "Dangers", pt: "Perigos" },
  { id: "mushroom", en: "The mushroom", pt: "O cogumelo" },
  { id: "sold", en: "What is sold", pt: "O que é vendido" },
  { id: "after", en: "Afterwards", pt: "Depois" },
  { id: "medicine", en: "Research and medicine", pt: "Pesquisa e medicina" }
];
const ASK_SURE = {
  established: { en: "Well supported", pt: "Bem sustentado", dEn: "Several studies agree.", dPt: "Vários estudos concordam." },
  mixed: {
    en: "Partly known",
    pt: "Conhecido em parte",
    dEn: "Studies disagree, or have clear limits.",
    dPt: "Os estudos discordam ou têm limites claros."
  },
  thin: {
    en: "Little evidence",
    pt: "Pouca evidência",
    dEn: "Few, small or indirect studies.",
    dPt: "Estudos poucos, pequenos ou indiretos."
  }
};

// Words of a question that say nothing about its subject. Wider and narrower than WORDS.skip: "sleep" or "music" count here.
const ASK_SKIP = new Set(
  split1(
    "a|an|the|and|or|with|without|of|on|in|at|to|from|for|by|as|is|are|was|were|be|been|being|it|its|this|that|these|those|i|im|ive|me|my|you|your|he|she|his|her|him|they|them|their|we|us|our|someone|somebody|anyone|anybody|people|person|persons|can|cant|could|should|would|will|wont|do|does|did|dont|doesnt|didnt|not|no|yes|if|when|while|after|before|then|than|so|just|have|has|had|having|take|takes|taking|taken|took|use|using|used|uses|user|drug|drugs|substance|what|whats|which|who|why|how|where|there|about|any|some|more|most|very|really|much|many|get|gets|getting|got|make|makes|making|made|cause|causes|causing|caused|give|gives|happen|happens|happening|happened|know|known|tell|explain|question|answer|please|also|only|even|still|like|thing|things|something|anything|reason|possible|true|common|often|usually|normal|normally|effect|effects|feel|feels|feeling|felt|seem|seems|become|becomes|go|goes|going|start|starts|high|trip|trips|tripping|tripped|mushroom|mushrooms|shroom|shrooms|magic|hour|hours|minute|minutes|say|says|think|people|one|two|other|affect|affects|influence|cannot|might|may|must|need|look|looks|try|want|am|come|show|shows|up|out|likely|afterwards|likes|every|everyone|everybody|ever|actually|bit|lot|big|huge|ok|okay|too|during|each|per|till|until|since|because|already|again|once|twice|way|such|else|mean|means|theyre|youre|hes|shes|whos|id|ill|weve|let|find|put|keep|kept|new|little|enough|now|today|yesterday|tonight|guide|app|mix|mixed|mixing|combine|combined|combining|together|friend|friends" +
      "|o|os|as|um|uma|uns|umas|e|ou|de|do|da|dos|das|no|na|nos|nas|em|com|sem|por|para|pra|pro|ao|aos|que|se|eu|meu|minha|meus|minhas|voce|ele|ela|eles|elas|dele|dela|feito|feita|isso|isto|esse|essa|este|esta|estes|estas|aquilo|alguem|pessoa|pessoas|gente|posso|pode|podem|poder|deve|devo|devem|sao|foi|era|ser|estar|estou|ta|to|nao|sim|quando|depois|antes|enquanto|mais|menos|muito|muita|muitos|tao|tomar|tomei|tomou|tomando|toma|tomada|usar|usei|usou|usando|uso|droga|drogas|substancia|qual|quais|como|porque|onde|quanto|quanta|quantos|quem|sobre|algum|alguma|alguns|qualquer|causa|causar|causam|causou|dar|dao|faz|fazer|fazem|fica|ficam|ficar|acontece|acontecer|acontecem|existe|tem|ter|tenho|ha|saber|sabe|explica|explicar|pergunta|resposta|tambem|ainda|so|coisa|coisas|motivo|razao|possivel|verdade|comum|frequencia|frequente|normal|efeito|efeitos|sentir|sinto|sente|parece|parecem|viagem|viagens|cogumelo|cogumelos|magico|magicos|hora|horas|minuto|minutos|dizer|diz|acho|um|dois|outro|outra|afeta|afetar|deixa|deixar|comeca|comecar|quero|preciso|vou|vai|ver|tomo|ficou|tanto|tanta|sei|precisa|mesmo|toda|todo|todos|todas|sempre|ja|bem|enorme|durante|cada|ate|desde|dessa|desse|disso|nisso|nessa|nesse|vez|vezes|tipo|quantas|mim|comigo|algo|nada|nunca|ok|agora|hoje|ontem|quer|querer|significa|seria|sera|pouco|pouca|suficiente|novo|nova|novos|achar|colocar|esses|essas|deles|delas|guia|aplicativo|mal|maus|passar|passa|faco|misturar|misturo|misturei|mistura|combinar|junto|juntos|amigo|amiga|amigos|estao|dessas|desses|tinha|tive|teve|fui|fiz|fez"
  )
);
// Words that fit many answers: they count, but little.
const ASK_LIGHT = new Set(
  split1(
    "danger|dangerous|risk|risks|risky|riskier|safe|safely|help|helps|helped|better|worse|worst|good|cure|cures|problem|problems|condition|week|weeks|month|months|later|year|years|day|days|night|amount|block|blocks|increase|increases|raise|raises|reduce|see|seeing|work|works|working|long|last|lasts|lasting|duration|move|people|damage|against|different|difference|strong|stronger|snort|snorts|snorted|snorting|line|lines|person|disease|size|fraco|weak|scared|matter|bad|real|really" +
      "|perigo|perigoso|perigosa|risco|arriscado|seguro|segura|ajuda|ajudar|ajudam|melhor|pior|bom|boa|cura|curar|problema|problemas|doenca|semana|semanas|mes|meses|ano|anos|dia|dias|noite|quantidade|corta|aumenta|aumentar|diminui|funciona|funcionar|dura|durar|duram|duracao|mexer|mexe|dano|danos|contra|diferente|diferenca|forte|tempo|cheira|cheirar|cheirando|cheirei|cheirou|linha|carreira"
  )
);
// "He is not breathing" is about a body, "walls breathing" is not: alone, these lead only to answers about danger.
const ASK_BODY = new Set(split1("breath|breathe|breathes|breathing|respira|respirar|respiram|respirando|respiracao"));
// "How long" is one idea, and "tempo" alone is another.
const askWords = t =>
  wordsOf(
    plain(t)
      .replace(/\bhow long\b/g, "duration")
      .replace(/\bquanto tempo\b/g, "duracao")
  );
// The same word in another form: vomit and vomiting, alucinação and alucinações. 0 = another word.
function sameWord(a, b) {
  if (a === b) return 1;
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  const long = Math.max(a.length, b.length),
    short = Math.min(a.length, b.length);
  if (n === short && (n > 3 ? long - short < 6 : n === 3 && long - short < 4)) return 0.95;
  if (n < 4) return 0;
  return n / long >= (n < 5 ? 0.75 : 0.63) ? 0.85 : 0;
}

// The lines of the page itself, each with the section it stands in (NAV in js/ui/app.js).
function pageLines(s, lang) {
  const out = [],
    add = (to, title, text) => text && out.push({ to, title, text });
  (s.se || []).forEach(x => add("fx", x[lang][0], x[lang][1]));
  (s.doses || []).forEach(d => d.fx && add("fx", "", d.fx[lang]));
  if (s.micro && s.micro.char) add("fx", "Microdose", s.micro.char[lang]);
  if (s.look) {
    add("look", "", s.look[lang]);
    if (s.look.warn) add("look", "", s.look.warn[lang]);
  }
  if (s.longTerm) add("risk", "", s.longTerm[lang]);
  return out;
}
// Reads and weighs the prepared answers of one substance once. A rare word says more about a question than a frequent one.
const ASK_READY = {};
function askReady(id) {
  if (ASK_READY[id]) return ASK_READY[id];
  const s = byId(id),
    own = new Set([s.name.en, s.name.pt].concat(s.aka || [], MORE[id] || []).flatMap(wordsOf)),
    clean = t => askWords(t).filter(w => !ASK_SKIP.has(w) && !own.has(w) && !/^\d+$/.test(w)),
    whole = t => askWords(t).filter(w => !/^\d+$/.test(w)),
    docs = ((PREPARED[id] || {}).list || []).map(x => {
      const ways = l => split1(x.ask[l] + "|" + x.q[l]);
      return {
        id: x.id,
        sos: !!x.sos,
        first: new Set(clean(ways("en").concat(ways("pt")).join(" | "))),
        // The words a slip may stand for: only those of the reader's language
        spelt: { en: new Set(clean(ways("en").join(" | "))), pt: new Set(clean(ways("pt").join(" | "))) },
        rest: new Set(clean(x.a.en + " " + x.a.pt)),
        said: ways("en")
          .concat(ways("pt"))
          .map(p => ({ all: whole(p), key: clean(p) }))
          .filter(p => p.all.length > 1 || (p.all.length && !ASK_SKIP.has(p.all[0])))
      };
    }),
    seen = {};
  docs.forEach(d => new Set([...d.first, ...d.rest]).forEach(w => (seen[w] = (seen[w] || 0) + (d.first.has(w) ? 1 : 0.5))));
  const weigh = w => Math.log(1 + docs.length / (seen[w] || 0.5)) * (ASK_LIGHT.has(w) ? 0.25 : 1);
  return (ASK_READY[id] = { docs, own, clean, whole, weigh, words: Object.keys(seen) });
}
// The word as the answers spell it, with its accents.
const spelling = (id, lang, w) =>
  PREPARED[id].list.flatMap(x => (x.ask[lang] + " " + x.q[lang]).match(/[\p{L}\d]+/gu)).find(v => plain(v) === w) || w;
// "Does it help with depression?" asks about an effect. The search reads "help" as a call for help, and in any other form it stays one: the
// question must begin with the substance as the one who helps. Gives the question without that word, or null.
function helpsWith(q, id) {
  const w = wordsOf(plain(q)),
    it = x => /^(it|microdos\w+|psychedelics?|psicodelicos?)$/.test(x) || askReady(id).own.has(x);
  let i = /^(does|can|could|will|would|a|o|os|as)$/.test(w[0]) ? 1 : 0;
  while (w[i] && it(w[i])) i++;
  const en = i > 1 && w[i] === "help" && /^(does|can|could|will|would)$/.test(w[0]),
    pt = /^ajudam?$/.test(w[i]) && (/^(quem|contra)$/.test(w[i + 1]) || (w[i + 1] === "a" && /[ai]r$/.test(w[i + 2])));
  return en || pt ? w.filter((_, j) => j !== i).join(" ") : null;
}
// The substances and medicines a question names in full: for each name, the ids it may stand for ("antidepressant" is three). The search also
// completes the last word (boa: Boa noite, Cinderela) and reads a lone E as ecstasy; "É perigoso?" means neither. One letter counts only at
// the end, after "with".
function askNamed(q) {
  const w = wordsOf(plain(q)),
    out = [];
  for (let i = 0; i < w.length; i++)
    for (let to = Math.min(w.length, i + 4); to > i; to--) {
      const k = letters(w.slice(i, to).join("")),
        o = (k.length > 1 || (to === w.length && /^(with|com|and|plus)$/.test(w[i - 1]))) && known().get(k);
      if (!o || !o.ids.length) continue;
      out.push(o.ids);
      i = to - 1;
      break;
    }
  return out;
}
/* {q, danger, crisis, hits, open, near, lines, mixes, parts, fixed, unknown, key}
   danger, crisis, parts: as readQuery reads them; with crisis there is nothing else, only the crisis line
   hits: ids of answers that fit the question, the best first; open: the first one fits well enough to be shown at once
   near: the closest ones when none fits; lines: lines of the page that hold the words of the question
   mixes: lists of ids for Mix, this substance with the others it names; several when a name may stand for several
   fixed: [[typed, read as]], slips that were put right, to be shown; unknown: words that no answer and no line holds
   key: the words that name the subject of the question, for a search elsewhere */
function askGuide(id, text, lang) {
  const q = (text || "").trim(),
    r = {
      q,
      danger: false,
      crisis: false,
      hits: [],
      open: false,
      near: [],
      lines: [],
      mixes: [],
      parts: [],
      fixed: [],
      unknown: [],
      key: []
    };
  if (!q || !byId(id)) return r;
  const read = readQuery(q, lang);
  const calm = helpsWith(q, id);
  r.danger = read.danger && (calm === null || readQuery(calm, lang).danger);
  r.crisis = read.crisis;
  if (r.crisis) return r;
  // "Passei mal" is no question about MAL, and "dor nos dentes" none about NOS
  const named = askNamed(lang === "pt" ? q.replace(/\bnos\b/g, "") : q)
    .filter(ids => ids.indexOf(id) < 0)
    .map(ids => ids.filter(x => read.guess.indexOf(x) < 0 && read.score[x] > 80 && (x !== "mal" || lang === "en" || /\bMAL\b/.test(q))))
    .filter(ids => ids.length);
  if (named.length)
    r.mixes = named
      .slice(0, 5)
      .reduce((all, ids) => all.flatMap(m => ids.map(x => (m.indexOf(x) < 0 ? m.concat(x) : m))), [[id]])
      .slice(0, 6);
  r.parts = read.parts.filter(p => (p.id === null || p.id === id) && !p.guess);
  const A = askReady(id),
    typed = Array.from(new Set(A.clean(q))),
    all = A.whole(q);
  // What each typed word may mean among the words of the answers: {word: closeness}
  const means = typed.map(w => {
    const m = {};
    A.words.forEach(v => {
      const c = sameWord(w, v);
      if (c) m[v] = c;
    });
    if (!Object.keys(m).length && mayMiss(w)) {
      let best = mayMiss(w) + 1,
        to = [];
      new Set(A.docs.flatMap(d => [...d.spelt[lang]])).forEach(v => {
        if (v.length < 4 || v[0] !== w[0]) return;
        const c = slips(w, v)[0];
        if (c < best) [best, to] = [c, []];
        if (c === best && c <= mayMiss(w)) to.push(v);
      });
      to.forEach(v => (m[v] = 0.8));
      if (to.length) r.fixed.push([w, spelling(id, lang, to[0])]);
    }
    return m;
  });
  r.key = typed.filter(w => !ASK_LIGHT.has(w)).map(w => (r.fixed.find(f => f[0] === w) || [w, w])[1]);
  const weight = typed.map((w, i) => {
      const at = Object.keys(means[i]);
      return at.length ? Math.max(...at.map(A.weigh)) * (ASK_LIGHT.has(w) ? 0.4 : 1) : A.weigh("") * (ASK_LIGHT.has(w) ? 0.15 : 0.6);
    }),
    total = weight.reduce((a, b) => a + b, 0) || 1,
    // The words of a phrase one after the other, as they were typed
    inRow = p => all.some((_, i) => i + p.length <= all.length && p.every((x, j) => sameWord(all[i + j], x)));
  const found = A.docs
    .map(d => {
      let strong = 0,
        weak = 0;
      typed.forEach((w, i) => {
        let a = 0,
          b = 0;
        Object.keys(means[i]).forEach(v => {
          if (d.first.has(v)) a = Math.max(a, means[i][v]);
          else if (d.rest.has(v)) b = Math.max(b, means[i][v]);
        });
        if (a) strong += a * weight[i];
        else weak += b * weight[i];
      });
      // A phrase of the list found whole counts more than its words scattered over the question
      let said = 0,
        row = false;
      d.said.forEach(p => {
        const here = inRow(p.all);
        if (here || (p.key.length && p.key.every(x => typed.some((w, i) => w === x || means[i][x]))))
          said = Math.max(said, here ? p.all.length : p.key.length);
        row = row || (here && (p.all.length > 1 || !p.key.length));
      });
      // What else the question holds that this answer does not speak of
      const left = typed.filter((w, i) => !ASK_LIGHT.has(w) && !Object.keys(means[i]).some(v => d.first.has(v))).length;
      return {
        id: d.id,
        sos: d.sos,
        left,
        strong: strong / total,
        cover: (strong + weak * 0.4) / total,
        score: strong + weak * 0.4 + 0.6 * said,
        said,
        row
      };
    })
    .filter(x => x.score > 0 && (x.sos || x.row || !typed.some(w => ASK_BODY.has(w))))
    .sort((a, b) => b.score - a.score);
  const fits = found.filter(x => (x.strong >= 0.5 && (x.said || x.strong >= 0.75)) || (x.row && x.left < 2));
  r.hits = fits
    .filter(x => x.score >= fits[0].score * 0.6)
    .slice(0, 4)
    .map(x => x.id);
  r.open = fits.length > 0 && (fits[0].cover >= 0.7 || (fits[0].row && !fits[0].left));
  if (!r.hits.length)
    r.near = found
      .filter(x => x.strong >= 0.25)
      .slice(0, 3)
      .map(x => x.id);
  if (!typed.length) return r;
  r.lines = pageLines(byId(id), lang)
    .map(l => {
      const has = askWords(l.title + " " + l.text).filter(w => !ASK_SKIP.has(w)), // "para" is not the start of "paralisia"
        sum = typed.reduce((n, w, i) => n + Math.max(...has.map(v => Math.max(sameWord(w, v), means[i][v] || 0))) * weight[i], 0);
      return Object.assign({ cover: sum / total, has }, l);
    })
    .filter(l => l.cover >= 0.7)
    .sort((a, b) => b.cover - a.cover)
    .slice(0, 2);
  typed.forEach((w, i) => {
    if (w.length > 2 && !Object.keys(means[i]).length && !r.lines.some(l => l.has.some(v => sameWord(w, v)))) r.unknown.push(w);
  });
  r.lines = r.lines.map(l => ({ to: l.to, title: l.title, text: l.text }));
  return r;
}
