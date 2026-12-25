// Lança-perfume (Ethyl Chloride) / Lança-perfume (Cloroetano). What each field means: NOTES.md, "A substance".
substance({
  id: "lanca",
  cat: "inhalant",
  color: "#e58ab0",
  name: { en: "Lança-perfume (Ethyl Chloride)", pt: "Lança-perfume (Cloroetano)" },
  aka: ["lança", "lança-perfume", "lanca perfume", "loló", "cheirinho", "ethyl chloride", "cloreto de etila"],
  unit: { en: "inhalations", pt: "inalações" },
  desc: {
    en: "A volatile inhalant based on ethyl chloride, traditionally used at Brazilian Carnaval. Produces a few seconds of giddy, drunk-like euphoria — with a real risk of sudden fatal heart rhythm disturbance.",
    pt: "Inalante volátil à base de cloroetano, tradicionalmente usado no Carnaval brasileiro. Produz alguns segundos de euforia tonta e parecida com embriaguez — com risco real de arritmia cardíaca fatal súbita."
  },
  look: {
    forms: [
      { k: "spray", c: "#d98fb0", en: "Pressurised tube", pt: "Tubo pressurizado" },
      { k: "vial", c: "#eaf4f7", en: "Clear cold liquid", pt: "Líquido frio e transparente" }
    ],
    en: "A clear, colourless, very cold liquid that evaporates in seconds, kept under pressure in small metal or glass spray tubes. It has a sweet, ether-like and often perfumed smell. Homemade ‘loló’ is a different mixture of clear solvents, usually in small plastic bottles or on soaked cloth.",
    pt: "Um líquido transparente, incolor e muito frio que evapora em segundos, guardado sob pressão em pequenos tubos de metal ou vidro. Tem cheiro doce, parecido com éter e muitas vezes perfumado. O “loló” caseiro é outra mistura de solventes transparentes, em geral em frascos plásticos pequenos ou panos molhados.",
    warn: {
      en: "Street versions contain whatever solvent was available. Seized samples in Brazil have held chloroform, dichloromethane, trichloroethylene and toluene, each with its own toxicity, and some mixtures catch fire easily.",
      pt: "As versões de rua contêm o solvente que havia à mão. Amostras apreendidas no Brasil tinham clorofórmio, diclorometano, tricloroetileno e tolueno, cada um com sua toxicidade, e algumas misturas pegam fogo com facilidade."
    }
  },
  doses: [
    {
      id: "low",
      range: "a sniff",
      fx: {
        en: "A sudden, giddy light-headedness, like being drunk for less than a minute. Sounds ring or echo, faces tingle and people laugh or sway. It ends as fast as it came, often leaving a headache.",
        pt: "Uma tontura repentina e alegre, como ficar bêbado por menos de um minuto. Os sons zumbem ou ecoam, o rosto formiga e a pessoa ri ou balança. Acaba tão rápido quanto chegou, muitas vezes deixando dor de cabeça."
      },
      m: [0, 0, 0, 1, 1, 3, 3, 3, 0, 1, 1, 1, 2, 2, 2, 2, 0, 2, 3, 1, 0]
    },
    {
      id: "med",
      range: "repeated inhalation",
      fx: {
        en: "A stronger drunken rush with slurred speech, ringing in the ears and legs that give way. Thinking blurs and the person may stagger or fall. Because each rush is so short, people repeat it many times and lose track of how much they have inhaled.",
        pt: "Uma onda mais forte de embriaguez, com fala arrastada, zumbido nos ouvidos e pernas que falham. O raciocínio borra e a pessoa pode cambalear ou cair. Como cada onda é muito curta, ela repete muitas vezes e perde a conta de quanto inalou."
      },
      m: [0, 0, 0, 1, 1, 2, 3, 3, 0, 2, 1, 1, 2, 3, 3, 3, 0, 3, 2, 1, 0]
    },
    {
      id: "high",
      range: "heavy inhalation",
      fx: {
        en: "Close to anaesthesia: confusion, loss of body control and blackout. The heart becomes oversensitive to adrenaline, so a fright, a sprint or an argument can trigger a fatal rhythm with no warning. This has killed people the first time they tried it.",
        pt: "Perto de uma anestesia: confusão, perda do controle do corpo e apagão. O coração fica sensível demais à adrenalina, então um susto, uma corrida ou uma briga pode disparar uma arritmia fatal sem aviso. Isso já matou gente na primeira vez."
      },
      m: [0, 1, 1, 1, 1, 1, 2, 2, 0, 3, 2, 2, 1, 4, 4, 4, 1, 4, 0, 2, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dizziness", "The room spins within seconds. Sitting down prevents most falls."],
      pt: ["Tontura", "O ambiente gira em segundos. Sentar evita a maioria das quedas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of coordination", "From swaying to being unable to stand."],
      pt: ["Perda de coordenação", "De balançar a não conseguir ficar em pé."]
    },
    {
      l: "123",
      d: 0,
      en: ["Headache", "Common afterwards, sometimes for hours."],
      pt: ["Dor de cabeça", "Comum depois, às vezes por horas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Fast heartbeat", "The pulse rises while the oxygen supply falls."],
      pt: ["Coração acelerado", "O pulso sobe enquanto a oferta de oxigênio cai."]
    },
    {
      l: "23",
      d: 0,
      en: ["Slurred speech", "Speech becomes slow and unclear, as with heavy drinking."],
      pt: ["Fala arrastada", "A fala fica lenta e confusa, como em uma bebedeira."]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea", "Vomiting is especially risky if the person is about to pass out."],
      pt: ["Náusea", "Vomitar é especialmente arriscado se a pessoa está prestes a desmaiar."]
    },
    {
      l: "23",
      d: 0,
      en: ["Disorientation", "Not knowing where one is, with ringing ears and tunnel vision."],
      pt: ["Desorientação", "Não saber onde está, com zumbido e visão em túnel."]
    },
    {
      l: "3",
      d: 0,
      en: ["Cold burns", "The liquid is cold enough to freeze lips, mouth and airway. Swelling can appear later."],
      pt: [
        "Queimadura por frio",
        "O líquido é frio o bastante para congelar lábios, boca e vias aéreas. O inchaço pode aparecer depois."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Sudden cardiac death",
        "The heart can stop during or just after use, at any dose. Do not chase or startle the person. If they collapse and are not breathing normally, call an ambulance and start CPR."
      ],
      pt: [
        "Morte cardíaca súbita",
        "O coração pode parar durante ou logo após o uso, em qualquer dose. Não persiga nem assuste a pessoa. Se ela cair e não respirar normalmente, chame a ambulância e comece a RCP (massagem cardíaca)."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Suffocation",
        "The vapour displaces oxygen. Closed rooms, bags and soaked cloths over the face make it far worse. Move the person to fresh air, and call an ambulance if they do not recover at once."
      ],
      pt: [
        "Sufocamento",
        "O vapor toma o lugar do oxigênio. Ambientes fechados, sacos e panos sobre o rosto pioram muito. Leve a pessoa para o ar livre e chame a ambulância se ela não se recuperar na hora."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Unconsciousness", "The person can choke on vomit or stop breathing. Fresh air, recovery position, ambulance."],
      pt: [
        "Inconsciência",
        "A pessoa pode engasgar com vômito ou parar de respirar. Ar fresco, posição de recuperação, ambulância."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "15s", low: 40, med: 60, high: 80 },
    { t: "30s", low: 70, med: 88, high: 98 },
    { t: "1m", low: 65, med: 85, high: 95 },
    { t: "90s", low: 35, med: 58, high: 78 },
    { t: "2m", low: 15, med: 35, high: 58 },
    { t: "3m", low: 4, med: 15, high: 32 },
    { t: "4m", low: 0, med: 5, high: 15 },
    { t: "5m", low: 0, med: 1, high: 6 },
    { t: "6m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Inhalant (volatile depressant)", pt: "Inalante (depressor volátil)" },
    mechanism: { en: "CNS depressant; general-anaesthetic-like", pt: "Depressor do SNC; tipo anestésico geral" },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "<1 min", pt: "<1 min" },
    duration: { en: "Seconds–2 min", pt: "Segundos–2 min" },
    durationMin: 2,
    halfLife: { en: "Very short", pt: "Muito curta" },
    roa: { en: "Inhaled", pt: "Inalado" },
    tolerance: { en: "Mild; brief offset encourages repeated use", pt: "Leve; efeito breve incentiva uso repetido" },
    toxicity: {
      en: "High acute risk; cardiac arrhythmia ('sudden sniffing death'), asphyxiation, hypoxia",
      pt: "Alto risco agudo; arritmia cardíaca ('morte súbita por inalação'), asfixia, hipóxia"
    },
    firstUse: { en: "Popular at Brazilian Carnaval (early 1900s)", pt: "Popular no Carnaval brasileiro (início do séc. XX)" },
    legal: { en: "Banned in Brazil; possession & sale illegal", pt: "Proibido no Brasil; posse e venda ilegais" },
    dep: 2,
    toxScore: 4
  },
  mixing: ["gaba", "cardiosens", "resp", "hypoxia"],
  longTerm: {
    sev: 3,
    kind: "neuro",
    en: "Solvent inhalants as a class strip myelin from the brain and degenerate the cerebellum, causing tremor, unsteady walking and slurred speech; this is best established for toluene. For ethyl chloride specifically the evidence is case reports of ataxia and cognitive impairment that often improve over weeks to months after stopping, though not always fully. It is also directly toxic to the liver. Separately, and regardless of how long you have used it, it sensitises the heart so a surge of adrenaline can trigger fatal arrhythmia at any time.",
    pt: "Inalantes solventes como classe removem mielina do cérebro e degeneram o cerebelo, causando tremor, marcha instável e fala arrastada; isso é mais bem estabelecido para o tolueno. Para o cloroetano especificamente, a evidência são relatos de caso de ataxia e comprometimento cognitivo que costumam melhorar ao longo de semanas a meses após parar, embora nem sempre por completo. Também é tóxico direto ao fígado. À parte, e independentemente de há quanto tempo você usa, sensibiliza o coração, de modo que uma descarga de adrenalina pode desencadear arritmia fatal a qualquer momento."
  },
  lasting: { sev: 2, kind: "solvent" },
  sources: [
    {
      ref: "NIDA — Inhalants",
      url: "https://nida.nih.gov/research-topics/inhalants",
      desc: { en: "National Institute on Drug Abuse overview of inhalants", pt: "Visão geral do NIDA sobre inalantes" }
    },
    {
      ref: "Williams & Storck (2007) — Pediatrics (AAP)",
      url: "https://doi.org/10.1542/peds.2007-0470",
      desc: {
        en: "Clinical report on inhalant abuse and its dangers",
        pt: "Relatório clínico sobre abuso de inalantes e seus perigos"
      }
    }
  ]
});
