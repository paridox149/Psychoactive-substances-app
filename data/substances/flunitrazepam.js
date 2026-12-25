// Flunitrazepam (Rohypnol). What each field means: NOTES.md, "A substance".
substance({
  id: "flunitrazepam",
  cat: "depressant",
  color: "#6888cc",
  name: { en: "Flunitrazepam (Rohypnol)", pt: "Flunitrazepam (Rohypnol)" },
  aka: ["rohypnol", "roofies", "flunitrazepam", "roche", "rope", "good night cinderella", "boa noite cinderela"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A potent benzodiazepine approximately 10× stronger than diazepam. Widely misused in Brazil as 'Boa Noite Cinderela' (Cinderella Goodnight) due to its use as a date rape drug. Produces deep sedation, amnesia, and muscle relaxation.",
    pt: "Benzodiazepínico potente aproximadamente 10× mais forte que o diazepam. Amplamente usado indevidamente no Brasil como 'Boa Noite Cinderela' devido ao seu uso como droga da submissão química. Produz sedação profunda, amnésia e relaxamento muscular."
  },
  look: {
    forms: [
      { k: "oblong_core", c: "#8fa77f|#4a78b8", en: "Green, blue core", pt: "Verde, núcleo azul" },
      { k: "tablet", c: "#f7f6f2", en: "White generics", pt: "Genéricos brancos" }
    ],
    en: "Small tablets. The original brand is now an oblong, dull-green tablet with a speckled blue core, made so that it turns light-coloured drinks blue. Older and generic versions can be plain white and round, with no dye, no smell and no taste.",
    pt: "Comprimidos pequenos. A marca original hoje é um comprimido alongado, verde-opaco, com núcleo azul pintalgado, feito para deixar bebidas claras azuis. Versões antigas e genéricas podem ser brancas e redondas, sem corante, sem cheiro e sem gosto.",
    warn: {
      en: "Do not count on a colour change: generics may have no dye and dark drinks hide it. Someone who seems far drunker than their drinks explain may have been drugged. Stay with them and get medical help. Urine and blood tests only work in the first days, so ask early.",
      pt: "Não confie na mudança de cor: genéricos podem não ter corante, e bebidas escuras escondem. Alguém que parece muito mais bêbado do que bebeu pode ter sido dopado. Fique junto e procure atendimento. Exames de urina e sangue só funcionam nos primeiros dias, então peça cedo."
    }
  },
  doses: [
    {
      id: "low",
      range: "0.5–1mg",
      fx: {
        en: "Calm, loose muscles and strong sleepiness, because this drug is far more potent than diazepam. Speech and balance suffer, and some memories of the evening may already be missing.",
        pt: "Calma, músculos soltos e sono forte, porque essa droga é muito mais potente que o diazepam. A fala e o equilíbrio pioram, e algumas lembranças da noite já podem faltar."
      },
      m: [0, 0, 0, 1, 1, 4, 2, 2, 0, 1, 1, 0, 0, 4, 2, 1, 0, 2, 3, 2, 1]
    },
    {
      id: "med",
      range: "1–2mg",
      fx: {
        en: "Deep sedation and large gaps in memory. The person may still walk and talk, but is slow, easily led and unable to judge danger, and will not remember it afterwards. Nobody in this state can consent to anything.",
        pt: "Sedação profunda e grandes lapsos de memória. A pessoa ainda pode andar e falar, mas fica lenta, fácil de conduzir e incapaz de avaliar perigo, e não vai se lembrar depois. Ninguém nesse estado pode consentir com nada."
      },
      m: [0, 0, 0, 0, 1, 2, 2, 2, 0, 1, 2, 0, 0, 5, 3, 1, 1, 3, 1, 3, 0]
    },
    {
      id: "high",
      range: "2–4mg+",
      fx: {
        en: "Close to anaesthesia: limp muscles, almost no response and complete memory loss. The airway is unprotected and breathing may slow, especially after alcohol or opioids. Someone found like this needs emergency care, whether or not they chose to take it.",
        pt: "Perto de uma anestesia: músculos moles, quase nenhuma resposta e perda total de memória. As vias aéreas ficam desprotegidas e a respiração pode desacelerar, sobretudo depois de álcool ou opioides. Quem é encontrado assim precisa de socorro, tenha escolhido tomar ou não."
      },
      m: [0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 2, 0, 0, 5, 4, 2, 2, 4, 0, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Heavy drowsiness", "Comes on within half an hour and can last into the next day."],
      pt: ["Sonolência pesada", "Chega em meia hora e pode durar até o dia seguinte."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Memory loss",
        "Partial at low doses, complete at high ones. Missing hours are often the only clue that someone was drugged."
      ],
      pt: [
        "Perda de memória",
        "Parcial em doses baixas, total nas altas. Horas que faltam muitas vezes são a única pista de que alguém foi dopado."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Slurred speech, poor coordination", "Swaying and falling, easily mistaken for being drunk."],
      pt: ["Fala arrastada e coordenação ruim", "Balançar e cair, facilmente confundido com embriaguez."]
    },
    {
      l: "12",
      d: 0,
      en: ["Rebound anxiety the next day", "Nervousness and poor sleep as the drug wears off."],
      pt: ["Ansiedade rebote no dia seguinte", "Nervosismo e sono ruim quando a droga passa."]
    },
    {
      l: "23",
      d: 0,
      en: ["Emotional blunting", "Flat, detached and unconcerned, even in danger."],
      pt: ["Embotamento emocional", "Apagado, distante e despreocupado, mesmo em perigo."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Limp muscles, low body temperature",
        "The body cannot hold itself up and cools down. Keep the person warm and on their side."
      ],
      pt: ["Músculos moles e temperatura baixa", "O corpo não se sustenta e esfria. Mantenha a pessoa aquecida e de lado."]
    },
    {
      l: "3",
      d: 1,
      en: ["Unconsciousness", "No response to voice or touch, with a risk of choking on vomit. Call an ambulance."],
      pt: ["Inconsciência", "Sem resposta à voz ou ao toque, com risco de engasgar com vômito. Chame a ambulância."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing",
        "The main cause of death, nearly always together with alcohol or opioids. Slow breathing or not waking up needs an ambulance."
      ],
      pt: [
        "Respiração lenta",
        "A principal causa de morte, quase sempre junto com álcool ou opioides. Respiração lenta ou não acordar exigem ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: ["Dangerous withdrawal", "After regular use, stopping suddenly can cause seizures. Reduce it slowly with a doctor."],
      pt: [
        "Abstinência perigosa",
        "Depois de uso regular, parar de repente pode causar convulsões. Reduza devagar, com um médico."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "20m", low: 15, med: 25, high: 38 },
    { t: "45m", low: 38, med: 58, high: 72 },
    { t: "1h", low: 50, med: 72, high: 85 },
    { t: "1.5h", low: 55, med: 75, high: 88 },
    { t: "2h", low: 50, med: 70, high: 82 },
    { t: "3h", low: 40, med: 58, high: 72 },
    { t: "4h", low: 28, med: 42, high: 55 },
    { t: "6h", low: 15, med: 26, high: 38 },
    { t: "8h", low: 6, med: 12, high: 22 },
    { t: "10h", low: 1, med: 5, high: 12 },
    { t: "12h", low: 0, med: 1, high: 5 },
    { t: "14h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "CNS depressant (high-potency benzodiazepine)", pt: "Depressor do SNC (benzodiazepínico de alta potência)" },
    mechanism: {
      en: "GABA-A positive allosteric modulator (high-potency)",
      pt: "Modulador alostérico positivo do GABA-A (alta potência)"
    },
    onset: { en: "15–30 min (oral)", pt: "15–30 min (oral)" },
    peak: { en: "45–120 min", pt: "45–120 min" },
    duration: { en: "6–12 hours", pt: "6–12 horas" },
    durationMin: 720,
    halfLife: { en: "~18–26 hours", pt: "~18–26 horas" },
    roa: { en: "Oral, dissolved in drinks (illicitly)", pt: "Oral, dissolvido em bebidas (ilicitamente)" },
    tolerance: {
      en: "Builds within days–weeks; physical dependence; dangerous withdrawal",
      pt: "Aumenta em dias–semanas; dependência física; abstinência perigosa"
    },
    toxicity: {
      en: "Dangerous; respiratory depression especially with alcohol; severe anterograde amnesia",
      pt: "Perigoso; depressão respiratória especialmente com álcool; amnésia anterógrada severa"
    },
    firstUse: {
      en: "Introduced 1975 (Hoffmann-La Roche); widely misused from 1990s",
      pt: "Introduzido em 1975 (Hoffmann-La Roche); amplamente usado indevidamente desde os anos 1990"
    },
    legal: {
      en: "Schedule IV (US); controlled; tablets reformulated 1997 with a blue core that dyes a light-coloured drink — generic versions often have no dye, so no colour change proves nothing",
      pt: "Lista IV (EUA); controlado; comprimidos reformulados em 1997 com núcleo azul que tinge bebidas claras — versões genéricas muitas vezes não têm corante, então a ausência de cor não prova nada"
    },
    dep: 4,
    toxScore: 3
  },
  mixing: ["gaba", "resp_mild", "amnesia", "potent_benzo"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "The benzodiazepine profile — dependence, cognitive deficits, protracted withdrawal — with unusually strong anterograde amnesia, so heavy users lose the memory of long stretches of time. Never stop abruptly.",
    pt: "O perfil benzodiazepínico — dependência, déficits cognitivos, abstinência prolongada — com amnésia anterógrada especialmente forte, de modo que usuários pesados perdem a memória de longos períodos. Nunca pare de forma abrupta."
  },
  lasting: { sev: 2, kind: "benzo_cog" },
  sources: [
    {
      ref: "Druid et al. (2001) — Forensic Science International",
      url: "https://doi.org/10.1016/S0379-0738(01)00481-9",
      desc: {
        en: "Review of flunitrazepam use, abuse and toxicity, including fatal poisonings",
        pt: "Revisão sobre uso, abuso e toxicidade do flunitrazepam, incluindo intoxicações fatais"
      }
    },
    {
      ref: "Madea & Musshoff (2009) — Deutsches Ärzteblatt International",
      url: "https://doi.org/10.3238/arztebl.2009.0341",
      desc: {
        en: "Review of drugs used to incapacitate crime victims; benzodiazepines are the medicines most often found",
        pt: "Revisão sobre drogas usadas para dopar vítimas; os benzodiazepínicos são os medicamentos mais encontrados"
      }
    },
    {
      ref: "Krawczyk et al. (2022) — Substance Abuse",
      url: "https://doi.org/10.1080/08897077.2021.1949666",
      desc: {
        en: "Brazilian national survey on alcohol combined with nonmedical benzodiazepine or opioid use",
        pt: "Levantamento nacional brasileiro sobre álcool combinado ao uso não médico de benzodiazepínicos ou opioides"
      }
    }
  ]
});
