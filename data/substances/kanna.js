// Kanna. What each field means: NOTES.md, "A substance".
substance({
  id: "kanna",
  cat: "empathogen",
  color: "#d4879b",
  name: { en: "Kanna", pt: "Kanna" },
  aka: ["kanna", "sceletium", "sceletium tortuosum", "kougoed", "channa", "mesembrina", "mesembrine", "kanna sul-africana"],
  unit: { en: "mg dried powder", pt: "mg de pó seco" },
  desc: {
    en: "Sceletium tortuosum, a South African succulent chewed and fermented by Khoisan and San peoples for centuries. Its main alkaloid mesembrine is a potent serotonin reuptake inhibitor — pharmacologically far closer to an SSRI than to any psychedelic. Expect a mood lift and dropped anxiety, not a trip.",
    pt: "Sceletium tortuosum, suculenta sul-africana mascada e fermentada por povos Khoisan e San há séculos. Seu alcaloide principal, a mesembrina, é um inibidor potente da recaptação de serotonina — farmacologicamente muito mais próximo de um ISRS do que de qualquer psicodélico. Espere elevação de humor e queda da ansiedade, não uma viagem."
  },
  look: {
    forms: [
      { k: "powder", c: "#9a744c", en: "Raw plant powder", pt: "Pó bruto da planta" },
      { k: "powder", c: "#d2b48c", en: "Concentrated extract", pt: "Extrato concentrado" },
      { k: "leaf", c: "#6b4a33", en: "Fermented leaf", pt: "Folha fermentada" },
      { k: "tablet", c: "#cbb48f", en: "Tablets, capsules", pt: "Comprimidos, cápsulas" }
    ],
    en: "A tan to brown plant powder, fine or slightly fibrous, with a sour, earthy, tobacco-like smell from fermentation. The traditional form, kougoed, looks like dried, crumbled dark-brown leaf. Concentrated extracts are usually finer and more uniform, beige to brown, and shop products come as capsules, tablets or chewing pieces.",
    pt: "Um pó vegetal de bege a marrom, fino ou levemente fibroso, com cheiro azedo e terroso, parecido com tabaco, por causa da fermentação. A forma tradicional, o kougoed, parece folha seca marrom-escura esfarelada. Extratos concentrados costumam ser mais finos e uniformes, de bege a marrom, e os produtos de loja vêm em cápsulas, comprimidos ou pedaços de mascar.",
    warn: {
      en: "Raw powder and concentrated extract can look nearly identical while differing about tenfold in strength. Only a reliable label tells them apart.",
      pt: "Pó bruto e extrato concentrado podem parecer quase idênticos e diferir cerca de dez vezes na força. Só um rótulo confiável separa um do outro."
    }
  },
  doses: [
    {
      id: "low",
      range: "50–100mg",
      fx: {
        en: "Tension leaves the shoulders and jaw, worry quiets down and conversation feels easier. There is a mild warmth, a little like the end of a good day. The change is subtle enough that some people only notice it because they have stopped feeling anxious.",
        pt: "A tensão sai dos ombros e da mandíbula, a preocupação diminui e a conversa fica mais fácil. Há um calor suave, um pouco como o fim de um dia bom. A mudança é tão sutil que algumas pessoas só percebem porque deixaram de se sentir ansiosas."
      },
      m: [0, 0, 0, 1, 1, 3, 2, 3, 2, 0, 0, 0, 1, 1, 0, 1, 0, 1, 5, 0, 2]
    },
    {
      id: "med",
      range: "100–250mg",
      fx: {
        en: "A clear lift in mood with calm sociability, light euphoria and slightly brighter touch and sound. Thinking stays intact and there is nothing psychedelic about it. Some people get a short stimulated phase first and then feel relaxed or sleepy for a couple of hours.",
        pt: "Uma melhora clara de humor, com sociabilidade calma, euforia leve e tato e som um pouco mais vivos. O raciocínio segue intacto e não há nada de psicodélico. Algumas pessoas têm primeiro uma fase curta de estimulação e depois ficam relaxadas ou com sono por umas duas horas."
      },
      m: [0, 0, 0, 2, 2, 3, 3, 4, 2, 0, 1, 0, 2, 2, 1, 1, 1, 2, 4, 1, 2]
    },
    {
      id: "high",
      range: "250–600mg+",
      fx: {
        en: "Euphoria and sedation mix, and sedation tends to win. Heavy limbs, nausea and headache become more likely, and a larger amount brings grogginess instead of a stronger lift. No visions or psychedelic depth appear at any dose.",
        pt: "Euforia e sedação se misturam, e a sedação tende a vencer. Membros pesados, náusea e dor de cabeça ficam mais prováveis, e uma quantidade maior traz lentidão em vez de mais elevação de humor. Não surgem visões nem profundidade psicodélica em nenhuma dose."
      },
      m: [0, 1, 1, 2, 2, 2, 4, 4, 2, 1, 1, 1, 1, 3, 2, 2, 2, 3, 2, 2, 2]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Drowsiness, or the opposite",
        "It makes some people sleepy and others alert, and the reaction is hard to predict the first time. Sleepiness tends to come a few hours in."
      ],
      pt: [
        "Sonolência, ou o contrário",
        "Dá sono em algumas pessoas e deixa outras alertas, e é difícil prever a reação na primeira vez. O sono costuma vir algumas horas depois."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Headache", "One of the most common complaints, more so with higher amounts."],
      pt: ["Dor de cabeça", "Uma das queixas mais comuns, ainda mais com quantidades maiores."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dry mouth", "A minor nuisance that passes with the effect."],
      pt: ["Boca seca", "Um incômodo pequeno que passa com o efeito."]
    },
    {
      l: "23",
      d: 0,
      en: ["Nausea", "More likely on an empty stomach. At high doses it can lead to vomiting."],
      pt: ["Náusea", "Mais provável de estômago vazio. Em doses altas pode levar a vômito."]
    },
    {
      l: "23",
      d: 0,
      en: ["Nasal burning", "When the powder reaches the nose it stings and irritates the sinuses."],
      pt: ["Ardência no nariz", "Quando o pó chega ao nariz, arde e irrita os seios da face."]
    },
    {
      l: "3",
      d: 0,
      en: ["Heavy sedation", "Thick, slow limbs and foggy thinking. Driving is unsafe."],
      pt: ["Sedação forte", "Membros pesados e lentos e pensamento enevoado. Dirigir é inseguro."]
    },
    {
      l: "3",
      d: 0,
      en: ["Irritability as it fades", "A short-tempered or flat mood for a few hours after high doses."],
      pt: ["Irritação quando o efeito passa", "Pavio curto ou humor apagado por algumas horas depois de doses altas."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Discontinuation effects",
        "Stopping after daily high doses is reported to bring rebound anxiety, irritability and low mood, much like stopping an antidepressant."
      ],
      pt: [
        "Efeitos ao parar",
        "Há relatos de ansiedade rebote, irritabilidade e humor baixo ao parar depois de doses altas diárias, parecido com parar um antidepressivo."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Serotonin syndrome with other drugs",
        "Kanna blocks serotonin reuptake, as antidepressants do. Together with SSRIs, SNRIs, MAOIs, tramadol or MDMA it can cause fever, shaking, stiff muscles and confusion. That is an emergency: call an ambulance."
      ],
      pt: [
        "Síndrome serotoninérgica com outras drogas",
        "A kanna bloqueia a recaptação de serotonina, como os antidepressivos. Junto com ISRS, IRSN, IMAO, tramadol ou MDMA pode causar febre, tremores, rigidez muscular e confusão. É uma emergência: chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 25, med: 30, high: 35 },
    { t: "30m", low: 60, med: 70, high: 75 },
    { t: "45m", low: 80, med: 88, high: 92 },
    { t: "1h", low: 78, med: 95, high: 100 },
    { t: "90m", low: 55, med: 72, high: 85 },
    { t: "2h", low: 35, med: 50, high: 65 },
    { t: "3h", low: 12, med: 22, high: 35 },
    { t: "4h", low: 2, med: 6, high: 12 },
    { t: "5h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: {
      en: "Serotonergic empathogen / anxiolytic (mesembrine-type alkaloids)",
      pt: "Empatógeno serotoninérgico / ansiolítico (alcaloides tipo mesembrina)"
    },
    mechanism: {
      en: "Mesembrine inhibits serotonin reuptake; mesembrenone adds PDE4 inhibition. Essentially no 5-HT2A agonism — this is not a psychedelic and does not behave like one",
      pt: "A mesembrina inibe a recaptação de serotonina; a mesembrenona acrescenta inibição da PDE4. Praticamente nenhum agonismo 5-HT2A — não é um psicodélico e não se comporta como um"
    },
    onset: { en: "15–30 min oral; 5–10 min sublingual or insufflated", pt: "15–30 min oral; 5–10 min sublingual ou inalado" },
    peak: { en: "30–60 min", pt: "30–60 min" },
    duration: { en: "2–4 h (a mild lift can linger into the evening)", pt: "2–4 h (uma leve elevação pode durar até a noite)" },
    durationMin: 240,
    halfLife: {
      en: "Not well characterised in humans; effects track a 2–4 h window",
      pt: "Não bem caracterizada em humanos; os efeitos acompanham uma janela de 2–4 h"
    },
    roa: { en: "Oral, sublingual, insufflated, smoked", pt: "Oral, sublingual, inalada, fumada" },
    tolerance: {
      en: "Builds with daily use; the effect blunts noticeably within about a week of consecutive dosing. Cross-tolerance with other serotonin reuptake inhibitors is likely but unstudied",
      pt: "Sobe com uso diário; o efeito enfraquece de forma perceptível em cerca de uma semana de doses consecutivas. Tolerância cruzada com outros inibidores de recaptação de serotonina é provável, mas não estudada"
    },
    toxicity: {
      en: "No fatalities from kanna alone are documented, and it is physically well tolerated. The real hazard is pharmacological rather than toxicological: it is a serotonin reuptake inhibitor, so stacking it with an SSRI, SNRI, MAOI, tramadol or MDMA carries genuine serotonin syndrome risk",
      pt: "Nenhum óbito por kanna isolada é documentado, e é fisicamente bem tolerada. O perigo real é farmacológico, não toxicológico: é um inibidor de recaptação de serotonina, então somá-la a um ISRS, IRSN, IMAO, tramadol ou MDMA traz risco real de síndrome serotoninérgica"
    },
    firstUse: {
      en: "Centuries of Khoisan and San use in southern Africa; recorded in European trade accounts from 1662, with the mesembrine alkaloids characterised in the mid-20th century",
      pt: "Séculos de uso Khoisan e San no sul da África; registrada em relatos comerciais europeus desde 1662, com os alcaloides mesembrínicos caracterizados em meados do século XX"
    },
    legal: {
      en: "Brazil: not listed on Portaria 344/98 — unregulated and sold as a supplement. Legal in South Africa (with benefit-sharing rules on commercial harvest), the US and most of Europe",
      pt: "Brasil: não consta na Portaria 344/98 — não regulada e vendida como suplemento. Legal na África do Sul (com regras de repartição de benefícios na colheita comercial), nos EUA e na maior parte da Europa"
    },
    dep: 1,
    toxScore: 1
  },
  reagents: [
    {
      r: "—",
      en: "No reagent test identifies plant alkaloids in powdered material",
      pt: "Nenhum teste de reagente identifica alcaloides vegetais em material em pó",
      c: "#6e6690"
    },
    {
      r: "Label",
      en: "The practical risk is potency, not adulteration: raw powder, 10:1 extracts and standardised extracts differ by an order of magnitude at the same stated milligram. Dose by product, never by number",
      pt: "O risco prático é a potência, não a adulteração: pó bruto, extratos 10:1 e extratos padronizados diferem em uma ordem de grandeza no mesmo miligrama declarado. Dose pelo produto, nunca pelo número",
      c: "#c08a3a"
    }
  ],
  mixing: ["sero_strong"],
  longTerm: {
    sev: 1,
    kind: "unknown",
    en: "No organ damage or characteristic physical injury is documented, and it is physically well tolerated. But controlled trials have only run to about three months, so heavy long-term use is genuinely unstudied. Daily use can produce SSRI-like discontinuation effects — rebound anxiety, irritability and low mood — on stopping, which resolve over days to weeks.",
    pt: "Nenhum dano a órgãos ou lesão física característica é documentado, e é fisicamente bem tolerada. Mas os ensaios controlados só chegaram a cerca de três meses, então o uso pesado prolongado é de fato não estudado. O uso diário pode gerar efeitos de descontinuação tipo ISRS — ansiedade rebote, irritabilidade e humor baixo — ao parar, que resolvem em dias a semanas."
  },
  lasting: { sev: 1, kind: "serotonergic" },
  sources: [
    {
      ref: "Manganyi et al. (2021) — Molecules",
      url: "https://doi.org/10.3390/molecules26092557",
      desc: {
        en: "Review of kanna’s alkaloids, traditional use and pharmacology",
        pt: "Revisão dos alcaloides, do uso tradicional e da farmacologia da kanna"
      }
    },
    {
      ref: "Erowid — Kanna (Sceletium tortuosum) vault",
      url: "https://erowid.org/plants/kanna/",
      desc: {
        en: "Short botanical and traditional-use summary, with links to articles and first-hand reports",
        pt: "Resumo botânico e do uso tradicional, com links para artigos e relatos"
      }
    },
    {
      ref: "Wikipedia — Kanna (Mesembryanthemum tortuosum)",
      url: "https://en.wikipedia.org/wiki/Mesembryanthemum_tortuosum",
      desc: {
        en: "Alkaloids, serotonin-reuptake and PDE4 inhibition, toxicology and taxonomy",
        pt: "Alcaloides, inibição da recaptação de serotonina e da PDE4, toxicologia e taxonomia"
      }
    }
  ]
});
