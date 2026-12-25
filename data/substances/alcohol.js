// Alcohol (Ethanol) / Álcool (Etanol). What each field means: NOTES.md, "A substance".
substance({
  id: "alcohol",
  cat: "depressant",
  color: "#90b0d0",
  name: { en: "Alcohol (Ethanol)", pt: "Álcool (Etanol)" },
  aka: ["alcool", "álcool", "ethanol", "etanol", "booze", "drink", "bebida", "pinga", "cachaça"],
  unit: { en: "standard drinks (14g ethanol each)", pt: "doses padrão (14g etanol cada)" },
  desc: {
    en: "Ethanol — a CNS depressant acting on GABA-A receptors. The world's most widely used psychoactive substance. Highly predictable dose-response, but severe toxicity at high doses.",
    pt: "Etanol — depressor do SNC que age nos receptores GABA-A. A substância psicoativa mais usada no mundo. Dose-resposta altamente previsível, mas toxicidade grave em doses altas."
  },
  look: {
    forms: [
      { k: "glass", c: "#e0a63a", en: "Beer", pt: "Cerveja" },
      { k: "wine", c: "#8a2438", en: "Wine", pt: "Vinho" },
      { k: "bottle", c: "#eef3f5", en: "Spirits", pt: "Destilados" }
    ],
    en: "Pure ethanol is a clear, colourless liquid with a sharp, recognisable smell, but it is met diluted in drinks: beer at about 5%, wine at about 12%, and spirits at about 40%. The colour comes from the drink, not from the alcohol. Sweet cocktails can hide a lot of it.",
    pt: "O etanol puro é um líquido transparente e incolor, com cheiro forte e reconhecível, mas aparece diluído em bebidas: cerveja com cerca de 5%, vinho com cerca de 12% e destilados com cerca de 40%. A cor vem da bebida, não do álcool. Drinques doces podem esconder muito.",
    warn: {
      en: "Illegally made or refilled spirits can contain methanol, which looks, smells and tastes like normal alcohol. Blurred or ‘snowy’ vision, stomach pain or a hangover that gets worse 12 to 24 hours later is an emergency.",
      pt: "Destilados clandestinos ou reenvasados podem conter metanol, que tem aparência, cheiro e gosto de álcool comum. Visão embaçada ou com “chuvisco”, dor de barriga ou uma ressaca que piora 12 a 24 horas depois é emergência."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–2 drinks (~14–28g)",
      fx: {
        en: "Relaxation, easier conversation and lower anxiety, with slight warmth and light-heartedness. Most people feel in control, but attention, reaction time and judgement are already measurably worse, so driving is affected from the first drinks.",
        pt: "Relaxamento, conversa mais fácil e menos ansiedade, com leve calor e leveza. A maioria se sente no controle, mas atenção, tempo de reação e julgamento já estão mensuravelmente piores, então dirigir é afetado desde as primeiras doses."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 3, 1, 0, 1, 0, 1, 2, 1, 1, 0, 1, 3, 1, 1]
    },
    {
      id: "med",
      range: "3–5 drinks (~42–70g)",
      fx: {
        en: "Clearly drunk. Speech slurs, balance fails and emotions swing between cheerful, tearful and aggressive. Judgement drops faster than confidence does. Memory may stop recording, so parts of the night can be missing later even if the person seemed to function.",
        pt: "Claramente bêbado. A fala se arrasta, o equilíbrio falha e as emoções oscilam entre alegria, choro e agressividade. O julgamento cai mais rápido que a confiança. A memória pode parar de registrar, então partes da noite podem faltar depois, mesmo que a pessoa parecesse funcionar."
      },
      m: [0, 0, 0, 1, 1, 2, 3, 3, 1, 1, 2, 0, 1, 3, 3, 2, 2, 2, 1, 3, 0]
    },
    {
      id: "high",
      range: "6–10+ drinks (>84g)",
      fx: {
        en: "The range of alcohol poisoning. The person stumbles, vomits, becomes hard to wake and may pass out. Blood alcohol can keep rising for an hour or more after the last drink, so someone who is ‘asleep’ can still get worse. Do not leave them alone: choking on vomit and stopped breathing are the usual causes of death.",
        pt: "A faixa da intoxicação alcoólica. A pessoa tropeça, vomita, fica difícil de acordar e pode desmaiar. O álcool no sangue pode continuar subindo por uma hora ou mais depois do último gole, então quem está “dormindo” ainda pode piorar. Não a deixe sozinha: engasgo com vômito e parada da respiração são as causas mais comuns de morte."
      },
      m: [0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 2, 0, 0, 5, 5, 3, 5, 2, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Poor coordination, slow reactions",
        "Slight at first, then stumbling, and finally being unable to stand. Falls and traffic cause many deaths."
      ],
      pt: [
        "Coordenação ruim e reações lentas",
        "Leve no início, depois tropeços e, por fim, não conseguir ficar em pé. Quedas e trânsito causam muitas mortes."
      ]
    },
    {
      l: "12",
      d: 0,
      en: [
        "Flushed face",
        "Warm, red skin. In some people, often of East Asian descent, it comes with nausea and a racing heart because alcohol is broken down differently."
      ],
      pt: [
        "Rosto vermelho",
        "Pele quente e vermelha. Em algumas pessoas, muitas de origem do leste asiático, vem com náusea e coração acelerado, porque o álcool é metabolizado de outra forma."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Dehydration", "Alcohol makes the kidneys release more water. Water between drinks lessens it."],
      pt: ["Desidratação", "O álcool faz os rins eliminarem mais água. Beber água entre as doses diminui isso."]
    },
    {
      l: "23",
      d: 0,
      en: ["Slurred speech", "Words blur together and volume rises."],
      pt: ["Fala arrastada", "As palavras se misturam e o volume aumenta."]
    },
    {
      l: "23",
      d: 0,
      en: ["Mood swings and aggression", "Small conflicts escalate, and risky sex, fights and accidents become more likely."],
      pt: [
        "Oscilação de humor e agressividade",
        "Conflitos pequenos crescem, e sexo sem proteção, brigas e acidentes ficam mais prováveis."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea and vomiting", "The stomach is irritated and the body tries to get rid of the excess."],
      pt: ["Náusea e vômito", "O estômago se irrita e o corpo tenta se livrar do excesso."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Blackouts",
        "The person stays awake and active, but nothing is stored in memory. Drinking fast or on an empty stomach makes it more likely."
      ],
      pt: [
        "Apagões",
        "A pessoa segue acordada e ativa, mas nada fica na memória. Beber rápido ou de estômago vazio aumenta a chance."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Hangover", "Headache, thirst, nausea, poor sleep and anxiety the next day, lasting up to 24 hours."],
      pt: ["Ressaca", "Dor de cabeça, sede, náusea, sono ruim e ansiedade no dia seguinte, por até 24 horas."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Cannot be woken",
        "No response to shouting or pinching means poisoning. Call an ambulance and place the person on their side."
      ],
      pt: ["Não acorda", "Não responder a gritos ou beliscões significa intoxicação. Chame a ambulância e deite a pessoa de lado."]
    },
    {
      l: "3",
      d: 1,
      en: ["Choking on vomit", "The gag reflex is dulled. Never leave someone very drunk lying on their back."],
      pt: ["Engasgo com vômito", "O reflexo de proteção fica fraco. Nunca deixe alguém muito bêbado deitado de costas."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Slow breathing, cold skin, low blood sugar",
        "Fewer than about eight breaths a minute, long pauses, or cold bluish skin need emergency care."
      ],
      pt: [
        "Respiração lenta, pele fria, glicose baixa",
        "Menos de cerca de oito respirações por minuto, pausas longas ou pele fria e azulada exigem socorro."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Withdrawal in daily heavy drinkers",
        "Shaking, sweating, seizures or confusion can start 6 to 72 hours after stopping and can kill. Detox needs medical care."
      ],
      pt: [
        "Abstinência em quem bebe muito todo dia",
        "Tremores, suor, convulsões ou confusão podem começar de 6 a 72 horas depois de parar e podem matar. A desintoxicação precisa de médico."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Organ damage over time",
        "Regular heavy drinking harms the liver, heart, pancreas and brain and raises the risk of several cancers."
      ],
      pt: [
        "Danos aos órgãos com o tempo",
        "Beber muito com frequência lesa fígado, coração, pâncreas e cérebro e aumenta o risco de vários tipos de câncer."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 15, med: 20, high: 25 },
    { t: "30m", low: 30, med: 50, high: 65 },
    { t: "1h", low: 45, med: 68, high: 82 },
    { t: "1.5h", low: 40, med: 65, high: 78 },
    { t: "2h", low: 30, med: 55, high: 70 },
    { t: "3h", low: 15, med: 35, high: 55 },
    { t: "4h", low: 5, med: 18, high: 38 },
    { t: "5h", low: 0, med: 6, high: 22 },
    { t: "6h", low: 0, med: 0, high: 10 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "CNS depressant", pt: "Depressor do SNC" },
    mechanism: { en: "GABA-A positive modulator; NMDA antagonist", pt: "Modulador positivo GABA-A; antagonista NMDA" },
    onset: { en: "10–30 min", pt: "10–30 min" },
    peak: { en: "30–90 min", pt: "30–90 min" },
    duration: { en: "2–6 hours", pt: "2–6 horas" },
    durationMin: 360,
    halfLife: { en: "Zero-order; ~1 drink/hour", pt: "Ordem zero; ~1 dose/hora" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Builds with regular use; dangerous withdrawal", pt: "Aumenta com uso regular; abstinência perigosa" },
    toxicity: {
      en: "Low safety margin; lethal overdose possible; organ damage",
      pt: "Baixa margem; overdose letal possível; danos a órgãos"
    },
    firstUse: { en: "Prehistoric (~10,000 BCE)", pt: "Pré-histórica (~10.000 a.C.)" },
    legal: { en: "Legal for adults in most countries", pt: "Legal para adultos na maioria dos países" },
    dep: 4,
    toxScore: 4
  },
  mixing: ["gaba", "resp_mild", "nmda_anti", "nausea"],
  longTerm: {
    sev: 3,
    kind: "organ",
    en: "The most comprehensively damaging drug here over time: liver fibrosis progressing to cirrhosis, pancreatitis, cardiomyopathy, and cancers of the mouth, throat, oesophagus, liver and breast. Thiamine depletion causes Wernicke–Korsakoff syndrome, a permanent amnesia in which new memories stop forming.",
    pt: "A droga desta lista com dano acumulado mais abrangente: fibrose hepática evoluindo para cirrose, pancreatite, cardiomiopatia e cânceres de boca, garganta, esôfago, fígado e mama. A depleção de tiamina causa a síndrome de Wernicke-Korsakoff, uma amnésia permanente em que novas memórias deixam de se formar."
  },
  lasting: { sev: 2, kind: "alcohol_cog" },
  sources: [
    {
      ref: "NIAAA — Alcohol's Effects on Health",
      url: "https://www.niaaa.nih.gov/alcohols-effects-health",
      desc: {
        en: "US National Institute on Alcohol Abuse and Alcoholism: drinking levels and health effects",
        pt: "NIAAA (instituto dos EUA sobre álcool): níveis de consumo e efeitos na saúde"
      }
    },
    {
      ref: "Cederbaum (2012) — Clinics in Liver Disease",
      url: "https://doi.org/10.1016/j.cld.2012.08.002",
      desc: { en: "Alcohol absorption, metabolism and blood levels", pt: "Absorção, metabolismo e níveis de álcool no sangue" }
    },
    {
      ref: "WHO — Alcohol (Health Topic)",
      url: "https://www.who.int/health-topics/alcohol",
      desc: { en: "World Health Organization overview of alcohol and health", pt: "Visão geral da OMS sobre álcool e saúde" }
    }
  ]
});
