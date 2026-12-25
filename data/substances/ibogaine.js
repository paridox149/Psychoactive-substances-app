// Ibogaine / Ibogaína. What each field means: NOTES.md, "A substance".
substance({
  id: "ibogaine",
  cat: "psychedelic",
  color: "#d4a820",
  name: { en: "Ibogaine", pt: "Ibogaína" },
  aka: ["iboga", "ibogaina", "tabernanthe"],
  unit: { en: "mg/kg body weight", pt: "mg/kg de peso corporal" },
  desc: {
    en: "An indole alkaloid from Tabernanthe iboga root bark, used in Bwiti spiritual ceremonies in West Africa. Produces extraordinarily long visionary states with intense emotional processing. Studied for opioid addiction, but it can cause fatal heart rhythm problems.",
    pt: "Alcaloide indólico da casca da raiz de Tabernanthe iboga, usado em cerimônias espirituais Bwiti na África Ocidental. Produz estados visionários extraordinariamente longos com processamento emocional intenso. Estudada para a dependência de opioides, mas pode causar arritmias fatais."
  },
  look: {
    forms: [
      { k: "bark", c: "#7a5230", en: "Root bark", pt: "Casca da raiz" },
      { k: "powder", c: "#a5794a", en: "Brown extract", pt: "Extrato marrom" },
      { k: "capsule", c: "#e8dcc4|#f6f0e2", en: "Purified capsules", pt: "Cápsulas purificadas" }
    ],
    en: "Iboga root bark is a coarse, fibrous, yellow-brown to dark-brown powder or shavings, extremely bitter and slightly numbing. Extracts are a finer brown powder. Purified ibogaine hydrochloride is a white to pale-tan crystalline powder, usually in capsules.",
    pt: "A casca da raiz de iboga é um pó ou raspas grossas e fibrosas, de marrom-amarelado a marrom-escuro, extremamente amargas e que adormecem um pouco a boca. Os extratos são um pó marrom mais fino. O cloridrato de ibogaína purificado é um pó cristalino de branco a bege-claro, em geral em cápsulas.",
    warn: {
      en: "Bark, extract and purified salt differ more than tenfold in strength, and products bought online often do not match their label. No form is safe without a heart check and medical monitoring.",
      pt: "Casca, extrato e sal purificado diferem mais de dez vezes na força, e produtos comprados pela internet muitas vezes não batem com o rótulo. Nenhuma forma é segura sem avaliação do coração e monitoramento médico."
    }
  },
  doses: [
    {
      id: "low",
      range: "1–3mg/kg",
      fx: {
        en: "Subtle and inward. Mood and energy shift slightly, sounds may hum and emotions come closer to the surface, without real visions. Balance is a little off. Even at this level it acts on the heart.",
        pt: "Sutil e voltado para dentro. O humor e a energia mudam um pouco, os sons podem zumbir e as emoções se aproximam da superfície, sem visões de verdade. O equilíbrio fica um pouco alterado. Mesmo nesse nível, age sobre o coração."
      },
      m: [1, 1, 2, 1, 1, 3, 2, 3, 3, 1, 2, 2, 2, 0, 2, 2, 1, 2, 3, 1, 3]
    },
    {
      id: "med",
      range: "5–10mg/kg",
      fx: {
        en: "After an hour or two the body becomes heavy and moving brings on nausea. With eyes closed, hours of waking-dream scenes follow, often memories or life events seen like a film. A long, quiet, wide-awake phase of reflection comes next. It is emotionally demanding, physically exhausting and lasts more than a day in total.",
        pt: "Depois de uma ou duas horas o corpo fica pesado, e se mexer traz náusea. De olhos fechados, seguem-se horas de cenas de sonho acordado, muitas vezes memórias ou fatos da vida vistos como um filme. Depois vem uma fase longa, quieta e totalmente desperta de reflexão. É emocionalmente exigente, fisicamente exaustivo e dura mais de um dia no total."
      },
      m: [3, 4, 5, 3, 3, 3, 2, 5, 5, 3, 5, 3, 2, 1, 4, 4, 4, 5, 0, 2, 5]
    },
    {
      id: "high",
      range: "10–20mg/kg",
      fx: {
        en: "An overwhelming state that can last up to 36 hours, with near-death or mystical experiences reported. The person lies incapacitated, vomiting and unable to walk, while the heart rhythm is at its most unstable. Deaths have occurred hours or days after taking it. It requires strict medical supervision with heart monitoring and is not for recreational use.",
        pt: "Um estado avassalador que pode durar até 36 horas, com relatos de experiências de quase morte ou místicas. A pessoa fica incapacitada, vomitando e sem conseguir andar, enquanto o ritmo do coração está no ponto mais instável. Há mortes horas ou dias depois do uso. Exige supervisão médica rigorosa com monitoramento do coração e não é para uso recreativo."
      },
      m: [3, 4, 5, 3, 4, 2, 2, 5, 5, 5, 5, 4, 2, 2, 5, 5, 5, 5, 0, 3, 4]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Unsteady walking (ataxia)", "Slight wobble at low doses. At medium and high ones walking is impossible without help."],
      pt: ["Andar instável (ataxia)", "Leve desequilíbrio em doses baixas. Nas médias e altas, andar é impossível sem ajuda."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Nausea and vomiting",
        "Set off by movement and lasting for hours. Loss of fluid and salts makes heart problems more likely."
      ],
      pt: [
        "Náusea e vômito",
        "Provocados pelo movimento, duram horas. A perda de líquido e sais torna problemas cardíacos mais prováveis."
      ]
    },
    {
      l: "12",
      d: 0,
      en: ["Ringing or humming sound", "A constant buzz, often one of the first signs."],
      pt: ["Zumbido", "Um zumbido constante, muitas vezes um dos primeiros sinais."]
    },
    {
      l: "123",
      d: 0,
      en: ["Emotional sensitivity", "Old memories and guilt can surface with unusual force."],
      pt: ["Sensibilidade emocional", "Memórias antigas e culpa podem surgir com força incomum."]
    },
    {
      l: "23",
      d: 0,
      en: ["Exhaustion for days", "Little or no sleep for one to three days, then deep fatigue that can last a week or more."],
      pt: [
        "Exaustão por dias",
        "Pouco ou nenhum sono por um a três dias, depois um cansaço profundo que pode durar uma semana ou mais."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Complete incapacity", "For 24 hours or longer the person cannot stand, eat or care for themselves."],
      pt: ["Incapacidade total", "Por 24 horas ou mais a pessoa não consegue ficar em pé, comer ou cuidar de si."]
    },
    {
      l: "3",
      d: 0,
      en: ["Terrifying near-death experiences", "Some people come out relieved, others with lasting distress."],
      pt: ["Experiências aterrorizantes de quase morte", "Algumas pessoas saem aliviadas, outras com sofrimento duradouro."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous heart rhythm",
        "Ibogaine slows the heart and prolongs the QT interval, for days in some cases. Fainting or palpitations are emergencies. Most ibogaine deaths happen this way."
      ],
      pt: [
        "Ritmo cardíaco perigoso",
        "A ibogaína desacelera o coração e prolonga o intervalo QT, por dias em alguns casos. Desmaio ou palpitações são emergências. A maioria das mortes por ibogaína acontece assim."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Seizures", "More likely at high doses or when coming off alcohol or benzodiazepines. Call an ambulance."],
      pt: [
        "Convulsões",
        "Mais prováveis em doses altas ou durante a abstinência de álcool ou benzodiazepínicos. Chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Deadly with many other drugs",
        "Methadone, stimulants, many antidepressants and some antibiotics also affect the heart rhythm. Opioids become stronger after ibogaine, so a former dose can be fatal."
      ],
      pt: [
        "Mortal com muitas outras drogas",
        "Metadona, estimulantes, muitos antidepressivos e alguns antibióticos também afetam o ritmo do coração. Opioides ficam mais fortes depois da ibogaína, então a dose que a pessoa usava antes pode ser fatal."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1h", low: 18, med: 30, high: 45 },
    { t: "2h", low: 38, med: 58, high: 75 },
    { t: "3h", low: 52, med: 72, high: 85 },
    { t: "4h", low: 55, med: 75, high: 88 },
    { t: "6h", low: 52, med: 72, high: 85 },
    { t: "8h", low: 45, med: 65, high: 80 },
    { t: "10h", low: 36, med: 54, high: 70 },
    { t: "12h", low: 25, med: 40, high: 58 },
    { t: "16h", low: 14, med: 24, high: 40 },
    { t: "20h", low: 6, med: 12, high: 24 },
    { t: "24h", low: 1, med: 5, high: 12 },
    { t: "30h", low: 0, med: 1, high: 4 },
    { t: "36h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Atypical psychedelic (multi-target)", pt: "Psicodélico atípico (multialvo)" },
    mechanism: {
      en: "Kappa-opioid agonist; NMDA antagonist; 5-HT3 antagonist; sigma-2 receptor",
      pt: "Agonista opioide kappa; antagonista NMDA; antagonista 5-HT3; receptor sigma-2"
    },
    onset: { en: "1–2 hours", pt: "1–2 horas" },
    peak: { en: "4–8 hours (visionary phase)", pt: "4–8 horas (fase visionária)" },
    duration: { en: "18–36 hours total", pt: "18–36 horas no total" },
    durationMin: 2160,
    halfLife: { en: "~4–7 hours (ibogaine); noribogaine ~29h", pt: "~4–7 horas (ibogaína); noribogaína ~29h" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Very rarely used repetitively; no classic tolerance",
      pt: "Raramente usado repetidamente; sem tolerância clássica"
    },
    toxicity: {
      en: "Serious; cardiac QT prolongation; deaths reported; medical supervision mandatory",
      pt: "Séria; prolongamento do QT cardíaco; mortes relatadas; supervisão médica obrigatória"
    },
    firstUse: { en: "Traditional Bwiti ceremony; isolated 1901", pt: "Cerimônia tradicional Bwiti; isolada em 1901" },
    legal: {
      en: "Schedule I (US); unscheduled in Mexico and Gabon; a prescription medicine in New Zealand",
      pt: "Lista I (EUA); não regulamentada no México e no Gabão; medicamento de prescrição na Nova Zelândia"
    },
    dep: 1,
    toxScore: 4
  },
  emgKey: "ibogaine",
  mixing: ["qt_strong", "kappa", "sero_mild", "diss"],
  longTerm: {
    sev: 3,
    kind: "cardio",
    en: "Ibogaine prolongs the QT interval for days after a single dose, and fatal arrhythmias have occurred — this is why deaths in treatment settings are cardiac rather than psychiatric. Animal studies show cerebellar Purkinje cell damage at high doses; whether this occurs in humans is unresolved.",
    pt: "A ibogaína prolonga o intervalo QT por dias após uma única dose, e houve arritmias fatais — por isso as mortes em contextos de tratamento são cardíacas, não psiquiátricas. Estudos em animais mostram dano às células de Purkinje do cerebelo em doses altas; se isso ocorre em humanos permanece indefinido."
  },
  lasting: { sev: 1, kind: "psychosis" },
  sources: [
    {
      ref: "Noller et al. (2018) — American Journal of Drug and Alcohol Abuse",
      url: "https://doi.org/10.1080/00952990.2017.1310218",
      desc: {
        en: "12-month study of ibogaine for opioid dependence (14 people); one patient died during treatment",
        pt: "Estudo de 12 meses com ibogaína para dependência de opioides (14 pessoas); um paciente morreu durante o tratamento"
      }
    },
    {
      ref: "Alper (2001) — Alkaloids: Chemistry and Biology",
      url: "https://doi.org/10.1016/S0099-9598(01)56005-8",
      desc: { en: "Ibogaine: a review of pharmacological mechanisms", pt: "Ibogaína: revisão dos mecanismos farmacológicos" }
    },
    {
      ref: "Koenig & Hilber (2015) — Molecules",
      url: "https://doi.org/10.3390/molecules20022208",
      desc: { en: "The anti-addiction drug ibogaine and the heart", pt: "A droga antiaddição ibogaína e o coração" }
    }
  ]
});
