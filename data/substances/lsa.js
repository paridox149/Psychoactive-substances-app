// LSA (Woodrose / Morning Glory) / LSA (Woodrose / Glória-da-manhã). What each field means: NOTES.md, "A substance".
substance({
  id: "lsa",
  cat: "psychedelic",
  color: "#9a86d8",
  name: { en: "LSA (Woodrose / Morning Glory)", pt: "LSA (Woodrose / Glória-da-manhã)" },
  aka: [
    "woodrose",
    "morning glory",
    "hawaiian baby woodrose",
    "ololiuhqui",
    "ergine",
    "glória da manhã",
    "glória-da-manhã",
    "corriola"
  ],
  unit: { en: "seeds", pt: "sementes" },
  desc: {
    en: "Ergine (d-lysergic acid amide), a naturally occurring ergoline found in Hawaiian Baby Woodrose and Morning Glory seeds. Chemically related to LSD but far gentler and more sedating/dreamy, with a heavy body load: strong nausea, vasoconstriction and drowsiness. Seeds are often coated with toxic fungicides and dose wildly between batches.",
    pt: "Ergina (amida do ácido d-lisérgico), uma ergolina natural presente nas sementes de Hawaiian Baby Woodrose e glória-da-manhã. Quimicamente relacionada ao LSD, mas muito mais suave e sedativa/onírica, com forte carga corporal: náusea intensa, vasoconstrição e sonolência. As sementes costumam ser revestidas com fungicidas tóxicos e variam muito de dose entre lotes."
  },
  look: {
    forms: [
      { k: "seeds", c: "#8b6a45", en: "Woodrose seeds", pt: "Sementes de woodrose" },
      { k: "seeds_small", c: "#2a2320", en: "Morning glory seeds", pt: "Sementes de glória-da-manhã" }
    ],
    en: "Hawaiian baby woodrose seeds are about the size of a small pea, hard, rounded with a flat side, and covered in tan to dark-brown fuzz. Morning glory seeds are much smaller, black to dark brown and wedge-shaped, like tiny orange segments. Both are sold as garden seeds or in small ‘ethnobotanical’ packets.",
    pt: "As sementes de Hawaiian baby woodrose têm o tamanho de uma ervilha pequena, são duras, arredondadas com um lado plano e cobertas por uma penugem de bege a marrom-escura. As de glória-da-manhã são bem menores, de pretas a marrom-escuras, em forma de cunha, como gominhos minúsculos de laranja. As duas são vendidas como sementes de jardim ou em pacotinhos “etnobotânicos”.",
    warn: {
      en: "Garden seeds are often treated with fungicide or insecticide, which is poisonous, sometimes with no visible sign. Strength varies several-fold between batches and even between single seeds, so counting seeds does not measure a dose.",
      pt: "Sementes de jardim costumam ser tratadas com fungicida ou inseticida, que são tóxicos, às vezes sem nenhum sinal visível. A força pode ser várias vezes maior de um lote para outro e até de uma semente para outra, então contar sementes não mede a dose."
    }
  },
  doses: [
    {
      id: "low",
      range: "HBW ~1–3 seeds",
      fx: {
        en: "A sleepy, dreamy calm with heavy eyelids and a mild lift in mood. Edges soften, daydreams turn vivid and most people want to lie down. It resembles a sedated reverie more than a classic trip, and a queasy stomach usually comes with it.",
        pt: "Uma calma sonolenta e sonhadora, com pálpebras pesadas e leve melhora do humor. Os contornos ficam suaves, a imaginação fica viva e a maioria quer se deitar. Parece mais sonhar acordado, com sono, do que uma viagem clássica, e o estômago enjoado costuma vir junto."
      },
      m: [2, 1, 1, 2, 2, 4, 3, 3, 2, 0, 2, 1, 0, 3, 3, 3, 3, 2, 3, 2, 2]
    },
    {
      id: "med",
      range: "HBW ~4–6 seeds",
      fx: {
        en: "Dream-like psychedelia: images behind closed eyes, drifting thoughts and strong emotion, all under a thick layer of sedation. The body often dominates, with nausea, heavy limbs and cold hands and feet. Visuals with open eyes are mild compared with LSD.",
        pt: "Psicodelia com cara de sonho: imagens de olhos fechados, pensamentos à deriva e emoção forte, tudo sob uma camada grossa de sedação. O corpo muitas vezes domina, com náusea, membros pesados e mãos e pés frios. Os visuais de olhos abertos são leves em comparação com o LSD."
      },
      m: [3, 2, 3, 3, 3, 3, 3, 4, 3, 1, 3, 2, 0, 4, 4, 3, 4, 3, 2, 3, 2]
    },
    {
      id: "high",
      range: "HBW ~7–9 seeds",
      fx: {
        en: "Deep, sedated and sometimes dark dream states with heavy introspection and confusion. In practice the physical side takes over: repeated vomiting, cold, cramped limbs from narrowed blood vessels, and an exhausted body. Seed strength is so unpredictable that people often reach this level by accident.",
        pt: "Estados de sonho profundos, sedados e às vezes sombrios, com muita introspecção e confusão. Na prática, o lado físico toma conta: vômitos repetidos, membros frios e com cãibras pelo estreitamento dos vasos, e um corpo exausto. A força das sementes é tão imprevisível que muita gente chega a esse nível por acidente."
      },
      m: [4, 3, 4, 4, 3, 2, 2, 3, 4, 2, 4, 3, 0, 5, 5, 4, 5, 4, 1, 3, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Nausea and vomiting",
        "The best-known effect, starting within the first hour or two. Discomfort at light doses, forceful vomiting at medium and high ones."
      ],
      pt: [
        "Náusea e vômito",
        "O efeito mais conhecido, começando na primeira ou nas duas primeiras horas. Desconforto em doses baixas, vômitos fortes em doses médias e altas."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Heavy eyelids and slowed thinking at first, deep sedation with more. Driving is unsafe at any dose."],
      pt: [
        "Sonolência",
        "Pálpebras pesadas e raciocínio lento no início, sedação profunda em doses maiores. Dirigir é inseguro em qualquer dose."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Cold, tingling hands and feet",
        "LSA narrows the blood vessels, so less warm blood reaches the fingers and toes. They feel cold, numb or crampy."
      ],
      pt: [
        "Mãos e pés frios e formigando",
        "O LSA estreita os vasos sanguíneos, então menos sangue quente chega aos dedos. Eles ficam frios, dormentes ou com cãibras."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Stomach pain", "Cramps and a bloated, heavy stomach, partly from the seed material itself."],
      pt: ["Dor de estômago", "Cólicas e estômago inchado e pesado, em parte pelo próprio material da semente."]
    },
    {
      l: "23",
      d: 0,
      en: ["Restless, aching legs", "Reduced blood flow and tension make the legs ache and hard to keep still."],
      pt: ["Pernas inquietas e doloridas", "A circulação reduzida e a tensão fazem as pernas doerem e dificultam ficar parado."]
    },
    {
      l: "23",
      d: 0,
      en: ["Disorientation", "Losing track of time and place in a half-asleep state. At high doses this becomes real confusion."],
      pt: ["Desorientação", "Perder a noção de tempo e lugar num estado meio adormecido. Em doses altas vira confusão de verdade."]
    },
    {
      l: "3",
      d: 0,
      en: ["Anxiety and dark mood", "Heavy sedation with a sick body can turn thoughts gloomy or fearful."],
      pt: [
        "Ansiedade e humor sombrio",
        "Sedação pesada com o corpo passando mal pode deixar os pensamentos sombrios ou assustados."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Circulation trouble",
        "Fingers or toes that turn white or blue and stay painful or numb need medical care. The strain is greatest with heart or circulation disease and with other drugs that narrow the vessels."
      ],
      pt: [
        "Problema de circulação",
        "Dedos que ficam brancos ou azulados e continuam doloridos ou dormentes exigem atendimento médico. O risco é maior com doença cardíaca ou circulatória e com outras drogas que estreitam os vasos."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Risk in pregnancy",
        "LSA is related to the ergot drugs that make the uterus contract, so it is dangerous during pregnancy."
      ],
      pt: [
        "Risco na gravidez",
        "O LSA é parente dos medicamentos do ergot, que fazem o útero contrair, então é perigoso durante a gravidez."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 10, med: 15, high: 20 },
    { t: "1h", low: 28, med: 40, high: 50 },
    { t: "2h", low: 50, med: 68, high: 80 },
    { t: "3h", low: 54, med: 74, high: 86 },
    { t: "4h", low: 48, med: 68, high: 80 },
    { t: "5h", low: 38, med: 56, high: 70 },
    { t: "6h", low: 26, med: 42, high: 56 },
    { t: "7h", low: 15, med: 28, high: 42 },
    { t: "8h", low: 6, med: 16, high: 28 },
    { t: "10h", low: 0, med: 5, high: 12 },
    { t: "12h", low: 0, med: 0, high: 3 },
    { t: "14h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Psychedelic ergoline (natural LSD analogue)", pt: "Ergolina psicodélica (análogo natural do LSD)" },
    mechanism: {
      en: "5-HT2A agonist (and broad serotonergic/adrenergic activity)",
      pt: "Agonista 5-HT2A (e ampla atividade serotoninérgica/adrenérgica)"
    },
    onset: { en: "30 min – 2 hours (heavy nausea)", pt: "30 min – 2 horas (náusea intensa)" },
    peak: { en: "2–4 hours", pt: "2–4 horas" },
    duration: { en: "6–10 hours", pt: "6–10 horas" },
    durationMin: 600,
    halfLife: { en: "Not well characterised", pt: "Não bem caracterizada" },
    roa: { en: "Oral (seeds chewed or as cold-water extract)", pt: "Oral (sementes mastigadas ou extrato em água fria)" },
    tolerance: {
      en: "Rapid; cross-tolerant with LSD, psilocybin and mescaline",
      pt: "Rápida; tolerância cruzada com LSD, psilocibina e mescalina"
    },
    toxicity: {
      en: "Strong vasoconstriction (risk for circulatory issues); seed-coating fungicides cause extra toxicity/nausea; uterine stimulant (avoid in pregnancy)",
      pt: "Vasoconstrição forte (risco para problemas circulatórios); fungicidas no revestimento causam toxicidade/náusea extra; estimulante uterino (evitar na gravidez)"
    },
    firstUse: { en: "Traditional Mesoamerican use (ololiuhqui)", pt: "Uso tradicional mesoamericano (ololiuhqui)" },
    legal: {
      en: "LSA controlled in some countries; seeds widely sold (grey area)",
      pt: "LSA controlada em alguns países; sementes vendidas amplamente (área cinzenta)"
    },
    dep: 0,
    toxScore: 2
  },
  reagents: [{ r: "Ehrlich", en: "Purple (indole positive)", pt: "Roxo (indol positivo)", c: "#6e2f6a" }],
  mixing: ["psych", "sero_mild", "vaso", "nausea"],
  longTerm: {
    sev: 1,
    kind: "vascular",
    en: "The ergoline alkaloids constrict blood vessels, and sustained heavy use raises a theoretical risk of ergotism — reduced circulation to fingers and toes. Direct evidence in LSA users is thin. Morning glory seeds sold for planting are often treated with fungicide, which is its own cumulative hazard.",
    pt: "Os alcaloides ergolínicos contraem vasos sanguíneos, e o uso pesado sustentado levanta risco teórico de ergotismo — circulação reduzida em dedos das mãos e pés. A evidência direta em usuários de LSA é escassa. Sementes de glória-da-manhã vendidas para plantio costumam vir tratadas com fungicida, um perigo cumulativo próprio."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Paulke et al. (2015) — Forensic Science International",
      url: "https://doi.org/10.1016/j.forsciint.2015.02.011",
      desc: {
        en: "Alkaloids in Hawaiian baby woodrose seeds: content varies and users cannot predict it",
        pt: "Alcaloides das sementes de Argyreia nervosa: o teor varia e o usuário não tem como prever"
      }
    },
    {
      ref: "Klinke et al. (2010) — Forensic Science International",
      url: "https://doi.org/10.1016/j.forsciint.2009.11.017",
      desc: {
        en: "Two intoxications after eating woodrose seeds, one fatal (fall from a building)",
        pt: "Duas intoxicações por sementes de Argyreia nervosa, uma delas fatal (queda de um prédio)"
      }
    }
  ]
});
