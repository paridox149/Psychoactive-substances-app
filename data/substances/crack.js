// Crack Cocaine / Crack. What each field means: NOTES.md, "A substance".
substance({
  id: "crack",
  cat: "stimulant",
  color: "#cf7048",
  name: { en: "Crack Cocaine", pt: "Crack" },
  aka: ["crack cocaine", "pedra", "rock", "freebase"],
  unit: { en: "mg smoked", pt: "mg fumado" },
  desc: {
    en: "Freebase cocaine processed for smoking. Reaches the brain in seconds, producing an extremely intense but very brief rush — and one of the most powerfully addictive cycles of any drug.",
    pt: "Cocaína na forma de base livre para ser fumada. Chega ao cérebro em segundos, produzindo um rush extremamente intenso mas brevíssimo — e um dos ciclos mais viciantes de qualquer droga."
  },
  look: {
    forms: [
      { k: "rock", c: "#ece0c4", en: "Off-white rocks", pt: "Pedras esbranquiçadas" },
      { k: "rock", c: "#c9a56b", en: "Yellowish rocks", pt: "Pedras amareladas" }
    ],
    en: "Small, irregular, hard lumps called rocks or ‘pedras’, from off-white to yellowish or light brown, with a waxy or soapy look. Most are a few millimetres to a centimetre across. The name comes from the crackling sound they make when heated.",
    pt: "Pequenos pedaços duros e irregulares, chamados de pedras, do esbranquiçado ao amarelado ou marrom-claro, com aspecto de cera ou sabão. A maioria tem de poucos milímetros a um centímetro. O nome vem do estalo que fazem quando aquecidos.",
    warn: {
      en: "Colour and hardness do not show purity. Rocks can contain leftover baking soda, other drugs or fentanyl, and none of that is visible.",
      pt: "Cor e dureza não mostram pureza. As pedras podem conter restos de bicarbonato, outras drogas ou fentanil, e nada disso é visível."
    }
  },
  doses: [
    {
      id: "low",
      range: "10–20mg",
      fx: {
        en: "An almost instant rush of euphoria and energy, far more abrupt than snorted cocaine. It peaks within a couple of minutes and is mostly gone in ten. What remains is agitation and a strong urge to repeat it.",
        pt: "Uma onda quase instantânea de euforia e energia, bem mais brusca que a cocaína cheirada. O pico vem em um ou dois minutos e quase tudo some em dez. O que fica é agitação e uma forte vontade de repetir."
      },
      m: [0, 0, 0, 1, 1, 3, 4, 2, 0, 0, 0, 2, 5, 0, 1, 4, 0, 3, 2, 4, 0]
    },
    {
      id: "med",
      range: "20–50mg",
      fx: {
        en: "A powerful, immediate rush with a racing heart, intense confidence and pressure to keep going. The drop is just as fast, and irritability, emptiness and craving follow within minutes. This speed up and down is what makes crack so compulsive.",
        pt: "Uma onda forte e imediata, com coração disparado, confiança intensa e pressão para continuar. A queda é igualmente rápida, e irritação, vazio e fissura vêm em minutos. Essa velocidade de subida e descida é o que torna o crack tão compulsivo."
      },
      m: [0, 0, 0, 1, 1, 3, 5, 2, 0, 0, 0, 3, 5, 0, 2, 5, 0, 4, 1, 5, 0]
    },
    {
      id: "high",
      range: "50mg+",
      fx: {
        en: "Overwhelming stimulation with severe strain on the heart. Use that repeats for hours or days without food or sleep is common and leads to paranoia, aggression and collapse. The pleasure shrinks with each round while the danger keeps growing.",
        pt: "Estimulação avassaladora com sobrecarga severa do coração. É comum o uso se repetir por horas ou dias sem comida nem sono, levando a paranoia, agressividade e colapso. O prazer encolhe a cada rodada enquanto o perigo continua crescendo."
      },
      m: [0, 1, 0, 1, 1, 2, 5, 1, 0, 0, 0, 4, 5, 0, 3, 5, 1, 4, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Fast heartbeat, high blood pressure",
        "The jump is sharper than with snorted cocaine because the drug reaches the heart within seconds."
      ],
      pt: [
        "Coração disparado e pressão alta",
        "A subida é mais brusca que com cocaína cheirada, porque a droga chega ao coração em segundos."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Intense craving", "It starts as the effect drops, often within ten minutes, and can override every other need."],
      pt: [
        "Fissura intensa",
        "Começa quando o efeito cai, muitas vezes em dez minutos, e pode passar por cima de qualquer outra necessidade."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Restlessness and irritability", "Between rounds people feel on edge, unable to settle and quick to anger."],
      pt: ["Inquietação e irritação", "Entre uma rodada e outra a pessoa fica tensa, não sossega e se irrita rápido."]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "Food and water are forgotten, so binges lead to dehydration and weight loss."],
      pt: ["Perda de apetite", "Comida e água são esquecidas, então as maratonas levam a desidratação e perda de peso."]
    },
    {
      l: "123",
      d: 0,
      en: ["Burned lips, mouth and fingers", "Hot smoke and hot pipes cause blisters and cuts, which also let infections in."],
      pt: [
        "Queimaduras nos lábios, boca e dedos",
        "Fumaça e cachimbos quentes causam bolhas e cortes, que também abrem caminho para infecções."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Anxiety and paranoia", "Suspicion and fear build with repeated use, up to a psychotic state."],
      pt: ["Ansiedade e paranoia", "Desconfiança e medo crescem com o uso repetido, até um estado psicótico."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Rapid crash",
        "Exhaustion and low mood within minutes to hours. After binges it can be a severe depression lasting days."
      ],
      pt: [
        "Rebordosa rápida",
        "Exaustão e humor baixo em minutos ou horas. Depois de maratonas pode virar uma depressão severa por dias."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Fast-developing dependence", "Because each dose is so short, dependence can form within weeks."],
      pt: ["Dependência rápida", "Como cada dose é muito curta, a dependência pode se formar em semanas."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Heart attack, irregular rhythm or stroke",
        "Chest pressure, collapse, or sudden weakness on one side needs an ambulance straight away."
      ],
      pt: ["Infarto, arritmia ou AVC", "Pressão no peito, colapso ou fraqueza súbita de um lado exigem ambulância na hora."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Lung injury",
        "Chest pain, fever, coughing blood or black phlegm, and shortness of breath may be ‘crack lung’ and need hospital care."
      ],
      pt: [
        "Lesão pulmonar",
        "Dor no peito, febre, tosse com sangue ou catarro preto e falta de ar podem ser “pulmão de crack” e exigem hospital."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overheating",
        "Extreme agitation with very hot skin can turn fatal quickly. Call an ambulance and cool the person down."
      ],
      pt: [
        "Superaquecimento",
        "Agitação extrema com a pele muito quente pode se tornar fatal rápido. Chame a ambulância e resfrie a pessoa."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30s", low: 40, med: 60, high: 78 },
    { t: "1m", low: 70, med: 88, high: 98 },
    { t: "2m", low: 75, med: 92, high: 100 },
    { t: "4m", low: 55, med: 78, high: 92 },
    { t: "6m", low: 35, med: 58, high: 76 },
    { t: "8m", low: 18, med: 38, high: 58 },
    { t: "10m", low: 8, med: 22, high: 42 },
    { t: "12m", low: 2, med: 10, high: 26 },
    { t: "15m", low: 0, med: 3, high: 12 },
    { t: "20m", low: 0, med: 0, high: 3 },
    { t: "30m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (freebase cocaine)", pt: "Estimulante (cocaína freebase)" },
    mechanism: { en: "Dopamine / NE / serotonin reuptake inhibitor", pt: "Inibidor de recaptação de dopamina / NA / serotonina" },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "1–3 min", pt: "1–3 min" },
    duration: { en: "5–15 min", pt: "5–15 min" },
    durationMin: 15,
    halfLife: { en: "Short (~50 min)", pt: "Curta (~50 min)" },
    roa: { en: "Smoked", pt: "Fumado" },
    tolerance: { en: "Very rapid; intense compulsive use", pt: "Muito rápida; uso compulsivo intenso" },
    toxicity: {
      en: "Very high; severe cardiovascular risk; among the most addictive",
      pt: "Muito alta; risco cardiovascular grave; das mais viciantes"
    },
    firstUse: { en: "Emerged in the 1980s", pt: "Surgiu nos anos 1980" },
    legal: {
      en: "Schedule II (US); banned in Brazil (Portaria 344/98, list F1, as cocaine)",
      pt: "Lista II (EUA); proibida no Brasil (Portaria 344/98, lista F1, como cocaína)"
    },
    dep: 5,
    toxScore: 4
  },
  reagents: [
    {
      r: "Scott",
      en: "Blue (cobalt), often slower and paler than with powder cocaine: a faint or missing blue does not rule it out",
      pt: "Azul (cobalto), em geral mais lento e mais claro que com cocaína em pó: azul fraco ou ausente não descarta",
      c: "#2350c0"
    }
  ],
  mixing: ["stim", "vaso", "qt", "short_redose"],
  longTerm: {
    sev: 3,
    kind: "resp",
    en: "Everything cocaine does to the heart and vessels, plus the lungs: 'crack lung' (acute eosinophilic pneumonitis), emphysema-like damage, scarring and chronic breathlessness. Hot pipe stems also cause burns and cracked teeth.",
    pt: "Tudo o que a cocaína faz ao coração e aos vasos, mais os pulmões: 'crack lung' (pneumonite eosinofílica aguda), dano tipo enfisema, cicatrizes e falta de ar crônica. Cachimbos quentes também causam queimaduras e dentes trincados."
  },
  lasting: { sev: 3, kind: "stimpsych" },
  sources: [
    {
      ref: "Hatsukami & Fischman (1996) — JAMA",
      url: "https://doi.org/10.1001/jama.1996.03540190052029",
      desc: {
        en: "Crack and cocaine hydrochloride compared: similar effects, but smoking or injecting carries more dependence risk than snorting",
        pt: "Crack e cloridrato de cocaína comparados: efeitos parecidos, mas fumar ou injetar traz mais risco de dependência do que cheirar"
      }
    }
  ]
});
