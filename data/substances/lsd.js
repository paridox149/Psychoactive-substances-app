// LSD. What each field means: NOTES.md, "A substance".
substance({
  id: "lsd",
  cat: "psychedelic",
  color: "#78b0f0",
  name: { en: "LSD", pt: "LSD" },
  aka: ["acid", "acido", "lucy", "tabs", "blotter", "l", "lsd-25", "doce"],
  unit: { en: "μg (micrograms)", pt: "μg (microgramas)" },
  desc: {
    en: "Lysergic acid diethylamide — a semisynthetic ergoline of extreme potency. Profound perceptual, emotional, and cognitive effects at microgram doses over a very long duration.",
    pt: "Dietilamida do ácido lisérgico — ergolina semissintética de potência extrema. Produz efeitos profundos em doses microgrâmicas ao longo de uma duração muito longa."
  },
  look: {
    forms: [
      { k: "paper", c: "#e9e2f3", en: "Blotter squares", pt: "Selos de papel" },
      { k: "dropper", c: "#eef4f8", en: "Clear liquid", pt: "Líquido transparente" },
      { k: "micro", c: "#7a5aa8", en: "Microdots", pt: "Micropontos" },
      { k: "gel", c: "#d9c06a", en: "Gelatine squares", pt: "Quadrados de gelatina" }
    ],
    en: "Almost always seen as blotter: absorbent paper printed with a design and cut into small squares, usually 6 to 10 mm wide. The drug itself is invisible, so the paper looks and weighs like plain paper. It also comes as a clear liquid in dropper bottles, as thin gelatine squares, or as tiny pellets called microdots.",
    pt: "Quase sempre aparece como selo: papel absorvente impresso com um desenho e cortado em quadradinhos, em geral de 6 a 10 mm. A droga em si é invisível, então o papel parece e pesa como papel comum. Também existe como líquido transparente em frascos conta-gotas, quadrados finos de gelatina ou bolinhas minúsculas chamadas micropontos.",
    warn: {
      en: "Taste is not a test, and no taste does not prove it is LSD. If one turns out strongly bitter or numbs the mouth, spit it out: it may be a substitute such as an NBOMe, a group that has caused deaths at amounts small enough to fit on paper. The print says nothing about strength, and one square can hold several doses.",
      pt: "Gosto não é teste, e não ter gosto não prova que é LSD. Se um selo for muito amargo ou adormecer a boca, cuspa: pode ser um substituto, como um NBOMe, grupo que já causou mortes em quantidades que cabem no papel. O desenho não diz nada sobre a força, e um único quadrado pode conter várias doses."
    }
  },
  doses: [
    {
      id: "low",
      range: "50–75μg",
      fx: {
        en: "Thoughts feel quicker and more connected, music is more absorbing and small things seem funny or interesting. Colours and edges sharpen slightly, sometimes with a faint shimmer. Most people remain sociable and able to function, with an alert, slightly wired energy that makes sleep difficult.",
        pt: "Os pensamentos parecem mais rápidos e conectados, a música envolve mais e coisas pequenas ficam engraçadas ou interessantes. Cores e contornos ficam um pouco mais nítidos, às vezes com um leve brilho. A maioria continua sociável e funcional, com uma energia alerta e um pouco elétrica que atrapalha o sono."
      },
      m: [2, 2, 2, 3, 2, 5, 3, 3, 2, 0, 2, 1, 3, 0, 1, 1, 0, 2, 4, 1, 2]
    },
    {
      id: "med",
      range: "100–150μg",
      fx: {
        en: "Surfaces ripple, patterns move and trails follow moving objects, while closed eyes show shifting geometry. Emotions are amplified and thoughts branch quickly, which can bring insight or a spiral of worry. The sense of self softens. Effects come in waves and last 10 to 12 hours, longer than most people expect.",
        pt: "As superfícies ondulam, os padrões se movem e objetos deixam rastros, enquanto os olhos fechados mostram geometria em mudança. As emoções são amplificadas e os pensamentos se ramificam rápido, o que pode trazer insight ou uma espiral de preocupação. A noção de si mesmo se suaviza. Os efeitos vêm em ondas e duram de 10 a 12 horas, mais do que a maioria espera."
      },
      m: [4, 4, 3, 4, 3, 3, 4, 4, 4, 2, 4, 2, 3, 0, 2, 2, 1, 4, 2, 2, 3]
    },
    {
      id: "high",
      range: "200–300μg+",
      fx: {
        en: "Visual distortion is overwhelming, and the difference between thoughts, memories and what is really in the room can vanish. Ego dissolution, looping thoughts and losing track of place are likely. It can last up to 16 hours and nothing the person does will end it sooner. A calm place and a sober companion are essential.",
        pt: "A distorção visual é avassaladora, e a diferença entre pensamentos, memórias e o que está mesmo no ambiente pode desaparecer. Dissolução do ego, pensamentos em loop e perda da noção de lugar são prováveis. Pode durar até 16 horas, e nada que a pessoa faça encurta isso. Um lugar calmo e uma companhia sóbria são essenciais."
      },
      m: [5, 5, 4, 5, 4, 2, 3, 4, 5, 4, 5, 4, 3, 0, 3, 3, 2, 5, 0, 3, 3]
    }
  ],
  micro: {
    range: "5–20µg (~1/10 dose)",
    char: {
      en: "Sub-perceptual: no visuals or trip. Subtle lift in mood, focus, energy and creativity. In a placebo-controlled trial, repeated low doses produced no measurable improvement in mood or cognition. Not risk-free — may affect heart valves with frequent long-term use.",
      pt: "Sub-perceptual: sem visuais ou viagem. Leve melhora de humor, foco, energia e criatividade. Em ensaio controlado por placebo, doses baixas repetidas não produziram melhora mensurável de humor ou cognição. Não é isento de risco — pode afetar válvulas cardíacas com uso frequente prolongado."
    }
  },
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Jaw tension",
        "Mild tightness at light doses, clenching and grinding with more. The jaw and teeth may ache the next day."
      ],
      pt: [
        "Tensão na mandíbula",
        "Leve aperto em doses baixas; travamento e ranger de dentes em doses maiores. A mandíbula e os dentes podem doer no dia seguinte."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Sleeplessness", "LSD is stimulating, and sleep is usually impossible until well after the visual effects have gone."],
      pt: ["Falta de sono", "O LSD é estimulante, e dormir costuma ser impossível até bem depois de os efeitos visuais passarem."]
    },
    {
      l: "123",
      d: 0,
      en: ["Wide pupils", "One of the most reliable signs. Pupils can stay enlarged for most of the day."],
      pt: ["Pupilas dilatadas", "Um dos sinais mais confiáveis. As pupilas podem ficar grandes por quase todo o dia."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Emotional amplification",
        "Whatever mood is present gets louder, good or bad. Small remarks or worries can take on huge weight."
      ],
      pt: [
        "Amplificação emocional",
        "O humor que já existe fica mais forte, bom ou ruim. Comentários ou preocupações pequenas podem ganhar um peso enorme."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Faster heartbeat, higher blood pressure",
        "Usually a modest rise, stronger with anxiety. More important for people with heart disease."
      ],
      pt: [
        "Coração acelerado e pressão mais alta",
        "Em geral um aumento modesto, maior com ansiedade. Mais importante para quem tem doença cardíaca."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Temperature swings", "Feeling hot and cold in turn, with sweating or goosebumps, without a real fever."],
      pt: ["Oscilações de temperatura", "Sentir calor e frio alternadamente, com suor ou arrepios, sem febre de verdade."]
    },
    {
      l: "23",
      d: 0,
      en: ["Confusion", "Trouble following conversations, plans or simple tasks. Mild at medium doses, disabling at high ones."],
      pt: [
        "Confusão",
        "Dificuldade de acompanhar conversas, planos ou tarefas simples. Leve em doses médias, incapacitante em doses altas."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Very long duration", "10 to 12 hours at medium doses and up to 16 at high ones, followed by a tired, washed-out day."],
      pt: ["Duração muito longa", "De 10 a 12 horas em doses médias e até 16 nas altas, seguidas de um dia de cansaço."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Anxiety or paranoia",
        "Fear of losing one’s mind or of other people is the core of most bad trips. Reassurance and a quieter place usually help."
      ],
      pt: [
        "Ansiedade ou paranoia",
        "O medo de enlouquecer ou das outras pessoas é o centro da maioria das bad trips. Acolhimento e um lugar mais quieto costumam ajudar."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Ego dissolution",
        "The usual sense of being ‘me’ falls apart for a while. It can be blissful or terrifying, and the normal sense of self comes back."
      ],
      pt: [
        "Dissolução do ego",
        "A sensação habitual de ser “eu” se desfaz por um tempo. Pode ser extasiante ou aterrorizante, e a noção normal de si volta."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Tension through the whole body", "Muscles stay tight for hours, leaving stiffness and soreness."],
      pt: ["Tensão no corpo todo", "Os músculos ficam contraídos por horas, deixando rigidez e dor."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Lasting visual changes (HPPD)",
        "Visual snow, trails or after-images may persist for weeks or longer. Uncommon, but possible even after a single use."
      ],
      pt: [
        "Alterações visuais duradouras (HPPD)",
        "Chuvisco visual, rastros ou pós-imagens podem persistir por semanas ou mais. Incomum, mas possível até depois de um único uso."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Accidents",
        "Most serious harm comes from falls, traffic, water or walking off while unaware of danger. Someone sober has to stay, and an injury or a person who stops responding needs an ambulance."
      ],
      pt: [
        "Acidentes",
        "O dano grave vem quase sempre de quedas, trânsito, água ou sair andando sem noção de perigo. Alguém sóbrio precisa ficar junto, e ferimento ou pessoa que para de responder exige ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 5, med: 8, high: 10 },
    { t: "1h", low: 20, med: 35, high: 45 },
    { t: "1.5h", low: 38, med: 60, high: 72 },
    { t: "2h", low: 48, med: 75, high: 88 },
    { t: "3h", low: 50, med: 80, high: 95 },
    { t: "4h", low: 48, med: 80, high: 92 },
    { t: "5h", low: 42, med: 75, high: 88 },
    { t: "6h", low: 32, med: 62, high: 78 },
    { t: "8h", low: 18, med: 42, high: 58 },
    { t: "10h", low: 6, med: 20, high: 35 },
    { t: "12h", low: 1, med: 6, high: 16 },
    { t: "14h", low: 0, med: 1, high: 5 },
    { t: "16h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Ergoline psychedelic", pt: "Psicodélico ergolínico" },
    mechanism: { en: "5-HT2A partial agonist", pt: "Agonista parcial 5-HT2A" },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "3–5 hours", pt: "3–5 horas" },
    duration: { en: "8–16 hours", pt: "8–16 horas" },
    durationMin: 960,
    halfLife: { en: "~3–5 hours", pt: "~3–5 horas" },
    roa: { en: "Oral (sublingual)", pt: "Oral (sublingual)" },
    tolerance: { en: "Very rapid; cross-tolerant with other psychedelics", pt: "Muito rápida; tolerância cruzada" },
    toxicity: { en: "Extremely high safety margin", pt: "Margem extremamente alta" },
    firstUse: { en: "Synthesized 1938; effects 1943", pt: "Sintetizado em 1938; efeitos em 1943" },
    legal: { en: "Controlled worldwide (Schedule I)", pt: "Controlado mundialmente" },
    dep: 1,
    toxScore: 0
  },
  reagents: [
    { r: "Ehrlich", en: "Purple/pink (indole positive)", pt: "Roxo/rosa (indol positivo)", c: "#7a2f6a" },
    { r: "Marquis", en: "No reaction", pt: "Sem reação", c: "#caa14a" }
  ],
  mixing: ["psych", "sero_mild", "vaso_mild"],
  longTerm: {
    sev: 1,
    kind: "perceptual",
    en: "No organ damage or neurotoxicity has been found, even in long-term users. The documented lasting effect is perceptual: HPPD, in which visual snow, trails and afterimages persist for months or years after the last dose. It is uncommon, more likely with heavy use, and unrelated to any physical injury.",
    pt: "Nenhum dano a órgãos ou neurotoxicidade foi encontrado, mesmo em usuários de longa data. O efeito duradouro documentado é perceptivo: HPPD, em que chuvisco visual, rastros e pós-imagens persistem por meses ou anos após a última dose. É incomum, mais provável no uso pesado, e sem relação com lesão física."
  },
  lasting: { sev: 2, kind: "hppd" },
  sources: [
    {
      ref: "Liechti (2017) — Neuropsychopharmacology",
      url: "https://doi.org/10.1038/npp.2017.86",
      desc: {
        en: "Review of modern clinical LSD studies: subjective, autonomic, hormonal and brain effects",
        pt: "Revisão dos estudos clínicos modernos com LSD: efeitos subjetivos, autonômicos, hormonais e cerebrais"
      }
    },
    {
      ref: "Holze et al. (2021) — Neuropsychopharmacology",
      url: "https://doi.org/10.1038/s41386-020-00883-6",
      desc: {
        en: "Acute dose-dependent effects of LSD in healthy subjects",
        pt: "Efeitos agudos dose-dependentes do LSD em sujeitos saudáveis"
      }
    },
    {
      ref: "Schmid et al. (2015) — Biological Psychiatry",
      url: "https://doi.org/10.1016/j.biopsych.2014.11.015",
      desc: {
        en: "Acute subjective, cardiovascular, and endocrine effects of LSD",
        pt: "Efeitos subjetivos, cardiovasculares e endócrinos agudos do LSD"
      }
    }
  ]
});
