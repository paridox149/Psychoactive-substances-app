// Lean (Purple Drank). What each field means: NOTES.md, "A substance".
substance({
  id: "lean",
  cat: "opioid",
  color: "#9d6fd0",
  name: { en: "Lean (Purple Drank)", pt: "Lean (Purple Drank)" },
  aka: [
    "lean",
    "purple drank",
    "purple drink",
    "sizzurp",
    "dirty sprite",
    "texas tea",
    "barre",
    "lean roxo",
    "xarope com codeína",
    "promethazine codeine syrup",
    "cough syrup",
    "xarope"
  ],
  unit: { en: "mL of syrup", pt: "mL de xarope" },
  desc: {
    en: "Prescription codeine + promethazine cough syrup mixed with soda. Two CNS depressants stacked in one cup and measured by volume, not by milligram — which is why the dose creeps. Codeine has its own entry; lean is more dangerous than its codeine content alone suggests.",
    pt: "Xarope de codeína + prometazina misturado com refrigerante. Dois depressores do SNC empilhados no mesmo copo e medidos por volume, não por miligrama — por isso a dose sobe sem se perceber. A codeína tem entrada própria; o lean é mais perigoso do que só o teor de codeína sugere."
  },
  look: {
    forms: [
      { k: "cup", c: "#8d5bc4", en: "Purple drink", pt: "Bebida roxa" },
      { k: "syrup", c: "#7a3fa8", en: "Medicine syrup", pt: "Xarope de remédio" }
    ],
    en: "A sweet purple, pink or reddish drink, typically shown in stacked foam cups with ice, soda and sometimes sweets. The syrup itself is thick and slow to pour, and may be purple, pink, orange or nearly colourless depending on the brand, with a fruity medicine smell.",
    pt: "Uma bebida doce roxa, rosa ou avermelhada, em geral mostrada em copos de isopor empilhados, com gelo, refrigerante e às vezes balas. O xarope em si é grosso, escorre devagar e pode ser roxo, rosa, laranja ou quase incolor conforme a marca, com cheiro de remédio de fruta.",
    warn: {
      en: "Syrup sold on the street is often not the sealed pharmacy product. Refilled and relabelled bottles are common and nitazenes (strong opioids that fentanyl strips miss) and benzodiazepines have been found in them, and fentanyl is possible too. Dye and corn syrup copy the look perfectly.",
      pt: "Xarope vendido na rua muitas vezes não é o produto lacrado da farmácia. Frascos reabastecidos e com rótulo trocado são comuns, e já se encontraram nitazenos (opioides fortes que a tira de fentanil não detecta) e benzodiazepínicos neles, e fentanil também é possível. Corante e xarope de milho copiam a aparência com perfeição."
    }
  },
  doses: [
    {
      id: "low",
      range: "15–30mL syrup",
      fx: {
        en: "Warm, heavy and sleepy. The sedating antihistamine is usually more noticeable than the opioid, so people feel slowed and dull more than euphoric. Speech and movement drag a little, and the grogginess often lasts into the next day.",
        pt: "Quente, pesado e sonolento. O anti-histamínico sedativo costuma aparecer mais que o opioide, então a pessoa se sente lenta e apagada mais do que eufórica. A fala e os movimentos se arrastam um pouco, e a lentidão muitas vezes dura até o dia seguinte."
      },
      m: [0, 0, 0, 1, 1, 3, 2, 2, 1, 0, 1, 0, 0, 3, 2, 1, 2, 1, 3, 1, 1]
    },
    {
      id: "med",
      range: "30–60mL (a \"deuce\" is 60mL)",
      fx: {
        en: "The slow, nodding state lean is known for: heavy limbs, drooping eyelids, slurred speech and a detached calm. It comes on slowly, so people often drink more before the first cup has taken full effect, and that is the most common way an overdose happens. Breathing is already slower than normal.",
        pt: "O estado lento, de cabeça caindo de sono, pelo qual o lean é conhecido: membros pesados, pálpebras caindo, fala arrastada e uma calma distante. Demora a subir, então a pessoa costuma beber mais antes de o primeiro copo agir por completo, e é assim que a overdose mais acontece. A respiração já está mais lenta que o normal."
      },
      m: [0, 0, 0, 1, 2, 2, 3, 3, 1, 1, 2, 1, 0, 4, 3, 2, 3, 2, 2, 3, 1]
    },
    {
      id: "high",
      range: "60–120mL+",
      fx: {
        en: "Overdose territory. Breathing becomes shallow and slow while the promethazine keeps the person too sedated to notice or react. They may snore, gurgle or fail to wake. Most lean deaths look like this, often mistaken for deep sleep.",
        pt: "Território de overdose. A respiração fica curta e lenta enquanto a prometazina deixa a pessoa sedada demais para perceber ou reagir. Ela pode roncar, gorgolejar ou não acordar. A maioria das mortes por lean é assim, muitas vezes confundida com sono profundo."
      },
      m: [0, 0, 1, 1, 2, 1, 3, 2, 0, 1, 3, 2, 0, 5, 4, 3, 4, 3, 0, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Heavy drowsiness", "Stronger than the euphoria. At medium doses people fall asleep sitting up."],
      pt: ["Sonolência pesada", "Mais forte que a euforia. Em doses médias a pessoa dorme sentada."]
    },
    {
      l: "123",
      d: 0,
      en: ["Constipation", "The usual opioid effect, worsened by the drying action of promethazine."],
      pt: ["Prisão de ventre", "O efeito opioide comum, piorado pela ação ressecante da prometazina."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Dry mouth and blurred vision",
        "Promethazine blocks acetylcholine. With all the sugar, a dry mouth also damages teeth."
      ],
      pt: [
        "Boca seca e visão embaçada",
        "A prometazina bloqueia a acetilcolina. Com tanto açúcar, a boca seca também estraga os dentes."
      ]
    },
    {
      l: "12",
      d: 0,
      en: ["Itching", "From histamine released by codeine, partly covered up by the antihistamine."],
      pt: ["Coceira", "Pela histamina que a codeína libera, em parte encoberta pelo anti-histamínico."]
    },
    {
      l: "123",
      d: 0,
      en: ["Next-day grogginess", "Promethazine stays in the body for a day or more. Driving is unsafe the whole next day too."],
      pt: [
        "Lentidão no dia seguinte",
        "A prometazina fica no corpo por um dia ou mais. Dirigir também é inseguro durante todo o dia seguinte."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea and vomiting", "More dangerous than usual, because the person may be too sedated to sit up."],
      pt: ["Náusea e vômito", "Mais perigosos que o normal, porque a pessoa pode estar sedada demais para se sentar."]
    },
    {
      l: "23",
      d: 0,
      en: ["Dizziness and poor coordination", "Low blood pressure on standing and clumsy movement cause falls."],
      pt: ["Tontura e coordenação ruim", "Pressão baixa ao levantar e movimentos desajeitados causam quedas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Physical dependence", "Daily sipping leads to opioid withdrawal when it stops."],
      pt: ["Dependência física", "Quem toma todo dia entra em abstinência de opioides quando para."]
    },
    {
      l: "23",
      d: 0,
      en: ["Muscle spasms", "Promethazine can lock the neck, jaw or eyes in a painful spasm. Hospitals can treat it quickly."],
      pt: [
        "Espasmos musculares",
        "A prometazina pode travar pescoço, mandíbula ou olhos em um espasmo doloroso. O hospital trata isso rápido."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Slowed breathing",
        "The usual cause of death, documented even at ordinary recreational amounts and far more likely with alcohol, benzodiazepines or sleep apnoea. Blue lips or not waking up needs an ambulance."
      ],
      pt: [
        "Respiração lenta",
        "A causa habitual de morte, registrada até com quantidades comuns de uso recreativo e muito mais provável com álcool, benzodiazepínicos ou apneia do sono. Lábios azulados ou não acordar exigem ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Cannot be woken",
        "Vomiting in this state blocks the airway. Recovery position, ambulance, and never leave the person to sleep it off alone."
      ],
      pt: [
        "Não acorda",
        "Vomitar nesse estado bloqueia as vias aéreas. Posição de recuperação, ambulância, e nunca deixe a pessoa dormindo sozinha para passar."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Heart rhythm problems or seizures",
        "Promethazine can disturb the heart’s electrical rhythm. Very slow pulse, fainting or convulsions can follow. Call an ambulance."
      ],
      pt: [
        "Arritmia ou convulsões",
        "A prometazina pode alterar o ritmo elétrico do coração. Pulso muito lento, desmaio ou convulsões podem ocorrer. Chame a ambulância."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Naloxone reverses only half",
        "It works on codeine but not on promethazine, so the person may stay unconscious. Give it anyway, and still call for help."
      ],
      pt: [
        "A naloxona reverte só metade",
        "Ela age na codeína, mas não na prometazina, então a pessoa pode continuar inconsciente. Aplique mesmo assim e chame ajuda."
      ]
    },
    ...hiddenSedatives("123")
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 25, med: 32, high: 38 },
    { t: "1h", low: 55, med: 68, high: 78 },
    { t: "2h", low: 65, med: 85, high: 95 },
    { t: "3h", low: 60, med: 80, high: 92 },
    { t: "4h", low: 50, med: 70, high: 85 },
    { t: "5h", low: 40, med: 58, high: 75 },
    { t: "6h", low: 30, med: 46, high: 65 },
    { t: "8h", low: 18, med: 32, high: 50 },
    { t: "10h", low: 10, med: 22, high: 38 },
    { t: "12h", low: 4, med: 14, high: 28 },
    { t: "14h", low: 0, med: 6, high: 16 },
    { t: "16h", low: 0, med: 2, high: 8 },
    { t: "18h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid + sedating antihistamine preparation", pt: "Preparação de opioide + anti-histamínico sedativo" },
    mechanism: {
      en: "Codeine → morphine (mu-opioid agonist) plus promethazine (H1 antagonist, anticholinergic, CNS depressant in its own right)",
      pt: "Codeína → morfina (agonista mu-opioide) mais prometazina (antagonista H1, anticolinérgico, depressor do SNC por si só)"
    },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "2–3 hours", pt: "2–3 horas" },
    duration: { en: "10–16 h total (opioid effects 4–6 h)", pt: "10–16 h no total (efeitos opioides 4–6 h)" },
    durationMin: 960,
    halfLife: {
      en: "Codeine ~3 h; promethazine 10–19 h — the sedation outlasts the high and stacks up over days of daily sipping",
      pt: "Codeína ~3 h; prometazina 10–19 h — a sedação dura mais que o efeito e se acumula em dias de uso diário"
    },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Opioid tolerance builds fast; cross-tolerance with other opioids is only partial, so switching to another opioid can still be fatal. Tolerance to the slowed breathing is incomplete and can lag behind tolerance to the euphoria, so chasing the fading high raises both depressants together — the pattern that drives escalation and overdose",
      pt: "Tolerância opioide sobe rápido; a tolerância cruzada com outros opioides é só parcial, então trocar para outro opioide ainda pode ser fatal. A tolerância à depressão respiratória é incompleta e pode ficar atrás da tolerância à euforia, então ir atrás do efeito que some aumenta os dois depressores juntos — o padrão que leva à escalada e à overdose"
    },
    toxicity: {
      en: "Two respiratory depressants by different mechanisms. Naloxone reverses only the codeine half. Deaths are documented at ordinary recreational volumes, especially with alcohol, benzodiazepines, or untreated sleep apnea",
      pt: "Dois depressores respiratórios por mecanismos diferentes. A naloxona reverte apenas a metade da codeína. Há mortes documentadas em volumes recreativos comuns, sobretudo com álcool, benzodiazepínicos ou apneia do sono não tratada"
    },
    firstUse: {
      en: "Houston, Texas — cough-syrup misuse from the 1960s, the codeine/promethazine form popularised in the 1990s",
      pt: "Houston, Texas — abuso de xarope desde os anos 1960, a forma codeína/prometazina popularizada nos anos 1990"
    },
    legal: {
      en: "Brazil: codeine is controlled under Portaria 344/98 and needs a retained prescription; promethazine is prescription-only. Nothing sold ready-made as lean is legal, so street cups have unverified contents",
      pt: "Brasil: codeína é controlada pela Portaria 344/98 e exige receita retida; prometazina é só com receita. Nada vendido pronto como lean é legal, então copos de rua têm conteúdo não verificado"
    },
    dep: 4,
    toxScore: 4
  },
  reagents: [
    {
      r: "—",
      en: "Colour reagents do not work on syrup — the dye and sugar swamp any reaction",
      pt: "Reagentes de cor não funcionam em xarope — o corante e o açúcar encobrem qualquer reação",
      c: "#6e6690"
    },
    {
      r: "FTS",
      en: "Fentanyl strips DO work on liquid: dilute a small amount in water and dip. Street syrup may contain fentanyl, but a negative strip does not clear it: fake bottles have been found with nitazenes, which the strips do not detect, and with benzodiazepines",
      pt: "Tiras de fentanil FUNCIONAM em líquido: dilua um pouco em água e mergulhe. Xarope de rua pode conter fentanil, mas tira negativa não garante segurança: já se encontraram frascos falsos com nitazenos, que a tira não detecta, e com benzodiazepínicos",
      c: "#b04a4a"
    }
  ],
  mixing: ["opioid", "resp", "qt", "unpredictable"],
  longTerm: {
    sev: 2,
    kind: "dental",
    en: "Sipped daily, the sugar plus opioid dry mouth rots teeth fast — visible decay within months is characteristic. Opioid dependence and endocrine suppression follow as with any opioid, and years of promethazine can produce tardive movement disorders: involuntary movements of the face and tongue that may not resolve after stopping.",
    pt: "Bebido diariamente, o açúcar somado à boca seca do opioide apodrece os dentes rápido — cárie visível em meses é característica. Dependência e supressão endócrina opioides vêm como com qualquer opioide, e anos de prometazina podem produzir discinesia tardia: movimentos involuntários do rosto e da língua que podem não desaparecer após parar."
  },
  lasting: { sev: 2, kind: "opioid_cog" },
  sources: [
    {
      ref: "Chiappini et al. (2021) — Journal of Psychopharmacology",
      url: "https://doi.org/10.1177/0269881120959615",
      desc: {
        en: "European reports of promethazine misuse: 310 of 557 cases were fatal, most often with opioids as the co-drug",
        pt: "Notificações europeias de uso indevido de prometazina: 310 de 557 casos foram fatais, com opioides como associação mais comum"
      }
    },
    {
      ref: "New Spirit Recovery — Lean addiction: signs and dangers",
      url: "https://www.newspiritrecovery.com/opioids/lean/",
      desc: {
        en: "Street syrup cannot be verified and may contain fentanyl; lean withdrawal is opioid withdrawal",
        pt: "O xarope de rua não tem procedência confiável e pode conter fentanil; a abstinência de lean é abstinência de opioide"
      }
    },
    {
      ref: "Burns & Boyer (2013) — Substance Abuse and Rehabilitation",
      url: "https://doi.org/10.2147/SAR.S36761",
      desc: {
        en: "Review of the pharmacology, effects and toxicity of misused cough syrups, including codeine with promethazine",
        pt: "Revisão da farmacologia, dos efeitos e da toxicidade do uso indevido de xaropes para tosse, incluindo codeína com prometazina"
      }
    },
    ...SEDATIVE_SOURCES
  ]
});
