// Morphine / Morfina. What each field means: NOTES.md, "A substance".
substance({
  id: "morphine",
  cat: "opioid",
  color: "#bc7a52",
  name: { en: "Morphine", pt: "Morfina" },
  aka: ["morfina", "morf"],
  unit: { en: "mg oral / IV", pt: "mg oral / IV" },
  desc: {
    en: "The prototype opioid, extracted from opium poppy. The medical gold standard for severe pain. Produces profound analgesia, euphoria and sedation; the benchmark against which other opioids are measured.",
    pt: "O opioide protótipo, extraído da papoula. Padrão-ouro médico para dor intensa. Produz analgesia profunda, euforia e sedação; a referência para outros opioides."
  },
  look: {
    forms: [
      { k: "tablet", c: "#e9e3da", en: "Tablets", pt: "Comprimidos" },
      { k: "capsule", c: "#c97a5a|#f2ece3", en: "Beaded capsules", pt: "Cápsulas com grânulos" },
      { k: "ampoule", c: "#eaf3f6", en: "Clear ampoules", pt: "Ampolas transparentes" },
      { k: "syrup", c: "#dfe9ee", en: "Oral liquid", pt: "Solução oral" }
    ],
    en: "A medicine in many forms: small round tablets, capsules filled with beads, a clear or coloured liquid to swallow, and clear ampoules. The pure salt is a white crystalline powder. Colours depend on the maker and the strength.",
    pt: "Um remédio em muitas formas: comprimidos pequenos e redondos, cápsulas com grânulos, líquido transparente ou colorido para beber e ampolas transparentes. O sal puro é um pó branco e cristalino. As cores dependem do fabricante e da dose.",
    warn: {
      en: "Slow-release tablets and capsules hold many hours of medicine and look much like the fast ones, so mixing them up is dangerous. Tablets from outside a pharmacy may be counterfeits with fentanyl or nitazenes.",
      pt: "Comprimidos e cápsulas de liberação lenta guardam muitas horas de remédio e se parecem com os rápidos, então confundi-los é perigoso. Comprimidos de fora da farmácia podem ser falsos, com fentanil ou nitazenos."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–10mg (oral)",
      fx: {
        en: "Pain moves into the background, and mild warmth and contentment spread through the body. Thinking is a little slower and many people feel drowsy. For someone in pain, the relief is usually more noticeable than any pleasure.",
        pt: "A dor vai para o segundo plano, e um calor suave e uma sensação de bem-estar se espalham pelo corpo. O raciocínio fica um pouco mais lento e muita gente sente sono. Para quem tem dor, o alívio costuma ser mais perceptível do que qualquer prazer."
      },
      m: [0, 0, 0, 1, 2, 4, 3, 3, 1, 0, 1, 0, 0, 2, 1, 1, 2, 2, 4, 2, 2]
    },
    {
      id: "med",
      range: "15–30mg (oral)",
      fx: {
        en: "Strong pain relief with warmth, calm and clear sedation. Worries seem far away and attention drifts into daydreams. Movements and reactions are slow, and breathing becomes lighter without the person noticing.",
        pt: "Alívio forte da dor, com calor, calma e sedação clara. As preocupações parecem distantes e a atenção se perde em pensamentos soltos. Movimentos e reações ficam lentos, e a respiração fica mais fraca sem que a pessoa perceba."
      },
      m: [0, 0, 0, 1, 3, 3, 4, 3, 1, 1, 2, 0, 0, 4, 2, 1, 3, 3, 2, 4, 1]
    },
    {
      id: "high",
      range: "30mg+ (oral)",
      fx: {
        en: "Heavy sedation with nodding and little response to the surroundings. Breathing slows to a dangerous level, above all in people who do not take opioids regularly or who have also had alcohol, benzodiazepines or other sedatives. Without help this can lead to unconsciousness and death.",
        pt: "Sedação pesada, com cochilos e pouca resposta ao ambiente. A respiração desacelera a um nível perigoso, sobretudo em quem não usa opioides com regularidade ou também tomou álcool, benzodiazepínicos ou outros sedativos. Sem ajuda, pode levar a inconsciência e morte."
      },
      m: [0, 0, 0, 0, 2, 1, 4, 2, 0, 1, 2, 0, 0, 5, 3, 2, 4, 4, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "From mild sleepiness to being hard to wake. Driving is unsafe at any dose."],
      pt: ["Sonolência", "De um sono leve a ser difícil de acordar. Dirigir é inseguro em qualquer dose."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Constipation",
        "Nearly everyone gets it, and it does not fade with time. Treatment usually includes a laxative from the start."
      ],
      pt: ["Prisão de ventre", "Quase todos têm, e não passa com o tempo. O tratamento costuma incluir um laxante desde o início."]
    },
    {
      l: "123",
      d: 0,
      en: ["Itching", "Caused by histamine release, usually without a rash and not a true allergy."],
      pt: ["Coceira", "Causada pela liberação de histamina, em geral sem manchas na pele e sem ser alergia de verdade."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Common in the first days and stronger when moving around."],
      pt: ["Náusea e vômito", "Comuns nos primeiros dias e mais fortes ao se movimentar."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dizziness on standing", "Blood pressure can drop, so getting up slowly prevents falls."],
      pt: ["Tontura ao levantar", "A pressão pode cair, então levantar devagar evita quedas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Pinpoint pupils", "Very small pupils that do not widen in the dark."],
      pt: ["Pupilas puntiformes", "Pupilas muito pequenas que não se abrem no escuro."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dependence",
        "Regular use leads to tolerance and withdrawal, also in patients who take it exactly as prescribed. Reducing slowly with a doctor avoids most of it."
      ],
      pt: [
        "Dependência",
        "O uso regular leva a tolerância e abstinência, inclusive em quem toma como prescrito. Reduzir devagar com um médico evita a maior parte."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Slowed breathing",
        "Shallow, slow or irregular breaths, especially during sleep. Lung disease, sleep apnoea and sedatives raise the risk. Blue lips or not waking up means overdose: give naloxone and call an ambulance."
      ],
      pt: [
        "Respiração lenta",
        "Respiração curta, lenta ou irregular, sobretudo durante o sono. Doença pulmonar, apneia e sedativos aumentam o risco. Lábios azulados ou não acordar indicam overdose: aplique naloxona e chame a ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overdose",
        "Tiny pupils, blue lips, gurgling and no response. Naloxone reverses it for a while, and an ambulance is still needed."
      ],
      pt: [
        "Overdose",
        "Pupilas minúsculas, lábios azulados, gorgolejo e nenhuma resposta. A naloxona reverte por um tempo, e a ambulância continua necessária."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Choking on vomit",
        "Vomiting while sedated can block the airway. Turn the person onto their side and call an ambulance."
      ],
      pt: ["Engasgo com vômito", "Vomitar sedado pode bloquear as vias aéreas. Vire a pessoa de lado e chame a ambulância."]
    },
    ...hiddenSedatives("123")
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 18, med: 28, high: 38 },
    { t: "30m", low: 42, med: 58, high: 72 },
    { t: "1h", low: 58, med: 78, high: 90 },
    { t: "2h", low: 48, med: 68, high: 82 },
    { t: "3h", low: 32, med: 50, high: 66 },
    { t: "4h", low: 18, med: 34, high: 50 },
    { t: "5h", low: 8, med: 20, high: 36 },
    { t: "6h", low: 2, med: 10, high: 22 },
    { t: "8h", low: 0, med: 2, high: 8 },
    { t: "10h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid analgesic (natural)", pt: "Analgésico opioide (natural)" },
    mechanism: { en: "Mu-opioid receptor agonist", pt: "Agonista do receptor mu-opioide" },
    onset: { en: "15–60 min (oral); minutes (IV)", pt: "15–60 min (oral); minutos (IV)" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "3–5 hours", pt: "3–5 horas" },
    durationMin: 300,
    halfLife: { en: "~2–4 hours", pt: "~2–4 horas" },
    roa: { en: "Oral, IV, IM, subcutaneous", pt: "Oral, IV, IM, subcutânea" },
    tolerance: { en: "Builds quickly; physical dependence and withdrawal", pt: "Aumenta rápido; dependência física e abstinência" },
    toxicity: {
      en: "High; respiratory depression and overdose, compounded by other depressants",
      pt: "Alta; depressão respiratória e overdose, agravada por outros depressores"
    },
    firstUse: { en: "Isolated 1804 (Sertürner)", pt: "Isolada em 1804 (Sertürner)" },
    legal: { en: "Schedule II (US); prescription-only", pt: "Lista II (EUA); somente com receita" },
    dep: 5,
    toxScore: 4
  },
  mixing: ["opioid", "resp"],
  longTerm: {
    sev: 2,
    kind: "endocrine",
    en: "Long-term opioid use suppresses sex hormones — low testosterone, infertility, loss of bone density — and produces opioid-induced hyperalgesia, where pain sensitivity rises over time. Chronic constipation can progress to bowel obstruction.",
    pt: "O uso prolongado de opioides suprime hormônios sexuais — testosterona baixa, infertilidade, perda de densidade óssea — e produz hiperalgesia induzida por opioides, em que a sensibilidade à dor aumenta com o tempo. A constipação crônica pode evoluir para obstrução intestinal."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "WHO (2023) — Left behind in pain",
      url: "https://www.who.int/publications/b/68664",
      desc: {
        en: "WHO report on access to morphine for medical use and how to improve it safely",
        pt: "Relatório da OMS sobre o acesso à morfina para uso médico e como ampliá-lo com segurança"
      }
    },
    {
      ref: "Trescot et al. (2008) — Pain Physician",
      url: "https://pubmed.ncbi.nlm.nih.gov/18443637/",
      desc: { en: "Opioid pharmacology review", pt: "Revisão da farmacologia dos opioides" }
    },
    ...SEDATIVE_SOURCES
  ]
});
