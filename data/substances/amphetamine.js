// Amphetamine (Adderall) / Anfetamina (Adderall). What each field means: NOTES.md, "A substance".
substance({
  id: "amphetamine",
  cat: "stimulant",
  color: "#e8b048",
  name: { en: "Amphetamine (Adderall)", pt: "Anfetamina (Adderall)" },
  aka: ["adderall", "speed", "addy", "anfetamina", "dexedrine", "uppers", "bola"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A classic amphetamine stimulant that releases dopamine and noradrenaline. Prescribed for ADHD and narcolepsy. Produces sustained focus, energy, and mild euphoria.",
    pt: "Estimulante anfetamínico clássico que libera dopamina e noradrenalina. Prescrito para TDAH e narcolepsia. Produz foco sustentado, energia e euforia leve."
  },
  look: {
    forms: [
      { k: "tablet", c: "#5f93d6", en: "Blue tablets", pt: "Comprimidos azuis" },
      { k: "tablet", c: "#ef9a52", en: "Orange tablets", pt: "Comprimidos laranja" },
      { k: "capsule", c: "#e08a3a|#f6d9b4", en: "Beaded capsules", pt: "Cápsulas com grânulos" },
      { k: "paste", c: "#efe4d2", en: "Street speed", pt: "Speed de rua" }
    ],
    en: "As medicine it comes as small round tablets, often blue, orange or peach, or as capsules filled with tiny coloured beads. Street ‘speed’ is a white, off-white, pinkish or yellowish powder or damp paste with a sharp chemical or fishy smell and a bitter taste.",
    pt: "Como remédio, vem em pequenos comprimidos redondos, muitas vezes azuis, laranja ou pêssego, ou em cápsulas com grânulos coloridos. O “speed” de rua é um pó ou pasta úmida branca, esbranquiçada, rosada ou amarelada, com cheiro químico forte ou de peixe e gosto amargo.",
    warn: {
      en: "Counterfeit Adderall can look identical to the real tablet and often contains methamphetamine or fentanyl. Street speed is usually cut heavily, most often with caffeine.",
      pt: "Adderall falsificado pode ser idêntico ao verdadeiro e muitas vezes contém metanfetamina ou fentanil. O speed de rua costuma ser muito misturado, principalmente com cafeína."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–10mg",
      fx: {
        en: "Attention holds more easily, tasks feel less tedious and energy is steadier. The change is modest: more awake, a bit more motivated, slightly less hungry. People treated for ADHD often describe feeling calmer and less scattered rather than speeded up.",
        pt: "A atenção se mantém com mais facilidade, as tarefas ficam menos cansativas e a energia, mais estável. A mudança é modesta: mais desperto, um pouco mais motivado, com um pouco menos de fome. Quem trata TDAH costuma descrever mais calma e menos dispersão, não aceleração."
      },
      m: [0, 0, 0, 1, 1, 5, 2, 1, 1, 0, 0, 1, 3, 0, 1, 2, 0, 1, 5, 1, 1]
    },
    {
      id: "med",
      range: "15–25mg",
      fx: {
        en: "Clear stimulation with confidence, faster talking, strong drive and mild euphoria. Long tasks feel absorbing. The same push can lock attention onto the wrong thing, shorten the temper, and hide tiredness, hunger and thirst for hours.",
        pt: "Estimulação clara, com confiança, fala mais rápida, muito impulso e euforia leve. Tarefas longas ficam envolventes. O mesmo empurrão pode prender a atenção na coisa errada, encurtar a paciência e esconder cansaço, fome e sede por horas."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 2, 1, 0, 1, 1, 4, 0, 1, 3, 0, 2, 4, 2, 1]
    },
    {
      id: "high",
      range: "30–60mg+",
      fx: {
        en: "Stimulation outruns any benefit. Thoughts race, the body cannot settle, and anxiety, suspicion or repetitive behaviour appear. The heart works hard and sleep may be impossible for a night or more. A pronounced crash follows, with exhaustion and low mood.",
        pt: "A estimulação passa de qualquer benefício. Os pensamentos disparam, o corpo não sossega e surgem ansiedade, desconfiança ou comportamento repetitivo. O coração trabalha forte e dormir pode ser impossível por uma noite ou mais. Depois vem uma queda acentuada, com exaustão e humor baixo."
      },
      m: [0, 0, 0, 1, 1, 3, 3, 2, 1, 0, 1, 3, 5, 0, 2, 4, 1, 3, 2, 3, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "Meals get skipped without noticing. With regular use this leads to weight loss."],
      pt: ["Perda de apetite", "A pessoa pula refeições sem perceber. Com uso regular isso leva a perda de peso."]
    },
    {
      l: "123",
      d: 0,
      en: ["Trouble sleeping", "Slight if taken early in the day; complete sleeplessness at high doses."],
      pt: ["Dificuldade para dormir", "Leve se tomada cedo; insônia total em doses altas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dry mouth", "Together with teeth grinding this wears down the teeth over time."],
      pt: ["Boca seca", "Junto com o bruxismo, desgasta os dentes com o tempo."]
    },
    {
      l: "123",
      d: 0,
      en: ["Faster heartbeat, higher blood pressure", "Mild at treatment doses, with pounding or irregular beats at high ones."],
      pt: [
        "Coração acelerado e pressão mais alta",
        "Leve em doses de tratamento, com batidas fortes ou irregulares em doses altas."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Cold fingers and toes", "Narrowed blood vessels make hands and feet cold or numb."],
      pt: ["Dedos frios", "Os vasos estreitados deixam mãos e pés frios ou dormentes."]
    },
    {
      l: "23",
      d: 0,
      en: ["Jaw tension", "From tightness to compulsive clenching and grinding."],
      pt: ["Tensão na mandíbula", "De um leve aperto a ranger de dentes compulsivo."]
    },
    {
      l: "23",
      d: 0,
      en: ["Comedown", "Irritability and tiredness after medium doses; a real crash with low mood after high ones."],
      pt: ["Descida", "Irritação e cansaço depois de doses médias; uma queda de verdade, com humor baixo, depois das altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Anxiety and restlessness", "From inner tension to agitation that makes sitting still impossible."],
      pt: ["Ansiedade e inquietação", "De tensão interna a uma agitação que impede ficar sentado."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Chest pain or irregular heartbeat",
        "Heart attack, stroke and dangerous rhythms can occur, including in young people. Call an ambulance."
      ],
      pt: [
        "Dor no peito ou batimento irregular",
        "Infarto, AVC e arritmias perigosas podem ocorrer, inclusive em jovens. Chame a ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overheating",
        "The body heats up faster than it can cool. Hot skin with confusion is an emergency: call an ambulance and cool the person down."
      ],
      pt: [
        "Superaquecimento",
        "O corpo esquenta mais rápido do que consegue esfriar. Pele quente com confusão é emergência: chame a ambulância e resfrie a pessoa."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Paranoia or psychosis",
        "Hearing voices or feeling persecuted, mostly after high doses or nights without sleep. It usually clears once the drug wears off and the person sleeps. If it does not, get medical help."
      ],
      pt: [
        "Paranoia ou psicose",
        "Ouvir vozes ou se sentir perseguido, sobretudo após doses altas ou noites sem dormir. Costuma passar quando a droga sai e a pessoa dorme. Se não passar, procure atendimento médico."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Lasting brain effects", "Repeated high doses may cause lasting problems with memory, mood and attention."],
      pt: ["Efeitos duradouros no cérebro", "Doses altas repetidas podem causar problemas duradouros de memória, humor e atenção."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 12, med: 18, high: 25 },
    { t: "1h", low: 30, med: 48, high: 62 },
    { t: "2h", low: 50, med: 72, high: 85 },
    { t: "3h", low: 52, med: 75, high: 88 },
    { t: "4h", low: 48, med: 70, high: 82 },
    { t: "6h", low: 34, med: 52, high: 68 },
    { t: "8h", low: 18, med: 32, high: 48 },
    { t: "10h", low: 6, med: 15, high: 28 },
    { t: "12h", low: 1, med: 5, high: 12 },
    { t: "16h", low: 0, med: 0, high: 4 },
    { t: "20h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (amphetamine)", pt: "Estimulante (anfetamina)" },
    mechanism: {
      en: "Dopamine & noradrenaline releaser / reuptake inhibitor",
      pt: "Liberador / inibidor de recaptação de dopamina e noradrenalina"
    },
    onset: { en: "20–60 min", pt: "20–60 min" },
    peak: { en: "2–3 hours", pt: "2–3 horas" },
    duration: { en: "4–8 hours (IR); 10–12h (XR)", pt: "4–8 horas (IR); 10–12h (XR)" },
    durationMin: 480,
    halfLife: { en: "~10–12 hours", pt: "~10–12 horas" },
    roa: { en: "Oral (primarily), insufflated", pt: "Oral (principalmente), insuflado" },
    tolerance: { en: "Builds within weeks; psychological dependence", pt: "Aumenta em semanas; dependência psicológica" },
    toxicity: {
      en: "Moderate; cardiovascular strain; neurotoxic at high/frequent doses",
      pt: "Moderada; sobrecarga cardiovascular; neurotóxico em doses altas/frequentes"
    },
    firstUse: { en: "Synthesised 1887; medical use 1930s", pt: "Sintetizada em 1887; uso médico nos anos 1930" },
    legal: { en: "Schedule II (US); prescription-only", pt: "Lista II (EUA); somente com receita" },
    dep: 3,
    toxScore: 3
  },
  reagents: [
    { r: "Marquis", en: "Orange → brown", pt: "Laranja → marrom", c: "#b5651d" },
    { r: "Mecke", en: "No reaction/yellow", pt: "Sem reação/amarelo", c: "#cba84a" },
    { r: "Simon's", en: "No reaction (vs meth)", pt: "Sem reação (vs meta)", c: "#caa14a" }
  ],
  mixing: ["stim", "vaso", "thermo", "sero_mild"],
  longTerm: {
    sev: 2,
    kind: "cardio",
    en: "Sustained high doses damage dopamine nerve terminals and strain the heart — cardiomyopathy and arrhythmia are documented with long-term heavy use. Jaw clenching wears down teeth. At prescribed doses these risks are much lower but not zero.",
    pt: "Doses altas mantidas danificam terminais nervosos de dopamina e sobrecarregam o coração — cardiomiopatia e arritmia são documentadas no uso pesado prolongado. Ranger de dentes desgasta os dentes. Em doses prescritas esses riscos são bem menores, mas não nulos."
  },
  lasting: { sev: 2, kind: "stimpsych" },
  sources: [
    {
      ref: "Berman et al. (2009) — Molecular Psychiatry",
      url: "https://doi.org/10.1038/mp.2008.90",
      desc: {
        en: "Review of possible harms of amphetamine treatment to brain and behaviour",
        pt: "Revisão dos possíveis danos do tratamento com anfetamina ao cérebro e ao comportamento"
      }
    }
  ]
});
