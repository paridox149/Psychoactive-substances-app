// Methallylescaline / Metalilescalina. What each field means: NOTES.md, "A substance".
substance({
  id: "mal",
  cat: "psychedelic",
  color: "#4ec8b8",
  name: { en: "Methallylescaline", pt: "Metalilescalina" },
  aka: [
    "mal",
    "methallylescaline",
    "metalilescalina",
    "mad",
    "4-methallyloxy-3,5-dimethoxyphenethylamine",
    "4-methylallyl-desmethylmescaline"
  ],
  unit: { en: "mg", pt: "mg" },
  desc: {
    en: "4-Methallyloxy-3,5-dimethoxyphenethylamine (MAL) — a synthetic mescaline analog from Shulgin's PiHKAL. Mescaline-like character carried on heavy stimulation and body load, with an unusually steep dose–response curve and almost no human safety data.",
    pt: "4-Metaliloxi-3,5-dimetoxifenetilamina (MAL) — análogo sintético da mescalina, do PiHKAL de Shulgin. Caráter mescalínico sobre forte estimulação e carga corporal, com curva dose-resposta excepcionalmente íngreme e quase nenhum dado humano de segurança."
  },
  look: {
    forms: [
      { k: "powder", c: "#f1efe9", en: "White powder", pt: "Pó branco" },
      { k: "crystal", c: "#eceae4", en: "Fine crystals", pt: "Cristais finos" },
      { k: "capsule", c: "#e6f0ee|#f7faf9", en: "Capsules", pt: "Cápsulas" }
    ],
    en: "A synthetic powder, white to off-white and finely crystalline, with a bitter taste. It is rare and mostly sold online as a ‘research chemical’ in small labelled bags. Nothing visible separates it from mescaline, its other relatives or dozens of unrelated white powders.",
    pt: "Um pó sintético, de branco a esbranquiçado e finamente cristalino, com gosto amargo. É raro e vendido sobretudo pela internet como “research chemical”, em saquinhos etiquetados. Nada visível o separa da mescalina, de seus outros parentes ou de dezenas de pós brancos sem relação com ele.",
    warn: {
      en: "A difference of a few milligrams changes the experience, and that is far too little to see. Labels on research chemicals are often wrong, so only lab analysis can identify it.",
      pt: "Uma diferença de poucos miligramas muda a experiência, e isso é pouco demais para enxergar. Rótulos de research chemicals erram com frequência, então só análise de laboratório identifica."
    }
  },
  doses: [
    {
      id: "low",
      range: "15–25mg",
      fx: {
        en: "The body wakes up before the mind does. Physical stimulation, a warm tactile glow and restlessness arrive first, then colours brighten and edges sharpen. Geometry stays minimal and thinking mostly clear. The rise is usually the roughest part, with queasiness, yawning and tension before things settle.",
        pt: "O corpo desperta antes da mente. Estimulação física, um calor tátil e inquietação chegam primeiro; depois as cores se intensificam e os contornos ficam mais nítidos. A geometria é mínima e o raciocínio segue quase todo claro. A subida costuma ser a parte mais difícil, com enjoo, bocejos e tensão antes de estabilizar."
      },
      m: [3, 2, 2, 3, 3, 4, 3, 3, 2, 0, 2, 1, 4, 0, 2, 2, 2, 2, 3, 1, 2]
    },
    {
      id: "med",
      range: "25–40mg",
      fx: {
        en: "Full psychedelic effect. Colours look neon, and flowing, kaleidoscopic geometry covers surfaces and fills closed-eye vision. People compare its character to mescaline but with far more physical drive: the body is tense, energised and hard to keep still. Sleep is often impossible until the following night.",
        pt: "Efeito psicodélico pleno. As cores parecem neon, e uma geometria fluida e caleidoscópica cobre as superfícies e preenche a visão de olhos fechados. O caráter é comparado ao da mescalina, mas com muito mais impulso físico: o corpo fica tenso, energizado e difícil de manter parado. Dormir costuma ser impossível até a noite seguinte."
      },
      m: [4, 4, 4, 4, 4, 3, 4, 4, 3, 2, 4, 2, 4, 0, 4, 3, 3, 4, 2, 2, 3]
    },
    {
      id: "high",
      range: "40–60mg+",
      fx: {
        en: "The range where some of Shulgin’s own testers reported overload and declined to repeat it. Visuals crowd out the room, contact with the surroundings can be lost, and the physical strain is severe. The dose curve is steep, so a few milligrams more can change the experience out of all proportion. Almost nothing is known about its safety in humans.",
        pt: "A faixa em que alguns testadores de Shulgin relataram sobrecarga e se recusaram a repetir. Os visuais encobrem o ambiente, o contato com o entorno pode se perder e o esforço físico é severo. A curva de dose é íngreme, então poucos miligramas a mais podem mudar a experiência de forma desproporcional. Quase nada se sabe sobre sua segurança em humanos."
      },
      m: [5, 5, 5, 4, 5, 2, 3, 4, 4, 3, 5, 4, 5, 0, 5, 4, 4, 5, 1, 3, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Strong stimulation",
        "Restlessness, inner pressure and an urge to move, noticeable already at light doses and exhausting at higher ones."
      ],
      pt: [
        "Estimulação forte",
        "Inquietação, pressão interna e vontade de se mexer, já perceptíveis em doses baixas e exaustivas nas mais altas."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea", "Mostly while the effects rise. Vomiting is common at medium doses and likely at high ones."],
      pt: ["Náusea", "Principalmente enquanto os efeitos sobem. Vômito é comum em doses médias e provável em doses altas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Wide pupils", "Pupils stay large for hours, so bright light is uncomfortable."],
      pt: ["Pupilas dilatadas", "As pupilas ficam grandes por horas, então a luz forte incomoda."]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "Hunger disappears for most of the day, which worsens the fatigue afterwards."],
      pt: ["Perda de apetite", "A fome some por quase todo o dia, o que piora o cansaço depois."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Excessive yawning",
        "Repeated yawning without being tired is a known quirk of this drug family, mostly during the rise."
      ],
      pt: [
        "Bocejos excessivos",
        "Bocejar repetidamente sem sono é uma característica conhecida dessa família, principalmente na subida."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Muscle tension and cramps",
        "Muscles stay tight and can cramp, severely at high doses. Legs, jaw and back are affected most."
      ],
      pt: [
        "Tensão e cãibras musculares",
        "Os músculos ficam contraídos e podem ter cãibras, severas em doses altas. Pernas, mandíbula e costas sofrem mais."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Fast heartbeat",
        "Pulse and blood pressure rise for many hours. How far they climb at high doses has never been properly studied."
      ],
      pt: [
        "Coração acelerado",
        "O pulso e a pressão sobem por muitas horas. Até onde sobem em doses altas nunca foi estudado direito."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Difficulty urinating",
        "The bladder may refuse to empty despite the urge. Several hours without passing urine, with pain in the lower belly, needs medical care."
      ],
      pt: [
        "Dificuldade para urinar",
        "A bexiga pode não esvaziar apesar da vontade. Várias horas sem urinar, com dor no baixo ventre, exigem atendimento médico."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Long insomnia", "Stimulation outlasts the visuals by many hours, so a full night of sleep is usually lost."],
      pt: [
        "Insônia prolongada",
        "A estimulação dura muitas horas além dos visuais, então uma noite inteira de sono costuma se perder."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Anxiety and agitation",
        "Racing fear combined with being unable to sit or lie still. Often the main reason people describe high doses as unpleasant."
      ],
      pt: [
        "Ansiedade e agitação",
        "Medo acelerado somado à incapacidade de ficar sentado ou deitado. Muitas vezes é o principal motivo de as doses altas serem descritas como desagradáveis."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overload and loss of contact",
        "The person may stop responding or not know where they are. They need a sober person beside them and protection from injury. Anyone who stops responding needs an ambulance."
      ],
      pt: [
        "Sobrecarga e perda de contato",
        "A pessoa pode parar de responder ou não saber onde está. Precisa de alguém sóbrio ao lado e de proteção contra ferimentos. Quem para de responder precisa de ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 5, med: 8, high: 10 },
    { t: "1h", low: 20, med: 30, high: 35 },
    { t: "2h", low: 55, med: 70, high: 78 },
    { t: "3h", low: 65, med: 88, high: 95 },
    { t: "4h", low: 60, med: 90, high: 100 },
    { t: "5h", low: 45, med: 80, high: 95 },
    { t: "6h", low: 30, med: 65, high: 85 },
    { t: "8h", low: 12, med: 35, high: 60 },
    { t: "10h", low: 4, med: 15, high: 38 },
    { t: "12h", low: 0, med: 5, high: 20 },
    { t: "14h", low: 0, med: 0, high: 8 },
    { t: "16h", low: 0, med: 0, high: 2 },
    { t: "18h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: {
      en: "Phenethylamine psychedelic (scaline / mescaline analog)",
      pt: "Psicodélico fenetilamínico (escalina / análogo da mescalina)"
    },
    mechanism: {
      en: "5-HT2A full agonist in vitro (Ki ≈ 550 nM, 85% efficacy); no human data",
      pt: "Agonista total do 5-HT2A in vitro (Ki ≈ 550 nM, eficácia 85%); sem dados humanos"
    },
    onset: { en: "20–60 min", pt: "20–60 min" },
    peak: { en: "3–5 hours", pt: "3–5 horas" },
    duration: { en: "8–12 h (PiHKAL lists 12–16 h)", pt: "8–12 h (PiHKAL indica 12–16 h)" },
    durationMin: 720,
    halfLife: { en: "Unknown — no human pharmacokinetic data", pt: "Desconhecida — sem dados farmacocinéticos humanos" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Immediate; ~50% at 3 days, baseline ~7 days; cross-tolerant with the classic serotonergic (5-HT2A) psychedelics",
      pt: "Imediata; ~50% em 3 dias, basal em ~7 dias; tolerância cruzada com os psicodélicos clássicos serotoninérgicos (5-HT2A)"
    },
    toxicity: {
      en: "Unstudied — no documented fatalities, but toxic dose unknown and the active range is narrow",
      pt: "Não estudada — sem óbitos documentados, mas dose tóxica desconhecida e faixa ativa estreita"
    },
    firstUse: {
      en: "Synthesized by Shulgin (PiHKAL #99, 1991); seen as a designer drug from 2013",
      pt: "Sintetizada por Shulgin (PiHKAL #99, 1991); vista como designer drug a partir de 2013"
    },
    legal: {
      en: "Brazil: List F2 (prohibited psychotropic). Controlled in DE, CH, UK; unscheduled in US/CA but analog laws may apply",
      pt: "Brasil: Lista F2 (psicotrópico proibido). Controlada na Alemanha, Suíça e Reino Unido; sem agendamento nos EUA/Canadá, mas leis de análogos podem se aplicar"
    },
    dep: 1,
    toxScore: 2
  },
  reagents: [
    {
      r: "Marquis",
      en: "Orange — same as mescaline and the other scalines",
      pt: "Laranja — igual à mescalina e às outras escalinas",
      c: "#cc6a1f"
    },
    {
      r: "—",
      en: "No reagent distinguishes MAL from mescaline or other scalines; with a dose window this narrow, lab analysis (GC-MS) is the only real identification",
      pt: "Nenhum reagente distingue MAL de mescalina ou outras escalinas; com janela de dose tão estreita, análise laboratorial (GC-MS) é a única identificação real",
      c: "#6e6690"
    }
  ],
  mixing: ["psych", "sero_mild", "nausea", "stim_mild"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No human long-term data exists at all — the compound has never been studied beyond Shulgin's own bioassays. By analogy with mescaline no organ damage is expected, but absence of evidence here reflects absence of research, not a clean safety record.",
    pt: "Não existe nenhum dado humano de longo prazo — o composto nunca foi estudado além dos bioensaios do próprio Shulgin. Por analogia com a mescalina, não se espera dano a órgãos, mas a ausência de evidência aqui reflete ausência de pesquisa, não um histórico limpo de segurança."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Shulgin & Shulgin (1991) — PiHKAL #99 (MAL)",
      url: "https://erowid.org/library/books_online/pihkal/pihkal099.shtml",
      desc: {
        en: "Original synthesis, 40–65mg dose range, 12–16h duration and first-hand bioassay notes",
        pt: "Síntese original, faixa de 40–65mg, duração de 12–16h e relatos de bioensaio em primeira mão"
      }
    },
    {
      ref: "PsychonautWiki — Methallylescaline",
      url: "https://psychonautwiki.org/wiki/Methallylescaline",
      desc: {
        en: "Community dose tiers, duration breakdown and subjective effect index",
        pt: "Faixas de dose da comunidade, detalhamento de duração e índice de efeitos subjetivos"
      }
    },
    {
      ref: "Wikipedia — Methallylescaline",
      url: "https://en.wikipedia.org/wiki/Methallylescaline",
      desc: {
        en: "Chemical identity (CAS 207740-41-8), analog classification and legal status summary",
        pt: "Identidade química (CAS 207740-41-8), classificação como análogo e resumo de status legal"
      }
    }
  ]
});
