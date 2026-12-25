// Mescaline / Mescalina. What each field means: NOTES.md, "A substance".
substance({
  id: "mescaline",
  cat: "psychedelic",
  color: "#c4a96e",
  name: { en: "Mescaline", pt: "Mescalina" },
  aka: ["mescalina", "peyote alkaloid"],
  unit: { en: "mg absorbed", pt: "mg absorvido" },
  desc: {
    en: "Phenethylamine psychedelic from San Pedro and Peyote cacti. Renowned for vivid colour enhancement and preserved lucidity at common doses. At high doses anxiety, loss of concentration and vomiting become common, and the trial that measured this found no ceiling on the effect.",
    pt: "Psicodélico fenetilamínico do cacto São Pedro e Peiote. Célebre pelo realce de cores vívidas e lucidez preservada em doses comuns. Em doses altas, ansiedade, falta de concentração e vômito se tornam comuns, e o ensaio que mediu isso não encontrou efeito-teto."
  },
  look: {
    forms: [
      { k: "crystal", c: "#f3f0e6", en: "White crystals", pt: "Cristais brancos" },
      { k: "powder", c: "#efe9da", en: "Off-white powder", pt: "Pó esbranquiçado" },
      { k: "capsule", c: "#e9e3d3|#fbf9f2", en: "Capsules", pt: "Cápsulas" }
    ],
    en: "Pure mescaline is sold as a salt: white to off-white needle-like crystals or a fine powder, with a very bitter taste and almost no smell. An active amount weighs a few hundred milligrams, so it comes loose or in capsules that are visibly full. Most mescaline is still taken as cactus, which has its own entry.",
    pt: "A mescalina pura é vendida como sal: cristais em forma de agulha ou pó fino, de branco a esbranquiçado, com gosto muito amargo e quase sem cheiro. Uma quantidade ativa pesa algumas centenas de miligramas, então ela aparece solta ou em cápsulas visivelmente cheias. A maior parte da mescalina ainda é consumida na forma de cacto, que tem entrada própria.",
    warn: {
      en: "A blotter or a tiny tablet sold as mescaline is too small to hold an active amount, so it has to be something else. White crystals by themselves identify nothing.",
      pt: "Um selo ou comprimido minúsculo vendido como mescalina é pequeno demais para conter uma quantidade ativa, então só pode ser outra coisa. Cristais brancos, por si só, não identificam nada."
    }
  },
  doses: [
    {
      id: "low",
      range: "100–175mg",
      fx: {
        en: "Closer to a mild stimulant than to a trip. Energy and mood lift, conversation comes easily and the body feels light and slightly electric. Colours may look a little richer and edges a little sharper, but there are no real visuals and thinking stays clear.",
        pt: "Mais próximo de um estimulante leve do que de uma viagem. A energia e o humor sobem, a conversa flui e o corpo parece leve e um pouco elétrico. As cores podem ficar um pouco mais ricas e os contornos mais nítidos, mas não há visuais de verdade e o raciocínio continua claro."
      },
      m: [2, 1, 1, 2, 1, 5, 3, 2, 1, 0, 2, 1, 3, 0, 2, 2, 0, 2, 4, 1, 2]
    },
    {
      id: "med",
      range: "200–300mg",
      fx: {
        en: "Clearly psychedelic, yet unusually lucid. Colours turn vivid and saturated, surfaces seem to breathe or shimmer, and patterns gather on textured objects and behind closed eyes. Awe, warmth towards other people and deep absorption in nature or music are common. Most people can still hold a conversation and know where they are. The body stays stimulated, with an obvious tremor, for most of the day.",
        pt: "Claramente psicodélico, mas com lucidez incomum. As cores ficam vivas e saturadas, as superfícies parecem respirar ou cintilar, e padrões surgem em objetos com textura e de olhos fechados. São comuns o maravilhamento, o carinho pelas outras pessoas e a imersão na natureza ou na música. A maioria ainda consegue conversar e sabe onde está. O corpo segue estimulado, com tremor evidente, por boa parte do dia."
      },
      m: [4, 3, 2, 4, 3, 5, 4, 3, 3, 1, 4, 1, 3, 0, 3, 3, 1, 4, 3, 2, 3]
    },
    {
      id: "high",
      range: "400–500mg+",
      fx: {
        en: "Dense, colourful geometry covers the visual field, objects change shape, and time can seem to stop or repeat. Emotions run strong in either direction, from awe to fear, and the usual sense of self can loosen. Clarity starts to give way to mental fog. The whole experience lasts 12 to 14 hours or more, so a difficult stretch is long as well as intense.",
        pt: "Uma geometria densa e colorida cobre o campo visual, os objetos mudam de forma e o tempo pode parecer parar ou se repetir. As emoções ficam intensas nos dois sentidos, do maravilhamento ao medo, e a noção habitual de si mesmo pode se afrouxar. A clareza começa a dar lugar a uma névoa mental. A experiência toda dura de 12 a 14 horas ou mais, então um trecho difícil é longo além de intenso."
      },
      m: [5, 4, 3, 5, 4, 3, 3, 3, 4, 2, 5, 2, 3, 0, 4, 4, 2, 5, 1, 3, 3]
    }
  ],
  micro: {
    range: "20–40mg (~1/5 of a light dose)",
    char: {
      en: "Sub-perceptual: no visuals or trip. A gentle lift in mood, sociability, focus and physical energy — mescaline has a stimulant-like character. Far less researched than LSD/psilocybin microdosing; effects are largely anecdotal.",
      pt: "Sub-perceptual: sem visuais ou viagem. Leve melhora de humor, sociabilidade, foco e energia física — a mescalina tem um caráter estimulante. Bem menos pesquisada que LSD/psilocibina; efeitos são em grande parte anedóticos."
    }
  },
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Tremor and muscle tension",
        "A fine shake in the hands is typical even at light doses. With more, the shaking becomes obvious and the legs, neck and back tense up too."
      ],
      pt: [
        "Tremor e tensão muscular",
        "Um leve tremor nas mãos é típico mesmo em doses baixas. Em doses mais altas, o tremor fica evidente e pernas, pescoço e costas também se contraem."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Faster heartbeat",
        "Mescaline stimulates the body, so pulse and blood pressure rise for several hours: slightly at light doses, up to a pounding heart at high ones. This matters most with heart disease or high blood pressure."
      ],
      pt: [
        "Coração acelerado",
        "A mescalina estimula o corpo, então o pulso e a pressão sobem por várias horas: pouco em doses baixas, até o coração disparado em doses altas. Isso pesa mais para quem tem doença cardíaca ou pressão alta."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Wide pupils, light sensitivity",
        "Pupils open wide and stay that way for most of the experience. Sunlight and bright screens become uncomfortable."
      ],
      pt: [
        "Pupilas dilatadas e sensibilidade à luz",
        "As pupilas se abrem e ficam assim durante quase toda a experiência. Sol e telas claras passam a incomodar."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Loss of appetite",
        "Food is unappealing for 6 to 8 hours or longer. Not eating all day adds to the exhaustion afterwards."
      ],
      pt: ["Perda de apetite", "A comida perde a graça por 6 a 8 horas ou mais. Passar o dia sem comer aumenta o cansaço depois."]
    },
    {
      l: "23",
      d: 0,
      en: ["Jaw clenching", "The jaw can tighten or grind unnoticed and feel sore the next day."],
      pt: ["Bruxismo", "A mandíbula pode travar ou ranger sem que a pessoa perceba e ficar dolorida no dia seguinte."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Nausea",
        "Common in the first one to two hours, sometimes with vomiting, and usually gone once the main effects arrive. Stronger and more likely at high doses."
      ],
      pt: [
        "Náusea",
        "Comum na primeira ou nas duas primeiras horas, às vezes com vômito, e costuma passar quando os efeitos principais chegam. Mais forte e mais provável em doses altas."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Cold sweats", "Sweating with chills or clammy skin comes and goes, mostly while the effects are building."],
      pt: ["Suor frio", "Suor com calafrios ou pele úmida vai e volta, principalmente enquanto os efeitos sobem."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overheating",
        "Body temperature can climb, especially with heat, dancing or other stimulants. Hot skin together with confusion needs an ambulance."
      ],
      pt: [
        "Superaquecimento",
        "A temperatura do corpo pode subir, sobretudo com calor, dança ou outros estimulantes. Pele quente junto com confusão exige ambulância."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Anxiety or panic",
        "Often set off by feeling trapped in something that will not end. It does pass, but it can take hours."
      ],
      pt: [
        "Ansiedade ou pânico",
        "Costuma começar com a sensação de estar preso em algo que não acaba. Passa, mas pode levar horas."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Exhausting length", "At 12 to 14 hours or more, sleep comes very late and the next day is often lost to tiredness."],
      pt: [
        "Duração exaustiva",
        "Com 12 a 14 horas ou mais, o sono só vem muito tarde e o dia seguinte costuma ser perdido para o cansaço."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "45m", low: 4, med: 5, high: 5 },
    { t: "1.5h", low: 22, med: 30, high: 35 },
    { t: "2h", low: 40, med: 58, high: 65 },
    { t: "3h", low: 50, med: 75, high: 80 },
    { t: "4h", low: 46, med: 73, high: 82 },
    { t: "5h", low: 32, med: 65, high: 80 },
    { t: "6h", low: 18, med: 46, high: 72 },
    { t: "7h", low: 8, med: 28, high: 58 },
    { t: "8h", low: 2, med: 14, high: 45 },
    { t: "10h", low: 0, med: 4, high: 28 },
    { t: "12h", low: 0, med: 0, high: 16 },
    { t: "14h", low: 0, med: 0, high: 8 },
    { t: "16h", low: 0, med: 0, high: 3 },
    { t: "18h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Phenethylamine psychedelic", pt: "Psicodélico fenetilamínico" },
    mechanism: { en: "5-HT2A receptor agonist", pt: "Agonista do receptor 5-HT2A" },
    onset: { en: "45–90 min", pt: "45–90 min" },
    peak: { en: "~3 hours (up to 6)", pt: "~3 horas (até 6)" },
    duration: { en: "10–14 h (up to 18 h high dose)", pt: "10–14 h (até 18 h dose alta)" },
    durationMin: 840,
    halfLife: { en: "~3.5 hours", pt: "~3,5 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Rapid; cross-tolerant with LSD & psilocybin", pt: "Rápida; tolerância cruzada com LSD e psilocibina" },
    toxicity: { en: "Very high safety margin", pt: "Margem de segurança muito alta" },
    firstUse: { en: "Used >5,700 years (Peyote)", pt: "Usada há >5.700 anos (Peiote)" },
    legal: {
      en: "Controlled in most countries; some cacti legal to grow",
      pt: "Controlada na maioria; alguns cactos legais para cultivo"
    },
    dep: 1,
    toxScore: 1
  },
  reagents: [
    { r: "Marquis", en: "Orange", pt: "Laranja", c: "#cc6a1f" },
    { r: "Mandelin", en: "Orange/brown", pt: "Laranja/marrom", c: "#a85e22" }
  ],
  mixing: ["psych", "sero_mild", "nausea"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "No organ damage or characteristic physical injury is documented. Studies of Native American Church members using peyote ritually for decades found no cognitive or psychological deficits compared with non-users. HPPD is possible but rare.",
    pt: "Nenhum dano a órgãos ou lesão física característica é documentado. Estudos com membros da Native American Church que usam peiote ritualmente por décadas não encontraram déficits cognitivos ou psicológicos em relação a não usuários. HPPD é possível, mas raro."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Shulgin & Shulgin (1991) — PiHKAL",
      url: "https://erowid.org/library/books_online/pihkal/pihkal.shtml",
      desc: { en: "Primary mescaline dose-response reference", pt: "Referência primária de dose-resposta para mescalina" }
    },
    {
      ref: "Hermle et al. (1992) — Biological Psychiatry",
      url: "https://doi.org/10.1016/0006-3223(92)90059-9",
      desc: { en: "Clinical mescaline study in healthy subjects", pt: "Estudo clínico com mescalina em sujeitos saudáveis" }
    },
    {
      ref: "Dinis-Oliveira et al. (2019) — Current Molecular Pharmacology",
      url: "https://doi.org/10.2174/1874467211666181010154139",
      desc: {
        en: "Review of mescaline and peyote pharmacology, with clinical and forensic aspects",
        pt: "Revisão da farmacologia da mescalina e do peiote, com aspectos clínicos e forenses"
      }
    }
  ]
});
