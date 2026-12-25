// Heroin (Diacetylmorphine) / Heroína (Diacetilmorfina). What each field means: NOTES.md, "A substance".
substance({
  id: "heroin",
  cat: "opioid",
  color: "#c89060",
  name: { en: "Heroin (Diacetylmorphine)", pt: "Heroína (Diacetilmorfina)" },
  aka: ["heroina", "heroína", "smack", "dope", "brown", "h", "diamorphine", "diacetylmorphine"],
  unit: { en: "mg insufflated / IV", pt: "mg insuflado / IV" },
  desc: {
    en: "A semi-synthetic opioid prodrug that converts to morphine in the body. Produces intense warmth, sedation, and euphoria — and among the highest addiction potentials of any known substance.",
    pt: "Pró-fármaco opioide semissintético que se converte em morfina no organismo. Produz calor intenso, sedação e euforia — e um dos maiores potenciais de adição de qualquer substância conhecida."
  },
  look: {
    forms: [
      { k: "powder", c: "#f0e6d2", en: "White to beige powder", pt: "Pó branco a bege" },
      { k: "powder", c: "#9a6b3f", en: "Brown powder", pt: "Pó marrom" },
      { k: "resin", c: "#2b1d16", en: "Black tar", pt: "Alcatrão preto (black tar)" }
    ],
    en: "Powder that ranges from white or beige to light or dark brown, sometimes greyish or pinkish from added substances, with a bitter taste and often a faint vinegar smell. ‘Black tar’ is a sticky or hard, dark-brown to black lump that looks like roofing tar. It is usually sold in tiny folded bags or wraps.",
    pt: "Pó que vai do branco ou bege ao marrom-claro ou escuro, às vezes acinzentado ou rosado pelas misturas, com gosto amargo e muitas vezes um leve cheiro de vinagre. O “black tar” é um pedaço pegajoso ou duro, de marrom-escuro a preto, que parece piche. Costuma ser vendida em saquinhos dobrados ou trouxinhas.",
    warn: {
      en: "What is sold as heroin may be partly or entirely fentanyl or a nitazene, and neither changes the look, smell or taste. Fentanyl strips do not detect nitazenes, and nitazene strips miss some of them.",
      pt: "O que é vendido como heroína pode ser, em parte ou no todo, fentanil ou um nitazeno, e nenhum deles muda a aparência, o cheiro ou o gosto. Tiras de fentanil não detectam nitazenos, e as tiras de nitazeno deixam passar alguns."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–15mg",
      fx: {
        en: "A wave of warmth, heavy relaxation and relief from pain and worry. Everything feels comfortable and distant. Attention drifts, the eyelids droop and the pupils shrink to pinpoints. Many first-time users mainly feel sick.",
        pt: "Uma onda de calor, relaxamento pesado e alívio da dor e da preocupação. Tudo parece confortável e distante. A atenção vaga, as pálpebras caem e as pupilas viram pontinhos. Muita gente, na primeira vez, sente sobretudo enjoo."
      },
      m: [0, 0, 0, 1, 3, 4, 4, 3, 1, 0, 1, 0, 0, 3, 2, 2, 3, 3, 3, 4, 2]
    },
    {
      id: "med",
      range: "15–30mg",
      fx: {
        en: "Deep warmth and euphoria, strongest in the first minutes, followed by hours of dreamy drowsiness. People ‘nod’, sliding in and out of half-sleep with the head falling forward. Breathing is already slower than normal, and because it feels peaceful neither the person nor those nearby may notice.",
        pt: "Calor e euforia profundos, mais fortes nos primeiros minutos, seguidos de horas de sonolência sonhadora. A pessoa “cabeceia”, entrando e saindo de um meio sono com a cabeça caindo para a frente. A respiração já está mais lenta que o normal e, como tudo parece tranquilo, nem ela nem quem está perto percebe."
      },
      m: [0, 0, 0, 1, 3, 2, 5, 3, 1, 1, 2, 0, 0, 4, 3, 2, 4, 4, 1, 5, 1]
    },
    {
      id: "high",
      range: "30mg+ (overdose risk)",
      fx: {
        en: "There is little left to feel, because consciousness fades. The person cannot be woken, the skin turns pale, grey or blue, and breathing slows, gurgles or stops. This is an overdose. Naloxone can reverse it, but only if someone is there to act within minutes.",
        pt: "Resta pouco a sentir, porque a consciência se apaga. A pessoa não acorda, a pele fica pálida, cinza ou azulada, e a respiração fica lenta, com ronco ou gorgolejo, ou para. Isso é uma overdose. A naloxona pode reverter, mas só se houver alguém para agir em minutos."
      },
      m: [0, 0, 0, 0, 2, 0, 4, 1, 0, 2, 3, 0, 0, 5, 4, 3, 5, 5, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Very common, above all in people without tolerance. Lying on the side prevents choking."],
      pt: ["Náusea e vômito", "Muito comuns, sobretudo em quem não tem tolerância. Deitar de lado evita engasgo."]
    },
    {
      l: "123",
      d: 0,
      en: ["Constipation", "The gut almost stops moving. It does not improve with tolerance and can become severe."],
      pt: ["Prisão de ventre", "O intestino quase para. Não melhora com a tolerância e pode ficar severa."]
    },
    {
      l: "123",
      d: 0,
      en: ["Itching", "Opioids release histamine, so the nose, face and skin itch."],
      pt: ["Coceira", "Opioides liberam histamina, então o nariz, o rosto e a pele coçam."]
    },
    {
      l: "123",
      d: 0,
      en: ["Pinpoint pupils", "Pupils stay tiny even in the dark, a typical sign of opioids."],
      pt: ["Pupilas puntiformes", "As pupilas ficam minúsculas até no escuro, um sinal típico de opioides."]
    },
    {
      l: "123",
      d: 0,
      en: ["Drowsiness and nodding", "From sleepy calm to falling asleep mid-sentence."],
      pt: ["Sonolência e cochilos", "De uma calma sonolenta a adormecer no meio da frase."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dependence",
        "With daily use, tolerance and withdrawal can set in within a few weeks: aches, sweating, diarrhoea, insomnia and strong craving."
      ],
      pt: [
        "Dependência",
        "Com uso diário, tolerância e abstinência podem surgir em poucas semanas: dores, suor, diarreia, insônia e fissura forte."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing",
        "The effect that kills. Without tolerance it can happen at any dose, and alcohol, benzodiazepines or other sedatives make it far more likely."
      ],
      pt: [
        "Respiração lenta",
        "O efeito que mata. Sem tolerância pode acontecer em qualquer dose, e álcool, benzodiazepínicos ou outros sedativos o tornam muito mais provável."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Overdose after a break",
        "Tolerance falls within days. After detox, prison or hospital, the amount that used to feel normal can be fatal."
      ],
      pt: [
        "Overdose depois de uma pausa",
        "A tolerância cai em dias. Depois de desintoxicação, prisão ou hospital, a quantidade que antes era normal pode ser fatal."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Unconsciousness",
        "No response to shouting or a firm rub on the breastbone. Give naloxone and call an ambulance. Seizures can follow when the brain lacks oxygen."
      ],
      pt: [
        "Inconsciência",
        "Sem resposta a gritos ou a uma fricção firme no osso do peito. Aplique naloxona e chame a ambulância. Pode haver convulsões quando falta oxigênio no cérebro."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Choking on vomit",
        "A sedated person cannot clear the airway. The recovery position saves lives while help is on the way."
      ],
      pt: [
        "Engasgo com vômito",
        "Uma pessoa sedada não consegue limpar as vias aéreas. A posição de recuperação salva vidas enquanto o socorro chega."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "5m", low: 20, med: 30, high: 40 },
    { t: "15m", low: 50, med: 72, high: 85 },
    { t: "30m", low: 60, med: 82, high: 92 },
    { t: "1h", low: 55, med: 75, high: 88 },
    { t: "1.5h", low: 45, med: 65, high: 78 },
    { t: "2h", low: 32, med: 50, high: 65 },
    { t: "3h", low: 18, med: 32, high: 48 },
    { t: "4h", low: 8, med: 16, high: 30 },
    { t: "5h", low: 2, med: 6, high: 14 },
    { t: "6h", low: 0, med: 0, high: 5 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid (semi-synthetic)", pt: "Opioide (semissintético)" },
    mechanism: { en: "Mu-opioid receptor agonist", pt: "Agonista do receptor mu-opioide" },
    onset: { en: "Seconds (IV); 5–10 min (insufflated)", pt: "Segundos (IV); 5–10 min (insuflado)" },
    peak: { en: "15–30 min (insufflated)", pt: "15–30 min (insuflado)" },
    duration: { en: "2–5 hours", pt: "2–5 horas" },
    durationMin: 300,
    halfLife: { en: "~2–6 min (heroin); active metabolites longer", pt: "~2–6 min (heroína); metabólitos ativos duram mais" },
    roa: { en: "IV, insufflated, smoked", pt: "IV, insuflado, fumado" },
    tolerance: {
      en: "Builds extremely fast; severe physical withdrawal",
      pt: "Aumenta extremamente rápido; abstinência física severa"
    },
    toxicity: {
      en: "Very high — narrow therapeutic index; overdose causes respiratory depression and death",
      pt: "Muito alta — índice terapêutico estreito; overdose causa depressão respiratória e morte"
    },
    firstUse: {
      en: "First made in 1874 (C. R. Alder Wright); sold by Bayer from 1898",
      pt: "Sintetizada em 1874 (C. R. Alder Wright); vendida pela Bayer a partir de 1898"
    },
    legal: {
      en: "Schedule I / Class A; illegal almost everywhere; prescribed under strict control in a few countries (e.g. Switzerland, Germany, Netherlands)",
      pt: "Lista I / Classe A; ilegal em quase todos os países; prescrita sob controle rígido em alguns (ex.: Suíça, Alemanha, Países Baixos)"
    },
    dep: 5,
    toxScore: 5
  },
  reagents: [
    { r: "Marquis", en: "Purple → violet", pt: "Roxo → violeta", c: "#5a2a6a" },
    { r: "Mecke", en: "Blue/green", pt: "Azul/verde", c: "#2a4a3a" }
  ],
  mixing: ["opioid", "resp", "adulterant"],
  longTerm: {
    sev: 3,
    kind: "organ",
    en: "Most of the lasting damage comes from injecting rather than the opioid: collapsed veins, abscesses, and infective endocarditis that destroys heart valves and needs surgery. Also heroin-associated nephropathy, and toxic leukoencephalopathy from smoking it off foil — white-matter damage that can be fatal or leave permanent deficits, though many cases recover partly over months.",
    pt: "A maior parte do dano duradouro vem de injetar, não do opioide: veias colapsadas, abscessos e endocardite infecciosa que destrói válvulas cardíacas e exige cirurgia. Também nefropatia associada à heroína e leucoencefalopatia tóxica por fumar em papel-alumínio — dano da substância branca que pode ser fatal ou deixar sequelas permanentes, embora muitos casos se recuperem em parte ao longo de meses."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Strang et al. (2020) — Nature Reviews Disease Primers",
      url: "https://doi.org/10.1038/s41572-019-0137-5",
      desc: {
        en: "Opioid use disorder: harms, overdose deaths and treatment",
        pt: "Transtorno por uso de opioides: danos, mortes por overdose e tratamento"
      }
    },
    {
      ref: "NIDA — Heroin Research Report",
      url: "https://nida.nih.gov/publications/research-reports/heroin/overview",
      desc: { en: "National Institute on Drug Abuse overview of heroin", pt: "Visão geral do NIDA sobre heroína" }
    }
  ]
});
