// Jurema Preta (Mimosa hostilis). What each field means: NOTES.md, "A substance".
substance({
  id: "jurema",
  cat: "psychedelic",
  color: "#9873b8",
  name: { en: "Jurema Preta (Mimosa hostilis)", pt: "Jurema Preta (Mimosa hostilis)" },
  aka: ["mimosa", "mimosa hostilis", "jurema preta", "tepezcohuite", "mimosa tenuiflora"],
  unit: { en: "g root bark (analog)", pt: "g casca da raiz (analógico)" },
  desc: {
    en: "Mimosa hostilis root bark from NE Brazil contains very high DMT concentrations. Central to the Jurema/Catimbó tradition. Requires harmala MAOI for oral activity.",
    pt: "Casca da raiz de Mimosa hostilis do NE do Brasil contém altíssimas concentrações de DMT. Central na tradição Jurema/Catimbó. Requer IMAO de harmala para atividade oral."
  },
  look: {
    forms: [
      { k: "bark", c: "#7a3b3f", en: "Reddish root bark", pt: "Casca avermelhada" },
      { k: "powder", c: "#8d5a6e", en: "Purple-brown powder", pt: "Pó marrom-arroxeado" },
      { k: "brew", c: "#5a1f24", en: "Dark red drink", pt: "Bebida vermelho-escura" }
    ],
    en: "Strips or shreds of fibrous root bark, reddish-brown outside and deep red to purple inside, or a fine purple-brown powder that stains skin and fabric. The traditional drink, vinho da jurema, is a dark red to brown, bitter liquid. The same bark is sold as tepezcohuite for dyeing and skin care.",
    pt: "Tiras ou lascas de casca de raiz fibrosa, marrom-avermelhadas por fora e de vermelho-escuras a roxas por dentro, ou um pó fino marrom-arroxeado que mancha pele e tecido. A bebida tradicional, o vinho da jurema, é um líquido amargo de vermelho-escuro a marrom. A mesma casca é vendida como tepezcohuite para tingir e para a pele.",
    warn: {
      en: "The bark alone and a drink that also contains an MAOI plant act very differently, yet look alike. Bark sold for dyeing or cosmetics is not checked for purity or safe consumption.",
      pt: "A casca sozinha e uma bebida que também leva uma planta com IMAO agem de formas muito diferentes, mas são parecidas. Casca vendida para tingir ou para cosméticos não passa por controle de pureza nem de segurança para consumo."
    }
  },
  doses: [
    {
      id: "low",
      range: "3-5g root bark",
      fx: {
        en: "Warmth, slight heaviness and gentle colour enhancement, with soft patterns behind closed eyes. Emotions feel closer and thoughts turn inward. Nausea is common, and awareness of the surroundings remains.",
        pt: "Calor, leve peso no corpo e discreto realce de cores, com padrões suaves de olhos fechados. As emoções ficam mais próximas e os pensamentos se voltam para dentro. Náusea é comum, e a noção do ambiente continua."
      },
      m: [2, 3, 3, 3, 2, 3, 3, 4, 4, 2, 3, 2, 1, 1, 2, 2, 3, 3, 3, 2, 4]
    },
    {
      id: "med",
      range: "8-15g root bark",
      fx: {
        en: "Strong visions with closed eyes, emotional release and, in traditional settings, a sense of contact with spirits or ancestors. The effects come in waves over several hours and usually include vomiting. The self feels less solid, and fear can appear without warning.",
        pt: "Visões fortes de olhos fechados, descarga emocional e, em contextos tradicionais, sensação de contato com espíritos ou ancestrais. Os efeitos vêm em ondas por várias horas e em geral incluem vômito. O eu parece menos sólido, e o medo pode surgir sem aviso."
      },
      m: [4, 5, 5, 4, 3, 2, 3, 5, 5, 4, 4, 3, 1, 2, 3, 2, 4, 5, 1, 2, 4]
    },
    {
      id: "high",
      range: "20g+ root bark",
      fx: {
        en: "Reality is replaced by visions for long stretches. People may be unable to speak, stand or tell what is real, while purging heavily. The experience can feel sacred or terrifying, and taking it in may take days.",
        pt: "A realidade é substituída por visões por longos períodos. A pessoa pode não conseguir falar, ficar em pé ou distinguir o que é real, enquanto vomita muito. A experiência pode parecer sagrada ou aterrorizante, e assimilá-la pode levar dias."
      },
      m: [4, 5, 5, 4, 4, 1, 2, 5, 5, 5, 5, 4, 1, 3, 4, 3, 5, 5, 0, 3, 3]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Common at every dose, partly from the tannins in the bark. Severe at high doses."],
      pt: ["Náusea e vômito", "Comuns em qualquer dose, em parte pelos taninos da casca. Severos em doses altas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Trembling and chills", "Shaking and cold skin while the effects build."],
      pt: ["Tremores e calafrios", "Tremor e pele fria enquanto os efeitos sobem."]
    },
    {
      l: "123",
      d: 0,
      en: ["Emotional sensitivity", "Strong feelings and old memories surface easily."],
      pt: ["Sensibilidade emocional", "Sentimentos fortes e memórias antigas surgem com facilidade."]
    },
    {
      l: "23",
      d: 0,
      en: ["Raised heart rate and blood pressure", "Moderate in most people, risky with heart disease."],
      pt: ["Frequência cardíaca e pressão elevadas", "Aumento moderado na maioria das pessoas, arriscado com doença cardíaca."]
    },
    {
      l: "23",
      d: 0,
      en: ["Fear", "Visions can turn threatening. Calm company and a safe place help."],
      pt: ["Medo", "As visões podem ficar ameaçadoras. Companhia calma e lugar seguro ajudam."]
    },
    {
      l: "23",
      d: 0,
      en: ["Loosening of the self", "Softening at medium doses, full ego dissolution at high ones."],
      pt: ["Afrouxamento do eu", "Suavização em doses médias, dissolução completa do ego em doses altas."]
    },
    {
      l: "3",
      d: 0,
      en: ["Loss of contact with reality", "For periods the person cannot respond or move safely and needs a sober helper."],
      pt: [
        "Perda de contato com a realidade",
        "Por períodos a pessoa não responde nem se move com segurança e precisa de alguém sóbrio."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous with many medicines",
        "When an MAOI plant is part of it, antidepressants, tramadol, DXM, MDMA and stimulants can cause serotonin syndrome or a blood pressure crisis. Call an ambulance."
      ],
      pt: [
        "Perigosa com muitos remédios",
        "Quando há uma planta com IMAO, antidepressivos, tramadol, DXM, MDMA e estimulantes podem causar síndrome serotoninérgica ou crise de pressão. Chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Reaction to some foods",
        "With an MAOI, aged, cured or fermented foods can raise blood pressure sharply. A sudden pounding headache is the warning sign and needs emergency care."
      ],
      pt: [
        "Reação a alguns alimentos",
        "Com um IMAO, alimentos curados ou fermentados podem elevar muito a pressão. Dor de cabeça súbita e latejante é o sinal de alerta e exige socorro."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 8, med: 18, high: 28 },
    { t: "1h", low: 30, med: 52, high: 68 },
    { t: "1.5h", low: 52, med: 72, high: 82 },
    { t: "2h", low: 62, med: 80, high: 88 },
    { t: "2.5h", low: 58, med: 75, high: 85 },
    { t: "3h", low: 50, med: 65, high: 78 },
    { t: "3.5h", low: 38, med: 52, high: 65 },
    { t: "4h", low: 24, med: 36, high: 50 },
    { t: "5h", low: 4, med: 10, high: 20 },
    { t: "6h", low: 0, med: 0, high: 4 },
    { t: "7h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Tryptamine psychedelic (botanical)", pt: "Psicodélico triptamínico (botânico)" },
    mechanism: { en: "DMT (5-HT2A agonist) requires oral MAOI", pt: "DMT (agonista 5-HT2A) requer IMAO oral" },
    onset: { en: "30-60 min", pt: "30-60 min" },
    peak: { en: "1.5-3 hours", pt: "1,5-3 horas" },
    duration: { en: "3-5 hours", pt: "3-5 horas" },
    durationMin: 300,
    halfLife: { en: "~2-4 hours", pt: "~2-4 horas" },
    roa: { en: "Oral (with harmala MAOI)", pt: "Oral (com IMAO de harmala)" },
    tolerance: {
      en: "Cross-tolerant with the classic psychedelics; the DMT itself builds little tolerance",
      pt: "Tolerância cruzada com os psicodélicos clássicos; o DMT em si quase não gera tolerância"
    },
    toxicity: {
      en: "Low; dietary restrictions needed; serotonin syndrome risk with SSRIs",
      pt: "Baixa; restrições dietéticas necessárias; risco de síndrome serotoninérgica com ISRS"
    },
    firstUse: { en: "Millennia of Jurema tradition in NE Brazil", pt: "Milênios de tradição Jurema no NE do Brasil" },
    legal: { en: "Plant legal in Brazil; DMT extraction controlled", pt: "Planta legal no Brasil; extração de DMT é controlada" },
    dep: 1,
    toxScore: 2
  },
  mixing: ["psych", "needs_maoi", "sero_strong", "nausea"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "No organ damage or characteristic physical injury is documented, and centuries of ritual use in the Brazilian Northeast provide reassuring observational evidence. As with ayahuasca, the lasting hazard is the MAOI interaction profile rather than tissue damage.",
    pt: "Nenhum dano a órgãos ou lesão física característica é documentado, e séculos de uso ritual no Nordeste brasileiro fornecem evidência observacional tranquilizadora. Como na ayahuasca, o perigo duradouro é o perfil de interação do IMAO, não dano tecidual."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Ott (1994) — Ayahuasca Analogues",
      url: "https://openlibrary.org/works/OL2178433W",
      desc: {
        en: "Pioneering study of DMT-containing plant analogs including Mimosa hostilis",
        pt: "Estudo pioneiro de análogos vegetais contendo DMT incluindo Mimosa hostilis"
      }
    },
    {
      ref: "Labate & MacRae, eds. (2010) — Ayahuasca, Ritual and Religion in Brazil",
      url: "https://openlibrary.org/works/OL18549351W",
      desc: { en: "Cultural context of ayahuasca in Brazil", pt: "Contexto cultural da ayahuasca no Brasil" }
    }
  ]
});
