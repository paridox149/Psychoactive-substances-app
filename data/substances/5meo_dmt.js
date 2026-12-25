// 5-MeO-DMT. What each field means: NOTES.md, "A substance".
substance({
  id: "5meo_dmt",
  cat: "psychedelic",
  color: "#ff8844",
  name: { en: "5-MeO-DMT", pt: "5-MeO-DMT" },
  aka: ["5-meo-dmt", "toad", "bufo", "5meo", "god molecule", "sapo"],
  unit: { en: "mg vaporized", pt: "mg vaporizado" },
  desc: {
    en: "5-Methoxy-N,N-dimethyltryptamine — an endogenous tryptamine found in many plants and the Bufo alvarius toad. Far more potent than N,N-DMT and renowned for ego-dissolving 'white light' experiences rather than complex visuals.",
    pt: "5-Metoxi-N,N-dimetiltriptamina — triptamina endógena encontrada em muitas plantas e no sapo Bufo alvarius. Muito mais potente que o N,N-DMT e famosa por experiências de 'luz branca' com dissolução do ego."
  },
  look: {
    forms: [
      { k: "powder", c: "#f3ece6", en: "White to pinkish powder", pt: "Pó branco a rosado" },
      { k: "flakes", c: "#b98a4d", en: "Dried toad secretion", pt: "Secreção seca de sapo" }
    ],
    en: "The synthetic form is a white, off-white or pinkish crystalline powder. The dried secretion of the Sonoran Desert toad looks like brittle, yellowish to brown flakes that darken with age. Either can have a faint smell of plastic or mothballs, much like DMT.",
    pt: "A forma sintética é um pó cristalino branco, esbranquiçado ou rosado. A secreção seca do sapo do deserto de Sonora parece lascas quebradiças, de amareladas a marrons, que escurecem com o tempo. As duas podem ter leve cheiro de plástico ou naftalina, parecido com o do DMT.",
    warn: {
      en: "It looks almost the same as N,N-DMT but is active at a fraction of the amount, so taking one for the other is a serious overdose risk. A few milligrams matter, and that cannot be judged by eye. In Brazil, \"sapo\" can also mean kambô, a frog secretion that is a different substance with other dangers.",
      pt: "É quase idêntico ao N,N-DMT, mas age com uma fração da quantidade, então confundir um com o outro é risco sério de overdose. Poucos miligramas fazem diferença, e isso não se avalia a olho. No Brasil, \"sapo\" também pode ser o kambô, secreção de uma rã, que é outra substância, com outros perigos."
    }
  },
  doses: [
    {
      id: "low",
      range: "3–7mg",
      fx: {
        en: "Within seconds the body vibrates, hearing narrows to a rushing sound and feelings swell. There is little to see compared with DMT, at most soft light or simple patterns. Most people still know where they are, and it fades within about 15 minutes.",
        pt: "Em segundos o corpo vibra, a audição se fecha em um som de vento forte e os sentimentos crescem. Há pouco para ver em comparação com o DMT, no máximo luz suave ou padrões simples. A maioria ainda sabe onde está, e tudo some em cerca de 15 minutos."
      },
      m: [1, 1, 3, 1, 2, 3, 2, 3, 3, 2, 3, 2, 1, 0, 1, 2, 1, 2, 2, 0, 3]
    },
    {
      id: "med",
      range: "10–15mg",
      fx: {
        en: "The sense of being a separate person breaks down, often completely. People describe merging with everything, endless space or pure light, with emotion rather than images at the centre. It may be blissful or feel like dying. Speech and control over the body are usually lost for several minutes.",
        pt: "A sensação de ser uma pessoa separada se desfaz, muitas vezes por completo. As pessoas descrevem se fundir com tudo, espaço sem fim ou luz pura, com emoção no centro em vez de imagens. Pode ser extasiante ou dar a sensação de estar morrendo. A fala e o controle do corpo costumam sumir por vários minutos."
      },
      m: [2, 2, 5, 2, 3, 1, 4, 4, 5, 4, 5, 3, 1, 0, 2, 3, 1, 5, 0, 1, 4]
    },
    {
      id: "high",
      range: "20–30mg",
      fx: {
        en: "Total loss of self, body and surroundings. From outside, the person may scream, thrash, go rigid or lie still. Many remember nothing, and others are left badly shaken. Flashes of the experience, anxiety and poor sleep can return for days or weeks afterwards.",
        pt: "Perda total de si, do corpo e do ambiente. Por fora, a pessoa pode gritar, se debater, enrijecer ou ficar imóvel. Muitos não lembram de nada, e outros saem muito abalados. Lampejos da experiência, ansiedade e sono ruim podem voltar por dias ou semanas."
      },
      m: [1, 1, 5, 2, 4, 0, 3, 5, 5, 5, 5, 4, 1, 1, 3, 4, 2, 5, 0, 2, 4]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Overwhelming speed", "It starts in seconds, peaks within minutes and cannot be slowed down or stopped."],
      pt: ["Velocidade avassaladora", "Começa em segundos, chega ao pico em poucos minutos e não dá para frear nem parar."]
    },
    {
      l: "123",
      d: 0,
      en: ["Rushing sound and body vibration", "Loud ringing, pressure and buzzing through the whole body."],
      pt: ["Som de vento forte e vibração", "Zumbido alto, pressão e vibração pelo corpo todo."]
    },
    {
      l: "123",
      d: 0,
      en: ["Anxiety, panic or terror", "From nervous awe at light doses to extreme fear of dying at high ones."],
      pt: ["Ansiedade, pânico ou terror", "De um assombro nervoso em doses baixas ao medo extremo de morrer nas altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Ego dissolution", "The self disappears for several minutes. It returns, but the memory can be hard to live with."],
      pt: ["Dissolução do ego", "O eu desaparece por vários minutos. Ele volta, mas a lembrança pode ser difícil de carregar."]
    },
    {
      l: "23",
      d: 0,
      en: ["Emotional flooding", "Sudden crying, joy or grief that the person cannot control."],
      pt: ["Inundação emocional", "Choro, alegria ou tristeza repentinos que a pessoa não controla."]
    },
    {
      l: "23",
      d: 0,
      en: ["Fast heartbeat, high blood pressure", "A sharp rise for several minutes. Dangerous with heart disease."],
      pt: ["Coração acelerado e pressão alta", "Subida brusca por vários minutos. Perigoso com doença cardíaca."]
    },
    {
      l: "23",
      d: 0,
      en: ["Involuntary sounds and movements", "Shouting, thrashing or muscle contractions without awareness."],
      pt: ["Sons e movimentos involuntários", "Gritar, se debater ou contrair músculos sem consciência."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Distress and flashbacks afterwards",
        "Confusion for an hour or more, then possible anxiety, insomnia and sudden returns of the experience over the next weeks."
      ],
      pt: [
        "Angústia e flashbacks depois",
        "Confusão por uma hora ou mais e, nas semanas seguintes, possível ansiedade, insônia e retornos súbitos da experiência."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Choking or injury while unresponsive",
        "Vomiting while lying on the back, lying face-down and falls are the main dangers. A sober person must watch the airway."
      ],
      pt: [
        "Engasgo ou ferimento com a pessoa sem reação",
        "Vomitar deitada de costas, ficar de bruços com o rosto tapado e quedas são os maiores perigos. Alguém sóbrio precisa vigiar as vias aéreas."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Irregular heartbeat", "Abnormal rhythms have been reported. Collapse or chest pain needs an ambulance."],
      pt: ["Batimento irregular", "Há relatos de arritmias. Colapso ou dor no peito exigem ambulância."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Life-threatening with MAOIs",
        "With ayahuasca, harmala or MAOI medicines it can cause fatal serotonin syndrome. Fever, shaking or stiff muscles need an ambulance."
      ],
      pt: [
        "Risco de morte com IMAOs",
        "Com ayahuasca, harmala ou remédios IMAO pode causar síndrome serotoninérgica fatal. Febre, tremores ou rigidez muscular exigem ambulância."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "15s", low: 15, med: 25, high: 40 },
    { t: "30s", low: 55, med: 78, high: 95 },
    { t: "1m", low: 70, med: 90, high: 100 },
    { t: "2m", low: 65, med: 85, high: 98 },
    { t: "4m", low: 48, med: 70, high: 88 },
    { t: "6m", low: 28, med: 50, high: 72 },
    { t: "8m", low: 10, med: 28, high: 50 },
    { t: "10m", low: 3, med: 12, high: 28 },
    { t: "15m", low: 0, med: 3, high: 10 },
    { t: "20m", low: 0, med: 0, high: 2 },
    { t: "30m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Tryptamine psychedelic", pt: "Psicodélico triptamínico" },
    mechanism: { en: "5-HT1A agonist; sigma-1 receptor", pt: "Agonista 5-HT1A; receptor sigma-1" },
    onset: { en: "Seconds (vaporized)", pt: "Segundos (vaporizado)" },
    peak: { en: "1–5 min", pt: "1–5 min" },
    duration: { en: "5–30 min", pt: "5–30 min" },
    durationMin: 30,
    halfLife: { en: "~15 min (active)", pt: "~15 min (ativo)" },
    roa: { en: "Vaporized, insufflated, oral (w/ MAOI)", pt: "Vaporizado, insuflado, oral (c/ IMAO)" },
    tolerance: { en: "No acute tolerance", pt: "Sem tolerância aguda" },
    toxicity: {
      en: "High blood pressure, slowed breathing and loss of consciousness reported; deaths documented, above all with MAOIs; serotonin syndrome risk with MAOIs",
      pt: "Pressão alta, respiração lenta e perda de consciência relatadas; mortes documentadas, sobretudo com IMAOs; risco de síndrome serotoninérgica com IMAOs"
    },
    firstUse: {
      en: "Synthesised 1936; found in plants 1959, in toad venom 1968; widespread use from 1980s",
      pt: "Sintetizado em 1936; encontrado em plantas em 1959 e no veneno de sapo em 1968; uso difundido a partir dos anos 1980"
    },
    legal: { en: "Controlled in many countries; varies widely", pt: "Controlado em muitos países; varia amplamente" },
    dep: 1,
    toxScore: 2
  },
  reagents: [
    { r: "Marquis", en: "Orange/brown", pt: "Laranja/marrom", c: "#a85e22" },
    { r: "Mecke", en: "Green", pt: "Verde", c: "#3a6a2a" }
  ],
  mixing: ["psych_atypical", "sero_strong"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No characteristic physical damage is documented, but long-term data is thin. The realistic risks are acute rather than cumulative: it is the psychedelic most likely to produce a genuine medical emergency in a single session.",
    pt: "Nenhum dano físico característico é documentado, mas os dados de longo prazo são escassos. Os riscos reais são agudos, não cumulativos: é o psicodélico com maior chance de produzir uma emergência médica real em uma única sessão."
  },
  lasting: { sev: 1, kind: "psychosis" },
  sources: [
    {
      ref: "Uthaug et al. (2019) — Psychopharmacology",
      url: "https://doi.org/10.1007/s00213-019-05236-w",
      desc: {
        en: "Sub-acute and longer-term effects of inhaled toad-secretion vapour containing 5-MeO-DMT",
        pt: "Efeitos subagudos e de prazo mais longo da inalação de vapor de secreção de sapo com 5-MeO-DMT"
      }
    },
    {
      ref: "Reckweg et al. (2021) — Frontiers in Pharmacology",
      url: "https://doi.org/10.3389/fphar.2021.760671",
      desc: {
        en: "Phase 1 dose-ranging study of vaporized 5-MeO-DMT",
        pt: "Estudo fase 1 de escalonamento de dose do 5-MeO-DMT vaporizado"
      }
    }
  ]
});
