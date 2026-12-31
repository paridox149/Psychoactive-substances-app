// Oxycodone (OxyContin) / Oxicodona (OxyContin). What each field means: NOTES.md, "A substance".
substance({
  id: "oxycodone",
  cat: "opioid",
  color: "#d9a05e",
  name: { en: "Oxycodone (OxyContin)", pt: "Oxicodona (OxyContin)" },
  aka: ["oxy", "oxcontin", "oxycontin", "oxicodona", "percocet", "roxy", "perc"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A strong semi-synthetic opioid painkiller central to the opioid crisis. Produces warmth, euphoria and sedation. High addiction potential; extended-release tablets are dangerous if crushed.",
    pt: "Analgésico opioide semissintético forte, central na crise dos opioides. Produz calor, euforia e sedação. Alto potencial de dependência; comprimidos de liberação prolongada são perigosos se triturados."
  },
  look: {
    forms: [
      { k: "tablet", c: "#f0c987", en: "Prescription tablets", pt: "Comprimidos de receita" },
      { k: "tablet", c: "#7fb6dd", en: "Blue ‘M30’ fakes", pt: "Falsos “M30” azuis" },
      { k: "capsule", c: "#e9d3a4|#f7f2e6", en: "Capsules", pt: "Cápsulas" }
    ],
    en: "Small round tablets whose colour changes with brand and strength, plus capsules and an oral liquid for fast release. Slow-release tablets such as OxyContin are coated, stamped and coloured by strength.",
    pt: "Comprimidos pequenos e redondos cuja cor muda conforme a marca e a dose, além de cápsulas e solução oral de ação rápida. Os de liberação lenta, como o OxyContin, são revestidos, gravados e coloridos conforme a dose.",
    warn: {
      en: "Small blue tablets marked ‘M’ and ‘30’ are among the most counterfeited pills, and the fakes usually contain fentanyl or a nitazene. They cannot be told apart by eye, so any tablet from outside a pharmacy should be treated as if it held fentanyl.",
      pt: "Os comprimidos azuis marcados com “M” e “30” estão entre os mais falsificados, e os falsos costumam conter fentanil ou um nitazeno. Não dá para distinguir a olho, então qualquer comprimido de fora da farmácia deve ser tratado como se tivesse fentanil."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–10mg",
      fx: {
        en: "Pain eases, the body feels pleasantly warm and mood lifts slightly. People often describe contentment and a little more sociability before drowsiness sets in. Thinking stays mostly clear.",
        pt: "A dor alivia, o corpo fica agradavelmente quente e o humor sobe um pouco. É comum descrever contentamento e um pouco mais de sociabilidade antes de o sono chegar. O raciocínio segue quase todo claro."
      },
      m: [0, 0, 0, 1, 2, 4, 3, 3, 1, 0, 1, 0, 0, 2, 1, 1, 2, 2, 4, 2, 2]
    },
    {
      id: "med",
      range: "15–30mg",
      fx: {
        en: "Obvious euphoria, warmth and relaxation with noticeable sedation. Problems and pain feel unimportant. This rewarding state is what drives misuse, and it fades with tolerance faster than the breathing risk does.",
        pt: "Euforia evidente, calor e relaxamento com sedação perceptível. Problemas e dor parecem sem importância. Esse estado prazeroso é o que leva ao abuso, e ele diminui com a tolerância mais rápido do que o risco respiratório."
      },
      m: [0, 0, 0, 1, 3, 3, 4, 3, 1, 1, 1, 0, 0, 3, 2, 1, 3, 3, 2, 4, 1]
    },
    {
      id: "high",
      range: "40mg+",
      fx: {
        en: "Heavy sedation and nodding, with breathing that slows to a dangerous rate. Someone may seem to be snoring in a deep sleep while they are running out of oxygen. The risk of death is greatest without tolerance, after a break, or with alcohol or benzodiazepines.",
        pt: "Sedação pesada e cochilos, com a respiração caindo a um ritmo perigoso. A pessoa pode parecer roncar em sono profundo enquanto fica sem oxigênio. O risco de morte é maior sem tolerância, depois de uma pausa ou com álcool ou benzodiazepínicos."
      },
      m: [0, 0, 0, 0, 2, 1, 4, 2, 0, 2, 2, 0, 0, 5, 3, 2, 4, 4, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Mild at first, heavy with more. Reactions slow down enough to make driving unsafe."],
      pt: ["Sonolência", "Leve no início, pesada em doses maiores. As reações ficam lentas a ponto de tornar dirigir inseguro."]
    },
    {
      l: "123",
      d: 0,
      en: ["Constipation", "Builds up with every day of use and rarely improves without treatment."],
      pt: ["Prisão de ventre", "Piora a cada dia de uso e raramente melhora sem tratamento."]
    },
    {
      l: "123",
      d: 0,
      en: ["Itching", "Itchy skin, often on the face and nose, from histamine release."],
      pt: ["Coceira", "Pele coçando, muitas vezes no rosto e no nariz, por liberação de histamina."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Affects some people at low doses and many at higher ones."],
      pt: ["Náusea e vômito", "Afetam algumas pessoas em doses baixas e muitas nas mais altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Pinpoint pupils", "Tiny pupils even in dim light."],
      pt: ["Pupilas puntiformes", "Pupilas minúsculas mesmo com pouca luz."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dependence",
        "Can develop within weeks, including with a prescription. Withdrawal brings aches, sweating, diarrhoea and insomnia."
      ],
      pt: ["Dependência", "Pode surgir em semanas, inclusive com receita. A abstinência traz dores, suor, diarreia e insônia."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Slowed breathing",
        "Slow or shallow breaths that the person does not feel. Worse in sleep and with any other sedative. Blue lips or not waking up means overdose: give naloxone and call an ambulance."
      ],
      pt: [
        "Respiração lenta",
        "Respiração lenta ou curta que a pessoa não sente. Pior no sono e com qualquer outro sedativo. Lábios azulados ou não acordar indicam overdose: aplique naloxona e chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Damaged slow-release tablets",
        "A broken or chewed slow-release tablet lets out up to 12 hours of medicine at once, a common cause of accidental overdose."
      ],
      pt: [
        "Comprimido de liberação lenta danificado",
        "Um comprimido de liberação lenta quebrado ou mastigado solta até 12 horas de remédio de uma vez, causa comum de overdose acidental."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overdose",
        "Unresponsive, blue or grey lips, snoring or gurgling. Give naloxone, call an ambulance and support breathing."
      ],
      pt: [
        "Overdose",
        "Sem resposta, lábios azulados ou cinza, ronco ou gorgolejo. Aplique naloxona, chame a ambulância e ajude a respiração."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Choking on vomit", "Vomiting while unconscious blocks the airway. Keep the person on their side."],
      pt: ["Engasgo com vômito", "Vomitar inconsciente bloqueia as vias aéreas. Mantenha a pessoa de lado."]
    },
    ...hiddenSedatives("123")
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 15, med: 22, high: 30 },
    { t: "30m", low: 40, med: 55, high: 68 },
    { t: "1h", low: 58, med: 75, high: 88 },
    { t: "2h", low: 52, med: 72, high: 85 },
    { t: "3h", low: 40, med: 58, high: 72 },
    { t: "4h", low: 26, med: 42, high: 58 },
    { t: "6h", low: 10, med: 22, high: 38 },
    { t: "8h", low: 2, med: 10, high: 22 },
    { t: "10h", low: 0, med: 3, high: 10 },
    { t: "12h", low: 0, med: 0, high: 3 },
    { t: "14h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid analgesic (semi-synthetic)", pt: "Analgésico opioide (semissintético)" },
    mechanism: { en: "Mu-opioid receptor agonist", pt: "Agonista do receptor mu-opioide" },
    onset: { en: "15–30 min (IR)", pt: "15–30 min (IR)" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "3–6 hours (IR); 12h (ER)", pt: "3–6 horas (IR); 12h (ER)" },
    durationMin: 360,
    halfLife: { en: "~3–5 hours", pt: "~3–5 horas" },
    roa: { en: "Oral; insufflated/IV in misuse", pt: "Oral; insuflado/IV em abuso" },
    tolerance: {
      en: "Builds fast; strong physical dependence and withdrawal",
      pt: "Aumenta rápido; forte dependência física e abstinência"
    },
    toxicity: {
      en: "High; overdose causes respiratory depression and death, especially with other depressants",
      pt: "Alta; overdose causa depressão respiratória e morte, sobretudo com outros depressores"
    },
    firstUse: { en: "Synthesised 1916; OxyContin 1996", pt: "Sintetizada em 1916; OxyContin em 1996" },
    legal: { en: "Schedule II (US); prescription-only", pt: "Lista II (EUA); somente com receita" },
    dep: 5,
    toxScore: 4
  },
  mixing: ["opioid", "resp"],
  longTerm: {
    sev: 2,
    kind: "endocrine",
    en: "The same opioid endocrine suppression, hyperalgesia and bowel dysfunction as morphine. Where the tablet is combined with paracetamol, the ceiling on long-term use is liver damage from the paracetamol, not the opioid.",
    pt: "A mesma supressão endócrina, hiperalgesia e disfunção intestinal da morfina. Quando o comprimido é combinado com paracetamol, o limite do uso prolongado é o dano hepático pelo paracetamol, não pelo opioide."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Ordóñez Gallego et al. (2007) — Clinical & Translational Oncology",
      url: "https://doi.org/10.1007/s12094-007-0057-9",
      desc: { en: "Oxycodone pharmacology and clinical use", pt: "Farmacologia e uso clínico da oxicodona" }
    },
    {
      ref: "CDC — Prescription Opioid Overdose",
      url: "https://www.cdc.gov/overdose-prevention/about/prescription-opioids.html",
      desc: { en: "Overdose epidemiology and risk factors", pt: "Epidemiologia de overdose e fatores de risco" }
    },
    ...SEDATIVE_SOURCES
  ]
});
