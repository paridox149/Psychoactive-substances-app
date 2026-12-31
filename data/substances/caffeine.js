// Caffeine / Cafeína. What each field means: NOTES.md, "A substance".
substance({
  id: "caffeine",
  cat: "stimulant",
  color: "#a0703c",
  name: { en: "Caffeine", pt: "Cafeína" },
  aka: ["cafeina", "coffee", "café"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A xanthine stimulant and adenosine-receptor antagonist — the world's most consumed psychoactive drug.",
    pt: "Estimulante xantínico e antagonista do receptor de adenosina — a droga psicoativa mais consumida do mundo."
  },
  look: {
    forms: [
      { k: "cup", c: "#4a2c1a", en: "Coffee, tea, mate", pt: "Café, chá, mate" },
      { k: "can", c: "#4f86c6", en: "Energy drinks", pt: "Energéticos" },
      { k: "tablet", c: "#f2ead0", en: "Tablets", pt: "Comprimidos" },
      { k: "powder", c: "#fbfbf9", en: "Pure powder", pt: "Pó puro" }
    ],
    en: "Rarely seen on its own. It comes dissolved in coffee, tea, mate, guaraná, cola and energy drinks, or as small white or yellow tablets. The pure drug is a fine, white powder that looks like flour or icing sugar.",
    pt: "Raramente aparece sozinha. Vem dissolvida em café, chá, mate, guaraná, refrigerante de cola e energéticos, ou em pequenos comprimidos brancos ou amarelos. A droga pura é um pó fino e branco que parece farinha ou açúcar de confeiteiro.",
    warn: {
      en: "Pure caffeine powder has killed people. One teaspoon holds roughly as much as 28 cups of coffee, and kitchen spoons cannot measure a safe amount.",
      pt: "Cafeína pura em pó já matou. Uma colher de chá contém mais ou menos o equivalente a 28 canecas de café, e colheres de cozinha não medem uma quantidade segura."
    }
  },
  doses: [
    {
      id: "low",
      range: "50–100mg",
      fx: {
        en: "Sleepiness lifts, attention sharpens and mood improves slightly, as with a cup of tea or a small coffee. People who rarely have caffeine feel it more. Daily users may simply feel normal.",
        pt: "O sono diminui, a atenção melhora e o humor sobe um pouco, como com uma xícara de chá ou um café pequeno. Quem raramente consome sente mais. Quem consome todo dia pode apenas se sentir normal."
      },
      m: [0, 0, 0, 1, 0, 4, 2, 1, 0, 0, 0, 1, 3, 0, 1, 2, 0, 1, 5, 1, 1]
    },
    {
      id: "med",
      range: "100–200mg",
      fx: {
        en: "Clear alertness, faster thinking, better concentration and more drive, about the level of a strong cup of coffee. Exercise feels easier and dull tasks more bearable. Some people become talkative or a little tense. Taken in the afternoon, it can still disturb sleep at midnight.",
        pt: "Alerta claro, raciocínio mais rápido, mais concentração e mais disposição, mais ou menos o nível de um café forte. O exercício parece mais fácil e tarefas chatas ficam mais suportáveis. Algumas pessoas ficam falantes ou um pouco tensas. Tomada à tarde, ainda pode atrapalhar o sono à meia-noite."
      },
      m: [0, 0, 0, 1, 0, 5, 2, 1, 0, 0, 0, 2, 4, 0, 2, 3, 0, 1, 5, 1, 1]
    },
    {
      id: "high",
      range: "300–500mg+",
      fx: {
        en: "Energy tips into discomfort. Hands shake, the heart pounds, thoughts race without becoming more useful, and anxiety can build into a panic attack. It lasts for hours because the body clears caffeine slowly.",
        pt: "A energia vira desconforto. As mãos tremem, o coração bate forte, os pensamentos aceleram sem ficar mais úteis e a ansiedade pode crescer até uma crise de pânico. Dura horas porque o corpo elimina a cafeína devagar."
      },
      m: [0, 0, 0, 1, 0, 3, 1, 0, 0, 0, 1, 4, 5, 0, 4, 4, 2, 2, 3, 2, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["More frequent urination", "A mild effect that fades in people who drink caffeine every day."],
      pt: ["Urinar mais vezes", "Um efeito leve que diminui em quem consome cafeína todo dia."]
    },
    {
      l: "123",
      d: 0,
      en: ["Faster heartbeat", "Barely noticeable at first. At high doses people feel pounding or skipped beats."],
      pt: ["Coração acelerado", "Quase imperceptível no início. Em doses altas a pessoa sente batidas fortes ou falhas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Jitters", "Trembling hands and inner restlessness, earlier in sensitive people."],
      pt: ["Tremores e agitação", "Mãos trêmulas e inquietação interna, mais cedo em pessoas sensíveis."]
    },
    {
      l: "23",
      d: 0,
      en: ["Insomnia", "Half of the dose is still in the body about five hours later, so afternoon caffeine often costs sleep."],
      pt: [
        "Insônia",
        "Metade da dose ainda está no corpo cerca de cinco horas depois, então cafeína à tarde costuma custar o sono."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Anxiety", "Caffeine can trigger or worsen anxiety and panic attacks, above all in people already prone to them."],
      pt: ["Ansiedade", "A cafeína pode desencadear ou piorar ansiedade e crises de pânico, sobretudo em quem já tem tendência."]
    },
    {
      l: "3",
      d: 0,
      en: ["Nausea and stomach upset", "It increases stomach acid, causing heartburn, cramps or loose stools."],
      pt: ["Náusea e mal-estar no estômago", "Aumenta a acidez do estômago e causa azia, cólicas ou fezes moles."]
    },
    {
      l: "3",
      d: 0,
      en: ["Headache", "Too much can cause one, and so can stopping suddenly."],
      pt: ["Dor de cabeça", "O excesso pode causar, e parar de repente também."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Withdrawal in daily users",
        "Skipping a day brings headache, tiredness and irritability, usually for two to nine days."
      ],
      pt: [
        "Abstinência em quem usa todo dia",
        "Ficar um dia sem cafeína traz dor de cabeça, cansaço e irritação, em geral por dois a nove dias."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Caffeine poisoning",
        "Repeated vomiting, irregular heartbeat, severe agitation or seizures point to an overdose, usually from powder, tablets or several strong products together. Call an ambulance."
      ],
      pt: [
        "Intoxicação por cafeína",
        "Vômitos repetidos, batimento irregular, agitação severa ou convulsões indicam overdose, em geral por pó, comprimidos ou vários produtos fortes juntos. Chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 20, med: 30, high: 40 },
    { t: "30m", low: 45, med: 60, high: 72 },
    { t: "1h", low: 60, med: 80, high: 92 },
    { t: "1.5h", low: 58, med: 78, high: 90 },
    { t: "2h", low: 50, med: 70, high: 85 },
    { t: "3h", low: 38, med: 55, high: 72 },
    { t: "4h", low: 26, med: 40, high: 58 },
    { t: "5h", low: 16, med: 28, high: 44 },
    { t: "6h", low: 8, med: 16, high: 30 },
    { t: "8h", low: 2, med: 6, high: 14 },
    { t: "10h", low: 0, med: 0, high: 4 },
    { t: "12h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (xanthine)", pt: "Estimulante (xantina)" },
    mechanism: { en: "Adenosine receptor antagonist", pt: "Antagonista do receptor de adenosina" },
    onset: { en: "15–45 min", pt: "15–45 min" },
    peak: { en: "45–60 min", pt: "45–60 min" },
    duration: { en: "3–6 hours", pt: "3–6 horas" },
    durationMin: 360,
    halfLife: { en: "~5 hours", pt: "~5 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Builds within days; withdrawal headaches", pt: "Aumenta em dias; dores de cabeça na abstinência" },
    toxicity: { en: "Lethal ~10g; safe at normal doses", pt: "Letal ~10g; segura em doses normais" },
    firstUse: { en: "Ancient (tea / coffee)", pt: "Antiga (chá / café)" },
    legal: { en: "Legal & unregulated", pt: "Legal e não regulada" },
    dep: 3,
    toxScore: 2
  },
  mixing: ["stim_mild"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "No organ damage or tissue destruction is documented, even after decades of daily use. What does persist is physical dependence: withdrawal headaches, fatigue and irritability on stopping. Very high chronic intake can worsen reflux, anxiety and insomnia, all of which resolve on reducing the dose.",
    pt: "Nenhum dano a órgãos ou destruição de tecido é documentado, mesmo após décadas de uso diário. O que persiste é dependência física: dor de cabeça, fadiga e irritabilidade ao parar. Consumo crônico muito alto pode piorar refluxo, ansiedade e insônia, que melhoram ao reduzir a dose."
  },
  lasting: { sev: 0, kind: "none" },
  sources: [
    {
      ref: "Nehlig et al. (1992) — Brain Research Reviews",
      url: "https://doi.org/10.1016/0165-0173(92)90012-B",
      desc: {
        en: "Caffeine and the central nervous system: mechanisms and effects",
        pt: "Cafeína e o sistema nervoso central: mecanismos e efeitos"
      }
    },
    {
      ref: "EFSA (2015) — Scientific Opinion on Caffeine Safety",
      url: "https://doi.org/10.2903/j.efsa.2015.4102",
      desc: {
        en: "European safety thresholds and dose-response for caffeine",
        pt: "Limiares de segurança europeus e dose-resposta para cafeína"
      }
    },
    {
      ref: "Smits et al. (1993) — Clinical Pharmacology & Therapeutics",
      url: "https://doi.org/10.1038/clpt.1993.131",
      desc: {
        en: "Caffeine and nicotine together: blood pressure and heart rate in ten healthy volunteers",
        pt: "Cafeína e nicotina juntas: pressão arterial e frequência cardíaca em dez voluntários saudáveis"
      }
    }
  ]
});
