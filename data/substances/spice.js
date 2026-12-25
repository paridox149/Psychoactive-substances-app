// Spice (Synthetic Cannabinoids) / Spice (Canabinoides Sintéticos). What each field means: NOTES.md, "A substance".
substance({
  id: "spice",
  cat: "cannabinoid",
  color: "#b6a338",
  name: { en: "Spice (Synthetic Cannabinoids)", pt: "Spice (Canabinoides Sintéticos)" },
  aka: ["k2", "synthetic cannabis", "synthetic weed", "cannabinoide sintético", "cebolinha"],
  unit: { en: "highly variable (sprayed on herb)", pt: "altamente variável (borrifado na erva)" },
  desc: {
    en: "Lab-made full agonists of the CB1 receptor sprayed onto plant matter. Far more potent and unpredictable than cannabis, with serious toxicity.",
    pt: "Agonistas totais do receptor CB1 feitos em laboratório e borrifados em material vegetal. Muito mais potentes e imprevisíveis que a cannabis, com toxicidade séria."
  },
  look: {
    forms: [
      { k: "leaf", c: "#8d9350", en: "Sprayed herb", pt: "Erva borrifada" },
      { k: "sheet", c: "#e8dfcf", en: "Soaked paper", pt: "Papel impregnado" },
      { k: "vape", c: "#c9b36a", en: "Vape liquid", pt: "Líquido de vape" },
      { k: "powder", c: "#f0ead6", en: "Raw chemical", pt: "Substância pura" }
    ],
    en: "Dried, shredded plant matter of no particular species, green to brown or oddly coloured, sprayed with a lab-made chemical. It is sold in shiny branded packets as incense or herbal blend. The same chemicals are soaked into plain paper, common in Brazilian prisons, and added to vape liquid. In Brazil the group is known as ‘K drugs’: K2, K4 and K9.",
    pt: "Material vegetal seco e picado, de nenhuma espécie em particular, de verde a marrom ou com cores estranhas, borrifado com uma substância de laboratório. É vendido em pacotes brilhantes como incenso ou mistura de ervas. As mesmas substâncias são impregnadas em papel comum, frequente em presídios brasileiros, e colocadas em líquido de vape. No Brasil o grupo é conhecido como “drogas K”: K2, K4 e K9.",
    warn: {
      en: "The spray dries unevenly, so one pinch can be weak and the next from the same packet overwhelming. Each batch may hold a different chemical, and nothing in its look reveals which.",
      pt: "O líquido seca de forma desigual, então uma pitada pode ser fraca e a próxima, do mesmo pacote, avassaladora. Cada lote pode ter uma substância diferente, e nada na aparência revela qual."
    }
  },
  doses: [
    {
      id: "low",
      range: "small amount",
      fx: {
        en: "It may begin like cannabis, with relaxation and a light high, but it comes on harder and less kindly. Strength is impossible to predict from one packet to the next, so there is no dependable light dose. Unease and a fast heartbeat are common even with small amounts.",
        pt: "Pode começar como cannabis, com relaxamento e um barato leve, mas chega mais forte e menos gentil. A força é impossível de prever de um pacote para outro, então não existe dose baixa confiável. Desconforto e coração acelerado são comuns mesmo em pequenas quantidades."
      },
      m: [1, 1, 1, 2, 2, 3, 3, 2, 1, 1, 3, 3, 1, 3, 2, 3, 1, 3, 2, 2, 1]
    },
    {
      id: "med",
      range: "moderate amount",
      fx: {
        en: "A heavy, often unpleasant intoxication. Confusion, anxiety and sedation dominate, with little of the relaxed or playful side of cannabis. People may stare, freeze in place or be unable to answer simple questions. Vomiting and a racing heart are frequent.",
        pt: "Uma intoxicação pesada e muitas vezes desagradável. Confusão, ansiedade e sedação dominam, com pouco do lado relaxado ou brincalhão da cannabis. A pessoa pode ficar com o olhar parado, travar no lugar ou não conseguir responder perguntas simples. Vômito e coração disparado são frequentes."
      },
      m: [1, 2, 2, 2, 2, 1, 2, 2, 2, 2, 4, 4, 1, 4, 3, 4, 3, 4, 1, 3, 0]
    },
    {
      id: "high",
      range: "large amount",
      fx: {
        en: "A medical emergency rather than a stronger high. Seizures, severe agitation, psychosis, collapse and acute kidney injury have all been documented, as have deaths. These chemicals switch the cannabinoid receptor fully on, which THC does not, so experience with cannabis offers no protection.",
        pt: "Uma emergência médica, não um barato mais forte. Convulsões, agitação severa, psicose, colapso e lesão renal aguda já foram documentados, assim como mortes. Essas substâncias ativam o receptor canabinoide por completo, o que o THC não faz, então experiência com cannabis não protege."
      },
      m: [1, 3, 2, 2, 2, 1, 1, 1, 1, 2, 5, 5, 1, 4, 4, 5, 4, 5, 0, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Unpredictable strength",
        "The same brand can seem mild one week and send people to hospital the next, because the chemical inside changes."
      ],
      pt: [
        "Força imprevisível",
        "A mesma marca pode parecer fraca numa semana e levar gente ao hospital na outra, porque a substância muda."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Racing heart", "Often much faster than with cannabis. At high doses the rhythm can become dangerous."],
      pt: ["Coração disparado", "Muitas vezes bem mais rápido do que com cannabis. Em doses altas o ritmo pode ficar perigoso."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dizziness", "Unsteadiness and sudden drops in blood pressure can cause falls."],
      pt: ["Tontura", "Instabilidade e quedas repentinas de pressão podem causar tombos."]
    },
    {
      l: "123",
      d: 0,
      en: ["Anxiety and panic", "Comes on fast and tends to be stronger than cannabis anxiety."],
      pt: ["Ansiedade e pânico", "Vem rápido e tende a ser mais forte do que a ansiedade da cannabis."]
    },
    {
      l: "12",
      d: 0,
      en: ["Dry mouth", "As with cannabis, usually the mildest effect."],
      pt: ["Boca seca", "Como na cannabis, costuma ser o efeito mais leve."]
    },
    {
      l: "23",
      d: 0,
      en: ["Vomiting", "Frequent, sometimes repeated for hours."],
      pt: ["Vômitos", "Frequentes, às vezes repetidos por horas."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Confusion and heavy sedation",
        "People may seem frozen or ‘zombie-like’, unable to speak or react, and then have no memory of it."
      ],
      pt: [
        "Confusão e sedação forte",
        "A pessoa pode parecer travada, no chamado “efeito zumbi”, sem conseguir falar ou reagir, e depois não se lembrar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Withdrawal with regular use",
        "Sweating, shaking, nausea, anxiety and insomnia can begin within hours of the last use and are stronger than with cannabis."
      ],
      pt: [
        "Abstinência com uso regular",
        "Suor, tremores, náusea, ansiedade e insônia podem começar horas depois do último uso e são mais fortes do que com cannabis."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Seizures", "Can happen in people with no history of epilepsy. A seizure needs an ambulance."],
      pt: ["Convulsões", "Podem acontecer em quem nunca teve epilepsia. Convulsão exige ambulância."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Psychosis and violent agitation",
        "Terror, hallucinations and aggression that may outlast the drug by days or longer. Call an ambulance if the person could hurt themselves or others."
      ],
      pt: [
        "Psicose e agitação violenta",
        "Terror, alucinações e agressividade que podem continuar por dias ou mais depois que a droga passa. Chame a ambulância se a pessoa puder se ferir ou ferir alguém."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Kidney injury", "Very little urine, back or flank pain, vomiting and swelling in the following days need urgent care."],
      pt: [
        "Lesão renal",
        "Muito pouca urina, dor nas costas ou nos flancos, vômitos e inchaço nos dias seguintes exigem atendimento urgente."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Chest pain or collapse",
        "Heart attacks, loss of consciousness and deaths have been reported, including in young people. Call an ambulance."
      ],
      pt: [
        "Dor no peito ou colapso",
        "Há relatos de infarto, perda de consciência e mortes, inclusive em jovens. Chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "5m", low: 15, med: 25, high: 35 },
    { t: "15m", low: 45, med: 65, high: 80 },
    { t: "30m", low: 55, med: 80, high: 92 },
    { t: "1h", low: 50, med: 72, high: 85 },
    { t: "1.5h", low: 40, med: 60, high: 75 },
    { t: "2h", low: 28, med: 45, high: 62 },
    { t: "3h", low: 14, med: 28, high: 45 },
    { t: "4h", low: 5, med: 14, high: 28 },
    { t: "5h", low: 1, med: 5, high: 14 },
    { t: "6h", low: 0, med: 0, high: 5 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Synthetic cannabinoid", pt: "Canabinoide sintético" },
    mechanism: { en: "Full CB1 receptor agonist", pt: "Agonista total do receptor CB1" },
    onset: { en: "Seconds–min (smoked)", pt: "Segundos–min (fumado)" },
    peak: { en: "10–30 min", pt: "10–30 min" },
    duration: { en: "1–4 hours (variable)", pt: "1–4 horas (variável)" },
    durationMin: 240,
    halfLife: { en: "Variable", pt: "Variável" },
    roa: { en: "Smoked, vaporized", pt: "Fumado, vaporizado" },
    tolerance: { en: "Builds quickly; withdrawal reported", pt: "Aumenta rápido; abstinência relatada" },
    toxicity: {
      en: "High; seizures, psychosis, kidney injury, deaths; far riskier than cannabis",
      pt: "Alta; convulsões, psicose, lesão renal, mortes; muito mais arriscado que cannabis"
    },
    firstUse: { en: "Emerged around 2008", pt: "Surgiu por volta de 2008" },
    legal: { en: "Controlled / banned in many countries", pt: "Controlado / proibido em muitos países" },
    dep: 4,
    toxScore: 3
  },
  mixing: ["cannab", "unpredictable", "seizure"],
  longTerm: {
    sev: 3,
    kind: "organ",
    en: "Synthetic cannabinoids have caused clusters of acute kidney injury, some needing dialysis, and are linked to lasting psychosis in a way herbal cannabis is not. Because each batch is a different chemical, the long-term profile of what you are actually taking is unknown.",
    pt: "Canabinoides sintéticos causaram surtos de lesão renal aguda, alguns exigindo diálise, e estão ligados a psicose duradoura de um modo que a cannabis herbal não está. Como cada lote é um químico diferente, o perfil de longo prazo do que você realmente toma é desconhecido."
  },
  lasting: { sev: 4, kind: "psychosis" },
  sources: [
    {
      ref: "Castaneto et al. (2014) — Drug & Alcohol Dependence",
      url: "https://doi.org/10.1016/j.drugalcdep.2014.08.005",
      desc: {
        en: "Synthetic cannabinoids: pharmacodynamics & clinical implications",
        pt: "Canabinoides sintéticos: farmacodinâmica e implicações clínicas"
      }
    }
  ]
});
