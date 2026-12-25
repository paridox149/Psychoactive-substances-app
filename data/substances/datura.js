// Datura (Jimsonweed) / Datura (Trombeteira / Zabumba). What each field means: NOTES.md, "A substance".
substance({
  id: "datura",
  cat: "deliriant",
  color: "#8a9a6a",
  name: { en: "Datura (Jimsonweed)", pt: "Datura (Trombeteira / Zabumba)" },
  aka: [
    "jimsonweed",
    "jimson weed",
    "thornapple",
    "thorn apple",
    "devil's trumpet",
    "devils trumpet",
    "moonflower",
    "datura stramonium",
    "trombeteira",
    "figueira do inferno",
    "figueira-do-inferno",
    "zabumba",
    "stramonium",
    "angel's trumpet",
    "toloache",
    "saia branca"
  ],
  unit: { en: "seeds / plant (highly variable)", pt: "sementes / planta (muito variável)" },
  desc: {
    en: "A powerful and genuinely dangerous anticholinergic deliriant — Datura stramonium and relatives (“jimsonweed,” “thornapple,” “trombeteira”). Unlike a psychedelic, it produces true delirium: hallucinations completely indistinguishable from reality (talking to absent people, invisible objects), with no awareness of being intoxicated and no insight. Effects and dangerous confusion can last several days. Its tropane alkaloids (scopolamine, atropine, hyoscyamine) vary enormously between plants and even parts of one plant, so a ‘normal’ amount and a lethal amount can be almost the same — poisonings, hospitalisations and deaths are well documented. Widely regarded even among experienced psychonauts as one of the least enjoyable and most hazardous substances there is.",
    pt: "Um delirante anticolinérgico potente e genuinamente perigoso — Datura stramonium e parentes (“figueira-do-inferno,” “trombeteira,” “zabumba”). Ao contrário de um psicodélico, produz delírio verdadeiro: alucinações completamente indistinguíveis da realidade (falar com pessoas ausentes, objetos invisíveis), sem consciência de estar intoxicado e sem insight. Os efeitos e a confusão perigosa podem durar vários dias. Seus alcaloides tropânicos (escopolamina, atropina, hiosciamina) variam enormemente entre plantas e até partes da mesma planta, então uma dose ‘normal’ e uma letal podem ser quase iguais — intoxicações, hospitalizações e mortes são bem documentadas. Amplamente considerada, mesmo entre psiconautas experientes, uma das substâncias menos agradáveis e mais perigosas que existem."
  },
  look: {
    forms: [
      { k: "flower", c: "#f3eef6", en: "Trumpet flower", pt: "Flor em trombeta" },
      { k: "pod", c: "#7f9a55", en: "Spiny seed pod", pt: "Fruto com espinhos" },
      { k: "seeds", c: "#5b4630", en: "Kidney-shaped seeds", pt: "Sementes em forma de rim" },
      { k: "leaf", c: "#5f7d48", en: "Leaves", pt: "Folhas" }
    ],
    en: "A bushy, leafy weed up to about 1.5 m tall with large trumpet-shaped flowers, white to purple, and leaves that smell foul when crushed. The fruit is an egg-shaped pod covered in spines that splits open to release flat, kidney-shaped, brown to black seeds. The related angel’s trumpet, a small tree called trombeteira or saia-branca in Brazil, has hanging flowers and smooth pods.",
    pt: "Uma erva ramificada e folhosa de até cerca de 1,5 m, com grandes flores em forma de trombeta, de brancas a roxas, e folhas de cheiro ruim quando amassadas. O fruto é uma cápsula em forma de ovo, coberta de espinhos, que se abre e solta sementes achatadas, em forma de rim, de marrons a pretas. A parente trombeteira ou saia-branca, uma arvoreta, tem flores pendentes e frutos lisos.",
    warn: {
      en: "Every part is poisonous, and the amount of toxin changes from plant to plant and even between parts of one plant. Seeds and leaves have been mistaken for food and tea, and children are poisoned by garden plants.",
      pt: "Todas as partes são venenosas, e a quantidade de toxina muda de planta para planta e até entre partes da mesma planta. Sementes e folhas já foram confundidas com comida e chá, e crianças se intoxicam com plantas de jardim."
    }
  },
  doses: [
    {
      id: "low",
      range: "A few seeds (unpredictable)",
      fx: {
        en: "There is no dependable light dose. People get a parched mouth, blurred near vision, a fast pulse and a restless, confused mood, and begin to see or hear brief things that are not there. The same number of seeds can do almost nothing from one plant and be dangerous from another.",
        pt: "Não existe dose baixa confiável. A pessoa fica com a boca muito seca, visão de perto embaçada, pulso rápido, inquieta e confusa, e começa a ver ou ouvir coisas breves que não estão ali. O mesmo número de sementes pode não fazer quase nada vindo de uma planta e ser perigoso vindo de outra."
      },
      m: [2, 3, 2, 3, 3, 2, 1, 1, 1, 1, 3, 4, 3, 2, 4, 4, 2, 2, 1, 4, 2]
    },
    {
      id: "med",
      range: "Moderate (several seeds / tea)",
      fx: {
        en: "True delirium, which is very different from a psychedelic trip. People hold conversations with friends who are not there, handle objects that do not exist and wander off, fully convinced that all of it is real. They cannot be talked out of it and do not know they are intoxicated. The body is hot and dry, memory is patchy, and it can continue for more than a day.",
        pt: "Delírio verdadeiro, muito diferente de uma viagem psicodélica. A pessoa conversa com amigos que não estão lá, mexe em objetos que não existem e sai andando, totalmente convencida de que tudo é real. Não adianta argumentar, e ela não sabe que está intoxicada. O corpo fica quente e seco, a memória falha, e isso pode durar mais de um dia."
      },
      m: [3, 4, 4, 4, 4, 1, 1, 1, 1, 1, 4, 4, 3, 3, 4, 4, 2, 3, 0, 4, 3]
    },
    {
      id: "high",
      range: "Large / whole plant (may be lethal)",
      fx: {
        en: "A medical emergency, not a stronger trip. Violent agitation and confusion give way to overheating, seizures, coma and possibly death. People are often injured or lost before anyone understands what happened, and many need restraint and intensive care. An amount that seemed moderate can lead here.",
        pt: "Uma emergência médica, não uma viagem mais forte. Agitação violenta e confusão dão lugar a superaquecimento, convulsões, coma e possível morte. Muitas vezes a pessoa se fere ou se perde antes que alguém entenda o que houve, e muitas precisam de contenção e UTI. Uma quantidade que parecia moderada pode levar até aqui."
      },
      m: [3, 5, 4, 4, 4, 1, 1, 1, 1, 1, 4, 5, 3, 4, 5, 5, 2, 3, 0, 4, 3]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dry mouth, hot dry skin", "Swallowing becomes hard, sweating stops and the face turns red."],
      pt: ["Boca seca, pele quente e seca", "Engolir fica difícil, o suor para e o rosto fica vermelho."]
    },
    {
      l: "123",
      d: 0,
      en: ["Blurred vision, huge pupils", "Reading is impossible and light hurts. This can last several days."],
      pt: ["Visão embaçada, pupilas enormes", "Ler é impossível e a luz dói. Pode durar vários dias."]
    },
    {
      l: "123",
      d: 0,
      en: ["Racing heart", "Fast from the start, and dangerously fast at higher amounts."],
      pt: ["Coração disparado", "Rápido desde o início e perigosamente rápido com quantidades maiores."]
    },
    {
      l: "123",
      d: 0,
      en: ["Confusion and restlessness", "Picking at the air, pacing and nonsense speech."],
      pt: ["Confusão e inquietação", "Pegar coisas no ar, andar sem parar e falar sem sentido."]
    },
    {
      l: "123",
      d: 1,
      en: ["Unable to urinate", "The bladder will not empty and can become very painful. Hospitals can relieve it."],
      pt: ["Não conseguir urinar", "A bexiga não esvazia e pode doer muito. O hospital consegue resolver."]
    },
    {
      l: "23",
      d: 0,
      en: ["Hallucinations taken as real", "Seamless and ordinary-looking, so the person acts on them."],
      pt: ["Alucinações tomadas como reais", "Perfeitas e com cara de normalidade, então a pessoa age de acordo com elas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Memory loss", "Most of the episode is gone, although fear and confusion may linger."],
      pt: ["Perda de memória", "Quase todo o episódio se perde, embora medo e confusão possam continuar."]
    },
    {
      l: "23",
      d: 0,
      en: ["Days-long effects", "Confusion and poor vision can persist for one to three days or more."],
      pt: ["Efeitos por dias", "Confusão e visão ruim podem persistir por um a três dias ou mais."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Dangerous behaviour",
        "Walking into traffic, water or fire, or fighting off helpers. The person must never be left alone."
      ],
      pt: [
        "Comportamento perigoso",
        "Entrar no trânsito, na água ou no fogo, ou lutar contra quem ajuda. A pessoa nunca deve ficar sozinha."
      ]
    },
    {
      l: "23",
      d: 1,
      en: ["Overheating", "The body cannot sweat, so temperature climbs. Cool the person and call an ambulance."],
      pt: ["Superaquecimento", "O corpo não consegue suar, então a temperatura sobe. Resfrie a pessoa e chame a ambulância."]
    },
    {
      l: "3",
      d: 1,
      en: ["Seizures, coma and death", "These can follow within hours. Take a piece of the plant to the hospital if possible."],
      pt: ["Convulsões, coma e morte", "Podem vir em poucas horas. Se possível, leve um pedaço da planta ao hospital."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1h", low: 10, med: 18, high: 25 },
    { t: "2h", low: 28, med: 42, high: 55 },
    { t: "4h", low: 48, med: 68, high: 82 },
    { t: "6h", low: 55, med: 80, high: 92 },
    { t: "8h", low: 52, med: 78, high: 92 },
    { t: "12h", low: 42, med: 68, high: 85 },
    { t: "18h", low: 30, med: 55, high: 74 },
    { t: "24h", low: 20, med: 42, high: 62 },
    { t: "36h", low: 10, med: 26, high: 46 },
    { t: "48h", low: 4, med: 15, high: 32 },
    { t: "60h", low: 0, med: 7, high: 20 },
    { t: "72h", low: 0, med: 2, high: 10 },
    { t: "84h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Anticholinergic deliriant (tropane alkaloids)", pt: "Delirante anticolinérgico (alcaloides tropânicos)" },
    mechanism: {
      en: "Muscarinic acetylcholine receptor antagonist (scopolamine, atropine, hyoscyamine)",
      pt: "Antagonista dos receptores muscarínicos de acetilcolina (escopolamina, atropina, hiosciamina)"
    },
    onset: { en: "30 min – 4 hours", pt: "30 min – 4 horas" },
    peak: { en: "4–8 hours", pt: "4–8 horas" },
    duration: {
      en: "1–3 days (confusion and visual disturbance can linger longer)",
      pt: "1–3 dias (confusão e distúrbios visuais podem persistir mais)"
    },
    durationMin: 4320,
    halfLife: {
      en: "Variable; anticholinergic effects outlast plasma levels",
      pt: "Variável; efeitos anticolinérgicos duram mais que os níveis plasmáticos"
    },
    roa: { en: "Oral (seeds, tea, leaves) or smoked", pt: "Oral (sementes, chá, folhas) ou fumado" },
    tolerance: {
      en: "Not meaningfully used repeatedly; no recreational tolerance pattern",
      pt: "Não é usada repetidamente de forma significativa; sem padrão de tolerância recreativa"
    },
    toxicity: {
      en: "High and unpredictable: tachycardia, hyperthermia, urinary retention, seizures, delirium, coma and death. The gap between an active and a lethal dose is dangerously small and varies plant to plant.",
      pt: "Alta e imprevisível: taquicardia, hipertermia, retenção urinária, convulsões, delírio, coma e morte. A diferença entre dose ativa e letal é perigosamente pequena e varia de planta para planta."
    },
    firstUse: {
      en: "Ancient; used ritually and medicinally for millennia",
      pt: "Antiga; usada ritual e medicinalmente há milênios"
    },
    legal: {
      en: "Plant legal / uncontrolled in most places (grows wild); scopolamine is regulated",
      pt: "Planta legal / não controlada na maioria dos lugares (cresce espontânea); escopolamina é regulada"
    },
    dep: 0,
    toxScore: 4
  },
  mixing: ["deliriant", "qt", "seizure", "thermo", "unpredictable"],
  longTerm: {
    sev: 3,
    kind: "neuro",
    en: "Repeated use is reported to leave lasting memory and attention deficits, and psychosis that can persist for weeks after the drug has cleared; some cases never fully resolve. Because alkaloid content varies wildly between plants, chronic users accumulate exposure they cannot measure, and no two doses are the same even from the same garden.",
    pt: "O uso repetido é relatado como deixando déficits duradouros de memória e atenção, e psicose que pode persistir por semanas após a droga sair; alguns casos nunca resolvem por completo. Como o teor de alcaloides varia muito entre plantas, usuários crônicos acumulam exposição que não conseguem medir, e não há duas doses iguais nem da mesma horta."
  },
  lasting: {
    sev: 2,
    kind: "deliriant",
    txt: {
      en: "Psychosis and confusion can outlast the drug by weeks, and repeated use is reported to leave memory and attention deficits",
      pt: "Psicose e confusão podem durar semanas além da droga, e o uso repetido é relatado como deixando déficits de memória e atenção"
    }
  },
  sources: [
    {
      ref: "NIH StatPearls — Anticholinergic Toxicity",
      url: "https://www.ncbi.nlm.nih.gov/books/NBK534798/",
      desc: { en: "Anticholinergic toxidrome and management", pt: "Toxidrome anticolinérgico e manejo" }
    },
    {
      ref: "Datura — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Datura",
      desc: { en: "Botany, alkaloids and toxicity", pt: "Botânica, alcaloides e toxicidade" }
    }
  ]
});
