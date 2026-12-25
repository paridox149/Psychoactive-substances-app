// San Pedro / Peyote (Cactus) / San Pedro / Peyote (Cacto). What each field means: NOTES.md, "A substance".
substance({
  id: "sanpedro",
  cat: "psychedelic",
  color: "#7bc88a",
  name: { en: "San Pedro / Peyote (Cactus)", pt: "San Pedro / Peyote (Cacto)" },
  aka: ["san pedro", "peyote", "echinopsis", "huachuma", "wachuma", "cactus"],
  unit: { en: "g dried cactus", pt: "g de cacto seco" },
  desc: {
    en: "Mescaline-containing cacti — San Pedro (Echinopsis pachanoi) and Peyote (Lophophora williamsii). The whole-plant experience: a long, gradual, earthy psychedelic with strong colour enhancement and preserved lucidity, but a heavier nausea and body load than pure mescaline because of the other cactus alkaloids. Used ceremonially for thousands of years.",
    pt: "Cactos contendo mescalina — San Pedro (Echinopsis pachanoi) e Peyote (Lophophora williamsii). A experiência da planta inteira: um psicodélico longo, gradual e terroso com forte realce de cor e lucidez preservada, mas náusea e carga corporal mais pesadas que a mescalina pura, por causa dos outros alcaloides. Usado em cerimônias há milhares de anos."
  },
  look: {
    forms: [
      { k: "cactus", c: "#5f9a63", en: "San Pedro column", pt: "Coluna de San Pedro" },
      { k: "peyote", c: "#8fae8a", en: "Peyote button", pt: "Botão de peiote" },
      { k: "powder", c: "#8f9a5e", en: "Dried powder", pt: "Pó seco" },
      { k: "brew", c: "#6b6a35", en: "Bitter tea", pt: "Chá amargo" }
    ],
    en: "San Pedro is a tall, ribbed, blue-green column cactus with short spines. Peyote is a small, round, spineless grey-green button with tufts of white wool that grows almost level with the ground. Dried, both become leathery brown-green pieces or a coarse green to tan powder. As a tea it is a thick, slimy, very bitter greenish-brown liquid.",
    pt: "O San Pedro é um cacto alto em forma de coluna, verde-azulado, com gomos e espinhos curtos. O peiote é um botão pequeno e redondo, verde-acinzentado, sem espinhos, com tufos de lã branca, que cresce quase no nível do chão. Secos, os dois viram pedaços coriáceos marrom-esverdeados ou um pó grosso, de verde a bege. Como chá, é um líquido grosso, viscoso, marrom-esverdeado e muito amargo.",
    warn: {
      en: "Many column cacti look alike and some contain little or no mescaline. Strength varies several-fold from plant to plant, so neither size nor colour says how strong one is.",
      pt: "Muitos cactos colunares são parecidos e alguns têm pouca ou nenhuma mescalina. A potência de uma planta pode ser várias vezes maior que a de outra, então nem o tamanho nem a cor dizem o quanto ela é forte."
    }
  },
  doses: [
    {
      id: "low",
      range: "San Pedro ~15–25g dried / Peyote ~10–20g",
      fx: {
        en: "Mood brightens, colours look cleaner and the body hums slightly. Attention turns to nature, music and other people, and thinking stays clear enough for ordinary conversation. The start is slow and usually queasy, so the first hour or two are often the least pleasant part.",
        pt: "O humor melhora, as cores parecem mais limpas e o corpo vibra de leve. A atenção se volta para a natureza, a música e as outras pessoas, e o raciocínio segue claro o bastante para uma conversa normal. O começo é lento e geralmente enjoado, então a primeira ou as duas primeiras horas costumam ser a parte menos agradável."
      },
      m: [2, 1, 1, 2, 2, 5, 3, 2, 2, 0, 2, 1, 2, 1, 2, 2, 2, 2, 4, 1, 2]
    },
    {
      id: "med",
      range: "San Pedro ~25–50g / Peyote ~20–35g",
      fx: {
        en: "Colour and pattern become rich and deep, with geometry on textured surfaces and behind closed eyes. Emotions feel warm and close to the surface, and many people turn inward to think about relationships and their own life. A grounded, slightly stimulated clarity runs through it. Real nausea, often with vomiting, is common before things settle.",
        pt: "Cores e padrões ficam ricos e profundos, com geometria em superfícies com textura e de olhos fechados. As emoções ficam quentes e à flor da pele, e muita gente se volta para dentro para pensar em relações e na própria vida. Uma clareza firme, levemente estimulada, atravessa tudo. Náusea de verdade, muitas vezes com vômito, é comum antes de as coisas se acomodarem."
      },
      m: [4, 3, 2, 4, 3, 5, 4, 3, 3, 1, 4, 1, 3, 1, 3, 3, 3, 4, 3, 2, 3]
    },
    {
      id: "high",
      range: "San Pedro ~50g+ / Peyote ~35g+",
      fx: {
        en: "Long visionary states with strong geometry, scenes behind closed eyes and deep emotional or spiritual content, held on a plateau of many hours. The body feels heavy and restless at once and time is badly distorted. Keeping track of water, temperature and basic needs becomes hard without a sober person nearby.",
        pt: "Estados visionários longos, com geometria forte, cenas de olhos fechados e conteúdo emocional ou espiritual profundo, sustentados por um platô de muitas horas. O corpo fica pesado e inquieto ao mesmo tempo e a noção de tempo se distorce muito. Cuidar de água, temperatura e necessidades básicas fica difícil sem uma pessoa sóbria por perto."
      },
      m: [5, 4, 3, 5, 4, 3, 3, 3, 4, 2, 5, 2, 3, 1, 4, 4, 4, 5, 1, 3, 3]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Nausea and vomiting",
        "The most predictable effect. The bitter, slimy plant material and the cactus's other alkaloids upset the stomach, mostly in the first two hours: queasiness at light doses, repeated vomiting at high ones."
      ],
      pt: [
        "Náusea e vômito",
        "O efeito mais previsível. O material amargo e viscoso e os outros alcaloides do cacto irritam o estômago, principalmente nas duas primeiras horas: enjoo em doses baixas, vômitos repetidos em doses altas."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Stomach cramps",
        "Cramping, sometimes with diarrhoea, comes along with the nausea and usually eases once the main effects are established."
      ],
      pt: [
        "Cólicas estomacais",
        "Cólicas, às vezes com diarreia, acompanham a náusea e costumam aliviar quando os efeitos principais se estabelecem."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Wide pupils, light sensitivity", "Pupils stay large for most of the day and bright light becomes uncomfortable."],
      pt: ["Pupilas dilatadas e sensibilidade à luz", "As pupilas ficam grandes por quase todo o dia e a luz forte incomoda."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Restlessness and body load",
        "A tense, heavy feeling of not being able to get comfortable, often with tremor. Stronger than with pure mescaline, possibly because of the extra alkaloids."
      ],
      pt: [
        "Inquietação e carga corporal",
        "Uma sensação tensa e pesada de não achar posição, muitas vezes com tremor. Mais forte que na mescalina pura, talvez por causa dos alcaloides extras."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Raised heart rate and blood pressure",
        "Noticeable at medium doses and marked at high ones. A real concern with heart disease, high blood pressure or stimulants."
      ],
      pt: [
        "Frequência cardíaca e pressão elevadas",
        "Perceptível em doses médias e acentuada em doses altas. Preocupa de verdade em caso de doença cardíaca, pressão alta ou uso de estimulantes."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Dehydration",
        "Repeated vomiting and sweating drain water and salts. Dizziness on standing, very dark urine or not being able to keep fluids down needs medical care."
      ],
      pt: [
        "Desidratação",
        "Vômitos repetidos e suor tiram água e sais do corpo. Tontura ao levantar, urina muito escura ou não conseguir segurar líquidos exige atendimento médico."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Anxiety or overwhelm",
        "A long plateau leaves no quick way out, and fear can build when the mood turns. Calm company and a quiet place help it pass."
      ],
      pt: [
        "Ansiedade ou sobrecarga",
        "O platô longo não oferece saída rápida, e o medo pode crescer quando o clima vira. Companhia calma e lugar tranquilo ajudam a passar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Fatigue afterwards", "After 10 to 18 hours, exhaustion and poor sleep are normal, sometimes into the following day."],
      pt: ["Cansaço depois", "Depois de 10 a 18 horas, exaustão e sono ruim são normais, às vezes até o dia seguinte."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1h", low: 15, med: 22, high: 30 },
    { t: "2h", low: 38, med: 52, high: 64 },
    { t: "3h", low: 55, med: 72, high: 84 },
    { t: "4h", low: 58, med: 78, high: 90 },
    { t: "5h", low: 54, med: 74, high: 88 },
    { t: "6h", low: 46, med: 66, high: 80 },
    { t: "8h", low: 32, med: 50, high: 66 },
    { t: "10h", low: 18, med: 34, high: 50 },
    { t: "12h", low: 8, med: 20, high: 34 },
    { t: "14h", low: 2, med: 10, high: 20 },
    { t: "16h", low: 0, med: 3, high: 10 },
    { t: "18h", low: 0, med: 0, high: 3 },
    { t: "20h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Psychedelic phenethylamine cactus (mescaline)", pt: "Cacto psicodélico fenetilamínico (mescalina)" },
    mechanism: {
      en: "5-HT2A receptor agonist (mescaline + minor alkaloids)",
      pt: "Agonista do receptor 5-HT2A (mescalina + alcaloides menores)"
    },
    onset: { en: "45 min – 2 hours (slow, with nausea)", pt: "45 min – 2 horas (lento, com náusea)" },
    peak: { en: "3–5 hours", pt: "3–5 horas" },
    duration: { en: "10–14 hours (up to 18h)", pt: "10–14 horas (até 18h)" },
    durationMin: 840,
    halfLife: { en: "~3.5 hours (mescaline)", pt: "~3,5 horas (mescalina)" },
    roa: { en: "Oral (tea, chewed, or dried powder)", pt: "Oral (chá, mastigado ou pó seco)" },
    tolerance: {
      en: "Rapid; cross-tolerant with LSD, psilocybin and mescaline",
      pt: "Rápida; tolerância cruzada com LSD, psilocibina e mescalina"
    },
    toxicity: {
      en: "Very high physiological safety margin; main risk is intense nausea/vomiting and dehydration",
      pt: "Margem fisiológica de segurança muito alta; risco principal é náusea/vômito intensos e desidratação"
    },
    firstUse: { en: "Ceremonial use >5,000 years", pt: "Uso cerimonial há >5.000 anos" },
    legal: {
      en: "Mescaline controlled; live cacti often legal to grow (grey area)",
      pt: "Mescalina controlada; cactos vivos frequentemente legais para cultivo (área cinzenta)"
    },
    dep: 0,
    toxScore: 1
  },
  reagents: [{ r: "Marquis", en: "Orange (mescaline)", pt: "Laranja (mescalina)", c: "#cc6a1f" }],
  mixing: ["psych", "sero_mild", "nausea", "vaso_mild"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "Same as mescaline: no organ damage or characteristic physical injury documented, including in populations with centuries of ritual use. The cactus adds nausea and vomiting acutely but nothing cumulative.",
    pt: "Igual à mescalina: nenhum dano a órgãos ou lesão física característica documentado, inclusive em populações com séculos de uso ritual. O cacto acrescenta náusea e vômito agudos, mas nada cumulativo."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Carod-Artal & Vázquez-Cabrera (2006) — Revista de Neurología",
      url: "https://pubmed.ncbi.nlm.nih.gov/16625512/",
      desc: {
        en: "Archaeology and ethnography of San Pedro cactus rituals in northern Peru",
        pt: "Arqueologia e etnografia dos rituais com o cacto San Pedro no norte do Peru"
      }
    },
    {
      ref: "Cassels & Sáez-Briones (2018) — ACS Chem. Neuroscience",
      url: "https://doi.org/10.1021/acschemneuro.8b00215",
      desc: { en: "Mescaline pharmacology review", pt: "Revisão da farmacologia da mescalina" }
    }
  ]
});
