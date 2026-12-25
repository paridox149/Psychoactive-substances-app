// DMT. What each field means: NOTES.md, "A substance".
substance({
  id: "dmt",
  cat: "psychedelic",
  color: "#e87878",
  name: { en: "DMT", pt: "DMT" },
  aka: ["the spirit molecule", "changa", "deemster", "nn-dmt", "n,n-dmt"],
  unit: { en: "mg vaporized", pt: "mg vaporizado" },
  desc: {
    en: "N,N-Dimethyltryptamine — an endogenous tryptamine producing extremely brief but profoundly intense experiences, often described as complete reality replacement.",
    pt: "N,N-Dimetiltriptamina — triptamina endógena que produz experiências brevíssimas mas intensas, frequentemente descritas como substituição completa da realidade."
  },
  look: {
    forms: [
      { k: "crystal", c: "#f0dfae", en: "Pale yellow crystals", pt: "Cristais amarelo-claros" },
      { k: "paste", c: "#d98f4e", en: "Orange waxy solid", pt: "Sólido ceroso laranja" },
      { k: "leaf", c: "#7d8a4e", en: "Changa herb blend", pt: "Mistura de ervas (changa)" }
    ],
    en: "It ranges from white crystals to a yellow, orange or pinkish waxy powder that softens and sticks when warm. The smell is distinctive, like mothballs, plastic or new shoes. ‘Changa’ is DMT soaked into dried herbs and looks like a loose herbal mix with a faintly crystalline or sticky coating. It is also found in vape cartridges.",
    pt: "Vai de cristais brancos a um pó ceroso amarelo, laranja ou rosado que amolece e gruda com o calor. O cheiro é característico, lembrando naftalina, plástico ou sapato novo. A “changa” é DMT impregnado em ervas secas e parece uma mistura solta de ervas com uma camada levemente cristalina ou pegajosa. Também é encontrado em cartuchos de vape.",
    warn: {
      en: "The colour comes from plant oils and impurities, not from strength. 5-MeO-DMT looks almost the same and is active at a fraction of the amount, so mixing them up can cause a serious overdose. Changa usually contains an MAOI plant: it lasts longer and is dangerous with antidepressants and stimulants.",
      pt: "A cor vem de óleos da planta e impurezas, não da força. O 5-MeO-DMT é quase idêntico na aparência e age com uma fração da quantidade, então confundir os dois pode causar uma overdose séria. A changa costuma ter uma planta com IMAO: dura mais e é perigosa com antidepressivos e estimulantes."
    }
  },
  doses: [
    {
      id: "low",
      range: "10–20mg",
      fx: {
        en: "Within seconds there is a rushing feeling, a ringing or buzzing sound and a sense of pressure or lightness. Colours intensify and moving geometric patterns spread over surfaces and behind closed eyes. The room is still there, though it can look unreal. Most of it fades within about ten minutes.",
        pt: "Em segundos vêm uma sensação de aceleração, um zumbido e a impressão de pressão ou leveza. As cores se intensificam e padrões geométricos em movimento se espalham pelas superfícies e de olhos fechados. O ambiente continua ali, embora pareça irreal. A maior parte some em cerca de dez minutos."
      },
      m: [3, 3, 3, 2, 2, 4, 3, 2, 2, 2, 3, 2, 1, 0, 1, 2, 0, 3, 1, 0, 2]
    },
    {
      id: "med",
      range: "25–40mg",
      fx: {
        en: "The room dissolves into fast, complex, brightly coloured visions that seem to move on their own. Many people feel launched into another place and report meeting figures or presences. Time stops making sense, speech and movement are usually impossible, and some forget that they took anything. It is largely over within 15 to 20 minutes.",
        pt: "O ambiente se dissolve em visões rápidas, complexas e muito coloridas que parecem se mover sozinhas. Muita gente se sente lançada a outro lugar e relata encontrar figuras ou presenças. O tempo perde o sentido, falar e se mexer costuma ser impossível, e algumas pessoas esquecem que tomaram algo. Quase tudo acaba em 15 a 20 minutos."
      },
      m: [5, 5, 5, 3, 3, 2, 4, 3, 3, 4, 5, 3, 1, 0, 2, 3, 0, 5, 0, 0, 3]
    },
    {
      id: "high",
      range: "50–60mg+",
      fx: {
        en: "Complete replacement of ordinary reality within seconds. People describe total immersion in another world, loss of identity, and overwhelming awe or terror. The body lies unresponsive or moves without control. The return is quick, but the emotional impact can last for hours or days.",
        pt: "Substituição completa da realidade comum em segundos. As pessoas descrevem imersão total em outro mundo, perda da identidade e assombro ou terror avassaladores. O corpo fica sem resposta ou se move sem controle. O retorno é rápido, mas o impacto emocional pode durar horas ou dias."
      },
      m: [5, 5, 5, 4, 3, 1, 3, 3, 3, 5, 5, 4, 1, 0, 3, 3, 1, 5, 0, 1, 3]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Overwhelming speed",
        "The full effect arrives in seconds, too fast to prepare for or back out of. Falling over or dropping something hot is a real risk."
      ],
      pt: [
        "Velocidade avassaladora",
        "O efeito completo chega em segundos, rápido demais para se preparar ou voltar atrás. Cair ou derrubar algo quente é um risco real."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Ringing and body buzzing",
        "A loud rushing or high-pitched tone together with vibration through the whole body. It stops as the effect fades."
      ],
      pt: [
        "Zumbido e vibração no corpo",
        "Um som alto de vento ou um tom agudo, junto com vibração pelo corpo todo. Para quando o efeito diminui."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Disorientation", "Partial at light doses; at higher ones there is no awareness of place, time or having taken a drug."],
      pt: [
        "Desorientação",
        "Parcial em doses baixas; nas mais altas não há consciência de lugar, de tempo ou de ter tomado uma droga."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Throat and lung irritation", "The vapour is harsh and often causes coughing and a sore throat."],
      pt: ["Irritação na garganta e nos pulmões", "O vapor é áspero e costuma causar tosse e dor de garganta."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Racing heart and blood pressure",
        "Both jump sharply in the first minutes, then settle. This is the main physical risk and a serious one with heart disease or high blood pressure."
      ],
      pt: [
        "Coração e pressão disparados",
        "Os dois sobem muito nos primeiros minutos e depois normalizam. É o principal risco físico, e sério para quem tem doença cardíaca ou pressão alta."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Chest pressure",
        "A heavy, tight chest during the rush is common and short. Pain that continues after the effect ends needs medical attention."
      ],
      pt: [
        "Pressão no peito",
        "Peito pesado e apertado no início é comum e breve. Dor que continua depois do fim do efeito exige atenção médica."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Involuntary sounds and movements", "Shouting, moaning, twitching or muscle contractions without the person knowing."],
      pt: ["Sons e movimentos involuntários", "Gritos, gemidos, tremores ou contrações musculares sem que a pessoa perceba."]
    },
    {
      l: "23",
      d: 0,
      en: ["Memory gaps", "Parts of the experience, or all of it, may be impossible to recall minutes later."],
      pt: ["Lapsos de memória", "Partes da experiência, ou ela inteira, podem ser impossíveis de lembrar minutos depois."]
    },
    {
      l: "23",
      d: 0,
      en: ["Panic or terror", "Losing contact with reality this fast often triggers intense fear, sometimes of having died."],
      pt: [
        "Pânico ou terror",
        "Perder o contato com a realidade tão rápido costuma provocar medo intenso, às vezes de ter morrido."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Confusion afterwards",
        "It usually takes 15 to 30 minutes to think clearly again. Walking or going outside too soon is unsafe."
      ],
      pt: [
        "Confusão depois",
        "Costuma levar de 15 a 30 minutos para voltar a pensar com clareza. Andar ou sair cedo demais é inseguro."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Helpless while unresponsive",
        "The person cannot protect themselves. Vomit in the airway, falls and burns are the dangers, so someone sober has to stay within reach."
      ],
      pt: [
        "Indefeso enquanto não responde",
        "A pessoa não consegue se proteger. Vômito nas vias aéreas, quedas e queimaduras são os perigos, então alguém sóbrio precisa ficar ao alcance."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "30s", low: 20, med: 30, high: 40 },
    { t: "1m", low: 50, med: 75, high: 90 },
    { t: "2m", low: 60, med: 90, high: 100 },
    { t: "5m", low: 50, med: 80, high: 95 },
    { t: "8m", low: 30, med: 60, high: 80 },
    { t: "12m", low: 10, med: 30, high: 55 },
    { t: "15m", low: 3, med: 12, high: 30 },
    { t: "20m", low: 0, med: 3, high: 12 },
    { t: "30m", low: 0, med: 0, high: 3 },
    { t: "40m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Tryptamine psychedelic", pt: "Psicodélico triptamínico" },
    mechanism: { en: "5-HT2A agonist; endogenous", pt: "Agonista 5-HT2A; endógeno" },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "1–3 min", pt: "1–3 min" },
    duration: { en: "5–20 min", pt: "5–20 min" },
    durationMin: 20,
    halfLife: { en: "~10–15 min", pt: "~10–15 min" },
    roa: { en: "Vaporized, injected, oral (ayahuasca w/ MAOI)", pt: "Vaporizado, injetado, oral (ayahuasca c/ IMAO)" },
    tolerance: { en: "No acute tolerance", pt: "Sem tolerância aguda" },
    toxicity: { en: "High safety margin; cardiovascular caution", pt: "Alta margem; cautela cardiovascular" },
    firstUse: {
      en: "Ancient (ayahuasca); first synthesised 1931, found in plants 1946",
      pt: "Antiga (ayahuasca); sintetizado em 1931, encontrado em plantas em 1946"
    },
    legal: {
      en: "Controlled; ayahuasca exempt in some religious contexts",
      pt: "Controlado; ayahuasca isenta em alguns contextos religiosos"
    },
    dep: 1,
    toxScore: 1
  },
  reagents: [
    { r: "Marquis", en: "Orange → brown", pt: "Laranja → marrom", c: "#b5651d" },
    {
      r: "Mecke",
      en: "Yellow → green (reported; DMT reagent data is not well verified)",
      pt: "Amarelo → verde (relatado; dados de reagente para DMT não são bem verificados)",
      c: "#7a8a2a"
    }
  ],
  mixing: ["psych", "sero_mild"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "No organ damage, neurotoxicity or characteristic physical injury is documented. The body clears it in minutes and tolerance does not build, so cumulative exposure stays low even with frequent use.",
    pt: "Nenhum dano a órgãos, neurotoxicidade ou lesão física característica é documentado. O corpo o elimina em minutos e não há tolerância, então a exposição cumulativa permanece baixa mesmo com uso frequente."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Strassman et al. (1994) — Archives of General Psychiatry",
      url: "https://doi.org/10.1001/archpsyc.1994.03950020009001",
      desc: {
        en: "First clinical DMT dose-response study in humans",
        pt: "Primeiro estudo clínico de dose-resposta com DMT em humanos"
      }
    },
    {
      ref: "Strassman (2001) — DMT: The Spirit Molecule",
      url: "https://openlibrary.org/works/OL17538120W",
      desc: {
        en: "Strassman’s account for general readers of his human DMT studies",
        pt: "Relato de Strassman, para o público geral, sobre seus estudos de DMT em humanos"
      }
    }
  ]
});
