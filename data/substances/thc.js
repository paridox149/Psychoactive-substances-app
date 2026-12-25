// THC (Cannabis). What each field means: NOTES.md, "A substance".
substance({
  id: "thc",
  cat: "cannabinoid",
  color: "#98c840",
  name: { en: "THC (Cannabis)", pt: "THC (Cannabis)" },
  aka: ["weed", "cannabis", "marijuana", "maconha", "pot", "ganja", "erva", "beck", "baseado"],
  unit: { en: "mg oral/edible", pt: "mg oral/comestível" },
  desc: {
    en: "Δ9-Tetrahydrocannabinol — the primary psychoactive compound in cannabis. Oral dosing gives slower onset and longer-lasting effects than inhalation, but absorption is erratic and the effect is far less predictable — the delayed onset is a common cause of accidental overconsumption.",
    pt: "Δ9-Tetra-hidrocanabinol — o principal composto psicoativo da cannabis. Oral oferece início mais lento e efeitos mais duradouros que a inalação, mas a absorção é errática e o efeito é bem menos previsível — o início tardio é causa comum de consumo excessivo acidental."
  },
  look: {
    forms: [
      { k: "bud", c: "#7f9b4a", en: "Dried flower", pt: "Flor seca" },
      { k: "brick", c: "#6e5a36", en: "Pressed ‘prensado’", pt: "Prensado" },
      { k: "resin", c: "#5a3c22", en: "Hash", pt: "Haxixe" },
      { k: "wax", c: "#d9962e", en: "Concentrate", pt: "Concentrado" },
      { k: "edible", c: "#7a4a2b", en: "Edibles", pt: "Comestíveis" }
    ],
    en: "Dried flower is green to brownish and sticky, with orange hairs, a frosting of tiny resin crystals and a strong smell. Brazilian ‘prensado’ is the plant pressed into dense brown bricks with stems and seeds. Hash is a tan to black block of resin, concentrates look like amber wax, glass or oil, and edibles look like ordinary sweets, cakes or drinks.",
    pt: "A flor seca vai do verde ao amarronzado, é pegajosa, com fios alaranjados, uma camada de cristais minúsculos de resina e cheiro forte. O prensado é a planta comprimida em tijolos densos e marrons, com talos e sementes. O haxixe é um bloco de resina de bege a preto, os concentrados parecem cera, vidro ou óleo âmbar, e os comestíveis parecem doces, bolos ou bebidas comuns.",
    warn: {
      en: "Edibles cannot be told from normal food, which is how children and pets get poisoned, and their labels are often wrong. Herb sprayed with synthetic cannabinoids looks just like normal cannabis.",
      pt: "Comestíveis não se distinguem de comida normal, e é assim que crianças e animais se intoxicam; os rótulos erram com frequência. Erva borrifada com canabinoides sintéticos parece maconha comum."
    }
  },
  doses: [
    {
      id: "low",
      range: "2.5–5mg",
      fx: {
        en: "Muscles loosen, mood lifts a little and the senses feel fuller: food tastes better and music is more engaging. Most people stay clear and sociable, perhaps a bit giggly or sleepy. With edibles this can take well over an hour to appear, so at first nothing seems to happen.",
        pt: "Os músculos relaxam, o humor sobe um pouco e os sentidos ficam mais cheios: a comida fica mais gostosa e a música, mais envolvente. A maioria continua lúcida e sociável, talvez risonha ou com sono. Com comestíveis isso pode levar bem mais de uma hora para aparecer, então no começo parece que nada acontece."
      },
      m: [1, 1, 1, 2, 2, 4, 3, 2, 2, 0, 3, 1, 1, 2, 1, 2, 0, 2, 3, 1, 2]
    },
    {
      id: "med",
      range: "10–15mg",
      fx: {
        en: "Clearly high. Time stretches, thoughts wander and jump, and short-term memory slips mid-sentence. Colour, sound and taste are stronger, and ordinary things can seem hilarious or fascinating. For some, the same state turns into self-consciousness, a racing heart and suspicion. Driving is unsafe.",
        pt: "Claramente chapado. O tempo se estica, os pensamentos vagam e pulam, e a memória recente falha no meio da frase. Cor, som e gosto ficam mais fortes, e coisas comuns podem parecer hilárias ou fascinantes. Em algumas pessoas o mesmo estado vira a sensação de estar sendo observado, coração acelerado e desconfiança. Dirigir é inseguro."
      },
      m: [2, 2, 2, 3, 3, 2, 4, 3, 3, 1, 4, 3, 1, 3, 2, 3, 1, 3, 2, 2, 2]
    },
    {
      id: "high",
      range: "25–50mg+",
      fx: {
        en: "Too much for most people. Time barely moves, thoughts loop, and panic can convince someone they are dying or losing their mind. Some feel detached from their body, turn pale or vomit, the reaction known as ‘greening out’. With edibles it can last eight hours or more. In a healthy adult, from cannabis alone, it is frightening but rarely dangerous.",
        pt: "Demais para a maioria. O tempo quase não anda, os pensamentos entram em loop e o pânico pode convencer a pessoa de que está morrendo ou enlouquecendo. Algumas se sentem fora do corpo, ficam pálidas ou vomitam, a reação conhecida como “teto preto”. Com comestíveis pode durar oito horas ou mais. Em adulto saudável, só com cannabis, assusta, mas raramente é perigoso."
      },
      m: [2, 3, 3, 3, 3, 1, 2, 2, 3, 2, 5, 5, 0, 4, 3, 4, 2, 4, 0, 3, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dry mouth and eyes", "Saliva and tears drop, so the mouth feels sticky and the eyes gritty."],
      pt: ["Boca e olhos secos", "A saliva e as lágrimas diminuem, então a boca fica pegajosa e os olhos, ásperos."]
    },
    {
      l: "123",
      d: 0,
      en: ["Red eyes", "Small blood vessels in the eyes widen. Harmless, and gone within hours."],
      pt: ["Olhos vermelhos", "Os pequenos vasos dos olhos se dilatam. Inofensivo, e some em poucas horas."]
    },
    {
      l: "12",
      d: 0,
      en: ["Increased appetite", "Strong hunger, especially for sweet and salty food, even after a meal."],
      pt: ["Aumento do apetite", "Fome forte, sobretudo de doce e salgado, mesmo depois de comer."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Sleepiness",
        "A light heaviness at first. At higher doses, people may be unable to get off the sofa. Driving is unsafe at any dose."
      ],
      pt: [
        "Sonolência",
        "Um leve peso no início. Em doses mais altas, a pessoa pode não conseguir sair do sofá. Dirigir é inseguro em qualquer dose."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Short-term memory lapses", "Forgetting what was just said or done. This clears as the drug wears off."],
      pt: ["Falhas na memória recente", "Esquecer o que acabou de ser dito ou feito. Passa conforme a droga sai."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Faster heartbeat",
        "The pulse can jump noticeably soon after the effects begin, which often triggers worry. It matters with heart disease."
      ],
      pt: [
        "Coração acelerado",
        "O pulso pode subir bastante logo depois que os efeitos começam, o que muitas vezes gera preocupação. Importa para quem tem doença cardíaca."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Anxiety and paranoia",
        "From mild self-consciousness to full panic. It passes; a calm place, water and reassurance help."
      ],
      pt: ["Ansiedade e paranoia", "De leve desconforto social a pânico completo. Passa; lugar calmo, água e acolhimento ajudam."]
    },
    {
      l: "23",
      d: 0,
      en: ["Dizziness or fainting", "Blood pressure can drop on standing up. Sitting or lying down stops most episodes."],
      pt: ["Tontura ou desmaio", "A pressão pode cair ao levantar. Sentar ou deitar resolve a maioria dos episódios."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Nausea and vomiting",
        "Common in greening out, often with cold sweat and pallor. Lying on the side is safer than lying on the back."
      ],
      pt: [
        "Náusea e vômito",
        "Comuns no teto preto, muitas vezes com suor frio e palidez. Deitar de lado é mais seguro do que de costas."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Distorted hearing and detachment",
        "Sounds may seem to come from nowhere and the person may feel unreal or outside the body."
      ],
      pt: [
        "Audição distorcida e desligamento",
        "Sons podem parecer vir do nada, e a pessoa pode se sentir irreal ou fora do corpo."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Psychotic symptoms",
        "Voices or fixed false beliefs that continue once the drug has worn off need medical assessment, above all with a family history of psychosis."
      ],
      pt: [
        "Sintomas psicóticos",
        "Vozes ou crenças falsas que continuam depois de a droga passar precisam de avaliação médica, sobretudo com histórico familiar de psicose."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 5, med: 10, high: 15 },
    { t: "1h", low: 20, med: 40, high: 55 },
    { t: "1.5h", low: 40, med: 65, high: 78 },
    { t: "2h", low: 48, med: 75, high: 88 },
    { t: "3h", low: 42, med: 68, high: 80 },
    { t: "4h", low: 28, med: 50, high: 65 },
    { t: "5h", low: 14, med: 28, high: 45 },
    { t: "6h", low: 5, med: 12, high: 28 },
    { t: "7h", low: 0, med: 4, high: 14 },
    { t: "8h", low: 0, med: 0, high: 5 },
    { t: "10h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Cannabinoid", pt: "Canabinoide" },
    mechanism: { en: "CB1 receptor partial agonist", pt: "Agonista parcial do receptor CB1" },
    onset: { en: "30–90 min (oral)", pt: "30–90 min (oral)" },
    peak: { en: "2–4 hours (oral)", pt: "2–4 horas (oral)" },
    duration: { en: "4–8 hours", pt: "4–8 horas" },
    durationMin: 480,
    halfLife: { en: "~1.5–4h acute; stored in fat", pt: "~1,5–4h agudo; armazenado na gordura" },
    roa: { en: "Inhaled, oral", pt: "Inalado, oral" },
    tolerance: { en: "Builds with regular use; reversible", pt: "Aumenta com uso regular; reversível" },
    toxicity: { en: "No known lethal dose; impairment risk", pt: "Sem dose letal conhecida; risco de comprometimento" },
    firstUse: { en: "Ancient; THC isolated 1964", pt: "Antiga; THC isolado em 1964" },
    legal: { en: "Varies widely; legal/medical in many regions", pt: "Varia muito; legal/medicinal em muitas regiões" },
    dep: 3,
    toxScore: 1
  },
  mixing: ["cannab", "vaso_mild"],
  longTerm: {
    sev: 1,
    kind: "resp",
    en: "Smoked long-term, chronic bronchitis with cough and phlegm is well documented; a clear link to lung cancer has not been established, but CT scans have found emphysema and airway damage more often in cannabis smokers, many of whom also smoke tobacco. The distinctive syndrome is cannabinoid hyperemesis: cyclic violent vomiting after years of heavy use, relieved only by hot showers and by stopping.",
    pt: "Fumada por muito tempo, bronquite crônica com tosse e catarro é bem documentada; não se estabeleceu ligação clara com câncer de pulmão, mas tomografias encontram enfisema e lesão das vias aéreas com mais frequência em quem fuma cannabis, muitos dos quais também fumam tabaco. A síndrome característica é a hiperêmese canabinoide: vômitos cíclicos e intensos após anos de uso pesado, aliviados só por banhos quentes e pela interrupção."
  },
  lasting: { sev: 2, kind: "psychosis" },
  sources: [
    {
      ref: "MacCallum & Russo (2018) — Eur. J. Internal Medicine",
      url: "https://doi.org/10.1016/j.ejim.2018.01.004",
      desc: {
        en: "Practical cannabis prescribing: doses, delivery, and clinical guidance",
        pt: "Prescrição prática de cannabis: doses, administração e orientação clínica"
      }
    },
    {
      ref: "Huestis (2007) — Chemistry & Biodiversity",
      url: "https://doi.org/10.1002/cbdv.200790152",
      desc: { en: "Human cannabinoid pharmacokinetics", pt: "Farmacocinética dos canabinoides em humanos" }
    }
  ]
});
