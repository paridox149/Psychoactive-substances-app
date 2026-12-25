// DXM (Dextromethorphan) / DXM (Dextrometorfano). What each field means: NOTES.md, "A substance".
substance({
  id: "dxm",
  cat: "dissociative",
  color: "#6fa8b0",
  name: { en: "DXM (Dextromethorphan)", pt: "DXM (Dextrometorfano)" },
  aka: ["dex", "robo", "robotrip", "dextromethorphan", "dextrometorfano", "tussin", "cough syrup", "xarope"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "The cough suppressant in many over-the-counter cold medicines. At several times the medicinal dose it becomes a dissociative similar to ketamine/PCP, producing 'plateaus' of increasing intoxication. Often misused by teens ('robotripping'); combination products containing acetaminophen make high doses dangerous.",
    pt: "O supressor de tosse de muitos remédios de gripe de venda livre. Em várias vezes a dose medicinal torna-se um dissociativo semelhante a cetamina/PCP, produzindo 'platôs' de intoxicação crescente. Muito mal usado por jovens ('robotripping'); produtos combinados com paracetamol tornam doses altas perigosas."
  },
  look: {
    forms: [
      { k: "syrup", c: "#b03a48", en: "Cough syrup", pt: "Xarope para tosse" },
      { k: "softgel", c: "#c8452f", en: "Liquid gel capsules", pt: "Cápsulas gelatinosas" },
      { k: "tablet", c: "#c43b3b", en: "Coated tablets", pt: "Comprimidos revestidos" },
      { k: "powder", c: "#f3f2ee", en: "White powder", pt: "Pó branco" }
    ],
    en: "Most often a medicine: red, orange or clear cough syrup, liquid-filled soft capsules, or small coated tablets. The pure drug is a white, bitter, crystalline powder that is sometimes sold loose or in capsules.",
    pt: "Quase sempre é um remédio: xarope para tosse vermelho, laranja ou transparente, cápsulas gelatinosas com líquido ou pequenos comprimidos revestidos. A droga pura é um pó branco, cristalino e amargo, às vezes vendido solto ou em cápsulas.",
    warn: {
      en: "The list of ingredients matters more than the look. Many cold remedies combine DXM with paracetamol (acetaminophen), antihistamines or decongestants, and in large amounts those cause liver failure, seizures and heart problems.",
      pt: "A lista de ingredientes importa mais que a aparência. Muitos remédios para gripe combinam DXM com paracetamol, anti-histamínicos ou descongestionantes, e em grande quantidade eles causam insuficiência hepática, convulsões e problemas cardíacos."
    }
  },
  doses: [
    {
      id: "low",
      range: "100–200mg (1st plateau)",
      fx: {
        en: "A mild buzz, a little like alcohol: some energy, warmth, looser mood and music that sounds fuller. Balance is slightly off and the body feels light or bouncy. Thinking is mostly intact, although reactions are slower.",
        pt: "Um efeito leve, um pouco parecido com álcool: alguma energia, calor, humor mais solto e música mais cheia. O equilíbrio fica um pouco alterado e o corpo parece leve ou saltitante. O raciocínio fica quase intacto, embora as reações sejam mais lentas."
      },
      m: [1, 1, 1, 3, 3, 3, 3, 3, 2, 1, 1, 1, 2, 2, 2, 1, 2, 2, 3, 2, 1]
    },
    {
      id: "med",
      range: "200–400mg (2nd–3rd plateau)",
      fx: {
        en: "The mind comes loose from the body. Movement turns stiff and robotic, thoughts become dream-like, and time and distance are hard to judge. Music and emotions can feel profound while conversation and coordination fall apart. Many people feel sick or itchy through much of it.",
        pt: "A mente se solta do corpo. Os movimentos ficam rígidos e robóticos, os pensamentos parecem sonho, e é difícil avaliar tempo e distância. Música e emoções podem parecer profundas enquanto a conversa e a coordenação se desfazem. Muita gente passa boa parte do tempo com enjoo ou coceira."
      },
      m: [2, 3, 3, 4, 3, 2, 3, 3, 3, 3, 3, 2, 1, 3, 3, 2, 3, 4, 1, 3, 1]
    },
    {
      id: "high",
      range: "400–600mg+ (4th plateau)",
      fx: {
        en: "Full dissociation similar to ketamine or PCP, with out-of-body states and almost no awareness of the surroundings. People cannot walk safely, recognise danger or explain what they took. Agitation, panic and vomiting are common, and it lasts for many hours.",
        pt: "Dissociação completa, parecida com cetamina ou PCP, com estados fora do corpo e quase nenhuma noção do ambiente. A pessoa não consegue andar com segurança, reconhecer perigo ou explicar o que tomou. Agitação, pânico e vômito são comuns, e dura muitas horas."
      },
      m: [3, 4, 4, 4, 4, 0, 3, 2, 4, 5, 4, 2, 1, 4, 4, 3, 3, 5, 0, 3, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Poor coordination",
        "Slight unsteadiness at first, then a stiff, robotic walk, and at high doses no reliable control over movement."
      ],
      pt: [
        "Coordenação ruim",
        "Leve instabilidade no início, depois um andar rígido e robótico e, em doses altas, nenhum controle confiável dos movimentos."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Common at every level and worse with syrups, which contain sugar alcohols and other irritants."],
      pt: ["Náusea e vômito", "Comuns em todos os níveis e piores com xaropes, que contêm adoçantes e outros irritantes."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Itching",
        "DXM can release histamine, causing itchy or flushed skin. Swelling of the face or trouble breathing would be an allergic emergency."
      ],
      pt: [
        "Coceira",
        "O DXM pode liberar histamina, causando coceira ou vermelhidão. Inchaço no rosto ou dificuldade para respirar seria uma emergência alérgica."
      ]
    },
    {
      l: "12",
      d: 0,
      en: ["Restlessness", "A jittery, unsettled feeling, mostly as the effects build."],
      pt: ["Inquietação", "Uma sensação agitada e desconfortável, sobretudo enquanto os efeitos sobem."]
    },
    {
      l: "23",
      d: 0,
      en: ["Confusion", "Trouble understanding speech, place or time. At high doses the person may not know who they are."],
      pt: ["Confusão", "Dificuldade de entender a fala, o lugar ou a hora. Em doses altas a pessoa pode não saber quem é."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Fast heartbeat, raised blood pressure",
        "Both climb with dose and more so when decongestants or stimulants are involved."
      ],
      pt: [
        "Coração acelerado e pressão alta",
        "Os dois sobem com a dose, e mais ainda quando há descongestionantes ou estimulantes."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Distress and panic", "Being cut off from reality for hours can be frightening, and agitation may follow."],
      pt: ["Angústia e pânico", "Ficar desligado da realidade por horas pode assustar, e a agitação pode vir em seguida."]
    },
    {
      l: "3",
      d: 1,
      en: ["Vomiting while unresponsive", "A dissociated person may choke. Keep them on their side and do not leave them alone."],
      pt: ["Vômito em quem não reage", "Uma pessoa dissociada pode engasgar. Mantenha-a de lado e não a deixe sozinha."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Serotonin syndrome",
        "DXM raises serotonin. With antidepressants, MAOIs (including ayahuasca), MDMA or tramadol it can cause fever, shaking, stiff muscles and confusion. That is an emergency: call an ambulance."
      ],
      pt: [
        "Síndrome serotoninérgica",
        "O DXM aumenta a serotonina. Com antidepressivos, IMAOs (inclusive ayahuasca), MDMA ou tramadol pode causar febre, tremores, rigidez e confusão. É uma emergência: chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Liver damage from combined remedies",
        "Paracetamol poisoning often shows no clear symptoms on the first day, but treatment works best within about 8 hours. If more than the label dose was taken, get care at once, even when feeling well."
      ],
      pt: [
        "Dano ao fígado por remédios combinados",
        "A intoxicação por paracetamol muitas vezes não dá sintomas claros no primeiro dia, mas o tratamento funciona melhor nas primeiras 8 horas. Se passou da dose da bula, procure atendimento na hora, mesmo se sentindo bem."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Unpredictable strength",
        "A minority of people lack the liver enzyme that clears DXM. For them an ordinary amount hits much harder and lasts far longer."
      ],
      pt: [
        "Força imprevisível",
        "Uma minoria das pessoas não tem a enzima do fígado que elimina o DXM. Nelas, uma quantidade comum bate muito mais forte e dura bem mais."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 12, med: 18, high: 25 },
    { t: "1h", low: 35, med: 48, high: 60 },
    { t: "2h", low: 52, med: 72, high: 85 },
    { t: "3h", low: 54, med: 74, high: 88 },
    { t: "4h", low: 46, med: 66, high: 80 },
    { t: "6h", low: 28, med: 46, high: 62 },
    { t: "8h", low: 12, med: 28, high: 44 },
    { t: "10h", low: 4, med: 15, high: 28 },
    { t: "12h", low: 0, med: 6, high: 15 },
    { t: "14h", low: 0, med: 0, high: 5 },
    { t: "16h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Dissociative (NMDA antagonist)", pt: "Dissociativo (antagonista NMDA)" },
    mechanism: {
      en: "NMDA receptor antagonist; serotonergic at high doses",
      pt: "Antagonista do receptor NMDA; serotoninérgico em doses altas"
    },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "4–8 hours", pt: "4–8 horas" },
    durationMin: 480,
    halfLife: { en: "~3–4 hours (varies by metaboliser)", pt: "~3–4 horas (varia por metabolizador)" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Builds quickly; psychological dependence possible", pt: "Aumenta rápido; dependência psicológica possível" },
    toxicity: {
      en: "Moderate alone; serotonin syndrome with SSRIs/MAOIs; combo syrups risk acetaminophen liver damage; high-plateau dissociation impairs safety",
      pt: "Moderada sozinho; síndrome serotoninérgica com ISRS/IMAO; xaropes combinados arriscam dano hepático por paracetamol; dissociação de platô alto compromete a segurança"
    },
    firstUse: { en: "Approved 1958", pt: "Aprovado em 1958" },
    legal: { en: "OTC (age-restricted in some areas)", pt: "Venda livre (idade restrita em algumas regiões)" },
    dep: 2,
    toxScore: 2
  },
  reagents: [
    { r: "Marquis", en: "Grey → black", pt: "Cinza → preto", c: "#2a2a2e" },
    { r: "Mecke", en: "Yellow", pt: "Amarelo", c: "#c9b53a" }
  ],
  mixing: ["diss", "sero_strong", "nausea"],
  longTerm: {
    sev: 1,
    kind: "neuro",
    en: "DXM itself has not been shown to cause the brain lesions seen in animal studies, but heavy repeated use is associated with lasting cognitive fog and psychosis. The concrete hazard is the syrup: combination products contain paracetamol, antihistamines or pseudoephedrine at doses that cause liver failure when taken recreationally.",
    pt: "O DXM em si não demonstrou causar as lesões cerebrais vistas em estudos com animais, mas o uso pesado repetido associa-se a névoa cognitiva duradoura e psicose. O perigo concreto é o xarope: produtos combinados contêm paracetamol, anti-histamínicos ou pseudoefedrina em doses que causam insuficiência hepática no uso recreativo."
  },
  lasting: { sev: 2, kind: "dissoc" },
  sources: [
    {
      ref: "StatPearls — Dextromethorphan Toxicity",
      url: "https://www.ncbi.nlm.nih.gov/books/NBK538502/",
      desc: { en: "Dextromethorphan pharmacology and toxicity", pt: "Farmacologia e toxicidade do dextrometorfano" }
    },
    {
      ref: "Martinak et al. (2017) — Psychopharmacology Bulletin",
      url: "https://pubmed.ncbi.nlm.nih.gov/28936010/",
      desc: {
        en: "Case report of DXM use disorder with DXM-induced psychosis",
        pt: "Relato de caso de transtorno por uso de DXM com psicose induzida pela substância"
      }
    }
  ]
});
