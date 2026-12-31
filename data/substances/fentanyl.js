// Fentanyl / Fentanila. What each field means: NOTES.md, "A substance".
substance({
  id: "fentanyl",
  cat: "opioid",
  color: "#ee7050",
  name: { en: "Fentanyl", pt: "Fentanila" },
  aka: ["fent", "fentanila", "fentanil", "apache", "china white"],
  unit: { en: "μg for injections; μg per hour for patches", pt: "μg nas injeções; μg por hora nos adesivos" },
  desc: {
    en: "A synthetic opioid 50–100× more potent than morphine. The leading cause of overdose deaths in North America. Medically valuable for severe pain and anaesthesia but devastatingly dangerous in recreational contexts — especially as an adulterant in other drugs.",
    pt: "Opioide sintético 50–100× mais potente que a morfina. Principal causa de mortes por overdose na América do Norte. Medicamente valioso para dor severa, mas devastadoramente perigoso em contextos recreativos — especialmente como adulterante em outras drogas."
  },
  look: {
    forms: [
      { k: "ampoule", c: "#eaf3f6", en: "Medical ampoules", pt: "Ampolas hospitalares" },
      { k: "patch", c: "#e9ddcf", en: "Skin patch", pt: "Adesivo" },
      { k: "tablet", c: "#6fa9d8", en: "Fake blue ‘M30’", pt: "Falso “M30” azul" },
      { k: "powder", c: "#e4dccf", en: "Illicit powder", pt: "Pó ilícito" }
    ],
    en: "In medicine: clear ampoules, thin skin patches, and lozenges or tablets for the mouth. Illicit fentanyl is a white, grey, tan or brightly coloured powder or chalky lump, or is pressed into fake tablets, most often small, round, blue ones stamped ‘M’ and ‘30’. Smell and taste do not give it away.",
    pt: "Na medicina: ampolas transparentes, adesivos finos para a pele e pastilhas ou comprimidos para a boca. O fentanil ilícito é um pó ou pedaço que parece giz, branco, cinza, bege ou de cor viva, ou é prensado em comprimidos falsos, em geral pequenos, redondos e azuis, gravados com “M” e “30”. Cheiro e gosto não revelam que é fentanil.",
    warn: {
      en: "A deadly amount is about the size of a few grains of salt and is invisible once mixed into another drug. It spreads unevenly, so one part of a bag or pill can be weak and the next fatal. A negative test strip lowers the risk but does not remove it.",
      pt: "Uma quantidade mortal tem o tamanho de poucos grãos de sal e fica invisível quando misturada a outra droga. Ela se espalha de forma desigual, então uma parte do saquinho ou do comprimido pode ser fraca e a seguinte, fatal. Tira negativa reduz o risco, mas não o elimina."
    }
  },
  doses: [
    {
      id: "low",
      name: { en: "Medical use", pt: "Uso médico" },
      tab: { en: "Medical", pt: "Médico" },
      range: "set by medical staff",
      fx: {
        en: "Used for strong pain and in anaesthesia. Pain fades within minutes of an injection, with calm, warmth and drowsiness. There is no standard amount: trained staff set it for each person, by weight, age, illness, other medicines and how used the body is to opioids, and they watch the breathing, because it can slow or stop there too. Injections are measured in micrograms. Patches are labelled in micrograms per hour, act for up to 72 hours and are only for people already used to opioids. The two numbers do not mean the same and cannot be swapped.",
        pt: "Usado contra dor forte e em anestesia. A dor passa minutos depois de uma injeção, com calma, calor e sono. Não existe uma quantidade padrão: profissionais treinados a definem para cada pessoa, conforme peso, idade, doenças, outros remédios e o quanto o corpo está acostumado a opioides, e vigiam a respiração, porque ali ela também pode ficar lenta ou parar. As injeções são medidas em microgramas. Os adesivos trazem microgramas por hora, agem por até 72 horas e são só para quem já está acostumado a opioides. Os dois números não significam a mesma coisa e não podem ser trocados."
      },
      m: [0, 0, 0, 1, 3, 3, 4, 3, 1, 0, 1, 0, 0, 3, 1, 1, 2, 3, 3, 3, 1]
    },
    {
      id: "med",
      name: { en: "Street fentanyl", pt: "Fentanil de rua" },
      tab: { en: "Street", pt: "Rua" },
      range: "amount unknown",
      fx: {
        en: "Nobody can tell how much is in it: the amount changes from one pill or bag to the next, and even within one. So there is no small or medium dose of street fentanyl. It brings intense warmth and sedation that hits faster and fades sooner than heroin. The person nods or stops responding, and breathing slows to a dangerous level within minutes. For people without tolerance this is already an overdose.",
        pt: "Ninguém consegue saber quanto há nele: a quantidade muda de um comprimido ou saquinho para outro, e até dentro do mesmo. Por isso não existe dose pequena nem média de fentanil de rua. Ele traz calor e sedação intensos, que chegam mais rápido e passam antes do que com heroína. A pessoa cabeceia ou para de responder, e a respiração cai a um nível perigoso em minutos. Para quem não tem tolerância, isso já é uma overdose."
      },
      m: [0, 0, 0, 1, 4, 2, 5, 3, 1, 1, 2, 0, 0, 4, 2, 1, 3, 4, 1, 4, 1]
    },
    {
      id: "high",
      name: { en: "Overdose", pt: "Overdose" },
      range: "possible with any amount",
      fx: {
        en: "Breathing stops, often within minutes and before the person can ask for help. Lips and fingertips turn blue or grey, and the body goes limp or the chest becomes rigid. Survival depends on someone giving naloxone, often more than once, together with rescue breaths and an ambulance. Alone, there is almost no chance.",
        pt: "A respiração para, muitas vezes em minutos e antes de a pessoa conseguir pedir ajuda. Lábios e pontas dos dedos ficam azulados ou cinza, e o corpo amolece ou o peito fica rígido. Sobreviver depende de alguém aplicar naloxona, muitas vezes mais de uma vez, com ventilação de resgate e ambulância. Sozinha, a pessoa quase não tem chance."
      },
      m: [0, 0, 0, 0, 3, 0, 4, 1, 0, 2, 2, 0, 0, 5, 3, 2, 4, 5, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Light calm at medical doses, deep unresponsive sedation with slightly more."],
      pt: ["Sonolência", "Calma leve em doses médicas, sedação profunda sem resposta com um pouco mais."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Common after waking or when moving, and dangerous when the person is sedated."],
      pt: ["Náusea e vômito", "Comuns ao acordar ou se mexer, e perigosos quando a pessoa está sedada."]
    },
    {
      l: "123",
      d: 0,
      en: ["Itching and constipation", "The usual opioid effects. Itching is milder than with morphine."],
      pt: ["Coceira e prisão de ventre", "Os efeitos opioides comuns. A coceira é mais leve que com morfina."]
    },
    {
      l: "23",
      d: 0,
      en: ["Pinpoint pupils", "Tiny pupils, a useful clue when someone does not respond."],
      pt: ["Pupilas puntiformes", "Pupilas minúsculas, uma pista útil quando alguém não responde."]
    },
    {
      l: "23",
      d: 0,
      en: ["Slow heartbeat", "The pulse drops along with breathing."],
      pt: ["Batimento lento", "O pulso cai junto com a respiração."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Rapid dependence",
        "The effect is short and withdrawal starts within hours, which pushes people to use many times a day."
      ],
      pt: [
        "Dependência rápida",
        "O efeito é curto e a abstinência começa em horas, o que leva a pessoa a usar várias vezes ao dia."
      ]
    },
    {
      l: "123",
      d: 1,
      en: ["Slowed breathing", "It begins at medical doses and becomes life-threatening with very small increases."],
      pt: ["Respiração lenta", "Começa em doses médicas e se torna fatal com aumentos muito pequenos."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Overdose without tolerance",
        "Around 2 mg can kill someone who does not take opioids. People often do not know that fentanyl is in what they took."
      ],
      pt: [
        "Overdose sem tolerância",
        "Cerca de 2 mg podem matar quem não usa opioides. Muitas vezes a pessoa nem sabe que havia fentanil no que tomou."
      ]
    },
    {
      l: "13",
      d: 1,
      en: [
        "Skin patches",
        "Heat, such as a hot bath or a heating pad, makes the skin take in more and has caused deaths. Cutting, chewing or swallowing a patch can kill. A used patch still holds a lot of fentanyl, enough to kill a child."
      ],
      pt: [
        "Adesivos para a pele",
        "O calor, como um banho quente ou uma bolsa térmica, faz a pele absorver mais e já causou mortes. Cortar, mastigar ou engolir um adesivo pode matar. Um adesivo usado ainda contém muito fentanil, o bastante para matar uma criança."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Blue lips, no response",
        "Signs that oxygen is running out. Naloxone, ambulance and rescue breaths, in the order they can be done fastest."
      ],
      pt: [
        "Lábios azulados, sem resposta",
        "Sinais de que o oxigênio está acabando. Naloxona, ambulância e ventilação de resgate, na ordem em que for mais rápido."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Rigid chest",
        "Sudden stiffness of the chest and jaw can make breathing impossible, even with help. Naloxone can relieve it."
      ],
      pt: [
        "Peito rígido",
        "Rigidez súbita do peito e da mandíbula pode impedir a respiração, mesmo com ajuda. A naloxona pode aliviar."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overdose that comes back",
        "Naloxone can wear off before fentanyl does. The person has to be watched and seen at a hospital even after waking up. Seizures are possible."
      ],
      pt: [
        "Overdose que volta",
        "A naloxona pode acabar antes do fentanil. A pessoa precisa ser observada e ir ao hospital mesmo depois de acordar. Pode haver convulsões."
      ]
    },
    ...hiddenSedatives("23")
  ],
  timeUnit: "min",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1m", low: 25, med: 40, high: 60 },
    { t: "2m", low: 55, med: 80, high: 95 },
    { t: "3m", low: 60, med: 78, high: 88 },
    { t: "5m", low: 62, med: 85, high: 98 },
    { t: "10m", low: 48, med: 68, high: 88 },
    { t: "20m", low: 28, med: 45, high: 65 },
    { t: "30m", low: 12, med: 25, high: 45 },
    { t: "45m", low: 5, med: 12, high: 25 },
    { t: "60m", low: 1, med: 5, high: 12 },
    { t: "90m", low: 0, med: 1, high: 4 },
    { t: "120m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Synthetic opioid", pt: "Opioide sintético" },
    mechanism: { en: "Mu-opioid receptor full agonist", pt: "Agonista total do receptor mu-opioide" },
    onset: { en: "1–2 min (IV); 15–30 min (intranasal/lozenge)", pt: "1–2 min (IV); 15–30 min (intranasal/pastilha)" },
    peak: { en: "5–15 min (IV)", pt: "5–15 min (IV)" },
    duration: { en: "30–90 min (IV); up to 72h (patch)", pt: "30–90 min (IV); até 72h (adesivo)" },
    durationMin: 90,
    halfLife: { en: "~3–12 hours", pt: "~3–12 horas" },
    roa: { en: "IV, intranasal, transdermal patch, lozenge", pt: "IV, intranasal, adesivo transdérmico, pastilha" },
    tolerance: {
      en: "Builds extremely rapidly; severe physical withdrawal",
      pt: "Aumenta extremamente rápido; abstinência física severa"
    },
    toxicity: {
      en: "Extremely narrow safety margin; 2mg can be lethal to a non-tolerant person; common adulterant in illicit drugs",
      pt: "Margem de segurança extremamente estreita; 2mg pode ser letal para pessoa não-tolerante; adulterante comum em drogas ilícitas"
    },
    firstUse: { en: "Synthesised 1960 (Janssen); medical use 1963", pt: "Sintetizada em 1960 (Janssen); uso médico em 1963" },
    legal: {
      en: "Schedule II (US); prescription-only; illicit fentanyl epidemic ongoing",
      pt: "Lista II (EUA); somente com receita; epidemia de fentanila ilícita em andamento"
    },
    dep: 5,
    toxScore: 5
  },
  reagents: [
    {
      r: "Marquis",
      en: "No/slow reaction — use fentanyl test strips",
      pt: "Sem reação/lenta — use tiras de fentanil",
      c: "#9a8a4a"
    },
    { r: "FTS", en: "Test strips strongly advised", pt: "Tiras de teste fortemente recomendadas", c: "#b04a4a" }
  ],
  mixing: ["opioid", "resp_strong", "potent", "adulterant"],
  longTerm: {
    sev: 2,
    kind: "endocrine",
    en: "As an opioid: suppressed testosterone and oestrogen, opioid-induced hyperalgesia (pain sensitivity increases rather than decreases over time), and chronic bowel dysfunction. The bigger long-term risk is cumulative: each survived overdose can leave hypoxic brain injury from the minutes spent not breathing.",
    pt: "Como opioide: supressão de testosterona e estrogênio, hiperalgesia induzida por opioides (a sensibilidade à dor aumenta em vez de diminuir com o tempo) e disfunção intestinal crônica. O maior risco de longo prazo é cumulativo: cada overdose sobrevivida pode deixar lesão cerebral hipóxica pelos minutos sem respirar."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Pattinson (2008) — British Journal of Anaesthesia",
      url: "https://doi.org/10.1093/bja/aen094",
      desc: { en: "Review of how opioids depress breathing", pt: "Revisão sobre como os opioides deprimem a respiração" }
    },
    {
      ref: "CDC — Fentanyl",
      url: "https://www.cdc.gov/overdose-prevention/about/fentanyl.html",
      desc: {
        en: "CDC overview of fentanyl: overdose risk, test strips and naloxone",
        pt: "Visão geral do CDC sobre fentanil: risco de overdose, tiras de teste e naloxona"
      }
    },
    {
      ref: "Cicero et al. (2017) — Drug and Alcohol Dependence",
      url: "https://doi.org/10.1016/j.drugalcdep.2017.04.004",
      desc: {
        en: "Rise in self-reported fentanyl use among people entering opioid treatment, 2012–2016",
        pt: "Aumento do uso autorrelatado de fentanil entre pessoas em início de tratamento por opioides, 2012–2016"
      }
    },
    {
      ref: "Pfizer (2026) — Fentanyl Citrate Injection, prescribing information",
      url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=4446",
      desc: {
        en: "US label of the injection: micrograms, amount set for each person, breathing watched",
        pt: "Bula americana da injeção: microgramas, quantidade definida para cada pessoa, respiração vigiada"
      }
    },
    {
      ref: "DailyMed (2026) — Fentanyl transdermal system, prescribing information",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=242759ef-cb6d-4e3e-9f8d-5e31efa1f289",
      desc: {
        en: "US label of the patch: micrograms per hour, only for people used to opioids, danger of heat, cutting and used patches",
        pt: "Bula americana do adesivo: microgramas por hora, só para quem já está acostumado a opioides, perigo do calor, do corte e dos adesivos usados"
      }
    },
    {
      ref: "DEA — Facts about Fentanyl",
      url: "https://www.dea.gov/resources/facts-about-fentanyl",
      desc: {
        en: "Two milligrams can be deadly; fake pills and how widely their content varies",
        pt: "Dois miligramas podem matar; comprimidos falsos e o quanto o conteúdo varia"
      }
    },
    ...SEDATIVE_SOURCES
  ]
});
