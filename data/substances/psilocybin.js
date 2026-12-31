// Psilocybin / Psilocibina. What each field means: NOTES.md, "A substance".
substance({
  id: "psilocybin",
  cat: "psychedelic",
  color: "#78c878",
  name: { en: "Psilocybin", pt: "Psilocibina" },
  aka: ["shrooms", "mushrooms", "magic mushrooms", "cogumelo", "psilocibina", "boomers", "psilocybe"],
  unit: { en: "g dried mushrooms", pt: "g cogumelos secos" },
  desc: {
    en: "Tryptamine prodrug in 'magic mushrooms'. Converts to psilocin and acts on 5-HT2A receptors, producing introspective, emotional, and visionary states.",
    pt: "Pró-fármaco triptamínico nos 'cogumelos mágicos'. Converte-se em psilocina e age nos receptores 5-HT2A, produzindo estados introspectivos, emocionais e visionários."
  },
  look: {
    forms: [
      { k: "mushroom", c: "#b98d5a|#efe3cf", en: "Fresh mushrooms", pt: "Cogumelos frescos" },
      { k: "dried_mushroom", c: "#a98256|#d9c7a6", en: "Dried mushrooms", pt: "Cogumelos secos" },
      { k: "powder", c: "#c8ab82", en: "Beige powder", pt: "Pó bege" },
      { k: "edible", c: "#5b3a26", en: "Chocolate, gummies", pt: "Chocolate, gomas" }
    ],
    en: "Dried mushrooms are light brown to whitish, shrivelled and brittle, with thin stems, small caps and blue or blue-grey stains where they were handled. Fresh ones have pale stems and a golden to brown cap. They also turn up as beige powder in capsules, as walnut-like truffles, and ground into chocolate or gummies. The smell is earthy and the taste bitter and floury.",
    pt: "Os cogumelos secos vão do marrom-claro ao esbranquiçado, murchos e quebradiços, com talos finos, chapéus pequenos e manchas azuis ou azul-acinzentadas onde foram tocados. Os frescos têm talo claro e chapéu de dourado a marrom. Também aparecem como pó bege em cápsulas, como trufas parecidas com nozes e moídos em chocolates ou gomas. O cheiro é de terra e o gosto, amargo e farinhento.",
    warn: {
      en: "Blue stains do not prove a mushroom is safe: deadly species such as Galerina can grow in similar places and look alike. Shop-bought ‘magic mushroom’ sweets have been tested and found to contain other, undeclared drugs instead of psilocybin.",
      pt: "Manchas azuis não provam que o cogumelo é seguro: espécies mortais, como as Galerina, podem crescer em lugares parecidos e ter aspecto semelhante. Doces de “cogumelo mágico” vendidos em lojas já foram testados e continham outras drogas não declaradas no lugar da psilocibina."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–2g",
      fx: {
        en: "Mood lifts softly and the senses feel closer: music has more texture, colours look warmer, and touch can seem new. Thoughts turn inward and emotions sit near the surface, but people stay oriented and able to talk. Some mostly feel dreamy and a little sleepy.",
        pt: "O humor sobe com suavidade e os sentidos parecem mais próximos: a música ganha textura, as cores ficam mais quentes e o toque pode parecer novo. Os pensamentos se voltam para dentro e as emoções ficam à flor da pele, mas a pessoa continua orientada e capaz de conversar. Algumas se sentem sobretudo sonhadoras e com um pouco de sono."
      },
      m: [2, 2, 2, 2, 2, 4, 3, 3, 3, 1, 2, 1, 0, 1, 1, 1, 2, 2, 3, 1, 3]
    },
    {
      id: "med",
      range: "2.5–3.5g",
      fx: {
        en: "Walls and patterns breathe and flow, closed eyes fill with moving shapes, and feelings become large and quick to change. Thoughts connect in unusual ways, which can feel meaningful or simply confusing. The line between the self and the surroundings starts to blur, and time stretches or loops. Laughter, tears and unease can follow each other within minutes.",
        pt: "Paredes e padrões respiram e fluem, os olhos fechados se enchem de formas em movimento e os sentimentos ficam grandes e mudam rápido. Os pensamentos se ligam de formas incomuns, o que pode parecer significativo ou só confuso. O limite entre a pessoa e o ambiente começa a borrar, e o tempo se estica ou entra em loop. Riso, choro e desconforto podem se alternar em minutos."
      },
      m: [4, 4, 4, 3, 3, 3, 3, 4, 4, 3, 4, 3, 0, 2, 2, 1, 3, 4, 2, 2, 4]
    },
    {
      id: "high",
      range: "4–5g+",
      fx: {
        en: "Ordinary reality can drop away completely. People report merging with their surroundings, losing the sense of being a person, reliving memories or feeling that they are dying. It can be deeply meaningful, terrifying, or both within the same hour. Nobody at this level can look after themselves, so a sober person needs to stay until it is over.",
        pt: "A realidade comum pode sumir por completo. As pessoas relatam se fundir com o ambiente, perder a sensação de ser alguém, reviver memórias ou sentir que estão morrendo. Pode ser profundamente significativo, aterrorizante ou as duas coisas na mesma hora. Ninguém consegue cuidar de si nesse nível, então uma pessoa sóbria precisa ficar até o fim."
      },
      m: [4, 5, 5, 4, 3, 1, 2, 4, 5, 5, 5, 4, 0, 3, 3, 2, 3, 5, 0, 2, 4]
    }
  ],
  micro: {
    range: "0.1–0.4g dried (~1/10 dose)",
    char: {
      en: "Sub-perceptual: no visible trip. Subtle mood, focus and emotional-openness effects. Evidence is mixed and mostly anecdotal; effects and consistency vary by mushroom.",
      pt: "Sub-perceptual: sem viagem visível. Efeitos sutis de humor, foco e abertura emocional. Evidência mista e principalmente anedótica; efeitos e consistência variam por cogumelo."
    }
  },
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Nausea",
        "Queasiness in the first hour is common, partly because the mushroom itself is hard to digest. Vomiting is more likely at high doses."
      ],
      pt: [
        "Náusea",
        "Enjoo na primeira hora é comum, em parte porque o próprio cogumelo é difícil de digerir. O vômito é mais provável em doses altas."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Yawning and drowsiness", "Frequent yawning and waves of heaviness, especially during the rise and at light doses."],
      pt: ["Bocejos e sonolência", "Bocejos frequentes e ondas de peso no corpo, sobretudo na subida e em doses baixas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Wide pupils", "Pupils open wide and bright light becomes uncomfortable until the effects fade."],
      pt: ["Pupilas dilatadas", "As pupilas se abrem e a luz forte incomoda até os efeitos passarem."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Emotional sensitivity",
        "Feelings are amplified at every dose. With more, grief, fear or old trauma can surface suddenly and feel impossible to stop until the drug wears off."
      ],
      pt: [
        "Sensibilidade emocional",
        "Os sentimentos são amplificados em qualquer dose. Em doses mais altas, luto, medo ou traumas antigos podem surgir de repente e parecer impossíveis de conter até a droga passar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Confusion and disorientation",
        "Losing the thread of thoughts or forgetting that a drug was taken. At high doses it can continue into the comedown."
      ],
      pt: [
        "Confusão e desorientação",
        "Perder o fio do pensamento ou esquecer que tomou uma droga. Em doses altas pode continuar durante a descida."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Chills, sweating and trembling",
        "The body’s temperature sense swings, so people shiver and sweat in turn. A blanket and calm surroundings usually help."
      ],
      pt: [
        "Calafrios, suor e tremores",
        "A sensação de temperatura oscila, então a pessoa treme de frio e sua alternadamente. Um cobertor e um ambiente calmo costumam ajudar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Time loops",
        "A feeling of being stuck in one repeating moment, or strong déjà vu. Harmless in itself but frightening when unexpected."
      ],
      pt: [
        "Loops de tempo",
        "Sensação de estar preso em um momento que se repete, ou déjà vu forte. Inofensivo por si só, mas assustador para quem não espera."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Anxiety or panic",
        "Fear can rise quickly, often from fighting the experience or from a tense setting. It fades as the drug does."
      ],
      pt: [
        "Ansiedade ou pânico",
        "O medo pode subir rápido, muitas vezes por tentar lutar contra a experiência ou por um ambiente tenso. Diminui junto com a droga."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Headache the next day",
        "A dull headache within a day of use is common, more so with higher doses, and usually clears on its own."
      ],
      pt: [
        "Dor de cabeça no dia seguinte",
        "Uma dor de cabeça leve até o dia seguinte é comum, mais em doses altas, e costuma passar sozinha."
      ]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Ego dissolution",
        "The sense of being a separate person disappears. It may feel peaceful or exactly like dying, and it is temporary either way."
      ],
      pt: [
        "Dissolução do ego",
        "A sensação de ser uma pessoa separada desaparece. Pode ser pacífica ou parecer exatamente com morrer, e é temporária nos dois casos."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Accidents",
        "Most serious harm comes from falls, traffic, water or walking off while unaware of danger, not from the drug’s toxicity. Someone sober has to stay until it is over."
      ],
      pt: [
        "Acidentes",
        "O dano grave vem quase sempre de quedas, trânsito, água ou sair andando sem noção de perigo, não da toxicidade da droga. Alguém sóbrio precisa ficar até o fim."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Temporary paralysis",
        "Some species that grow on wood can leave muscles weak for hours, sometimes into the next day. At least one patient needed a breathing machine. Trouble swallowing or breathing is an emergency."
      ],
      pt: [
        "Paralisia temporária",
        "Algumas espécies que crescem em madeira podem deixar os músculos fracos por horas, às vezes até o dia seguinte. Ao menos um paciente precisou de aparelho para respirar. Dificuldade para engolir ou respirar é emergência."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Sudden heart problems",
        "A few people, one of them 18 years old, had a heart attack, a dangerous heart rhythm or sudden weakness of the heart muscle after these mushrooms. Such reports are rare. Chest pain, fainting or trouble breathing is an emergency."
      ],
      pt: [
        "Problemas cardíacos súbitos",
        "Algumas pessoas, uma delas com 18 anos, tiveram infarto, arritmia perigosa ou fraqueza súbita do músculo do coração depois desses cogumelos. Esses relatos são raros. Dor no peito, desmaio ou falta de ar é emergência."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 5, med: 8, high: 10 },
    { t: "1h", low: 25, med: 38, high: 45 },
    { t: "1.5h", low: 45, med: 65, high: 78 },
    { t: "2h", low: 55, med: 80, high: 92 },
    { t: "2.5h", low: 52, med: 78, high: 90 },
    { t: "3h", low: 45, med: 70, high: 85 },
    { t: "4h", low: 28, med: 50, high: 68 },
    { t: "5h", low: 12, med: 25, high: 40 },
    { t: "6h", low: 3, med: 8, high: 20 },
    { t: "7h", low: 0, med: 2, high: 8 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Tryptamine psychedelic", pt: "Psicodélico triptamínico" },
    mechanism: { en: "5-HT2A agonist (via psilocin)", pt: "Agonista 5-HT2A (via psilocina)" },
    onset: { en: "20–40 min", pt: "20–40 min" },
    peak: { en: "1.5–2.5 hours", pt: "1,5–2,5 horas" },
    duration: { en: "4–7 hours", pt: "4–7 horas" },
    durationMin: 420,
    halfLife: { en: "~50 min (psilocin ~1.5h)", pt: "~50 min (psilocina ~1,5h)" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Rapid; cross-tolerant with LSD & mescaline", pt: "Rápida; tolerância cruzada com LSD e mescalina" },
    toxicity: { en: "Very high safety margin", pt: "Margem de segurança muito alta" },
    firstUse: { en: "Ancient (Mesoamerican use)", pt: "Antiga (uso mesoamericano)" },
    legal: {
      en: "Controlled in most countries; decriminalized in some areas",
      pt: "Controlada na maioria; descriminalizada em algumas áreas"
    },
    dep: 1,
    toxScore: 1
  },
  reagents: [
    { r: "Ehrlich", en: "Purple (indole positive)", pt: "Roxo (indol positivo)", c: "#7a2f6a" },
    { r: "Marquis", en: "Yellow/orange (weak)", pt: "Amarelo/laranja (fraco)", c: "#d39a3a" }
  ],
  mixing: ["psych", "sero_mild"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "No organ damage, neurotoxicity or characteristic physical injury from long-term use is documented. Rare reports describe acute kidney injury after use. In one case with a confirmed mushroom (Psilocybe cubensis), the kidneys recovered fully. HPPD — persistent visual disturbance — is possible but rare. The realistic long-term risks are psychological rather than physical.",
    pt: "Nenhum dano a órgãos, neurotoxicidade ou lesão física característica por uso prolongado é documentado. Relatos raros descrevem lesão aguda dos rins depois do uso. Em um caso com o cogumelo confirmado (Psilocybe cubensis), os rins se recuperaram por completo. HPPD — distúrbio visual persistente — é possível, mas raro. Os riscos reais de longo prazo são psicológicos, não físicos."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Griffiths et al. (2006) — Psychopharmacology",
      url: "https://doi.org/10.1007/s00213-006-0457-5",
      desc: {
        en: "Landmark double-blind study on psilocybin and mystical experience",
        pt: "Estudo duplo-cego marcante sobre psilocibina e experiência mística"
      }
    },
    {
      ref: "Carhart-Harris et al. (2016) — Lancet Psychiatry",
      url: "https://doi.org/10.1016/S2215-0366(16)30065-7",
      desc: { en: "Psilocybin for treatment-resistant depression", pt: "Psilocibina para depressão resistente ao tratamento" }
    },
    {
      ref: "Davis et al. (2021) — JAMA Psychiatry",
      url: "https://doi.org/10.1001/jamapsychiatry.2020.3285",
      desc: {
        en: "Effects of psilocybin-assisted therapy on major depressive disorder",
        pt: "Efeitos da terapia assistida por psilocibina no transtorno depressivo maior"
      }
    },
    {
      ref: "Silvester et al. (2026) — Clinical Toxicology",
      url: "https://doi.org/10.1080/15563650.2026.2640196",
      desc: {
        en: "Three patients with temporary paralysis: one on a breathing machine, another with sudden weakness of the heart muscle",
        pt: "Três pacientes com paralisia temporária: um com aparelho para respirar, outro com fraqueza súbita do músculo do coração"
      }
    },
    {
      ref: "Beck et al. (2025) — Toxicon",
      url: "https://doi.org/10.1016/j.toxicon.2025.108450",
      desc: {
        en: "Survey on temporary paralysis after species that grow on wood",
        pt: "Pesquisa sobre a paralisia temporária depois de espécies que crescem em madeira"
      }
    },
    {
      ref: "Austin et al. (2019) — Medical Mycology Case Reports",
      url: "https://doi.org/10.1016/j.mmcr.2018.12.007",
      desc: {
        en: "Acute kidney injury after confirmed Psilocybe cubensis, with full recovery",
        pt: "Lesão aguda dos rins depois de Psilocybe cubensis confirmado, com recuperação completa"
      }
    },
    {
      ref: "Oo et al. (2025) — Cureus",
      url: "https://doi.org/10.7759/cureus.96718",
      desc: {
        en: "Fatal case with acute kidney injury; species not named, LSD and alcohol also taken",
        pt: "Caso fatal com lesão aguda dos rins; espécie não informada, LSD e álcool também usados"
      }
    },
    {
      ref: "Borowiak et al. (1998) — Clinical Toxicology",
      url: "https://doi.org/10.3109/15563659809162584",
      desc: {
        en: "Heart attack and disturbed heart rhythm in an 18-year-old",
        pt: "Infarto e arritmia em um jovem de 18 anos"
      }
    },
    {
      ref: "Kotts et al. (2022) — BMJ Case Reports",
      url: "https://doi.org/10.1136/bcr-2021-245863",
      desc: {
        en: "Sudden weakness of the heart muscle, with fluid in the lungs",
        pt: "Fraqueza súbita do músculo do coração, com líquido nos pulmões"
      }
    },
    {
      ref: "Bae et al. (2023) — Cureus",
      url: "https://doi.org/10.7759/cureus.38669",
      desc: {
        en: "Cardiac arrest; the patient also took a stimulant medicine and had an iron disorder",
        pt: "Parada cardíaca; o paciente também tomava um remédio estimulante e tinha uma doença do ferro"
      }
    }
  ]
});
