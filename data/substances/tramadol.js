// Tramadol. What each field means: NOTES.md, "A substance".
substance({
  id: "tramadol",
  cat: "opioid",
  color: "#b88a64",
  name: { en: "Tramadol", pt: "Tramadol" },
  aka: ["tramal", "ultram", "tramadan"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A widely prescribed synthetic opioid that also acts as a serotonin–noradrenaline reuptake inhibitor. This dual action makes it unusual: it lowers the seizure threshold and carries serotonin-syndrome risk, on top of normal opioid dangers.",
    pt: "Opioide sintético muito prescrito que também inibe a recaptação de serotonina e noradrenalina. Essa ação dupla o torna incomum: reduz o limiar convulsivo e traz risco de síndrome serotoninérgica, além dos perigos opioides normais."
  },
  look: {
    forms: [
      { k: "capsule", c: "#7fae57|#e8cf5a", en: "Two-colour capsules", pt: "Cápsulas de duas cores" },
      { k: "tablet", c: "#f6f4ef", en: "White tablets", pt: "Comprimidos brancos" },
      { k: "dropper", c: "#eef4f6", en: "Drops", pt: "Gotas" },
      { k: "ampoule", c: "#eaf3f6", en: "Clear ampoules", pt: "Ampolas transparentes" }
    ],
    en: "Two-coloured capsules, white round or oblong tablets, drops and clear ampoules. Slow-release tablets look much the same as fast ones. The pure drug is a white, bitter crystalline powder. Colours and markings depend on the brand.",
    pt: "Cápsulas de duas cores, comprimidos brancos redondos ou alongados, gotas e ampolas transparentes. Os de liberação lenta são parecidos com os rápidos. A droga pura é um pó branco, cristalino e amargo. Cores e marcas dependem do fabricante.",
    warn: {
      en: "Loose tablets and capsules sold as tramadol may hold a different opioid or a much larger dose than any pharmacy version.",
      pt: "Comprimidos e cápsulas soltos vendidos como tramadol podem ter outro opioide ou uma dose muito maior que a de qualquer versão de farmácia."
    }
  },
  doses: [
    {
      id: "low",
      range: "50mg",
      fx: {
        en: "Mild pain relief with slight warmth and a faint lift in mood. Weaker and less sedating than classic opioids. Some people feel more alert, others dizzy or queasy.",
        pt: "Alívio leve da dor, com algum calor e discreta melhora do humor. Mais fraco e menos sedativo que os opioides clássicos. Algumas pessoas ficam mais alertas, outras com tontura ou enjoo."
      },
      m: [0, 0, 0, 1, 1, 4, 2, 3, 1, 0, 0, 0, 1, 2, 1, 0, 2, 1, 4, 2, 1]
    },
    {
      id: "med",
      range: "100–150mg",
      fx: {
        en: "Warmth and relaxation combined with a light, almost stimulating lift, because tramadol also acts like an antidepressant. Many people feel talkative or energetic before tiredness sets in. The risk of seizures is already higher here, with no warning feeling beforehand.",
        pt: "Calor e relaxamento combinados com uma leve animação, quase estimulante, porque o tramadol também age como antidepressivo. Muita gente fica falante ou com energia antes de o cansaço chegar. O risco de convulsão já é maior aqui, sem nenhum aviso antes."
      },
      m: [0, 0, 0, 1, 2, 3, 3, 3, 1, 0, 1, 1, 1, 3, 2, 1, 3, 2, 3, 3, 1]
    },
    {
      id: "high",
      range: "300mg+",
      fx: {
        en: "Opioid effects are strong, but so is the danger. Seizures can strike suddenly in people who have never had one, and too much serotonin can cause shaking, fever and confusion. Sedation and slowed breathing come on top, so several emergencies can happen at the same time.",
        pt: "Os efeitos opioides são fortes, mas o perigo também. Convulsões podem surgir de repente em quem nunca teve uma, e serotonina em excesso pode causar tremores, febre e confusão. Sedação e respiração lenta se somam, então várias emergências podem acontecer ao mesmo tempo."
      },
      m: [0, 0, 0, 1, 2, 2, 3, 2, 0, 1, 1, 2, 1, 4, 3, 1, 4, 3, 1, 4, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dizziness", "The most frequent complaint, worse when standing up or moving quickly."],
      pt: ["Tontura", "A queixa mais frequente, pior ao levantar ou se mexer rápido."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea and vomiting", "More common than with many other painkillers, above all at the start."],
      pt: ["Náusea e vômito", "Mais comuns do que com muitos outros analgésicos, sobretudo no início."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dry mouth and sweating", "Mild at low doses. Heavy sweating is typical at medium and high ones."],
      pt: ["Boca seca e suor", "Leves em doses baixas. Suor intenso é típico em doses médias e altas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Drowsiness", "Usually lighter than with other opioids, but enough to make driving unsafe."],
      pt: ["Sonolência", "Em geral mais leve que com outros opioides, mas suficiente para tornar dirigir inseguro."]
    },
    {
      l: "23",
      d: 0,
      en: ["Insomnia or agitation", "The antidepressant-like action can keep people awake, tense and restless."],
      pt: ["Insônia ou agitação", "A ação parecida com a de um antidepressivo pode deixar a pessoa acordada, tensa e inquieta."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Dependence with a double withdrawal",
        "Stopping brings opioid symptoms together with antidepressant-type ones such as electric-shock feelings, anxiety and confusion."
      ],
      pt: [
        "Dependência com abstinência dupla",
        "Parar traz sintomas opioides junto com os de antidepressivo, como sensação de choques, ansiedade e confusão."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Seizures",
        "Possible even at normal doses and more likely as the dose rises, or with alcohol withdrawal, epilepsy, stimulants or antidepressants. Call an ambulance."
      ],
      pt: [
        "Convulsões",
        "Possíveis mesmo em doses normais e mais prováveis conforme a dose sobe, ou com abstinência de álcool, epilepsia, estimulantes ou antidepressivos. Chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Serotonin syndrome",
        "Shaking, sweating, fever, stiff muscles and confusion. The main trigger is combining it with antidepressants, MDMA or DXM. Call an ambulance."
      ],
      pt: [
        "Síndrome serotoninérgica",
        "Tremores, suor, febre, músculos rígidos e confusão. O principal gatilho é combinar com antidepressivos, MDMA ou DXM. Chame a ambulância."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Slowed breathing",
        "As with other opioids, and easily missed when the person is agitated first. Naloxone helps the breathing but does not stop the seizures."
      ],
      pt: [
        "Respiração lenta",
        "Como em outros opioides, e fácil de não notar quando a pessoa começa agitada. A naloxona ajuda a respiração, mas não impede as convulsões."
      ]
    },
    {
      l: "3",
      d: 0,
      en: ["Confusion", "Disorientation or hallucinations, more often in older people."],
      pt: ["Confusão", "Desorientação ou alucinações, mais comuns em idosos."]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 15, med: 22, high: 30 },
    { t: "1h", low: 38, med: 52, high: 64 },
    { t: "2h", low: 52, med: 72, high: 84 },
    { t: "3h", low: 50, med: 70, high: 82 },
    { t: "4h", low: 38, med: 56, high: 70 },
    { t: "5h", low: 26, med: 42, high: 56 },
    { t: "6h", low: 15, med: 28, high: 42 },
    { t: "8h", low: 5, med: 14, high: 26 },
    { t: "10h", low: 0, med: 5, high: 14 },
    { t: "12h", low: 0, med: 0, high: 4 },
    { t: "14h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Atypical opioid + SNRI", pt: "Opioide atípico + IRSN" },
    mechanism: {
      en: "Mu-opioid agonist + serotonin/noradrenaline reuptake inhibitor",
      pt: "Agonista mu-opioide + inibidor de recaptação de serotonina/noradrenalina"
    },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "2–3 hours", pt: "2–3 horas" },
    duration: { en: "4–6 hours", pt: "4–6 horas" },
    durationMin: 360,
    halfLife: { en: "~6 hours", pt: "~6 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Builds with use; dependence and difficult withdrawal (opioid + SNRI components)",
      pt: "Aumenta com uso; dependência e abstinência difícil (componentes opioide + IRSN)"
    },
    toxicity: {
      en: "Seizure risk even at normal doses; serotonin syndrome with other serotonergics; respiratory depression in overdose",
      pt: "Risco de convulsão mesmo em doses normais; síndrome serotoninérgica com outros serotoninérgicos; depressão respiratória em overdose"
    },
    firstUse: { en: "Introduced 1977 (Grünenthal)", pt: "Introduzido em 1977 (Grünenthal)" },
    legal: { en: "Schedule IV (US); prescription-only", pt: "Lista IV (EUA); somente com receita" },
    dep: 4,
    toxScore: 3
  },
  mixing: ["opioid", "sero_strong", "seizure"],
  longTerm: {
    sev: 2,
    kind: "neuro",
    en: "The seizure risk does not fade with tolerance — it grows with dose and in overdose, and rises alongside antidepressants or antipsychotics; seizures have occurred at recommended doses in people with no prior history. Add opioid endocrine suppression and, because it is also serotonergic, a withdrawal that combines opioid and antidepressant-discontinuation symptoms.",
    pt: "O risco de convulsão não diminui com a tolerância — cresce com a dose e na overdose, e sobe junto com antidepressivos ou antipsicóticos; há convulsões em doses recomendadas em pessoas sem histórico prévio. Some-se a supressão endócrina opioide e, por ser também serotoninérgico, uma abstinência que combina sintomas opioides e de descontinuação de antidepressivo."
  },
  lasting: { sev: 1, kind: "opioid_cog" },
  sources: [
    {
      ref: "Grond & Sablotzki (2004) — Clinical Pharmacokinetics",
      url: "https://doi.org/10.2165/00003088-200443130-00004",
      desc: { en: "Tramadol's dual mechanism and pharmacokinetics", pt: "Mecanismo duplo e farmacocinética do tramadol" }
    },
    {
      ref: "Nakhaee et al. (2019) — Critical Reviews in Toxicology",
      url: "https://doi.org/10.1080/10408444.2019.1694861",
      desc: {
        en: "Systematic review and meta-analysis of seizures linked to tramadol",
        pt: "Revisão sistemática e meta-análise de convulsões associadas ao tramadol"
      }
    }
  ]
});
