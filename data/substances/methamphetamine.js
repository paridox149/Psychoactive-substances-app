// Methamphetamine / Metanfetamina. What each field means: NOTES.md, "A substance".
substance({
  id: "methamphetamine",
  cat: "stimulant",
  color: "#ee5566",
  name: { en: "Methamphetamine", pt: "Metanfetamina" },
  aka: ["meth", "crystal", "crystal meth", "metanfetamina", "ice", "tina", "cristal", "speed"],
  unit: { en: "mg oral/insufflated", pt: "mg oral/insuflado" },
  desc: {
    en: "A potent amphetamine stimulant that floods the brain with dopamine and noradrenaline. Produces intense, long-lasting euphoria and energy — and severe dependence and neurotoxicity.",
    pt: "Estimulante anfetamínico potente que inunda o cérebro com dopamina e noradrenalina. Produz euforia e energia intensas e duradouras — e dependência e neurotoxicidade graves."
  },
  look: {
    forms: [
      { k: "crystal", c: "#e6f2f8", en: "Clear shards", pt: "Lascas transparentes" },
      { k: "powder", c: "#f1ece0", en: "White powder", pt: "Pó branco" },
      { k: "tablet", c: "#d9534a", en: "Yaba tablets", pt: "Comprimidos yaba" }
    ],
    en: "The common form is ‘crystal’ or ‘ice’: clear to white shards like broken glass, sometimes with a blue or yellowish tint. It also appears as a white to yellowish bitter powder, and as small red, orange or green tablets known as yaba. It has little smell.",
    pt: "A forma mais comum é o “cristal” ou “ice”: lascas transparentes a brancas, como vidro quebrado, às vezes com tom azulado ou amarelado. Também aparece como pó amargo, de branco a amarelado, e como pequenos comprimidos vermelhos, laranja ou verdes chamados yaba. Quase não tem cheiro.",
    warn: {
      en: "Clear shards look pure but are easy to imitate. Meth is also pressed into fake Adderall and ecstasy tablets, so people can take it without knowing.",
      pt: "Lascas transparentes parecem puras, mas são fáceis de imitar. A metanfetamina também é prensada em Adderall e ecstasy falsos, então a pessoa pode tomá-la sem saber."
    }
  },
  doses: [
    {
      id: "low",
      range: "5–15mg",
      fx: {
        en: "Sharp alertness, energy and confidence with mild euphoria. Talking, moving and working feel effortless and tiredness disappears. The person seems functional but wired, and sleep is out of reach for many hours because the drug leaves the body slowly.",
        pt: "Alerta intenso, energia e confiança com euforia leve. Falar, se mexer e trabalhar parecem não exigir esforço, e o cansaço some. A pessoa parece funcional, mas elétrica, e o sono fica fora de alcance por muitas horas porque a droga sai devagar do corpo."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 2, 0, 0, 0, 1, 4, 0, 1, 3, 0, 2, 4, 2, 1]
    },
    {
      id: "med",
      range: "15–30mg",
      fx: {
        en: "Strong euphoria, surging energy and a feeling of being capable of anything. Sex drive often rises and caution falls. Hunger, thirst and fatigue vanish from awareness while the body keeps paying for them. Attention may lock onto repetitive tasks for hours.",
        pt: "Euforia forte, energia em alta e a sensação de ser capaz de tudo. O desejo sexual costuma subir e a cautela, cair. Fome, sede e cansaço somem da consciência enquanto o corpo continua pagando por eles. A atenção pode travar em tarefas repetitivas por horas."
      },
      m: [0, 0, 0, 1, 2, 4, 5, 3, 0, 0, 1, 2, 5, 0, 2, 4, 0, 3, 3, 3, 1]
    },
    {
      id: "high",
      range: "30–60mg+",
      fx: {
        en: "Overwhelming stimulation. Euphoria mixes with agitation, suspicion and compulsive behaviour such as picking, sorting or searching. After nights without sleep, people start hearing voices or believing they are being followed. Temperature, pulse and blood pressure can reach dangerous levels.",
        pt: "Estimulação avassaladora. A euforia se mistura com agitação, desconfiança e comportamento compulsivo, como cutucar a pele, organizar ou procurar coisas. Depois de noites sem dormir, a pessoa começa a ouvir vozes ou achar que está sendo seguida. Temperatura, pulso e pressão podem chegar a níveis perigosos."
      },
      m: [0, 1, 0, 1, 2, 3, 5, 2, 0, 0, 1, 3, 5, 0, 3, 5, 1, 4, 1, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Fast heartbeat, high blood pressure",
        "Raised for many hours, not just at the peak. At high doses the rhythm can become irregular."
      ],
      pt: [
        "Coração disparado e pressão alta",
        "Elevados por muitas horas, não só no pico. Em doses altas o ritmo pode ficar irregular."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "People may go a day or more without eating, and lose weight quickly with regular use."],
      pt: ["Perda de apetite", "A pessoa pode passar um dia ou mais sem comer e emagrecer rápido com uso regular."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Insomnia",
        "One night at low doses, several nights in a row with repeated use. Lack of sleep then drives the paranoia."
      ],
      pt: ["Insônia", "Uma noite em doses baixas, várias seguidas com uso repetido. A falta de sono, então, alimenta a paranoia."]
    },
    {
      l: "123",
      d: 0,
      en: ["Jaw clenching and teeth grinding", "With a dry mouth this damages teeth unusually fast."],
      pt: ["Bruxismo", "Com a boca seca, estraga os dentes muito rápido."]
    },
    {
      l: "123",
      d: 0,
      en: ["Restlessness and agitation", "From fidgeting to pacing, irritability and, at high doses, aggression."],
      pt: [
        "Inquietação e agitação",
        "De não parar quieto a andar de um lado para o outro, irritação e, em doses altas, agressividade."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Harsh comedown",
        "Days of exhaustion, long sleep, strong hunger and deep low mood. Thoughts of suicide during this phase need urgent support."
      ],
      pt: [
        "Descida pesada",
        "Dias de exaustão, sono longo, muita fome e humor muito baixo. Pensamentos suicidas nessa fase precisam de apoio urgente."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Compulsive redosing", "The pull to continue can turn one evening into a binge of several days."],
      pt: ["Redosagem compulsiva", "A vontade de continuar pode transformar uma noite em uma maratona de vários dias."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Overheating",
        "Body temperature can climb to deadly levels, above all with exertion or in the heat. Very hot skin or confusion is an emergency."
      ],
      pt: [
        "Superaquecimento",
        "A temperatura do corpo pode subir a níveis mortais, sobretudo com esforço ou calor. Pele muito quente ou confusão é emergência."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Psychosis",
        "Voices, insects under the skin or being hunted feel completely real. The person needs calm, space and medical help."
      ],
      pt: [
        "Psicose",
        "Vozes, insetos sob a pele ou perseguição parecem totalmente reais. A pessoa precisa de calma, espaço e ajuda médica."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Heart attack or stroke",
        "Chest pain, a drooping face, weakness on one side or a sudden severe headache needs an ambulance."
      ],
      pt: ["Infarto ou AVC", "Dor no peito, rosto caído, fraqueza de um lado ou dor de cabeça súbita e forte exigem ambulância."]
    },
    {
      l: "3",
      d: 0,
      en: ["Lasting brain effects", "Repeated high doses may cause lasting problems with memory, mood and attention."],
      pt: ["Efeitos duradouros no cérebro", "Doses altas repetidas podem causar problemas duradouros de memória, humor e atenção."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 15, med: 25, high: 35 },
    { t: "1h", low: 40, med: 60, high: 72 },
    { t: "2h", low: 55, med: 80, high: 90 },
    { t: "3h", low: 55, med: 82, high: 95 },
    { t: "4h", low: 50, med: 78, high: 92 },
    { t: "6h", low: 38, med: 62, high: 80 },
    { t: "8h", low: 26, med: 48, high: 66 },
    { t: "10h", low: 14, med: 32, high: 50 },
    { t: "12h", low: 6, med: 18, high: 34 },
    { t: "16h", low: 1, med: 6, high: 16 },
    { t: "20h", low: 0, med: 1, high: 6 },
    { t: "24h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (amphetamine)", pt: "Estimulante (anfetamina)" },
    mechanism: { en: "Dopamine & noradrenaline releaser", pt: "Liberador de dopamina e noradrenalina" },
    onset: { en: "15–30 min (oral); seconds (smoked)", pt: "15–30 min (oral); segundos (fumado)" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "6–12 hours", pt: "6–12 horas" },
    durationMin: 720,
    halfLife: { en: "~10–12 hours", pt: "~10–12 horas" },
    roa: { en: "Oral, insufflated, smoked, IV", pt: "Oral, insuflado, fumado, IV" },
    tolerance: { en: "Builds rapidly; strong psychological dependence", pt: "Aumenta rapidamente; forte dependência psicológica" },
    toxicity: {
      en: "High; cardiovascular, hyperthermia, neurotoxic, psychosis with chronic use",
      pt: "Alta; cardiovascular, hipertermia, neurotóxico, psicose com uso crônico"
    },
    firstUse: { en: "Synthesized 1893; widespread in WWII", pt: "Sintetizada em 1893; difundida na 2ª Guerra" },
    legal: {
      en: "Schedule II (US), limited medical use; banned in Brazil (Portaria 344/98, list F2)",
      pt: "Lista II (EUA), uso médico limitado; proibida no Brasil (Portaria 344/98, lista F2)"
    },
    dep: 5,
    toxScore: 4
  },
  reagents: [
    { r: "Marquis", en: "Orange → brown", pt: "Laranja → marrom", c: "#b5651d" },
    {
      r: "Simon's",
      en: "Blue (points to meth rather than amphetamine; MDMA also turns blue)",
      pt: "Azul (aponta para meta em vez de anfetamina; MDMA também fica azul)",
      c: "#2a4fb0"
    }
  ],
  mixing: ["stim", "vaso", "thermo", "neurotoxic", "sero_mild"],
  longTerm: {
    sev: 3,
    kind: "dental",
    en: "'Meth mouth': dry mouth, jaw clenching and sugar cravings together rot teeth down to the gumline, often within a couple of years. Also lasting damage to dopamine nerve terminals (memory and motor problems that only partly recover), cardiomyopathy and pulmonary hypertension.",
    pt: "'Boca de meta': boca seca, ranger de dentes e vontade de açúcar apodrecem os dentes até a gengiva, muitas vezes em poucos anos. Também dano duradouro aos terminais nervosos de dopamina (problemas de memória e motores que só se recuperam em parte), cardiomiopatia e hipertensão pulmonar."
  },
  lasting: { sev: 4, kind: "dopaminergic" },
  sources: [
    {
      ref: "Cruickshank & Dyer (2009) — Addiction",
      url: "https://doi.org/10.1111/j.1360-0443.2009.02564.x",
      desc: { en: "Clinical pharmacology of methamphetamine: review", pt: "Farmacologia clínica da metanfetamina: revisão" }
    },
    {
      ref: "NIDA — Methamphetamine",
      url: "https://nida.nih.gov/research-topics/methamphetamine",
      desc: { en: "National Institute on Drug Abuse overview", pt: "Visão geral do NIDA" }
    }
  ]
});
