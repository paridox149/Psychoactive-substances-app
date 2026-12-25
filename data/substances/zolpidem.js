// Zolpidem (Ambien) / Zolpidem (Stilnox). What each field means: NOTES.md, "A substance".
substance({
  id: "zolpidem",
  cat: "depressant",
  color: "#8aa0c0",
  name: { en: "Zolpidem (Ambien)", pt: "Zolpidem (Stilnox)" },
  aka: ["ambien", "stilnox", "zolpidem", "z-drug", "zombie pill"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A 'Z-drug' sleep medication that acts on the same GABA-A target as benzodiazepines but is structurally different. Designed for short-term insomnia. Known for next-day amnesia and bizarre sleep-behaviours (sleep-walking, -eating, -driving) that can happen at prescribed doses and from the first dose, not only when users fight the urge to sleep, and have caused deaths.",
    pt: "Medicamento 'Z' para dormir que age no mesmo alvo GABA-A dos benzodiazepínicos, mas é estruturalmente diferente. Feito para insônia de curto prazo. Conhecido por amnésia no dia seguinte e comportamentos bizarros durante o sono (sonambulismo, comer/dirigir dormindo) que podem acontecer em doses prescritas e já na primeira dose, não só quando se resiste ao sono, e já causaram mortes."
  },
  look: {
    forms: [
      { k: "oblong", c: "#f7f5f0", en: "White oblong tablets", pt: "Comprimidos brancos alongados" },
      { k: "oblong", c: "#eeb7bd", en: "Pink oblong tablets", pt: "Comprimidos rosa alongados" }
    ],
    en: "Small, coated, oblong tablets, usually white or pink, plus slow-release tablets and small ones that dissolve under the tongue. Out of the blister they look like many other white tablets.",
    pt: "Comprimidos pequenos, revestidos e alongados, em geral brancos ou rosa, além de versões de liberação lenta e pequenas que dissolvem embaixo da língua. Fora da cartela, parecem muitos outros comprimidos brancos.",
    warn: {
      en: "Tablets sold loose as ‘sleeping pills’ may contain stronger or longer-acting sedatives. In the box, check whether it is the fast or the slow-release version, because the doses differ.",
      pt: "Comprimidos soltos vendidos como “remédio para dormir” podem conter sedativos mais fortes ou de ação mais longa. Na caixa, confira se é a versão rápida ou de liberação lenta, porque as doses são diferentes."
    }
  },
  doses: [
    {
      id: "low",
      range: "5mg",
      fx: {
        en: "Drowsiness arrives quickly, often within half an hour, with relaxation and a pull towards sleep. In bed with the lights off most people notice nothing else. Staying up brings light-headedness and clumsiness.",
        pt: "O sono chega rápido, muitas vezes em meia hora, com relaxamento e vontade de dormir. Na cama, com a luz apagada, a maioria não nota mais nada. Ficar acordado traz cabeça leve e falta de jeito."
      },
      m: [0, 0, 0, 1, 1, 4, 2, 2, 0, 0, 1, 0, 0, 3, 1, 0, 0, 1, 3, 1, 1]
    },
    {
      id: "med",
      range: "10mg",
      fx: {
        en: "Strong sleepiness, loose muscles and patchy memory. People who stay awake can feel giddy or euphoric, see shapes and patterns move, or talk nonsense. Some walk, eat, send messages or drive while essentially asleep, with no memory of it later.",
        pt: "Sono forte, músculos soltos e memória falha. Quem fica acordado pode se sentir tonto ou eufórico, ver formas e padrões se mexerem ou falar coisas sem sentido. Alguns andam, comem, mandam mensagens ou dirigem praticamente dormindo, sem lembrar depois."
      },
      m: [0, 1, 0, 1, 1, 2, 3, 2, 0, 1, 1, 0, 0, 4, 2, 0, 0, 2, 2, 2, 0]
    },
    {
      id: "high",
      range: "15mg+",
      fx: {
        en: "Confusion, dense memory loss and dream-like hallucinations while still up and moving. Judgement is gone but the body can still act, which makes injuries, crashes and regretted actions likely. With alcohol or other sedatives, breathing can also slow dangerously.",
        pt: "Confusão, perda intensa de memória e alucinações como de sonho com a pessoa ainda de pé. O julgamento some, mas o corpo ainda age, o que torna prováveis ferimentos, batidas e atitudes de que ela se arrepende. Com álcool ou outros sedativos, a respiração também pode cair perigosamente."
      },
      m: [0, 2, 1, 1, 1, 1, 2, 2, 0, 1, 2, 0, 0, 5, 2, 0, 1, 3, 0, 3, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Dizziness and clumsiness", "Balance is poor as soon as the drug starts to work. Night-time falls are common."],
      pt: ["Tontura e falta de jeito", "O equilíbrio piora assim que o remédio começa a agir. Quedas à noite são comuns."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Next-morning grogginess",
        "Reactions can still be slow after a full night. Women clear the drug more slowly and are affected more."
      ],
      pt: [
        "Lentidão na manhã seguinte",
        "As reações podem continuar lentas depois de uma noite inteira. Mulheres eliminam a droga mais devagar e são mais afetadas."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Memory gaps", "Anything done after taking it may be forgotten completely."],
      pt: ["Lapsos de memória", "Tudo o que se faz depois de tomar pode ser esquecido por completo."]
    },
    {
      l: "23",
      d: 0,
      en: ["Hallucinations", "Moving walls, talking objects or people in the room, mostly in those who fight off sleep."],
      pt: ["Alucinações", "Paredes que se mexem, objetos que falam ou pessoas no quarto, sobretudo em quem resiste ao sono."]
    },
    {
      l: "3",
      d: 0,
      en: ["Confusion", "The person may not know where they are and may not respond sensibly."],
      pt: ["Confusão", "A pessoa pode não saber onde está nem responder com coerência."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Rebound insomnia and dependence",
        "After a few weeks it works less well, and stopping makes sleep worse for a while. After long high-dose use, stopping suddenly can cause seizures, so it should be reduced with a doctor."
      ],
      pt: [
        "Insônia rebote e dependência",
        "Depois de algumas semanas funciona menos, e parar piora o sono por um tempo. Após uso longo de doses altas, parar de repente pode causar convulsões, então a redução deve ser feita com um médico."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Acting while asleep",
        "Cooking, driving or leaving the house with no awareness has caused serious injuries and deaths, even at normal doses. If it happens once, the drug should be stopped and a doctor told."
      ],
      pt: [
        "Agir dormindo",
        "Cozinhar, dirigir ou sair de casa sem consciência já causou ferimentos graves e mortes, mesmo em doses normais. Se acontecer uma vez, o remédio deve ser suspenso e o médico avisado."
      ]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Slowed breathing with alcohol or sedatives",
        "The mix deepens sleep to the point where breathing weakens or stops. Call an ambulance."
      ],
      pt: [
        "Respiração lenta com álcool ou sedativos",
        "A mistura aprofunda o sono até a respiração enfraquecer ou parar. Chame a ambulância."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "15m", low: 25, med: 35, high: 48 },
    { t: "30m", low: 50, med: 68, high: 80 },
    { t: "1h", low: 58, med: 78, high: 90 },
    { t: "2h", low: 45, med: 64, high: 78 },
    { t: "3h", low: 28, med: 46, high: 60 },
    { t: "4h", low: 14, med: 28, high: 42 },
    { t: "5h", low: 5, med: 15, high: 26 },
    { t: "6h", low: 0, med: 6, high: 14 },
    { t: "8h", low: 0, med: 0, high: 4 },
    { t: "10h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Sedative-hypnotic ('Z-drug')", pt: "Sedativo-hipnótico ('droga Z')" },
    mechanism: {
      en: "GABA-A positive allosteric modulator (α1-selective)",
      pt: "Modulador alostérico positivo do GABA-A (seletivo α1)"
    },
    onset: { en: "15–30 min", pt: "15–30 min" },
    peak: { en: "1–2 hours", pt: "1–2 horas" },
    duration: { en: "4–6 hours", pt: "4–6 horas" },
    durationMin: 360,
    halfLife: { en: "~2–3 hours", pt: "~2–3 horas" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Builds within weeks; rebound insomnia and dependence",
      pt: "Aumenta em semanas; insônia rebote e dependência"
    },
    toxicity: {
      en: "Low alone; dangerous with alcohol/depressants; complex sleep-behaviours and amnesia",
      pt: "Baixa sozinho; perigoso com álcool/depressores; comportamentos complexos no sono e amnésia"
    },
    firstUse: { en: "Approved 1992", pt: "Aprovado em 1992" },
    legal: { en: "Schedule IV (US); prescription-only", pt: "Lista IV (EUA); somente com receita" },
    dep: 3,
    toxScore: 2
  },
  mixing: ["gaba", "resp_mild", "amnesia"],
  longTerm: {
    sev: 1,
    kind: "neuro",
    en: "No organ damage documented. Trials of up to a year found the sleep effect mostly holds, but stopping can bring a night or two of rebound insomnia, and dependence and dose escalation do occur in some people. Complex sleep behaviours — driving, eating and cooking while not awake, with no memory of it — can appear at any point.",
    pt: "Nenhum dano a órgãos documentado. Ensaios de até um ano acharam que o efeito hipnótico se mantém em grande parte, mas parar pode trazer uma ou duas noites de insônia rebote, e dependência e escalada de dose acontecem em algumas pessoas. Comportamentos complexos do sono — dirigir, comer e cozinhar sem estar acordado, sem memória disso — podem surgir a qualquer momento."
  },
  lasting: { sev: 2, kind: "benzo_cog" },
  sources: [
    {
      ref: "Greenblatt & Roth (2012) — Expert Opinion on Pharmacotherapy",
      url: "https://doi.org/10.1517/14656566.2012.667074",
      desc: {
        en: "Zolpidem pharmacology and complex sleep behaviours",
        pt: "Farmacologia do zolpidem e comportamentos complexos no sono"
      }
    },
    {
      ref: "FDA — Risk of next-morning impairment after insomnia drugs",
      url: "https://www.fda.gov/drugs/drug-safety-and-availability/questions-and-answers-risk-next-morning-impairment-after-use-insomnia-drugs-fda-requires-lower",
      desc: { en: "Next-morning impairment and dosing", pt: "Comprometimento na manhã seguinte e dosagem" }
    }
  ]
});
