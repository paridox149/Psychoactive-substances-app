// Kratom. What each field means: NOTES.md, "A substance".
substance({
  id: "kratom",
  cat: "opioid",
  color: "#4fbf6b",
  name: { en: "Kratom", pt: "Kratom" },
  aka: ["mitragyna", "mitragynine", "kraton"],
  unit: { en: "grams oral", pt: "gramas oral" },
  desc: {
    en: "A tropical plant (Mitragyna speciosa) with a biphasic dose-response: stimulant-like at low doses and opioid-like at higher doses. Widely used for pain, mood, and opioid withdrawal.",
    pt: "Planta tropical (Mitragyna speciosa) com resposta bifásica à dose: tipo estimulante em doses baixas e tipo opioide em doses mais altas. Amplamente usado para dor, humor e abstinência de opioides."
  },
  look: {
    forms: [
      { k: "powder", c: "#7c8f3f", en: "Green leaf powder", pt: "Pó verde de folha" },
      { k: "capsule", c: "#7c8f3f|#a9b87a", en: "Capsules", pt: "Cápsulas" },
      { k: "leaf", c: "#5e7a36", en: "Dried leaf", pt: "Folha seca" },
      { k: "resin", c: "#4a2f1c", en: "Dark extract", pt: "Extrato escuro" }
    ],
    en: "A fine leaf powder, from bright green to olive or reddish brown, that smells like matcha or hay and tastes very bitter. It is also sold as capsules, crushed dried leaves and tea. Extracts come as dark sticky resin, small ‘shot’ bottles or tablets.",
    pt: "Um pó fino de folha, do verde vivo ao oliva ou marrom-avermelhado, com cheiro de matcha ou feno e gosto muito amargo. Também é vendido em cápsulas, folhas secas trituradas e chá. Os extratos vêm como resina escura e pegajosa, frasquinhos de dose única ou comprimidos.",
    warn: {
      en: "Names such as red, green or white vein are marketing and do not reliably predict the effect. ‘7-OH’ tablets sold as kratom are a concentrated, much stronger opioid. Heavy metals and Salmonella have been found in some products.",
      pt: "Nomes como red, green ou white vein são marketing e não preveem o efeito com segurança. Comprimidos de “7-OH” vendidos como kratom são um opioide concentrado e muito mais forte. Já se encontraram metais pesados e Salmonella em alguns produtos."
    }
  },
  doses: [
    {
      id: "low",
      range: "2–4g",
      fx: {
        en: "Similar to a strong coffee with a softer edge: more energy, better mood, easier concentration and some physical warmth. Most people stay sociable and clear-headed. Some feel jittery or queasy instead.",
        pt: "Parecido com um café forte, só que mais suave: mais energia, humor melhor, concentração mais fácil e algum calor no corpo. A maioria segue sociável e lúcida. Alguns ficam agitados ou enjoados."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 2, 1, 0, 0, 1, 3, 0, 1, 2, 1, 1, 4, 1, 2]
    },
    {
      id: "med",
      range: "5–8g",
      fx: {
        en: "The stimulant side fades and an opioid-like calm takes over. Pain eases, muscles relax, mood feels warm and content, and thinking slows. Nausea and dizziness are common at this level.",
        pt: "O lado estimulante diminui e uma calma parecida com a dos opioides assume. A dor alivia, os músculos relaxam, a pessoa se sente bem e satisfeita e o raciocínio desacelera. Náusea e tontura são comuns nesse nível."
      },
      m: [0, 0, 0, 1, 2, 3, 3, 3, 1, 0, 1, 1, 1, 3, 2, 2, 2, 2, 3, 2, 2]
    },
    {
      id: "high",
      range: "10–15g+",
      fx: {
        en: "Strong sedation and pain relief, close to a moderate opioid. People may nod off, feel heavy and foggy, or spend hours with ‘the wobbles’, an unpleasant mix of shaky vision, dizziness and vomiting.",
        pt: "Sedação e alívio da dor fortes, próximos de um opioide moderado. A pessoa pode cochilar, se sentir pesada e enevoada ou passar horas com os chamados “wobbles”, uma mistura desagradável de visão tremida, tontura e vômito."
      },
      m: [0, 0, 0, 1, 2, 2, 3, 2, 1, 0, 2, 1, 0, 4, 3, 2, 3, 3, 1, 3, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nausea", "The effect that limits most people. Slight at light doses, with repeated vomiting at high ones."],
      pt: ["Náusea", "O efeito que mais limita as pessoas. Leve em doses baixas, com vômitos repetidos em doses altas."]
    },
    {
      l: "12",
      d: 0,
      en: ["Sweating and jitters", "The stimulant side: warmth, sweating and restlessness."],
      pt: ["Suor e agitação", "O lado estimulante: calor, suor e inquietação."]
    },
    {
      l: "12",
      d: 0,
      en: ["Faster heartbeat", "Pulse and blood pressure can rise slightly while the stimulant side is active."],
      pt: ["Coração acelerado", "O pulso e a pressão podem subir um pouco enquanto o lado estimulante age."]
    },
    {
      l: "23",
      d: 0,
      en: ["Constipation", "As with other opioids, the gut slows down. Daily use makes it persistent."],
      pt: ["Prisão de ventre", "Como em outros opioides, o intestino fica lento. Com uso diário, isso se torna persistente."]
    },
    {
      l: "23",
      d: 0,
      en: ["Sedation", "Drowsiness that makes driving unsafe, up to nodding off at high doses."],
      pt: ["Sedação", "Sonolência que torna dirigir inseguro, chegando a cochilos em doses altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Dizziness", "The room spins or the eyes struggle to focus, worse on standing up."],
      pt: ["Tontura", "O ambiente gira ou os olhos não conseguem focar, pior ao levantar."]
    },
    {
      l: "23",
      d: 0,
      en: ["Mental fog", "Slower thinking and poor short-term memory while it lasts."],
      pt: ["Névoa mental", "Raciocínio mais lento e memória recente ruim enquanto dura."]
    },
    {
      l: "23",
      d: 0,
      en: ["Dependence", "Daily use leads to opioid-type withdrawal: aches, runny nose, restlessness, insomnia and low mood."],
      pt: [
        "Dependência",
        "O uso diário leva a uma abstinência de tipo opioide: dores, coriza, inquietação, insônia e humor baixo."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Liver injury",
        "Yellow eyes or skin, dark urine, itching or pain under the right ribs, usually weeks into regular use, needs medical care and stopping."
      ],
      pt: [
        "Lesão no fígado",
        "Olhos ou pele amarelados, urina escura, coceira ou dor abaixo das costelas do lado direito, em geral após semanas de uso regular, exigem médico e interrupção."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Seizures or slowed breathing",
        "Rare with leaf alone, more likely with extracts, alcohol, sedatives or other opioids. Call an ambulance."
      ],
      pt: [
        "Convulsões ou respiração lenta",
        "Raros só com a folha, mais prováveis com extratos, álcool, sedativos ou outros opioides. Chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 10, med: 15, high: 20 },
    { t: "30m", low: 30, med: 45, high: 58 },
    { t: "1h", low: 55, med: 72, high: 82 },
    { t: "1.5h", low: 55, med: 70, high: 80 },
    { t: "2h", low: 45, med: 60, high: 72 },
    { t: "3h", low: 30, med: 45, high: 58 },
    { t: "4h", low: 18, med: 28, high: 42 },
    { t: "5h", low: 8, med: 14, high: 26 },
    { t: "6h", low: 2, med: 5, high: 12 },
    { t: "8h", low: 0, med: 0, high: 4 },
    { t: "10h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Opioid / stimulant (botanical)", pt: "Opioide / estimulante (botânico)" },
    mechanism: { en: "Mu-opioid partial agonist + adrenergic effects", pt: "Agonista parcial mu-opioide + efeitos adrenérgicos" },
    onset: { en: "15–30 min", pt: "15–30 min" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "3–6 hours", pt: "3–6 horas" },
    durationMin: 360,
    halfLife: { en: "~1–3 days (mitragynine); builds up with daily use", pt: "~1–3 dias (mitraginina); acumula com uso diário" },
    roa: { en: "Oral (powder, capsule, tea)", pt: "Oral (pó, cápsula, chá)" },
    tolerance: {
      en: "Builds with regular use; opioid-type withdrawal, often mild to moderate but severe in some heavy daily users",
      pt: "Aumenta com uso regular; abstinência de tipo opioide, em geral leve a moderada, mas grave em alguns usuários diários pesados"
    },
    toxicity: {
      en: "Moderate; liver injury, usually within the first weeks of regular use; adulteration risk; it also blocks a gut enzyme (CYP3A) that clears many prescription medicines, raising their levels",
      pt: "Moderada; lesão no fígado, em geral nas primeiras semanas de uso regular; risco de adulteração; também bloqueia uma enzima intestinal (CYP3A) que elimina muitos remédios de receita, elevando o nível deles"
    },
    firstUse: { en: "Traditional use in SE Asia for centuries", pt: "Uso tradicional no Sudeste Asiático há séculos" },
    legal: {
      en: "Varies widely; legal in many countries, controlled in others",
      pt: "Varia muito; legal em muitos países, controlado em outros"
    },
    dep: 3,
    toxScore: 2
  },
  mixing: ["opioid_partial", "stim_mild"],
  longTerm: {
    sev: 2,
    kind: "organ",
    en: "Cholestatic liver injury — jaundice, itching and dark urine appearing weeks into regular use — is the best-documented physical harm, and usually resolves on stopping. Long-term daily users also develop dependence with a genuine opioid-type withdrawal, and darkening of the skin on the cheeks.",
    pt: "Lesão hepática colestática — icterícia, coceira e urina escura surgindo semanas após o uso regular — é o dano físico mais bem documentado, e costuma resolver ao parar. Usuários diários prolongados também desenvolvem dependência com abstinência de tipo opioide, e escurecimento da pele nas bochechas."
  },
  lasting: { sev: 0, kind: "none" },
  sources: [
    {
      ref: "Hassan et al. (2013) — Neuroscience & Biobehavioral Reviews",
      url: "https://doi.org/10.1016/j.neubiorev.2012.11.012",
      desc: {
        en: "Review of kratom and mitragynine: effects, tolerance, withdrawal and addiction",
        pt: "Revisão sobre kratom e mitraginina: efeitos, tolerância, abstinência e dependência"
      }
    },
    {
      ref: "Eastlack et al. (2020) — Pain and Therapy",
      url: "https://doi.org/10.1007/s40122-020-00151-x",
      desc: {
        en: "Review of kratom use, pharmacology, toxicity and clinical management",
        pt: "Revisão sobre uso, farmacologia, toxicidade e manejo clínico do kratom"
      }
    }
  ]
});
