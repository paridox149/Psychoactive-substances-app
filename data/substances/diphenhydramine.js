// Diphenhydramine (Benadryl) / Difenidramina (Benadryl). What each field means: NOTES.md, "A substance".
substance({
  id: "diphenhydramine",
  cat: "deliriant",
  color: "#7fa890",
  name: { en: "Diphenhydramine (Benadryl)", pt: "Difenidramina (Benadryl)" },
  aka: ["benadryl", "difenidramina", "dph", "sleep aid", "dramin"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A common over-the-counter antihistamine used for allergies and as a sleep aid. Dramin (dimenhydrinate) is a salt of diphenhydramine: the same dangers apply, but its milligrams are not equivalent. At high recreational doses it becomes a dangerous deliriant — producing terrifying, realistic hallucinations, confusion and a toxic, very unpleasant body load. Overdose risks seizures and fatal heart-rhythm disturbance.",
    pt: "Anti-histamínico comum de venda livre, usado para alergias e como indutor do sono. O Dramin (dimenidrinato) é um sal da difenidramina: os mesmos perigos valem para ele, mas os miligramas não são equivalentes. Em doses recreativas altas torna-se um delirante perigoso — produz alucinações realistas e aterrorizantes, confusão e uma carga corporal tóxica e muito desagradável. A overdose pode causar convulsões e arritmia cardíaca fatal."
  },
  look: {
    forms: [
      { k: "tablet", c: "#ef9fb4", en: "Pink tablets", pt: "Comprimidos rosa" },
      { k: "capsule", c: "#ef9fb4|#f9f7f4", en: "Capsules", pt: "Cápsulas" },
      { k: "softgel", c: "#4f86c6", en: "Sleep-aid gels", pt: "Cápsulas para dormir" },
      { k: "syrup", c: "#d9708f", en: "Liquid", pt: "Líquido" }
    ],
    en: "Small pink or white tablets, pink-and-white capsules, blue or green liquid-filled sleep aids, and sweet liquids. In Brazil it is also met as dimenhydrinate (Dramin), a travel-sickness medicine that is about half diphenhydramine.",
    pt: "Pequenos comprimidos rosa ou brancos, cápsulas rosa e brancas, cápsulas azuis ou verdes com líquido para dormir e líquidos doces. No Brasil também aparece como dimenidrinato (Dramin), remédio para enjoo que é cerca de metade difenidramina.",
    warn: {
      en: "It is sold as a harmless sleep or allergy remedy, so the danger of a large amount is easy to underestimate. Combined products may add paracetamol (acetaminophen) or decongestants, which cause their own poisoning.",
      pt: "É vendida como remédio inofensivo para dormir ou para alergia, então é fácil subestimar o perigo de uma quantidade grande. Produtos combinados podem ter paracetamol ou descongestionantes, que causam intoxicação própria."
    }
  },
  doses: [
    {
      id: "low",
      range: "25–50mg",
      fx: {
        en: "The normal medicine effect: runny nose, itching and sneezing ease, and most people get drowsy with a dry mouth. Thinking is duller and reactions slower, often until the next morning.",
        pt: "O efeito normal do remédio: coriza, coceira e espirros diminuem, e a maioria fica com sono e boca seca. O raciocínio fica mais lento e as reações também, muitas vezes até a manhã seguinte."
      },
      m: [0, 0, 0, 0, 1, 4, 1, 1, 0, 0, 0, 1, 0, 4, 2, 1, 0, 1, 3, 2, 0]
    },
    {
      id: "med",
      range: "100–200mg",
      fx: {
        en: "Heavy tiredness collides with restlessness. The mouth is parched, vision blurs, legs twitch or ache and thoughts become muddled. Shadows or insects may seem to move at the edge of vision. Almost nobody finds it pleasant.",
        pt: "Um cansaço pesado se choca com inquietação. A boca fica muito seca, a visão embaça, as pernas tremem ou doem e os pensamentos se confundem. Sombras ou insetos podem parecer se mexer no canto do olho. Quase ninguém acha agradável."
      },
      m: [0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2, 3, 1, 4, 4, 3, 1, 2, 1, 3, 0]
    },
    {
      id: "high",
      range: "400mg+",
      fx: {
        en: "Full delirium. People see and talk to visitors who are not there, pick at insects on their skin and do not know they are intoxicated. The heart races, the skin is hot and dry, and most of the episode is forgotten. Seizures and fatal heart-rhythm problems can happen without further warning.",
        pt: "Delírio completo. A pessoa vê e conversa com visitantes que não estão lá, cata insetos na pele e não sabe que está intoxicada. O coração dispara, a pele fica quente e seca, e quase todo o episódio é esquecido. Convulsões e arritmias fatais podem acontecer sem outro aviso."
      },
      m: [1, 3, 2, 2, 2, 0, 1, 1, 1, 2, 3, 5, 1, 3, 5, 4, 2, 3, 0, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dry mouth", "The body produces less saliva, sweat and tears. Severe at medium and high doses."],
      pt: ["Boca seca", "O corpo produz menos saliva, suor e lágrimas. Intensa em doses médias e altas."]
    },
    {
      l: "12",
      d: 0,
      en: ["Drowsiness and dizziness", "The reason it is sold as a sleep aid. Falls are a risk, above all in older people."],
      pt: ["Sonolência e tontura", "O motivo de ser vendida para dormir. Há risco de quedas, sobretudo em idosos."]
    },
    {
      l: "12",
      d: 0,
      en: ["Next-day grogginess", "Slow thinking and a heavy head the following morning."],
      pt: ["Lentidão no dia seguinte", "Raciocínio lento e cabeça pesada na manhã seguinte."]
    },
    {
      l: "23",
      d: 0,
      en: ["Confusion", "Muddled speech and thoughts, moving towards delirium as the dose rises."],
      pt: ["Confusão", "Fala e pensamentos embaralhados, caminhando para o delírio conforme a dose sobe."]
    },
    {
      l: "23",
      d: 0,
      en: ["Restless legs", "An unbearable urge to move the legs while exhausted."],
      pt: ["Pernas inquietas", "Uma vontade insuportável de mexer as pernas mesmo exausto."]
    },
    {
      l: "23",
      d: 0,
      en: ["Blurred vision", "The eyes cannot focus up close and light is dazzling."],
      pt: ["Visão embaçada", "Os olhos não focam de perto e a luz ofusca."]
    },
    {
      l: "23",
      d: 1,
      en: ["Unable to urinate", "The bladder is full but will not empty. Hours of this with pain needs medical care."],
      pt: ["Não conseguir urinar", "A bexiga está cheia, mas não esvazia. Horas assim, com dor, exigem atendimento médico."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Hallucinations taken as real",
        "People, spiders or conversations that seem completely normal to the person and are often frightening."
      ],
      pt: [
        "Alucinações tomadas como reais",
        "Pessoas, aranhas ou conversas que parecem totalmente normais para a pessoa e muitas vezes assustam."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Memory loss", "Little or nothing of the episode is remembered."],
      pt: ["Perda de memória", "Pouco ou nada do episódio é lembrado."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Racing or irregular heartbeat",
        "A fast pulse at medium doses. High doses block the heart’s electrical channels and can stop it. Fainting or a very fast, uneven pulse needs an ambulance."
      ],
      pt: [
        "Coração disparado ou irregular",
        "Pulso rápido em doses médias. Doses altas bloqueiam os canais elétricos do coração e podem pará-lo. Desmaio ou pulso muito rápido e irregular exige ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Seizures and overheating", "Convulsions or very hot, dry skin need an ambulance at once. Overdoses have been fatal."],
      pt: [
        "Convulsões e superaquecimento",
        "Convulsões ou pele muito quente e seca exigem ambulância na hora. Já houve overdoses fatais."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 12, med: 18, high: 25 },
    { t: "1h", low: 35, med: 50, high: 62 },
    { t: "2h", low: 52, med: 72, high: 85 },
    { t: "3h", low: 50, med: 70, high: 84 },
    { t: "4h", low: 42, med: 62, high: 78 },
    { t: "6h", low: 26, med: 46, high: 62 },
    { t: "8h", low: 14, med: 30, high: 46 },
    { t: "10h", low: 6, med: 18, high: 32 },
    { t: "12h", low: 2, med: 10, high: 20 },
    { t: "16h", low: 0, med: 2, high: 8 },
    { t: "20h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Antihistamine / deliriant (anticholinergic)", pt: "Anti-histamínico / delirante (anticolinérgico)" },
    mechanism: {
      en: "H1 antihistamine + anticholinergic (antimuscarinic)",
      pt: "Anti-histamínico H1 + anticolinérgico (antimuscarínico)"
    },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "4–8 hours (delirium longer)", pt: "4–8 horas (delírio mais longo)" },
    durationMin: 480,
    halfLife: { en: "~8–9 hours", pt: "~8–9 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Sedation tolerance builds fast; little recreational draw (effects are unpleasant)",
      pt: "Tolerância à sedação aumenta rápido; pouco atrativo recreativo (efeitos desagradáveis)"
    },
    toxicity: {
      en: "High in overdose: seizures, delirium, dangerous tachycardia and QT/cardiac arrhythmia; can be fatal",
      pt: "Alta em overdose: convulsões, delírio, taquicardia perigosa e arritmia QT/cardíaca; pode ser fatal"
    },
    firstUse: { en: "Introduced 1946", pt: "Introduzida em 1946" },
    legal: { en: "Over-the-counter (most countries)", pt: "Venda livre (maioria dos países)" },
    dep: 1,
    toxScore: 4
  },
  mixing: ["deliriant", "gaba", "qt", "seizure", "nausea"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "Large cohort studies link years of cumulative anticholinergic exposure — including regular diphenhydramine as a sleep aid — to a raised risk of dementia. Chronic use also causes persistent dry mouth and eyes, constipation and urinary retention.",
    pt: "Grandes estudos de coorte ligam anos de exposição anticolinérgica acumulada — incluindo difenidramina regular como indutor do sono — a risco aumentado de demência. O uso crônico também causa boca e olhos secos persistentes, constipação e retenção urinária."
  },
  lasting: { sev: 2, kind: "deliriant" },
  sources: [
    {
      ref: "Radovanovic et al. (2000) — Human & Experimental Toxicology",
      url: "https://doi.org/10.1191/096032700671040438",
      desc: {
        en: "Overdose severity rises with dose, up to delirium, seizures and coma (282 cases)",
        pt: "A gravidade da overdose aumenta com a dose, até delirium, convulsões e coma (282 casos)"
      }
    },
    {
      ref: "NIH — Diphenhydramine (MedlinePlus)",
      url: "https://medlineplus.gov/druginfo/meds/a682539.html",
      desc: { en: "Clinical use and overdose warnings", pt: "Uso clínico e avisos de overdose" }
    }
  ]
});
