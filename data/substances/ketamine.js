// Ketamine / Cetamina. What each field means: NOTES.md, "A substance".
substance({
  id: "ketamine",
  cat: "dissociative",
  color: "#60c8d8",
  name: { en: "Ketamine", pt: "Cetamina" },
  aka: ["k", "special k", "ket", "ketamina", "vitamin k", "kitkat", "cat"],
  unit: { en: "mg oral / insufflated", pt: "mg oral / insuflado" },
  desc: {
    en: "A dissociative anaesthetic and NMDA receptor antagonist increasingly used in therapy-resistant depression. At sub-anaesthetic doses it produces unique floating dissociation with analgesic and antidepressant properties.",
    pt: "Anestésico dissociativo e antagonista do receptor NMDA cada vez mais usado na depressão resistente ao tratamento. Em doses subanestésicas produz dissociação única com propriedades analgésicas e antidepressivas."
  },
  look: {
    forms: [
      { k: "crystal", c: "#f1f4f6", en: "Glassy shards", pt: "Lascas vítreas" },
      { k: "powder", c: "#f5f5f3", en: "White powder", pt: "Pó branco" },
      { k: "vial", c: "#e3f1f6", en: "Medical vial", pt: "Frasco hospitalar" }
    ],
    en: "Street ketamine is a white to off-white powder or glassy, needle-like shards that look like crushed glass. Medical and veterinary ketamine is a clear, colourless liquid in small sealed vials. It has no strong smell, tastes bitter and slightly numbs the mouth or nose.",
    pt: "A cetamina de rua é um pó de branco a esbranquiçado ou lascas vítreas em forma de agulha, que parecem vidro moído. A cetamina hospitalar e veterinária é um líquido transparente e incolor em pequenos frascos lacrados. Não tem cheiro forte, é amarga e adormece um pouco a boca ou o nariz.",
    warn: {
      en: "It looks the same as cocaine, MDMA and several newer dissociatives that are stronger or last far longer. Powder sold as ketamine has been found to contain other drugs, including opioids.",
      pt: "Tem a mesma aparência da cocaína, do MDMA e de vários dissociativos novos, mais fortes ou muito mais duradouros. Já se encontraram outras drogas, inclusive opioides, em pó vendido como cetamina."
    }
  },
  doses: [
    {
      id: "low",
      range: "50–100mg",
      fx: {
        en: "A light, floating, slightly drunk feeling. The body goes soft and numb at the edges, pain fades and music seems deep and spacious. Thinking is dreamy, but most people can still talk and move, though steps feel springy and uneven.",
        pt: "Uma sensação leve, flutuante e um pouco embriagada. O corpo fica mole e um pouco dormente, a dor diminui e a música parece profunda e ampla. O raciocínio fica sonhador, mas a maioria ainda consegue falar e andar, embora os passos pareçam elásticos e irregulares."
      },
      m: [1, 2, 2, 3, 2, 4, 3, 2, 2, 1, 3, 1, 0, 2, 1, 2, 1, 2, 4, 1, 2]
    },
    {
      id: "med",
      range: "100–250mg",
      fx: {
        en: "The body feels distant, as if watched from outside or made of rubber. Time slows or jumps, rooms seem huge or far away, and sentences are hard to finish. Closed eyes bring drifting, abstract scenes. Near the upper end movement becomes impossible, and people can look asleep while they are aware.",
        pt: "O corpo parece distante, como se fosse visto de fora ou feito de borracha. O tempo desacelera ou salta, os ambientes parecem enormes ou longe, e é difícil terminar frases. Os olhos fechados trazem cenas abstratas à deriva. Perto do limite superior, mover-se fica impossível, e a pessoa pode parecer dormir enquanto está consciente."
      },
      m: [2, 4, 4, 3, 2, 2, 3, 2, 3, 3, 5, 2, 0, 3, 2, 3, 2, 4, 1, 2, 2]
    },
    {
      id: "high",
      range: "250mg+ (K-hole)",
      fx: {
        en: "The ‘K-hole’. Contact with the body and the room is lost completely, and people describe travelling through vast spaces, dying, or ceasing to exist. It may feel peaceful or terrifying. From outside the person looks unconscious: they cannot respond, move or protect their airway, and need someone sober beside them throughout.",
        pt: "O “K-hole”. O contato com o corpo e o ambiente se perde por completo, e as pessoas descrevem viajar por espaços imensos, morrer ou deixar de existir. Pode parecer pacífico ou aterrorizante. Por fora a pessoa parece inconsciente: não responde, não se move, não protege as vias aéreas e precisa de alguém sóbrio ao lado o tempo todo."
      },
      m: [3, 5, 5, 3, 2, 1, 2, 1, 4, 5, 5, 3, 0, 4, 3, 3, 3, 5, 0, 2, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Dizziness and unsteady walking",
        "The room sways and legs feel rubbery. Falls are common because pain and balance are both dulled."
      ],
      pt: [
        "Tontura e andar instável",
        "O ambiente balança e as pernas parecem de borracha. Quedas são comuns porque a dor e o equilíbrio ficam reduzidos."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Slurred speech", "Words come out slowly or jumbled, even when the person thinks they are speaking normally."],
      pt: ["Fala arrastada", "As palavras saem lentas ou embaralhadas, mesmo quando a pessoa acha que está falando normalmente."]
    },
    {
      l: "123",
      d: 0,
      en: ["Disorientation", "Slight at light doses, severe at high ones, and it can take an hour or more to clear fully."],
      pt: ["Desorientação", "Leve em doses baixas, severa nas altas, e pode levar uma hora ou mais para passar por completo."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "More likely with movement, food or alcohol in the stomach."],
      pt: ["Náusea e vômito", "Mais prováveis com movimento, comida ou álcool no estômago."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Raised heart rate and blood pressure",
        "Unlike most anaesthetics, ketamine speeds up the heart. The rise is stronger with more, and stronger still with stimulants."
      ],
      pt: [
        "Frequência cardíaca e pressão elevadas",
        "Ao contrário da maioria dos anestésicos, a cetamina acelera o coração. O aumento é maior em doses mais altas e maior ainda com estimulantes."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Memory gaps", "The brain stops storing events properly, so stretches of time may be missing."],
      pt: ["Lapsos de memória", "O cérebro deixa de registrar os acontecimentos direito, então trechos de tempo podem sumir."]
    },
    {
      l: "23",
      d: 0,
      en: ["Inability to move", "At the upper end of medium doses and beyond, the body stops obeying for minutes at a time."],
      pt: ["Incapacidade de se mover", "No limite superior das doses médias e acima, o corpo deixa de obedecer por minutos."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Drowning and accidents",
        "Several ketamine deaths have happened in baths, pools and the sea. Not feeling pain or danger also hides injuries and burns. No one should be in or near water under its effects."
      ],
      pt: [
        "Afogamento e acidentes",
        "Várias mortes com cetamina aconteceram em banheiras, piscinas e no mar. Não sentir dor nem perigo também esconde ferimentos e queimaduras. Ninguém deve ficar na água ou perto dela sob o efeito."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Vomiting while unresponsive",
        "A person who cannot move can choke on vomit. Lay them on their side and never leave them alone. Slow breathing, blue lips or not waking needs an ambulance."
      ],
      pt: [
        "Vômito em quem não reage",
        "Quem não consegue se mover pode engasgar com o vômito. Deite a pessoa de lado e nunca a deixe sozinha. Respiração lenta, lábios azulados ou não acordar exigem ambulância."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Bladder damage with frequent use",
        "Burning, constant urges or blood in the urine are early signs. Stopping early is what gives the bladder a chance to recover."
      ],
      pt: [
        "Dano na bexiga com uso frequente",
        "Ardência, vontade constante ou sangue na urina são sinais iniciais. Parar cedo é o que dá à bexiga chance de se recuperar."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 8, med: 12, high: 20 },
    { t: "30m", low: 25, med: 38, high: 55 },
    { t: "45m", low: 42, med: 62, high: 78 },
    { t: "1h", low: 50, med: 75, high: 88 },
    { t: "1.5h", low: 45, med: 70, high: 85 },
    { t: "2h", low: 32, med: 55, high: 72 },
    { t: "3h", low: 14, med: 32, high: 50 },
    { t: "4h", low: 4, med: 14, high: 28 },
    { t: "5h", low: 0, med: 4, high: 12 },
    { t: "6h", low: 0, med: 0, high: 4 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Dissociative anaesthetic", pt: "Anestésico dissociativo" },
    mechanism: { en: "NMDA receptor antagonist", pt: "Antagonista do receptor NMDA" },
    onset: { en: "15–30 min (oral); 1–5 min (insufflated)", pt: "15–30 min (oral); 1–5 min (insuflado)" },
    peak: { en: "1–2 hours (oral)", pt: "1–2 horas (oral)" },
    duration: { en: "1–3 hours", pt: "1–3 horas" },
    durationMin: 180,
    halfLife: { en: "~2.5–3 hours", pt: "~2,5–3 horas" },
    roa: { en: "Oral, insufflated, IM, IV", pt: "Oral, insuflado, IM, IV" },
    tolerance: {
      en: "Builds with regular use; neurotoxic at high chronic doses",
      pt: "Aumenta com uso regular; neurotóxico em doses crônicas altas"
    },
    toxicity: {
      en: "High safety margin acutely; bladder toxicity with chronic use",
      pt: "Alta margem aguda; toxicidade na bexiga com uso crônico"
    },
    firstUse: { en: "Synthesised 1962; medical use 1970", pt: "Sintetizada em 1962; uso médico em 1970" },
    legal: { en: "Schedule III (US); controlled in most countries", pt: "Lista III (EUA); controlada na maioria dos países" },
    dep: 2,
    toxScore: 2
  },
  reagents: [
    { r: "Marquis", en: "No reaction (faint)", pt: "Sem reação (fraca)", c: "#cba84a" },
    { r: "Mandelin", en: "Orange/yellow", pt: "Laranja/amarelo", c: "#cc9a2a" }
  ],
  mixing: ["diss", "resp_mild", "nausea"],
  longTerm: {
    sev: 3,
    kind: "organ",
    en: "Ketamine-induced ulcerative cystitis: the bladder wall ulcerates and scars, shrinking its capacity from around 500mL to as little as 20mL. Constant urgency, pain and blood in the urine follow; severe cases end in bladder removal. It appears after months to a couple of years of frequent use and is often irreversible. Also biliary duct dilation causing 'K-cramps'.",
    pt: "Cistite ulcerativa induzida por cetamina: a parede da bexiga ulcera e cicatriza, reduzindo a capacidade de cerca de 500mL para até 20mL. Seguem urgência constante, dor e sangue na urina; casos graves terminam em remoção da bexiga. Surge após meses a poucos anos de uso frequente e muitas vezes é irreversível. Também dilatação das vias biliares, causando as 'cólicas do K'."
  },
  lasting: { sev: 2, kind: "dissoc" },
  sources: [
    {
      ref: "Zanos et al. (2018) — Pharmacological Reviews",
      url: "https://doi.org/10.1124/pr.117.015198",
      desc: {
        en: "Review of ketamine pharmacology: medical uses, side effects and recreational use",
        pt: "Revisão da farmacologia da cetamina: usos médicos, efeitos adversos e uso recreativo"
      }
    },
    {
      ref: "Morgan & Curran (2012) — Addiction",
      url: "https://doi.org/10.1111/j.1360-0443.2011.03576.x",
      desc: {
        en: "Review of ketamine harms: ulcerative cystitis, memory impairment and addiction",
        pt: "Revisão dos danos da cetamina: cistite ulcerativa, prejuízo de memória e dependência"
      }
    },
    {
      ref: "Abdallah et al. (2016) — Depression and Anxiety",
      url: "https://doi.org/10.1002/da.22501",
      desc: {
        en: "Ketamine's mechanism of rapid antidepressant action",
        pt: "Mecanismo de ação antidepressiva rápida da cetamina"
      }
    }
  ]
});
