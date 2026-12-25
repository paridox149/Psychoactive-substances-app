// Nitrous Oxide / Óxido Nitroso. What each field means: NOTES.md, "A substance".
substance({
  id: "nitrous",
  cat: "dissociative",
  color: "#88d8f0",
  name: { en: "Nitrous Oxide", pt: "Óxido Nitroso" },
  aka: ["nitrous oxide", "laughing gas", "nos", "whippets", "whippits", "balloons", "oxido nitroso", "gás hilariante"],
  unit: { en: "balloons / whippits", pt: "balões / cartuchos" },
  desc: {
    en: "Nitrous oxide — an anaesthetic gas and NMDA antagonist producing brief, giggly dissociation with analgesic properties. One of the most widely used recreational drugs globally, particularly at festivals.",
    pt: "Óxido nitroso — gás anestésico e antagonista NMDA que produz dissociação breve e risonha com propriedades analgésicas. Uma das drogas recreativas mais usadas globalmente, especialmente em festivais."
  },
  look: {
    forms: [
      { k: "whippet", c: "#c9d2da", en: "Small cartridges", pt: "Cartuchos pequenos" },
      { k: "tank", c: "#6fa8c9", en: "Large cylinder", pt: "Cilindro grande" },
      { k: "balloon", c: "#e58a8a", en: "Balloon", pt: "Balão" }
    ],
    en: "An invisible gas with a faint sweet smell and taste. What people see is the container: small steel cartridges made for whipped cream, larger branded cylinders holding half a kilo or more, and the balloons it is released into.",
    pt: "Um gás invisível, com leve cheiro e gosto doce. O que se vê é o recipiente: pequenos cartuchos de aço para chantilly, cilindros maiores de marca com meio quilo ou mais e os balões em que é liberado.",
    warn: {
      en: "Medical gas is mixed with oxygen; cartridges and cylinders are not. Large cylinders make it easy to inhale far more, and they are linked to many of the nerve injuries seen today.",
      pt: "O gás hospitalar vem misturado com oxigênio; cartuchos e cilindros, não. Cilindros grandes facilitam inalar muito mais e estão ligados a muitas das lesões nervosas vistas hoje."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–2 balloons",
      fx: {
        en: "A quick wave of light-headedness, tingling and laughter. Sounds throb or echo, voices seem far away and the body feels numb and floaty. Normal awareness returns within a minute or two.",
        pt: "Uma onda rápida de cabeça leve, formigamento e riso. Os sons pulsam ou ecoam, as vozes parecem distantes e o corpo fica dormente e flutuante. A consciência normal volta em um ou dois minutos."
      },
      m: [1, 1, 2, 2, 1, 4, 4, 2, 1, 1, 2, 0, 1, 1, 1, 1, 0, 1, 4, 0, 1]
    },
    {
      id: "med",
      range: "3–6 balloons",
      fx: {
        en: "Stronger detachment with pulsing sound, looping thoughts and patterns behind closed eyes. For a few seconds people may lose track of where they are, or feel they have understood something enormous and then forget it. Balance goes and standing is unsafe.",
        pt: "Desligamento mais forte, com som pulsante, pensamentos em loop e padrões de olhos fechados. Por alguns segundos a pessoa pode perder a noção de onde está ou sentir que entendeu algo enorme e depois esquecer. O equilíbrio some e ficar em pé é inseguro."
      },
      m: [2, 3, 3, 3, 2, 2, 4, 2, 2, 2, 3, 1, 1, 2, 2, 1, 1, 2, 2, 1, 1]
    },
    {
      id: "high",
      range: "Continuous / tank",
      fx: {
        en: "Close to anaesthesia. The person drops things, stops responding and may turn pale or blue from lack of oxygen. Breathing it continuously, or in a closed space, bag or mask, can kill within minutes and without a struggle. Long sessions also start to damage the nerves.",
        pt: "Perto de uma anestesia. A pessoa deixa cair objetos, para de responder e pode ficar pálida ou azulada por falta de oxigênio. Respirar sem parar, ou em espaço fechado, saco ou máscara, pode matar em minutos e sem nenhum sinal de sufoco. Sessões longas também começam a danificar os nervos."
      },
      m: [3, 4, 4, 4, 3, 1, 3, 2, 2, 3, 4, 2, 1, 3, 3, 2, 2, 3, 0, 1, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dizziness", "Immediate and short. Sitting down avoids most injuries."],
      pt: ["Tontura", "Imediata e curta. Sentar evita a maioria dos ferimentos."]
    },
    {
      l: "12",
      d: 0,
      en: ["Tingling", "Pins and needles in the hands, feet and lips that should stop within minutes."],
      pt: ["Formigamento", "Formigamento em mãos, pés e lábios que deve parar em minutos."]
    },
    {
      l: "123",
      d: 0,
      en: ["Disorientation", "A few seconds of confusion at first, longer and deeper with repeated use."],
      pt: ["Desorientação", "Alguns segundos de confusão no início, mais longa e profunda com uso repetido."]
    },
    {
      l: "12",
      d: 0,
      en: ["Headache", "A dull headache afterwards, mostly after several in a row."],
      pt: ["Dor de cabeça", "Dor de cabeça leve depois, sobretudo após vários seguidos."]
    },
    {
      l: "23",
      d: 0,
      en: ["Loss of balance", "Legs give way without warning, so people fall while still holding the balloon."],
      pt: ["Perda de equilíbrio", "As pernas falham sem aviso, então a pessoa cai ainda segurando o balão."]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea", "More likely with many in a short time or with alcohol."],
      pt: ["Náusea", "Mais provável com muitos em pouco tempo ou com álcool."]
    },
    {
      l: "23",
      d: 0,
      en: ["Ringing in the ears", "A loud, pulsing ‘wah-wah’ sound during the peak."],
      pt: ["Zumbido nos ouvidos", "Um som alto e pulsante durante o pico."]
    },
    {
      l: "3",
      d: 0,
      en: ["Cold burns", "Gas straight from the metal is cold enough to freeze lips, throat and hands."],
      pt: ["Queimadura por frio", "O gás direto do metal é frio o bastante para congelar lábios, garganta e mãos."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Nerve damage from blocked vitamin B12",
        "Numb feet, tingling that stays, weakness or an unsteady walk mean the nerves are being harmed. Stop using it and see a doctor straight away, because delay can make the damage permanent."
      ],
      pt: [
        "Dano nos nervos por bloqueio da vitamina B12",
        "Pés dormentes, formigamento que não passa, fraqueza ou andar instável indicam nervos sendo lesados. Pare de usar e procure um médico imediatamente, porque a demora pode tornar o dano permanente."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Suffocation",
        "Nitrous pushes oxygen out of the lungs. With a bag or mask over the face it is often fatal. If someone passes out, take the bag or mask away, get them to fresh air and call an ambulance."
      ],
      pt: [
        "Sufocamento",
        "O óxido nitroso tira o oxigênio dos pulmões. Com saco ou máscara no rosto, muitas vezes é fatal. Se alguém apagar, tire o saco ou a máscara, leve a pessoa para o ar livre e chame a ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Unconsciousness",
        "The person stops responding and may choke or stop breathing. Fresh air, recovery position, ambulance."
      ],
      pt: [
        "Inconsciência",
        "A pessoa para de responder e pode engasgar ou parar de respirar. Ar fresco, posição de recuperação, ambulância."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "15s", low: 25, med: 42, high: 60 },
    { t: "30s", low: 60, med: 80, high: 95 },
    { t: "1m", low: 65, med: 85, high: 98 },
    { t: "2m", low: 50, med: 70, high: 88 },
    { t: "3m", low: 30, med: 50, high: 70 },
    { t: "4m", low: 14, med: 28, high: 48 },
    { t: "5m", low: 5, med: 12, high: 28 },
    { t: "7m", low: 0, med: 4, high: 12 },
    { t: "10m", low: 0, med: 0, high: 2 },
    { t: "15m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Dissociative anaesthetic gas", pt: "Gás anestésico dissociativo" },
    mechanism: {
      en: "NMDA antagonist; releases the body's own opioids and noradrenaline (not a direct opioid)",
      pt: "Antagonista NMDA; libera opioides e noradrenalina do próprio corpo (não é um opioide direto)"
    },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "30–60 sec", pt: "30–60 seg" },
    duration: { en: "1–5 min per balloon", pt: "1–5 min por balão" },
    durationMin: 5,
    halfLife: { en: "~5 min", pt: "~5 min" },
    roa: { en: "Inhaled", pt: "Inalado" },
    tolerance: { en: "No significant tolerance", pt: "Sem tolerância significativa" },
    toxicity: {
      en: "Low acutely; B12 deficiency and neuropathy with heavy use; asphyxiation risk from bags",
      pt: "Baixa agudamente; deficiência de B12 e neuropatia com uso intenso; risco de asfixia"
    },
    firstUse: { en: "Discovered 1772; anaesthetic since 1844", pt: "Descoberto em 1772; anestésico desde 1844" },
    legal: {
      en: "Legal in most countries; restricted recreationally in UK/EU",
      pt: "Legal na maioria dos países; restrito recreativamente no Reino Unido/UE"
    },
    dep: 2,
    toxScore: 2
  },
  mixing: ["diss", "hypoxia", "b12"],
  longTerm: {
    sev: 3,
    kind: "neuro",
    en: "Nitrous oxide inactivates vitamin B12, and without it the spinal cord loses its myelin insulation — subacute combined degeneration. It starts as numbness and tingling in the hands and feet and can progress to an unsteady gait, weakness and permanent nerve damage. Heavy users have needed walking aids. B12 supplements reduce but do not remove the risk.",
    pt: "O óxido nitroso inativa a vitamina B12, e sem ela a medula espinhal perde a mielina — degeneração combinada subaguda. Começa com dormência e formigamento em mãos e pés e pode evoluir para marcha instável, fraqueza e dano nervoso permanente. Usuários pesados chegaram a precisar de andador. Suplementos de B12 reduzem, mas não eliminam o risco."
  },
  lasting: { sev: 2, kind: "b12" },
  sources: [
    {
      ref: "Emmanouil & Quock (2007) — Anesthesia Progress",
      url: "https://pubmed.ncbi.nlm.nih.gov/17352529/",
      desc: {
        en: "Advances in understanding the actions of nitrous oxide",
        pt: "Avanços na compreensão dos efeitos do óxido nitroso"
      }
    },
    {
      ref: "Garakani et al. (2016) — American Journal on Addictions",
      url: "https://doi.org/10.1111/ajad.12372",
      desc: {
        en: "Systematic review of nitrous oxide abuse: spinal cord and nerve damage, low vitamin B12, psychosis and deaths",
        pt: "Revisão sistemática do abuso de óxido nitroso: lesão da medula e dos nervos, vitamina B12 baixa, psicose e mortes"
      }
    }
  ]
});
