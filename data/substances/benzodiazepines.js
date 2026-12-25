// Benzodiazepines / Benzodiazepínicos. What each field means: NOTES.md, "A substance".
substance({
  id: "benzodiazepines",
  cat: "depressant",
  color: "#90c8a8",
  name: { en: "Benzodiazepines", pt: "Benzodiazepínicos" },
  aka: ["benzos", "benzo", "xanax", "valium", "alprazolam", "diazepam", "bars", "benzodiazepinico"],
  unit: { en: "mg (diazepam equivalent)", pt: "mg (equivalente diazepam)" },
  desc: {
    en: "GABA-A positive allosteric modulators widely prescribed for anxiety, insomnia, and seizures. One of the most dangerous withdrawal syndromes of any substance.",
    pt: "Moduladores alostéricos positivos do GABA-A amplamente prescritos para ansiedade, insônia e convulsões. Uma das síndromes de abstinência mais perigosas de qualquer substância."
  },
  look: {
    forms: [
      { k: "tablet", c: "#e9cf62", en: "Round tablets", pt: "Comprimidos redondos" },
      { k: "bar", c: "#f5f3ee", en: "2 mg ‘bars’", pt: "Barrinhas de 2 mg" },
      { k: "tablet", c: "#7fb0df", en: "Blue tablets", pt: "Comprimidos azuis" },
      { k: "ampoule", c: "#f0edd2", en: "Ampoules", pt: "Ampolas" }
    ],
    en: "Small tablets in many colours and shapes, usually scored for splitting. Diazepam is typically round and white, yellow or blue depending on strength; alprazolam 2 mg is often a long bar that breaks into sections. There are also capsules, drops and clear or yellowish ampoules.",
    pt: "Comprimidos pequenos de várias cores e formatos, em geral com sulco para partir. O diazepam costuma ser redondo e branco, amarelo ou azul conforme a dose; o alprazolam de 2 mg muitas vezes é uma barrinha comprida que se parte em pedaços. Também há cápsulas, gotas e ampolas transparentes ou amareladas.",
    warn: {
      en: "Loose ‘Xanax bars’ or ‘Valium’ sold online or on the street are very often counterfeit. They may contain newer benzodiazepines such as bromazolam at uneven doses, and sometimes fentanyl or nitazenes.",
      pt: "“Barrinhas de Xanax” ou “Valium” soltos, vendidos pela internet ou na rua, são muitas vezes falsos. Podem conter benzodiazepínicos novos, como o bromazolam, em doses desiguais e, às vezes, fentanil ou nitazenos."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–10mg",
      fx: {
        en: "Worry quiets, muscles loosen and the body feels calm. People with anxiety may simply feel normal, while others feel relaxed and a little slow. Concentration and reaction time are already worse than they seem.",
        pt: "A preocupação diminui, os músculos relaxam e o corpo fica calmo. Quem tem ansiedade pode apenas se sentir normal, enquanto outros ficam relaxados e um pouco lentos. A concentração e o tempo de reação já estão piores do que parecem."
      },
      m: [0, 0, 0, 1, 1, 4, 2, 3, 0, 0, 0, 0, 0, 3, 1, 1, 0, 1, 4, 1, 1]
    },
    {
      id: "med",
      range: "10–20mg",
      fx: {
        en: "Clear calm and sedation. Feelings are flattened, inhibitions drop, speech slurs and balance suffers. Memory stops recording properly, so conversations or whole evenings can be missing the next day even though the person seemed awake.",
        pt: "Calma e sedação claras. Os sentimentos ficam achatados, as inibições caem, a fala se arrasta e o equilíbrio piora. A memória deixa de registrar direito, então conversas ou noites inteiras podem faltar no dia seguinte, mesmo que a pessoa parecesse acordada."
      },
      m: [0, 0, 0, 1, 2, 3, 2, 2, 0, 0, 1, 0, 0, 4, 2, 1, 0, 2, 2, 2, 1]
    },
    {
      id: "high",
      range: "20–40mg+",
      fx: {
        en: "Deep sedation close to unconsciousness, with severe memory loss. Some people react the opposite way and become reckless, aggressive or disinhibited, then remember none of it. Taken alone this is rarely fatal. With alcohol or opioids, breathing can stop.",
        pt: "Sedação profunda, perto da inconsciência, com perda severa de memória. Algumas pessoas reagem ao contrário e ficam imprudentes, agressivas ou desinibidas, e depois não se lembram de nada. Sozinho, raramente é fatal. Com álcool ou opioides, a respiração pode parar."
      },
      m: [0, 0, 0, 0, 1, 1, 2, 2, 0, 1, 2, 0, 0, 5, 3, 2, 1, 3, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "From pleasant tiredness to being hard to wake. It can carry over into the next day."],
      pt: ["Sonolência", "De um cansaço agradável a ser difícil de acordar. Pode se estender até o dia seguinte."]
    },
    {
      l: "123",
      d: 0,
      en: ["Slower thinking", "Attention, learning and reactions drop even when the person feels fine. Driving is unsafe."],
      pt: ["Raciocínio mais lento", "Atenção, aprendizado e reações caem mesmo quando a pessoa se sente bem. Dirigir é inseguro."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Memory gaps",
        "New memories are not stored while the drug is active. Patchy at light doses, whole nights at high ones."
      ],
      pt: [
        "Lapsos de memória",
        "Novas memórias não são guardadas enquanto a droga age. Pequenas falhas em doses baixas, noites inteiras em doses altas."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Poor coordination and falls",
        "Slurred speech, swaying and clumsy steps. Falls and fractures are a serious problem in older people."
      ],
      pt: [
        "Coordenação ruim e quedas",
        "Fala arrastada, balanço e passos desajeitados. Quedas e fraturas são um problema sério em idosos."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Emotional blunting", "Both worry and joy feel muted."],
      pt: ["Embotamento emocional", "Tanto a preocupação quanto a alegria ficam abafadas."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Rebound anxiety",
        "As the drug wears off, anxiety and sleeplessness return stronger than before, which invites another dose."
      ],
      pt: [
        "Ansiedade rebote",
        "Quando o efeito passa, a ansiedade e a insônia voltam mais fortes que antes, o que convida a outra dose."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Opposite reaction",
        "A few people become agitated, aggressive or disinhibited instead of calm. More likely at high doses."
      ],
      pt: [
        "Reação contrária",
        "Algumas pessoas ficam agitadas, agressivas ou desinibidas em vez de calmas. Mais provável em doses altas."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing with alcohol or opioids",
        "The combination behind most benzodiazepine deaths. Snoring, blue lips or no response need an ambulance."
      ],
      pt: [
        "Respiração lenta com álcool ou opioides",
        "A combinação por trás da maioria das mortes com benzodiazepínicos. Ronco, lábios azulados ou falta de resposta exigem ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous withdrawal",
        "After weeks of daily use, stopping suddenly can cause seizures and delirium, which can kill. The dose must be lowered gradually with a doctor."
      ],
      pt: [
        "Abstinência perigosa",
        "Depois de semanas de uso diário, parar de repente pode causar convulsões e delírio, que podem matar. A dose precisa ser reduzida aos poucos, com um médico."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 15, med: 25, high: 35 },
    { t: "1h", low: 38, med: 55, high: 70 },
    { t: "1.5h", low: 48, med: 68, high: 80 },
    { t: "2h", low: 45, med: 65, high: 78 },
    { t: "3h", low: 35, med: 52, high: 65 },
    { t: "4h", low: 24, med: 38, high: 52 },
    { t: "6h", low: 12, med: 22, high: 36 },
    { t: "8h", low: 5, med: 12, high: 22 },
    { t: "12h", low: 0, med: 4, high: 10 },
    { t: "16h", low: 0, med: 0, high: 4 },
    { t: "24h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "CNS depressant (benzodiazepine)", pt: "Depressor do SNC (benzodiazepínico)" },
    mechanism: { en: "GABA-A positive allosteric modulator", pt: "Modulador alostérico positivo do GABA-A" },
    onset: { en: "15–60 min (oral, varies by compound)", pt: "15–60 min (oral, varia por composto)" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "4–24 hours (varies by compound)", pt: "4–24 horas (varia por composto)" },
    durationMin: 1440,
    halfLife: { en: "Very variable: 2h (triazolam) to 100h+ (diazepam)", pt: "Muito variável: 2h (triazolam) a 100h+ (diazepam)" },
    roa: { en: "Oral (primarily), IV", pt: "Oral (principalmente), IV" },
    tolerance: {
      en: "Builds within days–weeks; dependence develops quickly",
      pt: "Aumenta em dias–semanas; dependência desenvolve-se rapidamente"
    },
    toxicity: {
      en: "Low alone; synergistically lethal with alcohol/opioids; dangerous withdrawal (seizures, death)",
      pt: "Baixa sozinha; sinergicamente letal com álcool/opioides; abstinência perigosa (convulsões, morte)"
    },
    firstUse: { en: "Chlordiazepoxide introduced 1960", pt: "Clordiazepóxido introduzido em 1960" },
    legal: { en: "Controlled (Schedule IV US); prescription-only", pt: "Controlado (Lista IV EUA); somente com receita" },
    dep: 4,
    toxScore: 2
  },
  mixing: ["gaba", "resp_mild", "amnesia"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "No organ damage, but the nervous system adapts: after months of daily use, stopping can produce a protracted withdrawal lasting a year or more, with anxiety, insomnia and nerve pain long after the drug is gone. Long-term users show measurable memory and attention deficits that improve slowly after cessation. Never stop abruptly — withdrawal seizures can be fatal.",
    pt: "Nenhum dano a órgãos, mas o sistema nervoso se adapta: após meses de uso diário, parar pode produzir abstinência prolongada de um ano ou mais, com ansiedade, insônia e dor neuropática muito depois de a droga sair. Usuários de longo prazo mostram déficits mensuráveis de memória e atenção que melhoram lentamente após a interrupção. Nunca pare de forma abrupta — convulsões de abstinência podem ser fatais."
  },
  lasting: { sev: 2, kind: "benzo_cog" },
  sources: [
    {
      ref: "Lader (2011) — Addiction",
      url: "https://doi.org/10.1111/j.1360-0443.2011.03563.x",
      desc: { en: "Benzodiazepines revisited: will we ever learn?", pt: "Benzodiazepínicos revisitados: algum dia aprenderemos?" }
    },
    {
      ref: "NICE (2022) — Medicines associated with dependence or withdrawal",
      url: "https://www.nice.org.uk/guidance/ng215",
      desc: {
        en: "UK NICE guideline on managing benzodiazepine dependence",
        pt: "Diretriz NICE do Reino Unido sobre o manejo da dependência de benzodiazepínicos"
      }
    }
  ]
});
