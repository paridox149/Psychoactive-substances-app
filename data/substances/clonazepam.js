// Clonazepam (Rivotril). What each field means: NOTES.md, "A substance".
substance({
  id: "clonazepam",
  cat: "depressant",
  color: "#7fb8d8",
  name: { en: "Clonazepam (Rivotril)", pt: "Clonazepam (Rivotril)" },
  aka: ["klonopin", "rivotril", "clonas", "clonazepam", "clonaz"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A high-potency, long-acting benzodiazepine (Klonopin/Rivotril) prescribed for panic disorder, anxiety, and seizures. Its long half-life keeps blood levels steadier than short-acting benzos, so withdrawal usually starts later and is less abrupt, but dependence still forms and it must never be stopped suddenly.",
    pt: "Benzodiazepínico de alta potência e ação prolongada (Klonopin/Rivotril) prescrito para transtorno do pânico, ansiedade e convulsões. A meia-vida longa mantém o nível no sangue mais estável que o dos benzos de ação curta, então a abstinência costuma começar mais tarde e ser menos brusca, mas a dependência se forma do mesmo jeito e ele nunca deve ser interrompido de repente."
  },
  look: {
    forms: [
      { k: "tablet", c: "#f3c08a", en: "0.5 mg tablet", pt: "Comprimido 0,5 mg" },
      { k: "tablet", c: "#f8f5ea", en: "2 mg tablet", pt: "Comprimido 2 mg" },
      { k: "dropper", c: "#eef4f6", en: "Oral drops", pt: "Gotas" }
    ],
    en: "In Brazil, Rivotril tablets are small, flat and round: 0.5 mg is pale orange, 2 mg is white to slightly yellow, and the 0.25 mg tablet for under the tongue is white. It is also sold as clear drops in a small bottle. In the USA, Klonopin tablets have a K-shaped hole.",
    pt: "No Brasil, os comprimidos de Rivotril são pequenos, planos e redondos: o de 0,5 mg é laranja-claro, o de 2 mg é branco a levemente amarelado e o de 0,25 mg, para usar embaixo da língua, é branco. Também é vendido em gotas transparentes em frasco pequeno. Nos EUA, os comprimidos de Klonopin têm um furo em forma de K.",
    warn: {
      en: "The drops are concentrated and look like any other dropper medicine, which makes mix-ups easy, above all with children in the house. Loose tablets are simple to counterfeit.",
      pt: "As gotas são concentradas e parecem qualquer outro remédio de conta-gotas, o que facilita trocas, sobretudo com crianças em casa. Comprimidos soltos são fáceis de falsificar."
    }
  },
  doses: [
    {
      id: "low",
      range: "0.25–0.5mg",
      fx: {
        en: "Anxiety and racing thoughts ease within about an hour, with little sedation. The body feels looser and sleep comes more easily. Because the drug stays in the body for days, a slight dullness can carry over into the next day.",
        pt: "A ansiedade e os pensamentos acelerados diminuem em cerca de uma hora, com pouca sedação. O corpo fica mais solto e o sono vem com mais facilidade. Como a droga fica dias no corpo, uma leve lentidão pode passar para o dia seguinte."
      },
      m: [0, 0, 0, 0, 1, 4, 1, 2, 0, 0, 0, 0, 0, 2, 1, 0, 0, 1, 4, 1, 1]
    },
    {
      id: "med",
      range: "0.5–2mg",
      fx: {
        en: "Strong calm, relaxed muscles and flattened emotions. People feel unbothered, slow and sleepy, and memory becomes unreliable. Others usually notice the slurred speech and clumsiness before the person does.",
        pt: "Calma forte, músculos relaxados e emoções achatadas. A pessoa fica indiferente, lenta e com sono, e a memória deixa de ser confiável. Os outros costumam notar a fala arrastada e a falta de jeito antes dela."
      },
      m: [0, 0, 0, 0, 1, 3, 2, 2, 0, 0, 1, 0, 0, 3, 2, 0, 0, 2, 2, 2, 1]
    },
    {
      id: "high",
      range: "2–4mg+",
      fx: {
        en: "Heavy sedation, loss of inhibition and large memory gaps that last into the following day. Some people do risky or out-of-character things and remember none of it. With alcohol or opioids, breathing can slow to a dangerous level.",
        pt: "Sedação pesada, perda de inibição e grandes lapsos de memória que vão até o dia seguinte. Algumas pessoas fazem coisas arriscadas ou fora do seu normal e não se lembram de nada. Com álcool ou opioides, a respiração pode cair a um nível perigoso."
      },
      m: [0, 0, 0, 0, 1, 1, 2, 2, 0, 1, 1, 0, 0, 5, 3, 1, 0, 3, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Mild at first, heavy with more, and often still present the next morning."],
      pt: ["Sonolência", "Leve no início, pesada em doses maiores, e muitas vezes ainda presente na manhã seguinte."]
    },
    {
      l: "123",
      d: 0,
      en: ["Slower thinking", "Attention and memory work less well, and the person is usually unaware of it."],
      pt: ["Raciocínio mais lento", "Atenção e memória funcionam pior, e em geral a pessoa não percebe."]
    },
    {
      l: "123",
      d: 0,
      en: ["Poor coordination", "Slight clumsiness at low doses. Swaying, falls and injuries at high ones."],
      pt: ["Coordenação ruim", "Leve falta de jeito em doses baixas. Balanço, quedas e ferimentos em doses altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Memory gaps", "Hours can go missing even though the person was talking and moving."],
      pt: ["Lapsos de memória", "Horas podem sumir, mesmo que a pessoa estivesse falando e se mexendo."]
    },
    {
      l: "23",
      d: 0,
      en: ["Emotional blunting", "Feeling flat, distant or indifferent."],
      pt: ["Embotamento emocional", "Sentir-se apagado, distante ou indiferente."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Rebound anxiety",
        "Anxiety can return stronger as the level drops, usually a day or more later because the drug is long-acting."
      ],
      pt: [
        "Ansiedade rebote",
        "A ansiedade pode voltar mais forte quando o nível cai, em geral um dia ou mais depois, porque a droga age por muito tempo."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Disinhibition or aggression", "Reckless, impulsive or angry behaviour, the opposite of what is expected."],
      pt: ["Desinibição ou agressividade", "Comportamento imprudente, impulsivo ou raivoso, o contrário do esperado."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing with alcohol or opioids",
        "Each one deepens the other. A person who cannot be woken needs an ambulance."
      ],
      pt: ["Respiração lenta com álcool ou opioides", "Um aprofunda o outro. Quem não acorda precisa de ambulância."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous withdrawal",
        "Dependence can form within weeks. Stopping suddenly can cause seizures, so it must be reduced slowly under medical care."
      ],
      pt: [
        "Abstinência perigosa",
        "A dependência pode se formar em semanas. Parar de repente pode causar convulsões, então a redução deve ser lenta e com acompanhamento médico."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 10, med: 18, high: 28 },
    { t: "1h", low: 30, med: 48, high: 62 },
    { t: "2h", low: 45, med: 65, high: 80 },
    { t: "3h", low: 48, med: 68, high: 82 },
    { t: "4h", low: 44, med: 64, high: 78 },
    { t: "6h", low: 34, med: 52, high: 66 },
    { t: "8h", low: 24, med: 40, high: 54 },
    { t: "12h", low: 12, med: 24, high: 38 },
    { t: "16h", low: 5, med: 14, high: 26 },
    { t: "24h", low: 0, med: 5, high: 14 },
    { t: "30h", low: 0, med: 0, high: 5 },
    { t: "36h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "CNS depressant (high-potency benzodiazepine)", pt: "Depressor do SNC (benzodiazepínico de alta potência)" },
    mechanism: { en: "GABA-A positive allosteric modulator", pt: "Modulador alostérico positivo do GABA-A" },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "1–4 hours", pt: "1–4 horas" },
    duration: { en: "6–12 hours (effects); residual next-day", pt: "6–12 horas (efeitos); efeito residual no dia seguinte" },
    durationMin: 720,
    halfLife: { en: "~30–40 hours", pt: "~30–40 horas" },
    roa: { en: "Oral, sublingual", pt: "Oral, sublingual" },
    tolerance: {
      en: "Builds within weeks; cross-tolerant with other benzos; dependence develops",
      pt: "Aumenta em semanas; tolerância cruzada com outros benzos; dependência se desenvolve"
    },
    toxicity: {
      en: "Low alone; synergistically lethal with alcohol/opioids; dangerous withdrawal (seizures)",
      pt: "Baixa sozinho; sinergicamente letal com álcool/opioides; abstinência perigosa (convulsões)"
    },
    firstUse: { en: "Introduced 1975 (Roche)", pt: "Introduzido em 1975 (Roche)" },
    legal: {
      en: "Schedule IV (US); prescription-only; widely prescribed in Brazil",
      pt: "Lista IV (EUA); somente com receita; muito prescrito no Brasil"
    },
    dep: 4,
    toxScore: 2
  },
  mixing: ["gaba", "resp_mild", "amnesia"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "As with all benzodiazepines: no organ damage, but tolerance and physical dependence within weeks of daily use, measurable memory and attention deficits, and a protracted withdrawal that can last a year. Its long half-life makes the dependence build quietly. Never stop abruptly — withdrawal seizures can be fatal.",
    pt: "Como todos os benzodiazepínicos: nenhum dano a órgãos, mas tolerância e dependência física em semanas de uso diário, déficits mensuráveis de memória e atenção, e abstinência prolongada que pode durar um ano. A meia-vida longa faz a dependência se instalar discretamente. Nunca pare de forma abrupta — convulsões de abstinência podem ser fatais."
  },
  lasting: { sev: 2, kind: "benzo_cog" },
  sources: [
    {
      ref: "Riss et al. (2008) — Acta Neurologica Scandinavica",
      url: "https://doi.org/10.1111/j.1600-0404.2008.01004.x",
      desc: {
        en: "Review of benzodiazepines in epilepsy, including clonazepam",
        pt: "Revisão dos benzodiazepínicos na epilepsia, incluindo o clonazepam"
      }
    },
    {
      ref: "Nardi & Perna (2006) — International Clinical Psychopharmacology",
      url: "https://doi.org/10.1097/01.yic.0000194379.65460.a6",
      desc: {
        en: "Review of clonazepam in psychiatric disorders, mainly panic disorder",
        pt: "Revisão do clonazepam em transtornos psiquiátricos, sobretudo transtorno do pânico"
      }
    }
  ]
});
