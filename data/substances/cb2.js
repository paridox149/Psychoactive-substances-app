// 2C-B. What each field means: NOTES.md, "A substance".
substance({
  id: "cb2",
  cat: "psychedelic",
  color: "#e078d0",
  name: { en: "2C-B", pt: "2C-B" },
  aka: ["2c-b", "tusi", "tucibi", "nexus", "pink cocaine", "cocaina rosa", "bromo"],
  unit: { en: "mg", pt: "mg" },
  desc: {
    en: "4-Bromo-2,5-dimethoxyphenethylamine — known for precise dose-response, vibrant visuals, strong entactogenic quality, and relatively short duration compared to other psychedelics. Powder sold as 'tusi' or 'pink cocaine' is almost never 2C-B: drug checking finds ketamine as the main ingredient in most samples, usually with MDMA — expect a dissociative, not what is on this card.",
    pt: "4-Bromo-2,5-dimetoxifenetilamina — conhecido pela resposta precisa à dose, visuais vibrantes, forte qualidade entactogênica e duração relativamente curta. Pó vendido como 'tusi' ou 'cocaína rosa' quase nunca é 2C-B: a checagem de drogas encontra cetamina como ingrediente principal na maioria das amostras, quase sempre com MDMA — espere um dissociativo, não o que está nesta ficha."
  },
  look: {
    forms: [
      { k: "powder", c: "#f4f1ec", en: "White powder", pt: "Pó branco" },
      { k: "tablet", c: "#e6a53c", en: "Coloured tablets", pt: "Comprimidos coloridos" },
      { k: "powder", c: "#ee8fb9", en: "Pink ‘tusi’ powder", pt: "Pó rosa “tusi”" }
    ],
    en: "The pure drug is a white to off-white powder with a strongly bitter taste. It is more often sold as small pressed tablets or capsules in many colours, sometimes stamped with a logo. ‘Tusi’, also called pink cocaine, is a bright pink, often sweet-smelling powder that borrows the 2C-B name.",
    pt: "A droga pura é um pó de branco a esbranquiçado, com gosto bem amargo. É mais comum em comprimidos pequenos ou cápsulas de várias cores, às vezes com logotipo. A “tusi”, também chamada de cocaína rosa, é um pó rosa vivo, muitas vezes com cheiro doce, que pega emprestado o nome do 2C-B.",
    warn: {
      en: "Pink ‘tusi’ rarely contains any 2C-B. Lab tests mostly find ketamine with MDMA, and sometimes meth, cocaine or opioids, so its dangers are those of that mixture.",
      pt: "A “tusi” rosa raramente contém 2C-B. Testes de laboratório encontram quase sempre cetamina com MDMA e, às vezes, metanfetamina, cocaína ou opioides, então os perigos são os dessa mistura."
    }
  },
  doses: [
    {
      id: "low",
      range: "10–14mg",
      fx: {
        en: "A light, bright and sociable state. Colours look richer, skin and music feel more pleasant, and mood lifts while thinking stays clear. Patterns may shimmer slightly. Many people place it halfway between a gentle psychedelic and a mild MDMA effect.",
        pt: "Um estado leve, luminoso e sociável. As cores ficam mais ricas, a pele e a música mais agradáveis, e o humor sobe enquanto o raciocínio continua claro. Padrões podem cintilar de leve. Muita gente o coloca a meio caminho entre um psicodélico suave e um efeito leve de MDMA."
      },
      m: [3, 3, 2, 3, 3, 5, 4, 4, 2, 0, 2, 1, 3, 0, 1, 2, 1, 2, 4, 1, 3]
    },
    {
      id: "med",
      range: "16–25mg",
      fx: {
        en: "Strong, colourful visuals with morphing patterns and a sharply enhanced sense of touch. The mood is often euphoric and playful, and most people can still talk and know where they are. The body is stimulated and sometimes uncomfortable, especially during the first hour.",
        pt: "Visuais fortes e coloridos, com padrões em transformação e o tato muito realçado. O humor costuma ser eufórico e brincalhão, e a maioria ainda consegue conversar e saber onde está. O corpo fica estimulado e às vezes desconfortável, sobretudo na primeira hora."
      },
      m: [4, 5, 3, 4, 4, 4, 4, 4, 2, 1, 3, 2, 3, 0, 2, 3, 2, 4, 2, 2, 3]
    },
    {
      id: "high",
      range: "28–40mg+",
      fx: {
        en: "Visuals become overwhelming and hard to look past, with objects changing shape and size. The mood often turns from playful to anxious. The physical load rises steeply, with a pounding heart, sweating, nausea and overheating. The step up from a comfortable experience to this one is small.",
        pt: "Os visuais ficam avassaladores e difíceis de ignorar, com objetos mudando de forma e tamanho. O humor muitas vezes passa de brincalhão a ansioso. A carga física sobe de forma brusca, com coração disparado, suor, náusea e superaquecimento. A distância entre uma experiência confortável e esta é pequena."
      },
      m: [5, 5, 4, 5, 4, 2, 3, 3, 3, 2, 4, 3, 4, 0, 4, 4, 3, 5, 1, 2, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea", "Mostly during the rise. Mild at light doses; vomiting is possible at high ones."],
      pt: ["Náusea", "Principalmente na subida. Leve em doses baixas; em doses altas pode haver vômito."]
    },
    {
      l: "12",
      d: 0,
      en: [
        "Body buzzing and tingling",
        "A current-like tingling through the skin and muscles that some like and others find unpleasant."
      ],
      pt: [
        "Formigamento no corpo",
        "Um formigamento pela pele e pelos músculos, como corrente elétrica, que agrada a alguns e incomoda outros."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Jaw tension", "Slight tightness that can turn into clenching with higher doses."],
      pt: ["Tensão na mandíbula", "Leve aperto que pode virar bruxismo em doses mais altas."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Sensory overload",
        "Light, sound and touch are all turned up. In a loud or crowded place this quickly becomes too much."
      ],
      pt: ["Excesso sensorial", "Luz, som e toque ficam mais intensos. Em lugar barulhento ou cheio, isso logo passa do limite."]
    },
    {
      l: "23",
      d: 0,
      en: ["Fast heartbeat", "Pulse and blood pressure rise, noticeably at medium doses and strongly at high ones."],
      pt: ["Coração acelerado", "O pulso e a pressão sobem, de forma perceptível em doses médias e forte em doses altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Restless energy", "The body stays switched on, making it hard to sit still or sleep for several hours."],
      pt: ["Energia inquieta", "O corpo segue ligado, o que dificulta ficar sentado ou dormir por várias horas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Confusion", "Losing track of conversations or surroundings, usually mild at medium doses."],
      pt: ["Confusão", "Perder o fio de conversas ou a noção do ambiente, em geral leve em doses médias."]
    },
    {
      l: "23",
      d: 0,
      en: ["Overwhelming visuals", "Distortions can make faces, stairs or traffic hard to read, which makes moving around unsafe."],
      pt: [
        "Visuais avassaladores",
        "As distorções podem tornar rostos, escadas ou trânsito difíceis de interpretar, o que torna andar por aí inseguro."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Overheating",
        "Heavy sweating with rising body temperature. Hot skin, confusion or collapse needs emergency help and active cooling."
      ],
      pt: [
        "Superaquecimento",
        "Suor intenso com aumento da temperatura do corpo. Pele quente, confusão ou colapso exigem socorro e resfriamento ativo."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Anxiety or overwhelm", "Too much input at once can tip into fear. A quiet, dim place and calm company help."],
      pt: [
        "Ansiedade ou sobrecarga",
        "Estímulo demais ao mesmo tempo pode virar medo. Um lugar quieto e com pouca luz e companhia calma ajudam."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 8, med: 12, high: 15 },
    { t: "1h", low: 35, med: 55, high: 70 },
    { t: "1.5h", low: 55, med: 80, high: 92 },
    { t: "2h", low: 58, med: 85, high: 98 },
    { t: "2.5h", low: 52, med: 80, high: 92 },
    { t: "3h", low: 42, med: 68, high: 80 },
    { t: "4h", low: 22, med: 40, high: 55 },
    { t: "5h", low: 8, med: 16, high: 28 },
    { t: "6h", low: 2, med: 5, high: 10 },
    { t: "7h", low: 0, med: 0, high: 2 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Phenethylamine psychedelic", pt: "Psicodélico fenetilamínico" },
    mechanism: { en: "5-HT2A agonist", pt: "Agonista 5-HT2A" },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "1.5–2 hours", pt: "1,5–2 horas" },
    duration: { en: "4–7 hours", pt: "4–7 horas" },
    durationMin: 420,
    halfLife: { en: "~1.3 hours", pt: "~1,3 horas" },
    roa: { en: "Oral, insufflated", pt: "Oral, insuflado" },
    tolerance: { en: "Rapid", pt: "Rápida" },
    toxicity: { en: "High safety margin at common doses", pt: "Alta margem em doses comuns" },
    firstUse: { en: "Synthesized 1974 (Shulgin)", pt: "Sintetizado em 1974 (Shulgin)" },
    legal: { en: "Controlled in most countries", pt: "Controlado na maioria dos países" },
    dep: 2,
    toxScore: 1
  },
  reagents: [
    { r: "Marquis", en: "Yellow → green", pt: "Amarelo → verde", c: "#8a9a2a" },
    { r: "Mecke", en: "Yellow/green", pt: "Amarelo/verde", c: "#7a8a2a" },
    {
      r: "Mandelin",
      en: "Green → grey (inconsistent between sources — do not rely on it alone)",
      pt: "Verde → cinza (inconsistente entre fontes — não confie só nisso)",
      c: "#5a6a4a"
    }
  ],
  mixing: ["psych", "sero_mild"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No characteristic organ damage or neurotoxicity is documented, but 2C-B has not been studied over the long term in humans. Absence of reports here reflects limited research rather than established safety.",
    pt: "Nenhum dano a órgãos ou neurotoxicidade característicos é documentado, mas o 2C-B não foi estudado a longo prazo em humanos. A ausência de relatos aqui reflete pesquisa limitada, não segurança estabelecida."
  },
  lasting: { sev: 2, kind: "hppd" },
  sources: [
    {
      ref: "Papaseit et al. (2018) — Frontiers in Pharmacology",
      url: "https://doi.org/10.3389/fphar.2018.00206",
      desc: {
        en: "Observational study of 2C-B’s acute effects in 16 experienced users",
        pt: "Estudo observacional dos efeitos agudos do 2C-B em 16 usuários experientes"
      }
    },
    {
      ref: "Shulgin & Shulgin (1991) — PiHKAL",
      url: "https://erowid.org/library/books_online/pihkal/pihkal.shtml",
      desc: {
        en: "Original synthesis and self-experimentation notes on 2C-B",
        pt: "Notas originais de síntese e autoexperimentação com 2C-B"
      }
    }
  ]
});
