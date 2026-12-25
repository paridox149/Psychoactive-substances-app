// Methadone / Metadona. What each field means: NOTES.md, "A substance".
substance({
  id: "methadone",
  cat: "opioid",
  color: "#b0805a",
  name: { en: "Methadone", pt: "Metadona" },
  aka: ["metadona", "dolophine", "methadose"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A long-acting synthetic opioid used mainly to treat opioid addiction (maintenance therapy) and chronic pain. Its very long, variable half-life suppresses withdrawal for a full day but makes overdose easy through accumulation, especially early in treatment.",
    pt: "Opioide sintético de ação prolongada, usado sobretudo para tratar dependência de opioides (terapia de manutenção) e dor crônica. Sua meia-vida muito longa e variável suprime a abstinência por um dia inteiro, mas facilita overdose por acúmulo, sobretudo no início do tratamento."
  },
  look: {
    forms: [
      { k: "syrup", c: "#5fae7a", en: "Coloured liquid", pt: "Líquido colorido" },
      { k: "syrup", c: "#e6eef0", en: "Clear concentrate", pt: "Concentrado transparente" },
      { k: "tablet", c: "#f6f4ef", en: "White tablets", pt: "Comprimidos brancos" }
    ],
    en: "Most often a liquid, clear or coloured green, red or yellow, sometimes syrupy and bitter, handed out by clinics in small bottles. It also comes as small white tablets and as larger tablets made to be dissolved in water.",
    pt: "Na maioria das vezes é um líquido, transparente ou colorido de verde, vermelho ou amarelo, às vezes xaroposo e amargo, entregue por clínicas em frascos pequenos. Também existe em comprimidos brancos pequenos e em comprimidos maiores feitos para dissolver em água.",
    warn: {
      en: "Take-home bottles look like juice or cough medicine, and one mouthful can kill a child. A concentrate can be ten times stronger than the standard liquid with no visible difference.",
      pt: "Os frascos levados para casa parecem suco ou xarope, e um gole pode matar uma criança. O concentrado pode ser dez vezes mais forte que o líquido comum sem nenhuma diferença visível."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–20mg",
      fx: {
        en: "Mild warmth, relief and calm without a rush. For someone dependent on opioids it mostly removes withdrawal and craving and lets them feel normal. For someone without tolerance, even this range can bring heavy sedation hours later.",
        pt: "Calor suave, alívio e calma, sem um pico. Para quem depende de opioides, serve sobretudo para tirar a abstinência e a fissura e permitir que a pessoa se sinta normal. Para quem não tem tolerância, mesmo essa faixa pode trazer sedação pesada horas depois."
      },
      m: [0, 0, 0, 1, 2, 4, 2, 3, 1, 0, 1, 0, 0, 2, 1, 1, 2, 2, 4, 1, 1]
    },
    {
      id: "med",
      range: "30–60mg",
      fx: {
        en: "Warmth, relaxation and clear sedation lasting most of the day. Pain and worry fade and thinking slows. Because the body clears methadone very slowly, each day adds to the one before, and the full strength may appear only after several days.",
        pt: "Calor, relaxamento e sedação clara por quase todo o dia. A dor e a preocupação diminuem e o raciocínio fica lento. Como o corpo elimina a metadona muito devagar, cada dia se soma ao anterior, e a força total pode só aparecer depois de vários dias."
      },
      m: [0, 0, 0, 1, 2, 3, 3, 3, 1, 1, 2, 0, 0, 4, 2, 1, 3, 3, 2, 2, 1]
    },
    {
      id: "high",
      range: "80mg+ (non-tolerant: far less)",
      fx: {
        en: "Very long, heavy sedation. Breathing can keep slowing for many hours after the person first seems fine, so overdoses often happen during sleep, sometimes days into use. An irregular heart rhythm is a second, separate risk. People without tolerance reach this point with far less.",
        pt: "Sedação muito longa e pesada. A respiração pode continuar desacelerando por muitas horas depois de a pessoa parecer bem, então a overdose costuma acontecer durante o sono, às vezes dias após o início. Um ritmo cardíaco irregular é um segundo risco, separado. Quem não tem tolerância chega aqui com muito menos."
      },
      m: [0, 0, 0, 0, 2, 1, 3, 2, 0, 1, 2, 0, 0, 5, 3, 2, 3, 4, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Deepest a few hours after the dose, and stronger during the first weeks."],
      pt: ["Sonolência", "Mais profunda algumas horas depois da dose e mais forte nas primeiras semanas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Constipation", "Persistent with daily treatment and usually needs its own medicine."],
      pt: ["Prisão de ventre", "Persistente no tratamento diário e em geral precisa de remédio próprio."]
    },
    {
      l: "123",
      d: 0,
      en: ["Sweating", "Heavy sweating, often at night, is typical of methadone."],
      pt: ["Suor", "Suor intenso, muitas vezes à noite, é típico da metadona."]
    },
    { l: "123", d: 0, en: ["Nausea", "Mostly in the first days."], pt: ["Náusea", "Principalmente nos primeiros dias."] },
    {
      l: "23",
      d: 0,
      en: ["Pinpoint pupils", "Small pupils that last most of the day."],
      pt: ["Pupilas puntiformes", "Pupilas pequenas por quase todo o dia."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dependence",
        "The body gets used to it, so stopping has to be slow and supervised. Withdrawal is milder than with heroin but much longer."
      ],
      pt: [
        "Dependência",
        "O corpo se acostuma, então parar precisa ser lento e acompanhado. A abstinência é mais leve que a da heroína, mas muito mais longa."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Build-up over days",
        "The effect on breathing outlasts the pain relief. Taking more because it ‘wore off’ is how many overdoses begin."
      ],
      pt: [
        "Acúmulo ao longo de dias",
        "O efeito na respiração dura mais que o alívio da dor. Tomar mais porque “passou” é como muitas overdoses começam."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing, often delayed",
        "It can appear or worsen many hours after the dose. Naloxone wears off long before methadone does, so hospital observation is essential."
      ],
      pt: [
        "Respiração lenta, muitas vezes tardia",
        "Pode aparecer ou piorar muitas horas depois da dose. A naloxona acaba bem antes da metadona, então a observação no hospital é essencial."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Irregular heartbeat",
        "Methadone prolongs the QT interval. Fainting, palpitations or a racing pulse are an emergency: call an ambulance."
      ],
      pt: [
        "Batimento irregular",
        "A metadona prolonga o intervalo QT. Desmaio, palpitações ou pulso acelerado são uma emergência: chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: ["Deadly with other sedatives", "Most methadone deaths also involve benzodiazepines, alcohol or other opioids."],
      pt: [
        "Mortal com outros sedativos",
        "A maioria das mortes por metadona também envolve benzodiazepínicos, álcool ou outros opioides."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1h", low: 20, med: 30, high: 40 },
    { t: "2h", low: 40, med: 56, high: 68 },
    { t: "3h", low: 50, med: 68, high: 80 },
    { t: "4h", low: 52, med: 70, high: 82 },
    { t: "6h", low: 48, med: 66, high: 78 },
    { t: "8h", low: 42, med: 58, high: 72 },
    { t: "12h", low: 30, med: 46, high: 60 },
    { t: "16h", low: 20, med: 34, high: 48 },
    { t: "20h", low: 12, med: 24, high: 38 },
    { t: "24h", low: 6, med: 15, high: 28 },
    { t: "30h", low: 0, med: 6, high: 16 },
    { t: "36h", low: 0, med: 0, high: 6 },
    { t: "48h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid (long-acting, synthetic)", pt: "Opioide (ação prolongada, sintético)" },
    mechanism: { en: "Mu-opioid agonist + NMDA antagonist", pt: "Agonista mu-opioide + antagonista NMDA" },
    onset: { en: "30 min – 1 hour", pt: "30 min – 1 hora" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "8–24 hours (effects); suppresses withdrawal 24–36h", pt: "8–24 horas (efeitos); suprime abstinência 24–36h" },
    durationMin: 1440,
    halfLife: { en: "~15–60 hours (highly variable)", pt: "~15–60 horas (muito variável)" },
    roa: { en: "Oral (liquid/tablet)", pt: "Oral (líquido/comprimido)" },
    tolerance: {
      en: "Only partly cross-tolerant with other opioids: high tolerance to heroin or morphine does not prevent a fatal methadone overdose; long, difficult taper",
      pt: "Tolerância cruzada só parcial com outros opioides: alta tolerância a heroína ou morfina não impede uma overdose fatal de metadona; desmame longo e difícil"
    },
    toxicity: {
      en: "High; accumulates over days (delayed overdose), QT prolongation/arrhythmia risk; lethal with other depressants",
      pt: "Alta; acumula ao longo de dias (overdose tardia), risco de prolongamento de QT/arritmia; letal com outros depressores"
    },
    firstUse: { en: "Synthesised 1937; addiction therapy 1960s", pt: "Sintetizada em 1937; terapia de dependência nos anos 1960" },
    legal: { en: "Schedule II (US); clinic-dispensed", pt: "Lista II (EUA); dispensada em clínica" },
    dep: 5,
    toxScore: 5
  },
  mixing: ["opioid", "resp", "qt"],
  longTerm: {
    sev: 2,
    kind: "cardio",
    en: "Methadone prolongs the QT interval, and the effect accumulates with dose and with years on the drug — torsades de pointes, a fatal arrhythmia, is a documented risk requiring periodic ECGs. Chronic dry mouth also causes severe tooth decay.",
    pt: "A metadona prolonga o intervalo QT, e o efeito acumula com a dose e com anos de uso — torsades de pointes, uma arritmia fatal, é risco documentado que exige ECG periódico. A boca seca crônica também causa cárie severa."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Eap et al. (2002) — Clinical Pharmacokinetics",
      url: "https://doi.org/10.2165/00003088-200241140-00003",
      desc: { en: "Methadone pharmacokinetics and variability", pt: "Farmacocinética e variabilidade da metadona" }
    },
    {
      ref: "SAMHSA — Methadone Treatment",
      url: "https://www.samhsa.gov/substance-use/treatment/options/methadone",
      desc: { en: "Methadone maintenance and overdose risk", pt: "Manutenção com metadona e risco de overdose" }
    }
  ]
});
