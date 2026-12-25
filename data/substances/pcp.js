// PCP (Phencyclidine) / PCP (Fenciclidina). What each field means: NOTES.md, "A substance".
substance({
  id: "pcp",
  cat: "dissociative",
  color: "#a884d8",
  name: { en: "PCP (Phencyclidine)", pt: "PCP (Fenciclidina)" },
  aka: ["angel dust", "phencyclidine", "fenciclidina", "sherm", "wet"],
  unit: { en: "mg oral/insufflated", pt: "mg oral/insuflado" },
  desc: {
    en: "Phencyclidine — a potent NMDA antagonist originally developed as a surgical anaesthetic. Produces a unique dissociative state with stimulant and analgesic properties, often accompanied by delusions and unpredictable behaviour.",
    pt: "Fenciclidina — potente antagonista NMDA originalmente desenvolvido como anestésico cirúrgico. Produz um estado dissociativo único, com propriedades estimulantes e analgésicas, frequentemente acompanhado de delírios e comportamento imprevisível."
  },
  look: {
    forms: [
      { k: "powder", c: "#f2ece1", en: "White to tan powder", pt: "Pó branco a bege" },
      { k: "tablet", c: "#b58fd0", en: "Coloured tablets", pt: "Comprimidos coloridos" },
      { k: "vial", c: "#e9d79a", en: "Yellowish liquid", pt: "Líquido amarelado" },
      { k: "cigarette", c: "#8a6b4a", en: "Dipped cigarette", pt: "Cigarro embebido" }
    ],
    en: "A white to tan crystalline powder, or a gummy brown mass when impure, with a bitter chemical taste. It is also seen as coloured tablets or capsules and as a clear to yellowish liquid. Cigarettes or leafy herbs dipped in the liquid look damp or stained and smell strongly of solvent.",
    pt: "Um pó cristalino de branco a bege, ou uma massa marrom e pegajosa quando impuro, com gosto químico amargo. Também aparece como comprimidos ou cápsulas coloridos e como líquido transparente a amarelado. Cigarros ou ervas embebidos nele parecem úmidos ou manchados e têm forte cheiro de solvente.",
    warn: {
      en: "It is often sold under another name or added to herbal material without saying so. Strength varies widely, and the amount on a dipped cigarette cannot be judged by looking.",
      pt: "Muitas vezes é vendido com outro nome ou adicionado a ervas sem aviso. A força varia muito, e não dá para avaliar pelo aspecto quanto há em um cigarro embebido."
    }
  },
  doses: [
    {
      id: "low",
      range: "2–5mg",
      fx: {
        en: "Numbness, a floating detachment and a mild stimulant-like lift. Speech slurs, hands and feet feel far away, and sounds or distances seem odd. Walking is stiff and clumsy even though the person may feel strong or untouchable.",
        pt: "Dormência, um desligamento flutuante e uma leve estimulação. A fala se arrasta, mãos e pés parecem distantes, e sons ou distâncias ficam estranhos. O andar fica rígido e desajeitado, embora a pessoa possa se sentir forte ou intocável."
      },
      m: [1, 2, 1, 2, 1, 3, 3, 2, 1, 1, 2, 2, 3, 0, 1, 2, 1, 2, 3, 1, 1]
    },
    {
      id: "med",
      range: "5–15mg",
      fx: {
        en: "Strong dissociation with distorted thinking. Time and body size seem wrong, pain is absent, and false beliefs or suspicion can take hold. Mood may jump from blank calm to terror or rage. Some people freeze in one position and stare, and they can be badly hurt without noticing.",
        pt: "Dissociação forte com pensamento distorcido. O tempo e o tamanho do corpo parecem errados, a dor some e podem surgir crenças falsas ou desconfiança. O humor pode pular de uma calma vazia para terror ou fúria. Algumas pessoas travam em uma posição, com o olhar parado, e podem se ferir gravemente sem notar."
      },
      m: [2, 3, 3, 2, 2, 1, 2, 2, 2, 3, 4, 3, 3, 1, 2, 3, 2, 4, 1, 2, 0]
    },
    {
      id: "high",
      range: "15mg+",
      fx: {
        en: "A severe psychotic state, or coma. The person may be rigid, violently agitated or unresponsive with open eyes. Body temperature climbs, muscles break down and seizures can follow. Confusion may last for days.",
        pt: "Um estado psicótico grave ou coma. A pessoa pode ficar rígida, violentamente agitada ou sem resposta com os olhos abertos. A temperatura sobe, os músculos começam a se destruir e podem vir convulsões. A confusão pode durar dias."
      },
      m: [2, 3, 3, 2, 2, 0, 1, 1, 1, 4, 5, 4, 3, 2, 3, 4, 3, 5, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Slurred speech", "Slow, mumbled or broken sentences."],
      pt: ["Fala arrastada", "Frases lentas, murmuradas ou quebradas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Numbness and no sense of pain", "Injuries, burns and overexertion go unnoticed until much later."],
      pt: ["Dormência e ausência de dor", "Ferimentos, queimaduras e esforço excessivo só são percebidos muito depois."]
    },
    {
      l: "123",
      d: 0,
      en: ["Disorientation", "Mild at first, then losing all sense of place, time and self."],
      pt: ["Desorientação", "Leve no início; depois, perda total da noção de lugar, tempo e de si."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Raised heart rate and blood pressure",
        "The rise can be extreme at high doses and may damage the brain, heart and kidneys."
      ],
      pt: ["Frequência cardíaca e pressão elevadas", "O aumento pode ser extremo em doses altas e lesar cérebro, coração e rins."]
    },
    {
      l: "123",
      d: 0,
      en: ["Jerking eyes", "The eyes beat from side to side or up and down, a typical sign of PCP."],
      pt: [
        "Olhos tremendo (nistagmo)",
        "Os olhos se mexem sozinhos, aos trancos, de um lado para o outro ou para cima e para baixo, sinal típico do PCP."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Delusions and paranoia", "Fixed false ideas, such as having special powers or being under attack."],
      pt: ["Delírios e paranoia", "Ideias falsas fixas, como ter poderes especiais ou estar sob ataque."]
    },
    {
      l: "23",
      d: 0,
      en: ["Freezing in place", "Standing or lying rigid and unresponsive with open eyes, sometimes for hours (catatonia)."],
      pt: [
        "Travar no lugar",
        "Ficar em pé ou deitado, rígido e sem resposta, com os olhos abertos, às vezes por horas (catatonia)."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Extreme agitation",
        "Sudden violence or flight without feeling pain. Keep your distance, keep the room calm and call for help."
      ],
      pt: [
        "Agitação extrema",
        "Violência ou fuga súbita sem sentir dor. Mantenha distância, deixe o ambiente calmo e chame ajuda."
      ]
    },
    {
      l: "23",
      d: 1,
      en: ["Seizures", "Possible from medium doses and more likely with other drugs. Call an ambulance."],
      pt: ["Convulsões", "Possíveis a partir de doses médias e mais prováveis com outras drogas. Chame a ambulância."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Muscle breakdown and overheating",
        "Severe agitation destroys muscle, which can block the kidneys. Dark brown urine and very hot skin need hospital care."
      ],
      pt: [
        "Destruição muscular e superaquecimento",
        "A agitação severa destrói músculo, o que pode entupir os rins. Urina marrom-escura e pele muito quente exigem hospital."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Coma or slowed breathing",
        "The person cannot be woken. Deaths occur at very high doses or together with sedatives. Call an ambulance."
      ],
      pt: [
        "Coma ou respiração lenta",
        "A pessoa não acorda. Há mortes em doses muito altas ou junto com sedativos. Chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 12, med: 20, high: 30 },
    { t: "1h", low: 35, med: 55, high: 70 },
    { t: "1.5h", low: 50, med: 72, high: 85 },
    { t: "2h", low: 55, med: 75, high: 88 },
    { t: "3h", low: 50, med: 70, high: 85 },
    { t: "4h", low: 40, med: 58, high: 75 },
    { t: "5h", low: 28, med: 42, high: 62 },
    { t: "6h", low: 15, med: 25, high: 45 },
    { t: "7h", low: 6, med: 12, high: 25 },
    { t: "8h", low: 1, med: 5, high: 12 },
    { t: "10h", low: 0, med: 1, high: 5 },
    { t: "12h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Dissociative anaesthetic", pt: "Anestésico dissociativo" },
    mechanism: {
      en: "NMDA antagonist; dopamine / serotonin effects",
      pt: "Antagonista NMDA; efeitos dopaminérgicos / serotoninérgicos"
    },
    onset: { en: "15–30 min (oral); 2–5 min (insufflated)", pt: "15–30 min (oral); 2–5 min (insuflado)" },
    peak: { en: "1.5–3 hours", pt: "1,5–3 horas" },
    duration: { en: "4–8 hours", pt: "4–8 horas" },
    durationMin: 480,
    halfLife: { en: "~7–46 hours (highly variable)", pt: "~7–46 horas (altamente variável)" },
    roa: { en: "Oral, insufflated, smoked", pt: "Oral, insuflado, fumado" },
    tolerance: {
      en: "Builds quickly; psychological dependence possible",
      pt: "Aumenta rapidamente; dependência psicológica possível"
    },
    toxicity: {
      en: "High; seizures, rhabdomyolysis, hyperthermia, violent behaviour",
      pt: "Alta; convulsões, rabdomiólise, hipertermia, comportamento violento"
    },
    firstUse: { en: "Synthesised 1926; anaesthetic use 1950s–60s", pt: "Sintetizado em 1926; uso anestésico nos anos 1950–60" },
    legal: { en: "Schedule II (US); controlled worldwide", pt: "Lista II (EUA); controlado mundialmente" },
    dep: 3,
    toxScore: 3
  },
  mixing: ["diss", "stim", "unpredictable", "seizure"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "Long-term use is associated with persistent deficits in memory, attention and speech that can take a year to improve after stopping, and with psychosis that outlasts the drug by weeks or months.",
    pt: "O uso prolongado associa-se a déficits persistentes de memória, atenção e fala que podem levar um ano para melhorar após parar, e a psicose que dura semanas ou meses além da droga."
  },
  lasting: { sev: 3, kind: "dissoc" },
  sources: [
    {
      ref: "Javitt & Zukin (1991) — American J. Psychiatry",
      url: "https://doi.org/10.1176/ajp.148.10.1301",
      desc: {
        en: "Recent advances in the phencyclidine model of schizophrenia",
        pt: "Avanços recentes no modelo da fenciclidina da esquizofrenia"
      }
    },
    {
      ref: "NIDA — Psychedelic and Dissociative Drugs",
      url: "https://nida.nih.gov/research-topics/psychedelic-dissociative-drugs",
      desc: {
        en: "NIDA overview of psychedelic and dissociative drugs, including PCP",
        pt: "Visão geral do NIDA sobre drogas psicodélicas e dissociativas, incluindo PCP"
      }
    }
  ]
});
