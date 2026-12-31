// GHB. What each field means: NOTES.md, "A substance".
substance({
  id: "ghb",
  cat: "depressant",
  color: "#78d0b8",
  name: { en: "GHB", pt: "GHB" },
  aka: ["g", "liquid ecstasy", "ghb", "gbl", "liquid g", "goop"],
  unit: { en: "grams oral", pt: "gramas oral" },
  desc: {
    en: "Gamma-hydroxybutyrate — an endogenous CNS depressant and GABA-B / GHB-receptor agonist. Recreationally produces dose-sensitive euphoria and sedation with a very narrow safety margin. Never re-dose before fully sober and never combine with alcohol — the two account for most GHB deaths.",
    pt: "Gama-hidroxibutirato — depressor endógeno do SNC e agonista GABA-B / receptor GHB. Recreativamente produz euforia e sedação dose-dependente com margem de segurança muito estreita. Nunca redose antes de ficar totalmente sóbrio e nunca combine com álcool — os dois causam a maioria das mortes por GHB."
  },
  look: {
    forms: [
      { k: "vial", c: "#e8f3f4", en: "Clear liquid", pt: "Líquido transparente" },
      { k: "vial", c: "#7db7e8", en: "Dyed blue", pt: "Tingido de azul" },
      { k: "powder", c: "#f7f6f3", en: "White powder (rare)", pt: "Pó branco (raro)" }
    ],
    en: "A clear, colourless liquid that looks exactly like water. It is kept in small vials, droppers or reused drink bottles, and is sometimes dyed blue as a warning. Less often it is a white powder. GBL, which turns into GHB in the body, is a clear liquid too.",
    pt: "Um líquido transparente e incolor, idêntico à água. Fica em frasquinhos, conta-gotas ou garrafas reaproveitadas, e às vezes é tingido de azul como aviso. Mais raramente é um pó branco. O GBL, que vira GHB no corpo, também é um líquido transparente.",
    warn: {
      en: "Strength cannot be seen, and two identical bottles can differ several-fold. People have died after mistaking it for water. Never sip an unlabelled clear liquid to find out what it is. If a drink turns out salty or soapy for no reason, stop drinking it.",
      pt: "A força não se vê, e dois frascos idênticos podem diferir várias vezes. Gente já morreu por confundir com água. Nunca prove um líquido transparente sem rótulo para descobrir o que é. Se uma bebida estiver salgada ou com gosto de sabão sem motivo, pare de beber."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–1.5g",
      fx: {
        en: "Similar to a couple of alcoholic drinks: relaxed, warm, talkative and less inhibited, with light euphoria. Touch and music are more enjoyable and movements become a little loose. It comes on within half an hour and fades within a few hours.",
        pt: "Parecido com umas duas doses de álcool: relaxamento, calor, vontade de falar e menos inibição, com euforia leve. O toque e a música ficam mais agradáveis e os movimentos, um pouco soltos. Começa em até meia hora e passa em poucas horas."
      },
      m: [0, 0, 0, 2, 2, 4, 3, 3, 1, 0, 1, 0, 1, 2, 1, 1, 1, 2, 4, 2, 2]
    },
    {
      id: "med",
      range: "1.5–2.5g",
      fx: {
        en: "Strong euphoria, affection and loss of inhibition, with rising sleepiness, slurred speech and clumsiness. Some people forget parts of it. The gap between this state and sudden unconsciousness is among the smallest of any common drug, and alcohol or a second dose closes it.",
        pt: "Euforia forte, carinho e perda de inibição, com sono crescente, fala arrastada e falta de jeito. Algumas pessoas esquecem partes. A distância entre esse estado e a inconsciência súbita está entre as menores de qualquer droga comum, e álcool ou uma segunda dose acaba com ela."
      },
      m: [0, 0, 0, 2, 3, 3, 4, 3, 1, 1, 2, 1, 0, 3, 2, 2, 2, 3, 2, 2, 2]
    },
    {
      id: "high",
      range: "2.5g+ (overdose threshold)",
      fx: {
        en: "Consciousness can switch off within minutes, sometimes mid-sentence. The person cannot be woken, may jerk, vomit or lose bladder control, and breathes slowly. Many wake up abruptly a few hours later, but others choke or stop breathing, so being left to ‘sleep it off’ is not safe.",
        pt: "A consciência pode se apagar em minutos, às vezes no meio da frase. A pessoa não acorda, pode ter espasmos, vomitar ou perder o controle da bexiga, e respira devagar. Muitos acordam de repente algumas horas depois, mas outros engasgam ou param de respirar, então deixar “dormir para passar” não é seguro."
      },
      m: [0, 0, 0, 0, 1, 0, 2, 1, 0, 2, 3, 1, 0, 5, 4, 2, 4, 4, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dizziness", "Light-headedness and swaying, similar to drinking."],
      pt: ["Tontura", "Cabeça leve e balanço, parecido com beber."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "Slight at low doses. At high ones vomiting often comes together with loss of consciousness."],
      pt: ["Náusea e vômito", "Leves em doses baixas. Nas altas, o vômito muitas vezes vem junto com a perda de consciência."]
    },
    { l: "1", d: 0, en: ["Dry mouth", "Minor, and passes with the effect."], pt: ["Boca seca", "Leve, e passa com o efeito."] },
    {
      l: "12",
      d: 0,
      en: ["Confusion", "Losing track of the conversation or of how much was taken, which is how accidental redosing happens."],
      pt: ["Confusão", "Perder o fio da conversa ou a conta de quanto tomou, e é assim que acontece a redosagem acidental."]
    },
    {
      l: "23",
      d: 0,
      en: ["Sleepiness and clumsiness", "Heavy eyelids, stumbling and dropping things. Often the last warning before passing out."],
      pt: [
        "Sono e falta de jeito",
        "Pálpebras pesadas, tropeços e coisas caindo da mão. Muitas vezes é o último aviso antes de apagar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Memory gaps",
        "Whole stretches can be missing. This is also why GHB is used to drug victims of sexual assault and robbery."
      ],
      pt: [
        "Lapsos de memória",
        "Trechos inteiros podem sumir. Por isso o GHB também é usado para dopar vítimas de violência sexual e de roubo."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Jerking movements", "Sudden twitches of the arms, legs or face that can look like a seizure."],
      pt: ["Movimentos bruscos", "Espasmos súbitos de braços, pernas ou rosto que podem parecer uma convulsão."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Sudden unconsciousness",
        "The person drops without warning and cannot be woken. Recovery position, ambulance, and someone watching the breathing."
      ],
      pt: [
        "Inconsciência súbita",
        "A pessoa cai sem aviso e não acorda. Posição de recuperação, ambulância e alguém vigiando a respiração."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Choking and stopped breathing",
        "Vomit in the airway or breathing that slows too far causes most deaths. Lay the person on their side and call an ambulance."
      ],
      pt: [
        "Engasgo e parada da respiração",
        "Vômito nas vias aéreas ou respiração lenta demais causam a maioria das mortes. Deite a pessoa de lado e chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: ["Deadly with alcohol or sedatives", "Even one or two drinks can turn an ordinary dose into an overdose."],
      pt: ["Mortal com álcool ou sedativos", "Mesmo uma ou duas doses de bebida podem transformar uma dose comum em overdose."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Severe withdrawal after daily use",
        "It begins within hours and can bring delirium and seizures. It needs hospital care, not willpower."
      ],
      pt: [
        "Abstinência grave após uso diário",
        "Começa em poucas horas e pode trazer delírio e convulsões. Precisa de hospital, não de força de vontade."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 15, med: 22, high: 32 },
    { t: "30m", low: 38, med: 55, high: 68 },
    { t: "45m", low: 55, med: 75, high: 88 },
    { t: "1h", low: 52, med: 72, high: 85 },
    { t: "1.5h", low: 40, med: 58, high: 72 },
    { t: "2h", low: 26, med: 42, high: 58 },
    { t: "2.5h", low: 14, med: 26, high: 40 },
    { t: "3h", low: 5, med: 12, high: 24 },
    { t: "4h", low: 0, med: 4, high: 10 },
    { t: "5h", low: 0, med: 0, high: 2 },
    { t: "6h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "CNS depressant", pt: "Depressor do SNC" },
    mechanism: { en: "GABA-B agonist + GHB receptor agonist", pt: "Agonista GABA-B + receptor GHB" },
    onset: { en: "15–30 min", pt: "15–30 min" },
    peak: { en: "45–90 min", pt: "45–90 min" },
    duration: { en: "1.5–3 hours", pt: "1,5–3 horas" },
    durationMin: 180,
    halfLife: { en: "~30 min", pt: "~30 min" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Builds with daily use; withdrawal can be life-threatening",
      pt: "Aumenta com uso diário; abstinência pode ser fatal"
    },
    toxicity: {
      en: "Very narrow safety margin; small dose difference between euphoria and unconsciousness",
      pt: "Margem de segurança muito estreita; pequena diferença entre euforia e inconsciência"
    },
    firstUse: {
      en: "First synthesised 1874; clinical research from 1960 (Laborit); medical use 1970s–80s",
      pt: "Sintetizado pela primeira vez em 1874; pesquisa clínica a partir de 1960 (Laborit); uso médico anos 1970–80"
    },
    legal: {
      en: "Schedule I (US); Class B in the UK since April 2022; medical exception (sodium oxybate)",
      pt: "Lista I (EUA); Classe B no Reino Unido desde abril de 2022; exceção médica (oxibato de sódio)"
    },
    dep: 3,
    toxScore: 5
  },
  reagents: [
    { r: "—", en: "Not detectable by common colour reagents", pt: "Não detectável por reagentes de cor comuns", c: "#6e6690" }
  ],
  mixing: ["gaba", "resp", "narrow_margin", "nausea"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "No organ damage, but daily use produces a dependence unlike any other: withdrawal begins within hours and can escalate to delirium and seizures that require hospital care and are potentially fatal. People dosing round the clock, including through the night, are the ones at risk.",
    pt: "Nenhum dano a órgãos, mas o uso diário produz uma dependência diferente de todas: a abstinência começa em horas e pode evoluir para delirium e convulsões que exigem hospital e podem ser fatais. Quem dosa o dia inteiro, inclusive de madrugada, é quem corre risco."
  },
  lasting: {
    sev: 2,
    kind: "none",
    txt: {
      en: "Repeated high-dose use and repeated GHB comas are linked to lasting memory and cognitive impairment",
      pt: "Uso repetido em altas doses e comas repetidos por GHB ligam-se a comprometimento duradouro de memória e cognição"
    }
  },
  sources: [
    {
      ref: "Carter et al. (2009) — Drug and Alcohol Dependence",
      url: "https://doi.org/10.1016/j.drugalcdep.2009.04.012",
      desc: {
        en: "Illicit GHB and medical sodium oxybate compared: purity, misuse and risks",
        pt: "GHB ilícito e oxibato de sódio medicinal comparados: pureza, uso indevido e riscos"
      }
    },
    {
      ref: "EUDA (formerly EMCDDA) — GHB drug profile",
      url: "https://www.euda.europa.eu/publications/drug-profiles/ghb_en",
      desc: { en: "European drug profile on GHB", pt: "Perfil europeu sobre GHB" }
    }
  ]
});
