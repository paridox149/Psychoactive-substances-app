// Nicotine / Nicotina. What each field means: NOTES.md, "A substance".
substance({
  id: "nicotine",
  cat: "stimulant",
  color: "#5ab0a0",
  name: { en: "Nicotine", pt: "Nicotina" },
  aka: ["nicotina", "tobacco", "tabaco", "cigarette", "cigarro"],
  unit: { en: "mg absorbed", pt: "mg absorvido" },
  desc: {
    en: "A stimulant alkaloid and nicotinic acetylcholine receptor agonist found in tobacco. Produces brief stimulation with a paradoxical calming effect. Among the most addictive substances known.",
    pt: "Alcaloide estimulante e agonista dos receptores nicotínicos de acetilcolina, encontrado no tabaco. Produz estimulação breve com efeito calmante paradoxal. Uma das substâncias mais viciantes conhecidas."
  },
  look: {
    forms: [
      { k: "cigarette", c: "#b98a56", en: "Tobacco", pt: "Tabaco" },
      { k: "vape", c: "#d9c27a", en: "Vape liquid", pt: "Líquido de vape" },
      { k: "pouch", c: "#f4f4f1", en: "Pouches, gum", pt: "Sachês, chicletes" },
      { k: "patch", c: "#e0c3a0", en: "Skin patch", pt: "Adesivo" }
    ],
    en: "Usually part of a product: brown shredded tobacco in cigarettes, cigars and pipes, small white pouches, gum, skin patches, or vape liquid that is clear to amber. Pure nicotine is an oily, colourless to pale-yellow liquid that turns brown in air.",
    pt: "Em geral faz parte de um produto: tabaco marrom picado em cigarros, charutos e cachimbos, sachês brancos pequenos, chicletes, adesivos ou líquido de vape, de transparente a âmbar. A nicotina pura é um líquido oleoso, de incolor a amarelo-claro, que escurece no ar.",
    warn: {
      en: "Vape liquid and concentrated nicotine carry the highest poisoning risk. They look like flavouring or water, pass through the skin, and a few millilitres can poison a small child.",
      pt: "Líquido de vape e nicotina concentrada têm o maior risco de intoxicação. Parecem aromatizante ou água, atravessam a pele, e poucos mililitros podem intoxicar uma criança pequena."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–2mg",
      fx: {
        en: "Within seconds to minutes attention sharpens while the body relaxes. Stress and irritability ease, hunger fades and concentration improves for a short while. In regular users much of this relief is simply withdrawal ending.",
        pt: "Em segundos ou minutos a atenção melhora enquanto o corpo relaxa. O estresse e a irritação diminuem, a fome some e a concentração melhora por pouco tempo. Em quem usa sempre, boa parte desse alívio é só o fim da abstinência."
      },
      m: [0, 0, 0, 0, 0, 4, 2, 1, 0, 0, 0, 1, 3, 1, 1, 2, 1, 1, 5, 1, 1]
    },
    {
      id: "med",
      range: "2–4mg",
      fx: {
        en: "A stronger head rush, a faster heartbeat and a brief wave of alertness or light euphoria. People who do not use nicotine often feel dizzy, light-headed or sick instead. The effect fades in under an hour and leaves a pull towards the next one.",
        pt: "Uma sensação mais forte na cabeça, coração mais rápido e uma breve onda de alerta ou euforia leve. Quem não usa nicotina muitas vezes sente tontura, cabeça leve ou enjoo. O efeito some em menos de uma hora e deixa vontade do próximo."
      },
      m: [0, 0, 0, 0, 0, 4, 2, 1, 0, 0, 0, 2, 4, 1, 2, 3, 2, 1, 4, 2, 1]
    },
    {
      id: "high",
      range: "4–6mg+",
      fx: {
        en: "Unpleasant for almost everyone without tolerance: nausea, cold sweat, pallor, dizziness and weakness, known as being ‘nic sick’. It usually passes within an hour or two with fresh air and rest. Much larger amounts, mostly from swallowed liquid, can cause seizures and stop breathing.",
        pt: "Desagradável para quase todos sem tolerância: náusea, suor frio, palidez, tontura e fraqueza, o chamado “nic sick”. Costuma passar em uma ou duas horas com ar fresco e descanso. Quantidades muito maiores, em geral por engolir o líquido, podem causar convulsões e parar a respiração."
      },
      m: [0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 3, 3, 1, 4, 4, 4, 2, 2, 2, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Faster heartbeat, higher blood pressure", "Nicotine narrows blood vessels and speeds up the heart with every use."],
      pt: ["Coração acelerado e pressão mais alta", "A nicotina estreita os vasos e acelera o coração a cada uso."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dizziness and head rush", "Strongest in people without tolerance and with the first use of the day."],
      pt: ["Tontura e cabeça leve", "Mais forte em quem não tem tolerância e no primeiro uso do dia."]
    },
    {
      l: "12",
      d: 0,
      en: ["Reduced appetite", "Hunger is dampened for a while, and it returns when people quit."],
      pt: ["Menos apetite", "A fome diminui por um tempo e volta quando a pessoa para."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dependence",
        "Few drugs create a habit faster. Craving, irritability and poor concentration begin within hours of the last use."
      ],
      pt: [
        "Dependência",
        "Poucas drogas criam hábito tão rápido. Fissura, irritação e falta de concentração começam horas depois do último uso."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea", "A queasy stomach at medium doses, and vomiting when someone goes well past their tolerance."],
      pt: ["Náusea", "Enjoo em doses médias e vômito quando a pessoa passa bem da sua tolerância."]
    },
    {
      l: "23",
      d: 0,
      en: ["Sweating", "Clammy hands at first, cold sweat all over with too much."],
      pt: ["Suor", "Mãos úmidas no início, suor frio no corpo todo com excesso."]
    },
    {
      l: "3",
      d: 0,
      en: ["Headache", "A tight or throbbing headache after too much."],
      pt: ["Dor de cabeça", "Dor de cabeça apertada ou latejante depois do excesso."]
    },
    {
      l: "3",
      d: 0,
      en: ["Pallor and weakness", "The person looks grey, feels shaky and needs to sit or lie down."],
      pt: ["Palidez e fraqueza", "A pessoa fica acinzentada, trêmula e precisa sentar ou deitar."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Nicotine poisoning",
        "Repeated vomiting, drooling, muscle twitching, confusion, seizures or slow breathing need an ambulance. Any child who has swallowed nicotine liquid needs emergency care at once."
      ],
      pt: [
        "Intoxicação por nicotina",
        "Vômitos repetidos, salivação, espasmos musculares, confusão, convulsões ou respiração lenta exigem ambulância. Qualquer criança que engoliu líquido com nicotina precisa de socorro imediato."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1m", low: 40, med: 55, high: 70 },
    { t: "3m", low: 65, med: 82, high: 95 },
    { t: "5m", low: 70, med: 88, high: 98 },
    { t: "10m", low: 58, med: 75, high: 88 },
    { t: "20m", low: 40, med: 55, high: 70 },
    { t: "30m", low: 25, med: 38, high: 52 },
    { t: "45m", low: 14, med: 24, high: 36 },
    { t: "60m", low: 6, med: 14, high: 24 },
    { t: "90m", low: 1, med: 5, high: 12 },
    { t: "120m", low: 0, med: 0, high: 4 },
    { t: "150m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant alkaloid", pt: "Alcaloide estimulante" },
    mechanism: { en: "Nicotinic acetylcholine receptor agonist", pt: "Agonista dos receptores nicotínicos de acetilcolina" },
    onset: { en: "Seconds–min", pt: "Segundos–min" },
    peak: { en: "3–5 min", pt: "3–5 min" },
    duration: { en: "30 min–2 hours", pt: "30 min–2 horas" },
    durationMin: 120,
    halfLife: { en: "~2 hours", pt: "~2 horas" },
    roa: { en: "Inhaled, oral, transdermal", pt: "Inalado, oral, transdérmico" },
    tolerance: { en: "Builds rapidly; strong withdrawal", pt: "Aumenta rapidamente; abstinência forte" },
    toxicity: {
      en: "Highly addictive; true lethal dose ~500–1000mg (the old 30–60mg figure is a debunked myth)",
      pt: "Altamente viciante; dose letal real ~500–1000mg (o antigo valor de 30–60mg é um mito refutado)"
    },
    firstUse: { en: "Ancient (tobacco); isolated 1828", pt: "Antiga (tabaco); isolada em 1828" },
    legal: { en: "Legal (age-restricted)", pt: "Legal (restrição de idade)" },
    dep: 5,
    toxScore: 2
  },
  mixing: ["stim_mild", "vaso_mild"],
  longTerm: {
    sev: 3,
    kind: "resp",
    en: "Smoked: emphysema and COPD — lung tissue destroyed permanently — plus cancers of the lung, mouth and throat, and atherosclerosis. Nicotine on its own constricts blood vessels and slows wound healing. Smokeless tobacco and pouches cause gum recession where they sit; tooth loss is documented for tobacco use rather than for nicotine replacement.",
    pt: "Fumado: enfisema e DPOC — tecido pulmonar destruído permanentemente — além de cânceres de pulmão, boca e garganta, e aterosclerose. A nicotina isolada contrai vasos e retarda a cicatrização. Tabaco sem fumaça e sachês causam retração gengival onde ficam; a perda de dentes é documentada para o uso de tabaco, não para a reposição de nicotina."
  },
  lasting: { sev: 0, kind: "none" },
  sources: [
    {
      ref: "Benowitz (2010) — New England Journal of Medicine",
      url: "https://doi.org/10.1056/NEJMra0809890",
      desc: {
        en: "Nicotine addiction: pharmacology and clinical effects",
        pt: "Dependência de nicotina: farmacologia e efeitos clínicos"
      }
    },
    {
      ref: "Mayer (2014) — Archives of Toxicology",
      url: "https://doi.org/10.1007/s00204-013-1127-0",
      desc: {
        en: "Re-evaluation of nicotine's true human lethal dose (debunks the 60mg myth)",
        pt: "Reavaliação da verdadeira dose letal de nicotina (refuta o mito dos 60mg)"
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
