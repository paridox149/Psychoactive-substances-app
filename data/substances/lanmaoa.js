// Lanmaoa asiatica (Tiny-People Bolete) / Lanmaoa asiatica (Bolete dos Homenzinhos). What each field means: NOTES.md, "A substance".
substance({
  id: "lanmaoa",
  cat: "psychedelic",
  color: "#d4a03c",
  name: { en: "Lanmaoa asiatica (Tiny-People Bolete)", pt: "Lanmaoa asiatica (Bolete dos Homenzinhos)" },
  aka: [
    "jian shou qing",
    "jianshouqing",
    "xiao ren ren",
    "little people mushroom",
    "tiny people mushroom",
    "nonda",
    "sedesdem",
    "lilliputian mushroom",
    "bolete",
    "见手青",
    "小人人",
    "elf mushroom"
  ],
  unit: { en: "g (undercooked)", pt: "g (malcozido)" },
  desc: {
    en: "A prized edible bolete from Yunnan (“jian shou qing”), Papua New Guinea (“nonda”) and the Philippines (“sedesdem”) that, when undercooked, causes strikingly consistent “lilliputian hallucinations” — vivid visions of tiny people, reported by most affected patients in published case series. Pharmacologically it is a mystery: it is a porcini relative, not a serotonergic psychedelic, and no known hallucinogen (no psilocybin, no muscimol) has been found in it. Critically, the psychoactive effect only appears when the mushroom is undercooked — and in that state it is a genuine poisoning, with real gastrointestinal toxicity and prolonged delirium that can require hospitalisation. There is no safe psychoactive dose: thorough cooking is the only safe way to eat it, and it abolishes the effect entirely.",
    pt: "Um bolete comestível valorizado em Yunnan (“jian shou qing”), Papua-Nova Guiné (“nonda”) e Filipinas (“sedesdem”) que, malcozido, causa “alucinações liliputianas” notavelmente consistentes — visões vívidas de pessoinhas, relatadas pela maioria dos pacientes afetados em séries de casos publicadas. Farmacologicamente é um mistério: é parente do porcini, não um psicodélico serotoninérgico, e nenhum alucinógeno conhecido (sem psilocibina, sem muscimol) foi encontrado nele. Importante: o efeito psicoativo só aparece quando o cogumelo está malcozido — e nesse estado é uma intoxicação real, com toxicidade gastrointestinal e delírio prolongado que pode exigir hospitalização. Não existe dose psicoativa segura: o cozimento completo é a única forma segura de comê-lo, e elimina o efeito por completo."
  },
  look: {
    forms: [
      { k: "bolete", c: "#a8432f|#e6cf63", en: "Red cap, yellow pores", pt: "Chapéu vermelho, poros amarelos" },
      { k: "bolete_cut", c: "#e6cf63|#4a7fb0", en: "Bruises blue", pt: "Fica azul ao toque" }
    ],
    en: "A stout bolete with a reddish cap, spongy yellow pores underneath instead of gills, and a stem that is yellow at the top and purplish-red towards the base. Cut or pressed, it stains blue, which is what the Yunnan name jian shou qing describes: ‘blue when touched’. Cooked, it looks like any other sliced mushroom.",
    pt: "Um bolete robusto, de chapéu avermelhado, com poros amarelos e esponjosos embaixo em vez de lâminas, e talo amarelo no alto e vermelho-arroxeado perto da base. Cortado ou apertado, fica azul, e é isso que o nome usado em Yunnan, jian shou qing, descreve: “azul ao toque”. Cozido, parece qualquer outro cogumelo fatiado.",
    warn: {
      en: "Several blue-staining boletes are sold under the same name, and even specialists cannot always tell them apart by eye. A cooked slice gives no sign of whether it was cooked long enough.",
      pt: "Vários boletes que ficam azuis são vendidos com o mesmo nome, e nem especialistas conseguem sempre distingui-los a olho. Uma fatia cozida não mostra se cozinhou o suficiente."
    }
  },
  doses: [
    {
      id: "low",
      range: "Small undercooked amount",
      fx: {
        en: "Even a small undercooked portion is a poisoning. Hours later, often only on the next day and usually following stomach upset, people start to see small human figures that move about the room, climb on furniture or march along the floor. They look real. Thorough cooking removes the effect, and no amount is both psychoactive and safe.",
        pt: "Mesmo uma pequena porção malcozida é uma intoxicação. Horas depois, muitas vezes só no dia seguinte e em geral após mal-estar no estômago, a pessoa começa a ver figuras humanas pequenas que andam pelo ambiente, sobem nos móveis ou marcham pelo chão. Elas parecem reais. O cozimento completo elimina o efeito, e nenhuma quantidade é ao mesmo tempo psicoativa e segura."
      },
      m: [3, 3, 3, 2, 1, 3, 1, 1, 1, 0, 2, 3, 2, 3, 3, 2, 4, 2, 1, 3, 1]
    },
    {
      id: "med",
      range: "Moderate undercooked amount",
      fx: {
        en: "A fuller poisoning: crowds of tiny figures, shifting shapes and colours, together with vomiting, cramps and marked confusion. Many people realise something is wrong but cannot control what they see or do. Hospital visits are common.",
        pt: "Uma intoxicação mais completa: multidões de figuras minúsculas, formas e cores que mudam, junto com vômito, cólicas e confusão marcante. Muita gente percebe que algo está errado, mas não controla o que vê ou faz. Ir ao hospital é comum."
      },
      m: [4, 4, 4, 3, 2, 2, 1, 1, 1, 1, 3, 4, 2, 4, 4, 3, 5, 3, 0, 4, 2]
    },
    {
      id: "high",
      range: "Large / raw amount",
      fx: {
        en: "Severe poisoning in two stages. Agitation and overactivity come first, then a long stupor filled with non-stop hallucinations and deep confusion. It usually lasts one to five days, but some people stay ill or keep seeing things for longer. Hospital care is needed. This is toxicity, not a deeper trip.",
        pt: "Intoxicação grave em duas fases. Primeiro vêm agitação e hiperatividade, depois um estupor longo, cheio de alucinações sem parar e confusão profunda. Costuma durar de um a cinco dias, mas algumas pessoas ficam doentes ou continuam vendo coisas por mais tempo. É preciso ir ao hospital. Isto é toxicidade, não uma viagem mais profunda."
      },
      m: [4, 5, 4, 3, 2, 1, 1, 1, 1, 1, 3, 4, 2, 4, 5, 3, 5, 3, 0, 4, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea, vomiting and cramps", "Often the first sign, hours before any vision. Severe at higher amounts."],
      pt: [
        "Náusea, vômito e cólicas",
        "Muitas vezes o primeiro sinal, horas antes de qualquer visão. Graves com quantidades maiores."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Visions of tiny people", "Strikingly similar from person to person, and described in about 96% of affected patients."],
      pt: [
        "Visões de pessoinhas",
        "Notavelmente parecidas de pessoa para pessoa e descritas por cerca de 96% dos pacientes afetados."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Disorientation", "From mild confusion to not knowing where or who one is."],
      pt: ["Desorientação", "De leve confusão a não saber onde está ou quem é."]
    },
    {
      l: "23",
      d: 0,
      en: ["Agitation, then drowsiness", "Restless, overactive behaviour that gives way to heavy sleepiness."],
      pt: ["Agitação e depois sonolência", "Comportamento inquieto e hiperativo que dá lugar a sono pesado."]
    },
    {
      l: "123",
      d: 0,
      en: ["Hallucinations for days", "Visions usually stop within one to five days, but can return or last longer."],
      pt: ["Alucinações por dias", "As visões costumam parar em um a cinco dias, mas podem voltar ou durar mais."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Worse with alcohol",
        "In Yunnan, drinking with this mushroom is traditionally forbidden because poisonings are said to be more severe."
      ],
      pt: [
        "Pior com álcool",
        "Em Yunnan, beber junto com esse cogumelo é proibido pela tradição, porque as intoxicações seriam mais graves."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Dehydration",
        "Hours of vomiting and diarrhoea can require a drip, sooner in children and older people. Very dark urine or dizziness on standing needs medical care."
      ],
      pt: [
        "Desidratação",
        "Horas de vômito e diarreia podem exigir soro na veia, mais cedo em crianças e idosos. Urina muito escura ou tontura ao levantar exige atendimento médico."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Stupor and loss of control",
        "The person cannot be reached or kept safe at home. Take them to hospital with a sample of the mushroom."
      ],
      pt: [
        "Estupor e perda de controle",
        "Não dá para se comunicar com a pessoa nem mantê-la segura em casa. Leve ao hospital com uma amostra do cogumelo."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "6h", low: 0, med: 2, high: 5 },
    { t: "9h", low: 5, med: 12, high: 20 },
    { t: "12h", low: 15, med: 30, high: 45 },
    { t: "18h", low: 35, med: 60, high: 76 },
    { t: "24h", low: 45, med: 76, high: 90 },
    { t: "30h", low: 46, med: 78, high: 92 },
    { t: "36h", low: 43, med: 74, high: 89 },
    { t: "48h", low: 34, med: 60, high: 78 },
    { t: "60h", low: 24, med: 45, high: 64 },
    { t: "72h", low: 15, med: 31, high: 50 },
    { t: "96h", low: 4, med: 12, high: 25 },
    { t: "120h", low: 0, med: 2, high: 8 },
    { t: "144h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Hallucinogenic bolete (unidentified compound)", pt: "Bolete alucinógeno (composto não identificado)" },
    mechanism: {
      en: "Unknown — not serotonergic; no psilocybin or muscimol present; novel mechanism under study",
      pt: "Desconhecido — não serotoninérgico; sem psilocibina ou muscimol; mecanismo novo em estudo"
    },
    onset: {
      en: "Stomach upset mostly within 6 hours; visions mostly after 12–24 hours",
      pt: "Mal-estar no estômago em geral em até 6 horas; visões em geral após 12–24 horas"
    },
    peak: { en: "Not studied", pt: "Não estudado" },
    duration: { en: "1–5 days (sometimes longer)", pt: "1–5 dias (às vezes mais)" },
    durationMin: 7200,
    halfLife: { en: "Unknown (compound unidentified)", pt: "Desconhecida (composto não identificado)" },
    roa: { en: "Oral (undercooked mushroom)", pt: "Oral (cogumelo malcozido)" },
    tolerance: { en: "Unknown; not established", pt: "Desconhecida; não estabelecida" },
    toxicity: {
      en: "Genuine poisoning: gastrointestinal toxicity, prolonged delirium; severe cases need hospitalisation. Alcohol is traditionally forbidden with it. Thorough cooking removes the effect.",
      pt: "Intoxicação real: toxicidade gastrointestinal, delírio prolongado; casos graves exigem hospitalização. Álcool é tradicionalmente proibido junto. Cozimento completo remove o efeito."
    },
    firstUse: {
      en: "Traditional use in Yunnan; described to science 2015",
      pt: "Uso tradicional em Yunnan; descrito pela ciência em 2015"
    },
    legal: {
      en: "Legal (sold as food in Asia); not a controlled substance",
      pt: "Legal (vendido como alimento na Ásia); não é substância controlada"
    },
    dep: 0,
    toxScore: 4
  },
  emgKey: "poisoning",
  mixing: ["nausea", "deliriant", "unpredictable"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No long-term effects are documented — the syndrome was only characterised recently and no follow-up studies of repeat consumers exist. Nearly all reported cases resolve within one to five days.",
    pt: "Nenhum efeito de longo prazo é documentado — a síndrome só foi caracterizada recentemente e não há estudos de seguimento de consumidores repetidos. Quase todos os casos relatados se resolvem em um a cinco dias."
  },
  lasting: { sev: 1, kind: "other" },
  sources: [
    {
      ref: "Dai et al. (2024) — Hong Kong Journal of Emergency Medicine",
      url: "https://doi.org/10.1002/hkj2.12046",
      desc: {
        en: "81 patients with this poisoning: when it begins and how long they stayed in hospital",
        pt: "81 pacientes com esta intoxicação: quando ela começa e quanto tempo ficaram no hospital"
      }
    },
    {
      ref: "Natural History Museum of Utah (2025)",
      url: "https://nhmu.utah.edu/articles/experts-explore-new-mushroom-which-causes-fairytale-hallucinations",
      desc: {
        en: "Lilliputian hallucinations research (Domnauer & Dentinger)",
        pt: "Pesquisa sobre alucinações liliputianas (Domnauer & Dentinger)"
      }
    },
    {
      ref: "Hallucinogenic bolete mushroom — Wikipedia",
      url: "https://en.wikipedia.org/wiki/Hallucinogenic_bolete_mushroom",
      desc: { en: "Overview of xiao ren ren boletes", pt: "Visão geral dos boletes xiao ren ren" }
    }
  ]
});
