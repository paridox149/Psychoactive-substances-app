// Muscimol (Amanita muscaria). What each field means: NOTES.md, "A substance".
substance({
  id: "muscimol",
  cat: "depressant",
  color: "#e84030",
  name: { en: "Muscimol (Amanita muscaria)", pt: "Muscimol (Amanita muscaria)" },
  aka: ["amanita", "amanita muscaria", "fly agaric", "cogumelo mágico vermelho"],
  unit: { en: "g dried mushroom cap", pt: "g de cogumelo seco" },
  desc: {
    en: "Muscimol is the primary psychoactive compound in the fly agaric mushroom. Unlike classic serotonergic psychedelics, it acts on GABA-A receptors, producing a dreamy, sedating, and sometimes delirious experience unlike any other.",
    pt: "O muscimol é o principal composto psicoativo do cogumelo matador-de-moscas. Ao contrário dos psicodélicos serotoninérgicos clássicos, atua nos receptores GABA-A, produzindo uma experiência sonhadora e sedante."
  },
  look: {
    forms: [
      { k: "amanita", c: "#d8342b|#f6f1e6", en: "Fresh red caps", pt: "Chapéus vermelhos frescos" },
      { k: "dried_cap", c: "#b5652f", en: "Dried caps", pt: "Chapéus secos" },
      { k: "powder", c: "#c79a5e", en: "Powder, capsules", pt: "Pó, cápsulas" },
      { k: "edible", c: "#c9414b", en: "Gummies", pt: "Gomas" }
    ],
    en: "The classic fairy-tale mushroom: a bright red to orange cap with white, wart-like flecks, white gills, and a white stem with a ring and a bulbous base. Dried caps shrink into leathery orange-brown or golden pieces with a savoury, broth-like smell. It is also sold as powder, capsules, tinctures and gummies.",
    pt: "O clássico cogumelo de conto de fadas: chapéu de vermelho vivo a laranja com pintas brancas em forma de verruga, lâminas brancas e talo branco com anel e base inchada. Os chapéus secos encolhem em pedaços coriáceos marrom-alaranjados ou dourados, com cheiro de caldo. Também é vendido em pó, cápsulas, tinturas e gomas.",
    warn: {
      en: "Rain washes off the white flecks and the red fades, so it can be confused with other Amanita species, some of them deadly. In 2024, sweets sold as a ‘mushroom blend’ were linked to 73 hospital admissions in the USA, and tests found muscimol and undeclared drugs in some of them.",
      pt: "A chuva tira as pintas brancas e o vermelho desbota, então pode ser confundido com outras espécies de Amanita, algumas mortais. Em 2024, doces vendidos como “mistura de cogumelos” foram ligados a 73 internações nos EUA, e testes encontraram muscimol e drogas não declaradas em alguns deles."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–3g dried",
      fx: {
        en: "Dreamy calm with heavy limbs and drifting thoughts. Sounds and movement can seem slightly odd, and some people feel light-headed or quietly cheerful. It does not resemble psilocybin: there is more sleepiness and less colour or insight.",
        pt: "Calma sonhadora, com membros pesados e pensamentos à deriva. Sons e movimentos podem parecer um pouco estranhos, e algumas pessoas ficam com a cabeça leve ou discretamente alegres. Não lembra a psilocibina: há mais sono e menos cor ou insight."
      },
      m: [1, 1, 2, 1, 2, 3, 2, 2, 2, 1, 2, 1, 0, 3, 2, 1, 3, 2, 2, 1, 1]
    },
    {
      id: "med",
      range: "3–7g dried",
      fx: {
        en: "Heavy sedation that comes in waves of sleep and vivid dreams. Objects can look far too big or too small, actions repeat, and the line between dreaming and waking blurs. Twitching, sweating and vomiting are common, and confusion can turn into delirium.",
        pt: "Sedação pesada que vem em ondas de sono e sonhos vívidos. Objetos podem parecer grandes ou pequenos demais, as ações se repetem, e o limite entre sonhar e estar acordado se apaga. Espasmos, suor e vômito são comuns, e a confusão pode virar delírio."
      },
      m: [2, 3, 3, 2, 3, 2, 2, 2, 3, 2, 3, 2, 0, 4, 3, 1, 4, 3, 1, 2, 1]
    },
    {
      id: "high",
      range: "7–15g+ dried",
      fx: {
        en: "Deep delirium, then a sleep from which the person may be hard to wake. They can shout, thrash, repeat the same act or believe a dream is real, and remember little of it. The nausea outweighs anything enjoyable. Seizures and coma have been reported in poisonings.",
        pt: "Delírio profundo e depois um sono do qual pode ser difícil acordar. A pessoa pode gritar, se debater, repetir o mesmo ato ou acreditar que um sonho é real, e lembrar pouco. A náusea supera qualquer coisa agradável. Há relatos de convulsões e coma em intoxicações."
      },
      m: [2, 3, 4, 2, 4, 1, 2, 2, 3, 3, 4, 3, 0, 5, 4, 1, 5, 4, 0, 2, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Usually in the first hours. Mild at low amounts, repeated and exhausting at high ones."],
      pt: [
        "Náusea e vômito",
        "Em geral nas primeiras horas. Leves em pequenas quantidades, repetidos e exaustivos em grandes quantidades."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "From heavy eyelids to sudden episodes of deep sleep."],
      pt: ["Sonolência", "De pálpebras pesadas a episódios repentinos de sono profundo."]
    },
    {
      l: "123",
      d: 0,
      en: ["Confusion", "Slight muddle at first, delirium with more. The person may argue with people who are not there."],
      pt: [
        "Confusão",
        "Leve atrapalhação no início, delírio em quantidades maiores. A pessoa pode discutir com quem não está ali."
      ]
    },
    {
      l: "12",
      d: 0,
      en: ["Drooling or dry mouth", "Extra saliva is common early on, while others get a dry mouth instead."],
      pt: ["Salivação ou boca seca", "Saliva em excesso é comum no começo, enquanto outras pessoas ficam com a boca seca."]
    },
    {
      l: "123",
      d: 0,
      en: ["Heavy body", "Limbs feel like lead, and at high amounts standing up is not possible."],
      pt: ["Corpo pesado", "Os membros parecem de chumbo, e em grandes quantidades não dá para ficar em pé."]
    },
    {
      l: "23",
      d: 0,
      en: ["Distorted sizes", "Things look huge or tiny (macropsia and micropsia), which makes steps and distances treacherous."],
      pt: [
        "Tamanhos distorcidos",
        "As coisas parecem enormes ou minúsculas (macropsia e micropsia), o que torna degraus e distâncias traiçoeiros."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Sweating and twitching",
        "Profuse sweat and small muscle jerks, growing into spasms at high amounts. The mushroom also contains ibotenic acid, a nerve toxin, and its strength varies a lot."
      ],
      pt: [
        "Suor e espasmos",
        "Suor intenso e pequenos solavancos musculares, que viram espasmos em quantidades altas. O cogumelo também contém ácido ibotênico, tóxico para os nervos, e a força varia muito."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Memory loss", "Much of the experience is forgotten, including risky behaviour."],
      pt: ["Perda de memória", "Boa parte da experiência é esquecida, inclusive comportamentos arriscados."]
    },
    {
      l: "3",
      d: 1,
      en: ["Cannot be woken, or seizures", "Deep unresponsive sleep or convulsions need an ambulance."],
      pt: ["Não acorda ou tem convulsões", "Sono profundo sem resposta ou convulsões exigem ambulância."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Wrong mushroom",
        "Severe vomiting and diarrhoea that begin 6 to 24 hours after eating point to a deadly species such as the death cap. Go to hospital even if it seems to improve."
      ],
      pt: [
        "Cogumelo errado",
        "Vômito e diarreia intensos que começam de 6 a 24 horas depois de comer indicam uma espécie mortal, como o chapéu-da-morte (Amanita phalloides). Vá ao hospital mesmo que pareça melhorar."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 5, med: 10, high: 15 },
    { t: "1h", low: 25, med: 40, high: 55 },
    { t: "1.5h", low: 45, med: 65, high: 78 },
    { t: "2h", low: 55, med: 75, high: 85 },
    { t: "3h", low: 55, med: 75, high: 85 },
    { t: "4h", low: 45, med: 65, high: 78 },
    { t: "5h", low: 30, med: 50, high: 62 },
    { t: "6h", low: 15, med: 30, high: 45 },
    { t: "7h", low: 6, med: 14, high: 25 },
    { t: "8h", low: 1, med: 5, high: 12 },
    { t: "10h", low: 0, med: 1, high: 3 },
    { t: "12h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Sedative deliriant mushroom (GABA-A agonist)", pt: "Cogumelo sedativo-delirante (agonista GABA-A)" },
    mechanism: {
      en: "GABA-A agonist; NMDA receptor agonist (ibotenic acid, toxic to nerve cells)",
      pt: "Agonista GABA-A; agonista dos receptores NMDA (ácido ibotênico, tóxico para os neurônios)"
    },
    onset: { en: "30–90 min", pt: "30–90 min" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "5–10 hours", pt: "5–10 horas" },
    durationMin: 600,
    halfLife: { en: "~5 hours", pt: "~5 horas" },
    roa: { en: "Oral (dried or decarboxylated)", pt: "Oral (seco ou descarboxilado)" },
    tolerance: { en: "Mild; cross-tolerance with GABA-A agonists", pt: "Leve; tolerância cruzada com agonistas GABA-A" },
    toxicity: {
      en: "Variable; ibotenic acid (raw) is neurotoxic; drying converts to safer muscimol",
      pt: "Variável; ácido ibotênico (cru) é neurotóxico; secagem converte para muscimol mais seguro"
    },
    firstUse: {
      en: "Prehistoric Siberian and Vedic use (Soma hypothesis)",
      pt: "Uso pré-histórico siberiano e védico (hipótese do Soma)"
    },
    legal: {
      en: "Unscheduled in most countries (mushroom, not compound)",
      pt: "Não regulamentado na maioria dos países (cogumelo, não composto)"
    },
    dep: 1,
    toxScore: 2
  },
  mixing: ["gaba", "deliriant", "nausea"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No characteristic organ damage is documented in humans. Long-term data is limited, and the mushroom also contains ibotenic acid, whose cumulative effects on nerve cells have not been studied in people.",
    pt: "Nenhum dano a órgãos característico é documentado em humanos. Os dados de longo prazo são limitados, e o cogumelo também contém ácido ibotênico, cujos efeitos cumulativos sobre células nervosas não foram estudados em pessoas."
  },
  lasting: { sev: 1, kind: "deliriant" },
  sources: [
    {
      ref: "Michelot & Melendez-Howell (2003) — Mycological Research",
      url: "https://doi.org/10.1017/S0953756203007305",
      desc: {
        en: "Amanita muscaria: chemistry, biology, toxicology, and ethnomycology",
        pt: "Amanita muscaria: química, biologia, toxicologia e etnomicologia"
      }
    },
    {
      ref: "Moss & Hendrickson (2019) — Clinical Toxicology",
      url: "https://doi.org/10.1080/15563650.2018.1497169",
      desc: {
        en: "Poison-centre series of 34 Amanita ingestions: stomach upset, agitation and sedation; five patients intubated",
        pt: "Série de 34 ingestões de Amanita em centro de intoxicações: mal-estar gastrointestinal, agitação e sedação; cinco intubados"
      }
    },
    {
      ref: "Wasson (1968) — Soma: Divine Mushroom of Immortality",
      url: "https://openlibrary.org/works/OL6569988W",
      desc: {
        en: "Classic ethnomycology work proposing Amanita as Vedic Soma",
        pt: "Obra clássica de etnomicologia propondo a Amanita como Soma védico"
      }
    }
  ]
});
