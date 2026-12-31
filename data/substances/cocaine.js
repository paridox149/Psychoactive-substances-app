// Cocaine / Cocaína. What each field means: NOTES.md, "A substance".
substance({
  id: "cocaine",
  cat: "stimulant",
  color: "#38c6dc",
  name: { en: "Cocaine", pt: "Cocaína" },
  aka: ["coke", "coca", "cocaina", "cocaína", "blow", "snow", "pó", "farinha", "nose candy"],
  unit: { en: "mg insufflated", pt: "mg insuflado" },
  desc: {
    en: "A short-acting stimulant and local anaesthetic that blocks dopamine reuptake. Produces brief, intense euphoria and confidence, driving a strong cycle of redosing.",
    pt: "Estimulante de ação curta e anestésico local que bloqueia a recaptação de dopamina. Produz euforia e confiança breves e intensas, o que leva a um forte ciclo de redosagem."
  },
  look: {
    forms: [
      { k: "powder", c: "#fafaf7", en: "White powder", pt: "Pó branco" },
      { k: "rock", c: "#f4f1ea", en: "Pressed lumps", pt: "Pedaços prensados" }
    ],
    en: "A fine white to off-white powder, sometimes flaky or pressed into chalky lumps. It is usually sold in small folded papers, plastic wraps or tiny bags.",
    pt: "Um pó fino, de branco a esbranquiçado, às vezes em escamas ou prensado em pedaços que parecem giz. Costuma ser vendido em papelotes, trouxinhas de plástico ou pinos.",
    warn: {
      en: "Numbness in the mouth proves nothing, because common cutting agents such as lidocaine numb too. Shine and flakes are not signs of purity. Cuts include levamisole, which can wipe out white blood cells, and fentanyl has been found in some supplies.",
      pt: "Adormecer a boca não prova nada, porque misturas comuns como a lidocaína também adormecem. Brilho e escamas não são sinal de pureza. Entre as misturas está o levamisol, que pode destruir os glóbulos brancos, e já se encontrou fentanil em alguns lotes."
    }
  },
  doses: [
    {
      id: "low",
      range: "20–30mg",
      fx: {
        en: "A quick lift in energy, confidence and talkativeness, with mild euphoria and numbness where it touched. It feels clear-headed, which hides how much judgement has changed. The effect fades in well under an hour and leaves a wish for more.",
        pt: "Uma subida rápida de energia, confiança e vontade de falar, com euforia leve e dormência onde tocou. Parece lucidez, o que esconde o quanto o julgamento mudou. O efeito some em bem menos de uma hora e deixa vontade de mais."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 2, 0, 0, 0, 1, 4, 0, 1, 3, 0, 2, 4, 2, 1]
    },
    {
      id: "med",
      range: "30–60mg",
      fx: {
        en: "Strong confidence, euphoria, fast speech and a sense of being at one’s best. Appetite and tiredness disappear. The good part lasts only 30 to 40 minutes, then turns into restlessness, irritability and craving, which is what drives repeated use through a night.",
        pt: "Muita confiança, euforia, fala rápida e a sensação de estar no auge. Apetite e cansaço somem. A parte boa dura só de 30 a 40 minutos, depois vira inquietação, irritação e fissura, e é isso que puxa o uso repetido ao longo da noite."
      },
      m: [0, 0, 0, 1, 1, 4, 4, 3, 0, 0, 0, 2, 5, 0, 2, 4, 0, 3, 3, 3, 1]
    },
    {
      id: "high",
      range: "60–100mg+",
      fx: {
        en: "An intense but short high that tips into overstimulation. The heart pounds, thoughts turn suspicious, and people may become aggressive, panicky or unable to sit still. Heart attacks, strokes and seizures happen here, including in young and healthy people. A flat, depressed crash follows.",
        pt: "Um efeito intenso, mas curto, que vira superestimulação. O coração dispara, os pensamentos ficam desconfiados, e a pessoa pode ficar agressiva, em pânico ou sem conseguir parar quieta. Infartos, AVCs e convulsões acontecem aqui, inclusive em pessoas jovens e saudáveis. Depois vem uma queda apagada e deprimida."
      },
      m: [0, 0, 0, 1, 1, 3, 4, 2, 0, 0, 1, 3, 5, 0, 3, 5, 1, 3, 1, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Fast heartbeat, high blood pressure",
        "Both jump within minutes, because the vessels narrow while the heart is pushed to work harder."
      ],
      pt: [
        "Coração disparado e pressão alta",
        "Os dois sobem em minutos, porque os vasos se estreitam enquanto o coração é forçado a trabalhar mais."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Numb nose, gums and throat", "Cocaine is a local anaesthetic. Numbness can hide injuries inside the nose."],
      pt: [
        "Nariz, gengiva e garganta dormentes",
        "A cocaína é um anestésico local. A dormência pode esconder ferimentos dentro do nariz."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "Hunger vanishes for hours, often together with sleep."],
      pt: ["Perda de apetite", "A fome some por horas, muitas vezes junto com o sono."]
    },
    {
      l: "23",
      d: 0,
      en: ["Jaw clenching", "The jaw works and grinds without control."],
      pt: ["Bruxismo", "A mandíbula se mexe e range sem controle."]
    },
    {
      l: "23",
      d: 0,
      en: ["Anxiety as it fades", "Edginess and suspicion set in as the high drops. At high doses this grows into paranoia."],
      pt: ["Ansiedade quando passa", "Tensão e desconfiança surgem quando o efeito cai. Em doses altas isso vira paranoia."]
    },
    {
      l: "23",
      d: 0,
      en: ["Compulsive redosing", "Each round is weaker and shorter, while the strain on the heart keeps adding up."],
      pt: ["Redosagem compulsiva", "Cada rodada é mais fraca e mais curta, enquanto a sobrecarga no coração vai somando."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Nosebleeds and nasal damage",
        "Narrowed vessels starve the lining of the nose, causing crusts, bleeding and eventually holes."
      ],
      pt: [
        "Sangramento e dano no nariz",
        "Os vasos estreitados deixam a mucosa do nariz sem sangue, causando crostas, sangramento e, com o tempo, perfurações."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Crash", "Exhaustion, irritability and low mood for hours to days."],
      pt: ["Rebordosa", "Exaustão, irritação e humor baixo por horas ou dias."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Heart attack, irregular rhythm or stroke",
        "Possible at any dose and most likely in the first hour. Chest pain, collapse, weakness on one side or trouble speaking needs an ambulance."
      ],
      pt: [
        "Infarto, arritmia ou AVC",
        "Possível em qualquer dose e mais provável na primeira hora. Dor no peito, colapso, fraqueza de um lado ou dificuldade para falar exigem ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Seizures",
        "They can come within 90 minutes of use, also in people who never had one. Most follow injecting or smoking crack; with epilepsy, even snorting is enough. A seizure needs an ambulance."
      ],
      pt: [
        "Convulsões",
        "Podem vir em até 90 minutos depois do uso, também em quem nunca teve uma. A maioria vem depois de injetar ou de fumar crack; em quem tem epilepsia, até cheirar basta. Convulsão exige ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overheating",
        "High body temperature with agitation or confusion is a frequent feature of cocaine deaths. Call an ambulance and cool the person down."
      ],
      pt: [
        "Superaquecimento",
        "Temperatura alta com agitação ou confusão é comum nas mortes por cocaína. Chame a ambulância e resfrie a pessoa."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Alcohol makes it more toxic",
        "The liver turns the pair into cocaethylene, which lasts longer and is harder on the heart than cocaine alone. The combination can kill."
      ],
      pt: [
        "O álcool a torna mais tóxica",
        "O fígado transforma os dois em cocaetileno, que dura mais e agride mais o coração do que a cocaína sozinha. A combinação pode matar."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "2m", low: 25, med: 38, high: 48 },
    { t: "5m", low: 45, med: 60, high: 72 },
    { t: "10m", low: 62, med: 78, high: 88 },
    { t: "20m", low: 70, med: 90, high: 100 },
    { t: "30m", low: 60, med: 80, high: 92 },
    { t: "40m", low: 42, med: 62, high: 76 },
    { t: "50m", low: 26, med: 44, high: 56 },
    { t: "60m", low: 14, med: 28, high: 38 },
    { t: "75m", low: 4, med: 12, high: 18 },
    { t: "90m", low: 0, med: 4, high: 7 },
    { t: "120m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (local anaesthetic)", pt: "Estimulante (anestésico local)" },
    mechanism: { en: "Dopamine / NE / serotonin reuptake inhibitor", pt: "Inibidor de recaptação de dopamina / NA / serotonina" },
    onset: { en: "1–5 min (insufflated)", pt: "1–5 min (insuflado)" },
    peak: { en: "15–30 min", pt: "15–30 min" },
    duration: { en: "20–60 min", pt: "20–60 min" },
    durationMin: 60,
    halfLife: { en: "~1 hour", pt: "~1 hora" },
    roa: { en: "Insufflated, oral, IV", pt: "Insuflado, oral, IV" },
    tolerance: { en: "Acute tolerance within a session; redosing common", pt: "Tolerância aguda na sessão; redosagem comum" },
    toxicity: {
      en: "High; arrhythmia, MI, stroke; lethal with alcohol (cocaethylene)",
      pt: "Alta; arritmia, infarto, AVC; letal com álcool (cocaetileno)"
    },
    firstUse: { en: "Isolated 1860; medical use 1880s", pt: "Isolada em 1860; uso médico nos anos 1880" },
    legal: {
      en: "Schedule II (US), limited medical use; banned in Brazil (Portaria 344/98, list F1)",
      pt: "Lista II (EUA), uso médico limitado; proibida no Brasil (Portaria 344/98, lista F1)"
    },
    dep: 4,
    toxScore: 4
  },
  reagents: [
    { r: "Scott", en: "Blue (cobalt)", pt: "Azul (cobalto)", c: "#2350c0" },
    { r: "Marquis", en: "No reaction", pt: "Sem reação", c: "#caa14a" }
  ],
  mixing: ["stim", "vaso", "qt", "sero_mild", "short_redose"],
  longTerm: {
    sev: 3,
    kind: "tissue",
    en: "Chronic snorting destroys the midline of the face: the nasal septum perforates first, then the hard palate — a hole in the roof of the mouth that makes food and liquid come back out through the nose. It does not heal on its own and needs surgical reconstruction. Also cardiomyopathy, accelerated atherosclerosis, and skin necrosis or collapsed white-cell counts from levamisole cutting agent.",
    pt: "Cheirar cronicamente destrói a linha média da face: primeiro o septo nasal perfura, depois o palato duro — um buraco no céu da boca que faz comida e líquido voltarem pelo nariz. Não cicatriza sozinho e exige reconstrução cirúrgica. Também cardiomiopatia, aterosclerose acelerada e necrose de pele ou queda de leucócitos pelo levamisol usado como adulterante."
  },
  lasting: { sev: 2, kind: "stimpsych" },
  sources: [
    {
      ref: "NIDA — Cocaine",
      url: "https://nida.nih.gov/research-topics/cocaine",
      desc: { en: "National Institute on Drug Abuse overview", pt: "Visão geral do NIDA" }
    },
    {
      ref: "Schwartz et al. (2010) — Circulation",
      url: "https://doi.org/10.1161/CIRCULATIONAHA.110.940569",
      desc: { en: "Cardiovascular effects of cocaine", pt: "Efeitos cardiovasculares da cocaína" }
    },
    {
      ref: "Pascual-Leone et al. (1990) — Neurology",
      url: "https://doi.org/10.1212/wnl.40.3_part_1.404",
      desc: {
        en: "Seizures after cocaine in 474 hospital patients",
        pt: "Convulsões depois de cocaína em 474 pacientes de hospital"
      }
    }
  ]
});
