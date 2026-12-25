// Codeine / Codeína. What each field means: NOTES.md, "A substance".
substance({
  id: "codeine",
  cat: "opioid",
  color: "#b98a52",
  name: { en: "Codeine", pt: "Codeína" },
  aka: ["codeina", "codeína", "tylenol 3", "codein", "belacodid", "cough syrup", "xarope"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A mild natural opioid found in cough syrups and combination painkillers (Tylenol 3). A prodrug converted to morphine by the liver. Mixed with soda it becomes lean — listed separately, because the promethazine in it changes the risk. Effect varies hugely by genetics.",
    pt: "Opioide natural leve, presente em xaropes para tosse e analgésicos combinados (Tylenol 3). Pró-fármaco convertido em morfina pelo fígado. Misturada com refrigerante vira o lean — listado à parte, porque a prometazina muda o risco. O efeito varia muito por genética."
  },
  look: {
    forms: [
      { k: "tablet", c: "#f6f4ef", en: "White tablets", pt: "Comprimidos brancos" },
      { k: "syrup", c: "#b5485c", en: "Cough syrup", pt: "Xarope para tosse" }
    ],
    en: "White tablets, often combined with paracetamol (acetaminophen), ibuprofen or aspirin, and clear to coloured cough syrups that are usually sweet and fruit-flavoured. Combination tablets look like any ordinary painkiller, which makes the second ingredient easy to miss.",
    pt: "Comprimidos brancos, muitas vezes combinados com paracetamol, ibuprofeno ou aspirina, e xaropes para tosse transparentes ou coloridos, em geral doces e com sabor de fruta. Os comprimidos combinados parecem um analgésico qualquer, o que faz o segundo ingrediente passar despercebido.",
    warn: {
      en: "Read the box for the other ingredient. In combined products, a harmful amount of paracetamol is often reached before the opioid effect feels strong.",
      pt: "Leia na caixa qual é o outro ingrediente. Em produtos combinados, uma quantidade prejudicial de paracetamol muitas vezes é atingida antes de o efeito opioide parecer forte."
    }
  },
  doses: [
    {
      id: "low",
      range: "15–30mg",
      fx: {
        en: "Mild relaxation, slight warmth and relief from cough or mild pain. Many people notice little beyond feeling calm or a bit sleepy. Some feel nothing at all, because their liver barely converts codeine into morphine.",
        pt: "Relaxamento leve, algum calor e alívio da tosse ou de dor leve. Muita gente nota pouco além de calma ou um pouco de sono. Algumas pessoas não sentem nada, porque o fígado delas quase não converte codeína em morfina."
      },
      m: [0, 0, 0, 1, 1, 4, 2, 2, 1, 0, 0, 0, 0, 2, 1, 0, 2, 1, 4, 1, 1]
    },
    {
      id: "med",
      range: "60–120mg",
      fx: {
        en: "Noticeable warmth, relaxation and light euphoria with drowsiness. Body and mood feel softer and worries ease. Itching and nausea often come along, and with combined tablets this range can already mean a harmful amount of paracetamol.",
        pt: "Calor, relaxamento e euforia leve perceptíveis, com sono. O corpo relaxa, o humor fica mais leve e as preocupações diminuem. Coceira e náusea costumam vir junto, e com comprimidos combinados essa faixa já pode significar uma quantidade prejudicial de paracetamol."
      },
      m: [0, 0, 0, 1, 2, 3, 3, 3, 1, 0, 1, 0, 0, 3, 2, 1, 3, 2, 3, 2, 1]
    },
    {
      id: "high",
      range: "200mg+",
      fx: {
        en: "Strong sedation and euphoria, usually with intense nausea and itching. In people whose liver converts codeine very quickly, the same amount becomes far more morphine and can cause an unexpected overdose. With alcohol, promethazine or benzodiazepines, breathing can stop.",
        pt: "Sedação e euforia fortes, em geral com náusea e coceira intensas. Em pessoas cujo fígado converte codeína muito rápido, a mesma quantidade vira bem mais morfina e pode causar uma overdose inesperada. Com álcool, prometazina ou benzodiazepínicos, a respiração pode parar."
      },
      m: [0, 0, 0, 1, 2, 2, 3, 2, 0, 1, 1, 0, 0, 4, 3, 1, 4, 3, 1, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Light sleepiness at first, heavy sedation with more."],
      pt: ["Sonolência", "Sono leve no início, sedação pesada em doses maiores."]
    },
    {
      l: "123",
      d: 0,
      en: ["Constipation", "Common even after a few days of ordinary use."],
      pt: ["Prisão de ventre", "Comum mesmo após poucos dias de uso normal."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea", "Slight at low doses, often with vomiting at higher ones."],
      pt: ["Náusea", "Leve em doses baixas, muitas vezes com vômito nas mais altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Itching", "Codeine releases more histamine than most opioids, so itching and flushing are typical."],
      pt: ["Coceira", "A codeína libera mais histamina que a maioria dos opioides, então coceira e vermelhidão são típicas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Dependence", "It builds quietly because the drug feels mild. Stopping can bring aches, restlessness and insomnia."],
      pt: ["Dependência", "Instala-se em silêncio porque a droga parece leve. Parar pode trazer dores, inquietação e insônia."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Liver damage from combined tablets",
        "Too much paracetamol (acetaminophen, Tylenol) can destroy the liver, often with no clear symptoms on the first day. Go to hospital at once, even when feeling well."
      ],
      pt: [
        "Dano ao fígado por comprimidos combinados",
        "Paracetamol (Tylenol) demais pode destruir o fígado, muitas vezes sem sintomas claros no primeiro dia. Vá ao hospital na hora, mesmo se sentindo bem."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Overdose in fast converters",
        "A small share of people turn codeine into morphine much faster than others and can overdose on ordinary amounts. Children and breastfed babies are at special risk."
      ],
      pt: [
        "Overdose em conversores rápidos",
        "Uma pequena parte das pessoas transforma codeína em morfina bem mais rápido e pode ter overdose com quantidades comuns. Crianças e bebês amamentados correm risco especial."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Slowed breathing",
        "It can happen with codeine alone at high doses and is much more likely with alcohol, sedatives or as part of lean. Give naloxone and call an ambulance."
      ],
      pt: [
        "Respiração lenta",
        "Pode acontecer só com a codeína em doses altas e é muito mais provável com álcool, sedativos ou como parte do lean. Aplique naloxona e chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 18, med: 28, high: 38 },
    { t: "1h", low: 42, med: 60, high: 72 },
    { t: "2h", low: 50, med: 70, high: 82 },
    { t: "3h", low: 42, med: 62, high: 74 },
    { t: "4h", low: 28, med: 46, high: 60 },
    { t: "5h", low: 15, med: 30, high: 44 },
    { t: "6h", low: 6, med: 18, high: 30 },
    { t: "8h", low: 0, med: 5, high: 14 },
    { t: "10h", low: 0, med: 0, high: 4 },
    { t: "12h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid analgesic (natural, weak)", pt: "Analgésico opioide (natural, fraco)" },
    mechanism: { en: "Prodrug → morphine (mu-opioid agonist)", pt: "Pró-fármaco → morfina (agonista mu-opioide)" },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "4–6 hours", pt: "4–6 horas" },
    durationMin: 360,
    halfLife: { en: "~3 hours", pt: "~3 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Builds with regular use; dependence develops", pt: "Aumenta com uso regular; dependência se desenvolve" },
    toxicity: {
      en: "Moderate alone, but overdose can stop breathing, and children whose genes turn it into morphine too fast have died after prescribed doses; lethal in 'lean' with promethazine/alcohol; combo pills risk liver damage from acetaminophen",
      pt: "Moderada sozinha, mas a overdose pode parar a respiração, e crianças cujos genes a convertem em morfina rápido demais já morreram com doses prescritas; letal no 'lean' com prometazina/álcool; comprimidos combinados podem causar dano hepático pelo paracetamol"
    },
    firstUse: { en: "Isolated 1832", pt: "Isolada em 1832" },
    legal: {
      en: "Schedule II–V depending on form; some OTC abroad",
      pt: "Lista II–V conforme a forma; venda livre em alguns países"
    },
    dep: 3,
    toxScore: 3
  },
  mixing: ["opioid", "resp_mild"],
  longTerm: {
    sev: 2,
    kind: "endocrine",
    en: "Opioid endocrine suppression and hyperalgesia, plus dependence that builds quietly because the drug feels mild. The most common serious injury is not from the codeine at all: combination tablets deliver paracetamol or ibuprofen at doses that cause liver failure or kidney damage and stomach bleeding.",
    pt: "Supressão endócrina opioide e hiperalgesia, além de dependência que se instala discretamente porque a droga parece leve. A lesão grave mais comum não vem da codeína: comprimidos combinados entregam paracetamol ou ibuprofeno em doses que causam insuficiência hepática ou dano renal e sangramento gástrico."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Thorn et al. (2009) — Pharmacogenetics and Genomics",
      url: "https://doi.org/10.1097/FPC.0b013e32832e0eac",
      desc: { en: "Codeine metabolism and CYP2D6 variation", pt: "Metabolismo da codeína e variação CYP2D6" }
    },
    {
      ref: "FDA — Codeine Information",
      url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/codeine-information",
      desc: {
        en: "FDA safety notices on codeine, including limits for children and breastfeeding",
        pt: "Alertas da FDA sobre a codeína, incluindo restrições para crianças e na amamentação"
      }
    }
  ]
});
