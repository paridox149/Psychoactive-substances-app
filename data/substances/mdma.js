// MDMA. What each field means: NOTES.md, "A substance".
substance({
  id: "mdma",
  cat: "empathogen",
  color: "#f0a050",
  name: { en: "MDMA", pt: "MDMA" },
  aka: ["molly", "ecstasy", "ecstacy", "e", "x", "xtc", "bala", "mandy", "êxtase", "emma"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "3,4-Methylenedioxymethamphetamine — an entactogen and empathogen acting on serotonin, dopamine, and noradrenaline. Best known for profound emotional openness, empathy, and euphoria.",
    pt: "3,4-Metilenodioximetanfetamina — entactógeno e empatógeno que age na serotonina, dopamina e noradrenalina. Famoso pela profunda abertura emocional, empatia e euforia."
  },
  look: {
    forms: [
      { k: "crystal", c: "#d8c3a0", en: "Beige crystals", pt: "Cristais bege" },
      { k: "tablet", c: "#e2678f", en: "Pressed tablets", pt: "Comprimidos prensados" },
      { k: "powder", c: "#efe7d8", en: "Off-white powder", pt: "Pó esbranquiçado" },
      { k: "capsule", c: "#e8dcc5|#f7f1e4", en: "Capsules", pt: "Cápsulas" }
    ],
    en: "Sold in two main forms. Crystals or coarse powder (‘molly’, ‘MD’) range from clear and off-white to beige, brown or purplish-grey. Pressed tablets (‘ecstasy’, ‘bala’) come in every colour and shape, stamped with logos.",
    pt: "Vendido em duas formas principais. Cristais ou pó grosso (“molly”, “MD”) vão do transparente e esbranquiçado ao bege, marrom ou cinza-arroxeado. Comprimidos prensados (“ecstasy”, “bala”) existem em todas as cores e formatos, com logotipos gravados.",
    warn: {
      en: "Colour, crystal size and logos prove nothing, and popular stamps are copied with different contents. A single strong tablet can hold two or three full doses. Look-alikes include bath-salt stimulants, meth and PMA, which acts more slowly and is far more toxic. MDA is also common: it acts longer and more strongly, with more fear. In ecstasy seized in Rio Grande do Sul, it was found more often than MDMA.",
      pt: "Cor, tamanho do cristal e logotipo não provam nada, e estampas famosas são copiadas com conteúdo diferente. Um único comprimido forte pode ter duas ou três doses inteiras. Entre os sósias estão catinonas sintéticas, metanfetamina e PMA, que demora mais a agir e é muito mais tóxico. MDA também é comum: age por mais tempo e com mais força, com mais medo. No ecstasy apreendido no Rio Grande do Sul, apareceu com mais frequência do que o MDMA."
    }
  },
  doses: [
    {
      id: "low",
      range: "75–100mg",
      fx: {
        en: "Warmth, ease and closeness to other people arrive together, usually with a noticeable wave of energy. Talking about feelings becomes easy, touch is pleasant and music feels more moving. Fear and defensiveness drop. Thinking stays fairly clear and visual changes are slight.",
        pt: "Afeto, leveza e proximidade com as pessoas chegam juntos, em geral com uma onda clara de energia. Falar de sentimentos fica fácil, o toque é agradável e a música emociona mais. O medo e a defensiva diminuem. O raciocínio continua bem claro e as mudanças visuais são leves."
      },
      m: [1, 1, 1, 4, 5, 4, 5, 5, 2, 1, 2, 0, 4, 0, 2, 3, 1, 3, 3, 2, 3]
    },
    {
      id: "med",
      range: "100–150mg",
      fx: {
        en: "The same effects at full strength: strong euphoria, deep affection and empathy, and a constant wish to move, talk or touch. Judgement suffers, because everyone and everything seems trustworthy and warning signs such as heat or thirst are easy to ignore. The peak lasts a couple of hours, then fades and leaves many people drained.",
        pt: "Os mesmos efeitos com força total: euforia forte, carinho e empatia profundos e vontade constante de se mexer, conversar ou tocar. O julgamento piora, porque tudo e todos parecem confiáveis e sinais de alerta como calor ou sede são fáceis de ignorar. O pico dura cerca de duas horas, depois cai e deixa muita gente esgotada."
      },
      m: [1, 2, 1, 5, 5, 3, 5, 5, 2, 1, 3, 1, 4, 0, 3, 4, 2, 4, 2, 3, 3]
    },
    {
      id: "high",
      range: "150–200mg+",
      fx: {
        en: "More drug does not bring more closeness. Stimulation and confusion take over, vision blurs or jitters, and some people see distortions or become anxious, hot and agitated. The body is under real strain. The following days are usually harder too, with low mood, poor sleep and irritability.",
        pt: "Mais droga não traz mais conexão. A estimulação e a confusão tomam conta, a visão borra ou treme, e algumas pessoas veem distorções ou ficam ansiosas, quentes e agitadas. O corpo está sob esforço real. Os dias seguintes também costumam ser piores, com humor baixo, sono ruim e irritabilidade."
      },
      m: [2, 3, 2, 5, 5, 2, 4, 4, 1, 2, 3, 2, 5, 0, 4, 5, 3, 4, 1, 4, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Jaw clenching and teeth grinding",
        "Almost universal. It can crack teeth, wear enamel and leave the jaw sore for days."
      ],
      pt: ["Bruxismo", "Quase universal. Pode trincar dentes, gastar o esmalte e deixar a mandíbula dolorida por dias."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Raised heart rate and blood pressure",
        "The heart works as it does in moderate to hard exercise, for hours. Dangerous with heart problems or other stimulants."
      ],
      pt: [
        "Frequência cardíaca e pressão elevadas",
        "O coração trabalha como em um exercício moderado a intenso, por horas. Perigoso com problemas cardíacos ou outros estimulantes."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Sweating and dehydration",
        "Fluid is lost through sweat, especially while dancing in the heat. Small regular sips replace it better than large amounts at once."
      ],
      pt: [
        "Suor e desidratação",
        "O corpo perde líquido pelo suor, sobretudo dançando no calor. Goles pequenos e regulares repõem melhor do que muita água de uma vez."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Loss of appetite", "Hunger is absent for the whole experience and often into the next day."],
      pt: ["Perda de apetite", "A fome some durante toda a experiência e muitas vezes até o dia seguinte."]
    },
    {
      l: "123",
      d: 0,
      en: ["Trouble sleeping", "Sleep is difficult for several hours after the peak, and shallow when it comes."],
      pt: ["Dificuldade para dormir", "Dormir fica difícil por várias horas depois do pico, e o sono vem leve."]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea", "Usually brief, during the first hour. Likely at high doses, sometimes with vomiting."],
      pt: ["Náusea", "Em geral breve, na primeira hora. Provável em doses altas, às vezes com vômito."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Eye wobble and blurred vision",
        "The eyes flicker quickly from side to side (nystagmus), so reading or focusing becomes hard."
      ],
      pt: [
        "Olhos tremendo e visão embaçada",
        "Os olhos se mexem rápido de um lado para o outro (nistagmo), o que dificulta ler ou focar."
      ]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Low mood in the days after",
        "Sadness, irritability and fatigue often arrive one to three days later. Higher and more frequent use makes this heavier."
      ],
      pt: [
        "Humor baixo nos dias seguintes",
        "Tristeza, irritação e cansaço costumam chegar de um a três dias depois. Uso maior e mais frequente deixa isso mais pesado."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Overheating",
        "One of the main ways MDMA kills. The drug raises body temperature and hides the feeling of being too hot. Very hot skin, confusion or collapse needs an ambulance and immediate cooling."
      ],
      pt: [
        "Superaquecimento",
        "Uma das principais causas de morte por MDMA. A droga eleva a temperatura e esconde a sensação de calor excessivo. Pele muito quente, confusão ou colapso exigem ambulância e resfriamento imediato."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Water poisoning (hyponatraemia)",
        "MDMA makes the body hold on to water. Drinking litres quickly dilutes the blood’s salt, causing headache, vomiting, confusion and seizures. Women are at higher risk. Confusion or a seizure needs an ambulance."
      ],
      pt: [
        "Intoxicação por água (hiponatremia)",
        "O MDMA faz o corpo reter água. Beber litros de uma vez dilui o sal do sangue e causa dor de cabeça, vômito, confusão e convulsões. Mulheres correm mais risco. Confusão ou convulsão exige ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Serotonin syndrome",
        "Fever, stiff or jerking muscles, shaking and confusion. The risk is highest with MAOIs, tramadol, DXM and other drugs that raise serotonin. Call an ambulance."
      ],
      pt: [
        "Síndrome serotoninérgica",
        "Febre, músculos rígidos ou com espasmos, tremores e confusão. O risco é maior com IMAOs, tramadol, DXM e outras drogas que elevam a serotonina. Chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Liver injury",
        "How often it happens is not known, but it can end in liver failure, and recovery can take months. Yellow eyes or skin, dark urine or lasting vomiting needs a hospital at once."
      ],
      pt: [
        "Lesão no fígado",
        "Não se sabe com que frequência acontece, mas pode terminar em falência do fígado, e a recuperação pode levar meses. Olhos ou pele amarelos, urina escura ou vômito persistente precisam de hospital imediatamente."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous heart rhythm or heart failure",
        "A disturbed heart rhythm can kill. Sudden heart failure and tears of the main artery are described in young people. Chest pain, fainting or trouble breathing needs an ambulance."
      ],
      pt: [
        "Arritmia perigosa ou insuficiência cardíaca",
        "Um ritmo cardíaco alterado pode matar. Insuficiência cardíaca súbita e rompimento da artéria principal estão descritos em pessoas jovens. Dor no peito, desmaio ou falta de ar exigem ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Some HIV medicines",
        "Ritonavir and cobicistat can raise MDMA in the blood to a dangerous level. A death is published. Do not stop the treatment; ask the doctor or the HIV service."
      ],
      pt: [
        "Alguns remédios para HIV",
        "Ritonavir e cobicistate podem elevar o MDMA no sangue a um nível perigoso. Uma morte foi publicada. Não interrompa o tratamento; fale com o médico ou o serviço de HIV."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Lasting brain effects", "Repeated high doses may cause lasting problems with memory, mood and attention."],
      pt: ["Efeitos duradouros no cérebro", "Doses altas repetidas podem causar problemas duradouros de memória, humor e atenção."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 8, med: 12, high: 15 },
    { t: "1h", low: 40, med: 60, high: 70 },
    { t: "1.5h", low: 70, med: 88, high: 95 },
    { t: "2h", low: 75, med: 92, high: 98 },
    { t: "2.5h", low: 65, med: 85, high: 90 },
    { t: "3h", low: 48, med: 70, high: 78 },
    { t: "3.5h", low: 32, med: 52, high: 62 },
    { t: "4h", low: 18, med: 32, high: 42 },
    { t: "5h", low: 5, med: 12, high: 20 },
    { t: "6h", low: 1, med: 4, high: 8 },
    { t: "7h", low: 0, med: 0, high: 2 },
    { t: "8h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Entactogen / stimulant", pt: "Entactógeno / estimulante" },
    mechanism: { en: "Serotonin / dopamine / NE releaser", pt: "Liberador de serotonina / dopamina / NA" },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "1.5–2.5 hours", pt: "1,5–2,5 horas" },
    duration: { en: "4–6 hours", pt: "4–6 horas" },
    durationMin: 360,
    halfLife: { en: "~7–8 hours", pt: "~7–8 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: { en: "Builds quickly; diminishing 'magic'", pt: "Aumenta rápido; efeito diminui" },
    toxicity: {
      en: "Moderate; hyperthermia & hyponatremia risk; neurotoxic at high/frequent doses",
      pt: "Moderada; risco de hipertermia e hiponatremia; neurotóxico em doses altas/frequentes"
    },
    firstUse: { en: "Patented 1912; popularized 1980s", pt: "Patenteado em 1912; popularizado nos anos 1980" },
    legal: { en: "Controlled; clinical trials for PTSD", pt: "Controlado; ensaios clínicos para TEPT" },
    dep: 2,
    toxScore: 3
  },
  reagents: [
    { r: "Marquis", en: "Purple → black", pt: "Roxo → preto", c: "#3a1a4a" },
    { r: "Mecke", en: "Blue/green → black", pt: "Azul/verde → preto", c: "#16313a" },
    {
      r: "Simon's",
      en: "Blue (points to MDMA rather than MDA; meth also turns blue)",
      pt: "Azul (aponta para MDMA em vez de MDA; metanfetamina também fica azul)",
      c: "#2a4fb0"
    },
    { r: "Mandelin", en: "Blue/black", pt: "Azul/preto", c: "#1c2540" }
  ],
  mixing: ["stim", "sero_strong", "thermo", "vaso"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "Heavy repeated use lowers serotonin transporter density and is associated with lasting memory and mood problems that only partly recover after stopping. Jaw clenching wears tooth enamel down permanently. The harm is linked to how much and how often it is used. The common advice to leave three months or more between uses is a precaution, not a proven limit: no study that tested it was found, and no interval is known to be safe.",
    pt: "O uso pesado repetido reduz a densidade dos transportadores de serotonina e associa-se a problemas duradouros de memória e humor que só se recuperam em parte após parar. O ranger de mandíbula desgasta o esmalte de forma permanente. O dano está ligado à quantidade e à frequência de uso. O conselho comum de deixar três meses ou mais entre os usos é uma precaução, não um limite comprovado: não se encontrou estudo que o tenha testado, e nenhum intervalo é sabidamente seguro."
  },
  lasting: { sev: 3, kind: "serotonergic" },
  sources: [
    {
      ref: "Liechti & Vollenweider (2001) — Human Psychopharmacology",
      url: "https://doi.org/10.1002/hup.348",
      desc: {
        en: "Serotonergic mechanisms of MDMA's subjective effects in humans",
        pt: "Mecanismos serotoninérgicos dos efeitos subjetivos do MDMA em humanos"
      }
    },
    {
      ref: "Mitchell et al. (2021) — Nature Medicine",
      url: "https://doi.org/10.1038/s41591-021-01336-3",
      desc: {
        en: "MDMA-assisted therapy for severe PTSD: phase 3 trial",
        pt: "Terapia assistida por MDMA para TEPT grave: fase 3"
      }
    },
    {
      ref: "Vegting et al. (2016) — Psychopharmacology",
      url: "https://doi.org/10.1007/s00213-016-4396-5",
      desc: {
        en: "Heavy MDMA use and serotonin transporters, during use and after stopping",
        pt: "Uso pesado de MDMA e transportadores de serotonina, durante o uso e depois de parar"
      }
    },
    {
      ref: "Roberts et al. (2016) — Neuroscience and Biobehavioral Reviews",
      url: "https://doi.org/10.1016/j.neubiorev.2016.02.003",
      desc: {
        en: "Meta-analysis of brain imaging in people who used MDMA",
        pt: "Meta-análise de imagens do cérebro de pessoas que usaram MDMA"
      }
    },
    {
      ref: "Andreu et al. (1998) — Journal of Hepatology",
      url: "https://doi.org/10.1016/s0168-8278(98)80056-1",
      desc: {
        en: "Acute liver failure after ecstasy: five patients",
        pt: "Falência aguda do fígado depois de ecstasy: cinco pacientes"
      }
    },
    {
      ref: "Guneysel et al. (2008) — Current Therapeutic Research, Clinical and Experimental",
      url: "https://doi.org/10.1016/j.curtheres.2008.06.001",
      desc: {
        en: "Liver inflammation twice in one person after ecstasy",
        pt: "Hepatite duas vezes na mesma pessoa depois de ecstasy"
      }
    },
    {
      ref: "Milroy (2011) — Forensic Science, Medicine, and Pathology",
      url: "https://doi.org/10.1007/s12024-010-9220-7",
      desc: {
        en: "Deaths with MDMA and how they came about",
        pt: "Mortes com MDMA e como ocorreram"
      }
    },
    {
      ref: "Kafle et al. (2019) — Journal of Community Hospital Internal Medicine Perspectives",
      url: "https://doi.org/10.1080/20009666.2019.1650593",
      desc: {
        en: "Sudden heart failure after MDMA in a woman of 28",
        pt: "Insuficiência cardíaca súbita depois de MDMA em uma mulher de 28 anos"
      }
    },
    {
      ref: "Kanahara et al. (2016) — Hellenic Journal of Cardiology",
      url: "https://doi.org/10.1016/j.hjc.2016.11.026",
      desc: {
        en: "Tear of the main artery after MDMA",
        pt: "Rompimento da artéria principal depois de MDMA"
      }
    },
    {
      ref: "Henry & Hill (1998) — Lancet",
      url: "https://doi.org/10.1016/s0140-6736(05)79824-x",
      desc: {
        en: "Fatal interaction between ritonavir and MDMA",
        pt: "Interação fatal entre ritonavir e MDMA"
      }
    },
    {
      ref: "Antoniou & Tseng (2002) — Annals of Pharmacotherapy",
      url: "https://doi.org/10.1345/aph.1A447",
      desc: {
        en: "Interactions between HIV medicines and recreational drugs",
        pt: "Interações entre remédios para HIV e drogas recreativas"
      }
    },
    {
      ref: "Hollywood et al. (2020) — Irish Journal of Medical Science",
      url: "https://doi.org/10.1007/s11845-019-02125-1",
      desc: {
        en: "How ritonavir and cobicistat block the breakdown of other drugs",
        pt: "Como ritonavir e cobicistate bloqueiam a eliminação de outras drogas"
      }
    },
    {
      ref: "Straumann et al. (2026) — Neuropsychopharmacology",
      url: "https://doi.org/10.1038/s41386-025-02248-3",
      desc: {
        en: "MDA and MDMA compared directly in healthy people",
        pt: "MDA e MDMA comparados diretamente em pessoas saudáveis"
      }
    },
    {
      ref: "Dos Santos et al. (2026) — Journal of Psychoactive Drugs",
      url: "https://doi.org/10.1080/02791072.2026.2686365",
      desc: {
        en: "MDA and MDMA in ecstasy seized in Rio Grande do Sul",
        pt: "MDA e MDMA no ecstasy apreendido no Rio Grande do Sul"
      }
    }
  ]
});
