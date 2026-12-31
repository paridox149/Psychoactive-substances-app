// Salvinorin A / Salvinorina A. What each field means: NOTES.md, "A substance".
substance({
  id: "salvinorin",
  cat: "dissociative",
  color: "#a070f0",
  name: { en: "Salvinorin A", pt: "Salvinorina A" },
  aka: ["salvia", "salvia divinorum", "sally", "diviner's sage", "ska maria"],
  unit: { en: "μg vaporized", pt: "μg vaporizado" },
  desc: {
    en: "A kappa-opioid receptor agonist from Salvia divinorum. Unique for its non-serotonergic mechanism. Produces extraordinarily brief but intensely dissociative and disorienting experiences.",
    pt: "Agonista do receptor opioide kappa da Salvia divinorum. Único pelo mecanismo não-serotoninérgico. Produz experiências extraordinariamente breves, mas intensamente dissociativas."
  },
  look: {
    forms: [
      { k: "leaf", c: "#7c8a4b", en: "Dried leaves", pt: "Folhas secas" },
      { k: "leaf", c: "#2f3426", en: "Dark extract", pt: "Extrato escuro" },
      { k: "crystal", c: "#f2f2ee", en: "Pure crystals (rare)", pt: "Cristais puros (raro)" }
    ],
    en: "Usually seen as dried, crushed leaves, dull green to brown, like coarse herbal tea. ‘Extracts’ labelled 5x to 100x are the same leaf coated with concentrated salvinorin, so they look darker, sometimes almost black. Pure salvinorin A is a white crystalline powder and is rarely encountered.",
    pt: "Em geral aparece como folhas secas e trituradas, de verde-opaco a marrom, como erva de chá em pedaços grossos. Os “extratos” rotulados de 5x a 100x são a mesma folha coberta com salvinorina concentrada, então parecem mais escuros, às vezes quase pretos. A salvinorina A pura é um pó branco cristalino, raramente encontrado.",
    warn: {
      en: "The number on an extract is a sales claim, not a measured strength. Two dark powders with the same label can differ many times over.",
      pt: "O número no extrato é propaganda, não uma força medida. Dois pós escuros com o mesmo rótulo podem ter forças muito diferentes, uma muitas vezes maior que a outra."
    }
  },
  doses: [
    {
      id: "low",
      range: "200–400μg",
      fx: {
        en: "The world tilts, folds or pulls to one side rather than filling with colour. People laugh without control, lose track of where their body ends and feel spaces bend. There is little euphoria, and many find it odd or uneasy. It peaks in a minute or two and mostly fades within ten.",
        pt: "O mundo se inclina, dobra ou puxa para um lado, em vez de se encher de cores. As pessoas riem sem controle, perdem a noção de onde o corpo termina e sentem o espaço se curvar. Há pouca euforia, e muitos acham estranho ou incômodo. O pico vem em um ou dois minutos e quase tudo some em dez."
      },
      m: [3, 4, 3, 2, 3, 3, 1, 1, 2, 3, 4, 3, 0, 1, 1, 1, 0, 3, 1, 1, 0]
    },
    {
      id: "med",
      range: "500–800μg",
      fx: {
        en: "Contact with the room is nearly gone. People may feel they have become an object, merged with a wall, or been dropped into another scene or an old memory. Speech and recognition fail, and some stand up or walk without knowing it. It is very short but feels completely real while it lasts.",
        pt: "O contato com o ambiente quase desaparece. A pessoa pode sentir que virou um objeto, se fundiu com a parede ou foi jogada em outra cena ou numa memória antiga. A fala e o reconhecimento falham, e algumas se levantam ou andam sem saber. É muito curto, mas parece totalmente real enquanto dura."
      },
      m: [4, 5, 4, 2, 3, 2, 1, 1, 2, 4, 5, 4, 0, 1, 2, 2, 0, 5, 0, 1, 0]
    },
    {
      id: "high",
      range: "1000–1500μg+",
      fx: {
        en: "Total replacement of reality, often with no memory of having taken a drug and no sense of being a person. Fear and panic are common. The body can move on its own, which makes falls and injuries the main physical danger. The peak lasts minutes, but confusion can continue for hours.",
        pt: "Substituição total da realidade, muitas vezes sem lembrança de ter tomado uma droga e sem a sensação de ser uma pessoa. Medo e pânico são comuns. O corpo pode se mover sozinho, o que faz de quedas e ferimentos o principal perigo físico. O pico dura minutos, mas a confusão pode seguir por horas."
      },
      m: [5, 5, 5, 2, 3, 1, 1, 1, 2, 5, 5, 5, 0, 1, 2, 2, 0, 5, 0, 2, 0]
    }
  ],
  se: [
    {
      l: "12",
      d: 0,
      en: ["Uncontrollable laughter", "Sudden laughing fits with nothing funny behind them, often mixed with unease."],
      pt: ["Riso incontrolável", "Ataques de riso repentinos sem motivo engraçado, muitas vezes misturados com desconforto."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dizziness and loss of balance", "The floor seems to tilt or slide. Standing is unsafe from the first seconds."],
      pt: [
        "Tontura e perda de equilíbrio",
        "O chão parece inclinar ou deslizar. Ficar em pé é inseguro desde os primeiros segundos."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Confusion about what is real", "Mild at light doses. With more, the person fully believes the altered scene."],
      pt: [
        "Confusão sobre o que é real",
        "Leve em doses baixas. Em doses mais altas, a pessoa acredita totalmente na cena alterada."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Detachment from the body",
        "Feeling stretched, split, or no longer located in the body. At medium and high doses body awareness disappears."
      ],
      pt: [
        "Desligamento do corpo",
        "Sentir-se esticado, dividido ou fora do próprio corpo. Em doses médias e altas a consciência do corpo desaparece."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Fear or panic",
        "Unease is common at any dose, and terror is common at high ones. Many people do not want to repeat it."
      ],
      pt: ["Medo ou pânico", "Desconforto é comum em qualquer dose, e terror é comum nas altas. Muita gente não quer repetir."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Loss of speech and recognition",
        "The person cannot answer, follow instructions or recognise friends for several minutes."
      ],
      pt: [
        "Perda da fala e do reconhecimento",
        "A pessoa não consegue responder, seguir instruções ou reconhecer amigos por vários minutos."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Involuntary movement", "Twitching, pushing, crawling or getting up without awareness."],
      pt: ["Movimentos involuntários", "Tremer, empurrar, engatinhar ou se levantar sem perceber."]
    },
    {
      l: "23",
      d: 0,
      en: ["Confusion afterwards", "10 to 30 minutes at medium doses, sometimes hours at high ones."],
      pt: ["Confusão depois", "De 10 a 30 minutos em doses médias, às vezes horas em doses altas."]
    },
    {
      l: "3",
      d: 0,
      en: ["Memory gaps", "Much of the episode may be missing afterwards, which can be unsettling in itself."],
      pt: ["Lapsos de memória", "Boa parte do episódio pode faltar depois, o que já é perturbador por si só."]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Falls and injuries",
        "People stand, walk or run while completely unaware of the room. Stairs, windows, glass and hot surfaces are the danger, so a sober person must stay within reach."
      ],
      pt: [
        "Quedas e ferimentos",
        "As pessoas se levantam, andam ou correm sem nenhuma noção do ambiente. Escadas, janelas, vidro e superfícies quentes são o perigo, então alguém sóbrio precisa ficar ao alcance."
      ]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "30s", low: 25, med: 35, high: 50 },
    { t: "1m", low: 65, med: 82, high: 95 },
    { t: "2m", low: 75, med: 92, high: 100 },
    { t: "4m", low: 65, med: 85, high: 95 },
    { t: "6m", low: 40, med: 65, high: 82 },
    { t: "8m", low: 18, med: 38, high: 60 },
    { t: "10m", low: 6, med: 18, high: 38 },
    { t: "15m", low: 1, med: 5, high: 15 },
    { t: "20m", low: 0, med: 1, high: 5 },
    { t: "30m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Kappa-opioid agonist", pt: "Agonista opioide kappa" },
    mechanism: { en: "Kappa-opioid receptor agonist", pt: "Agonista do receptor opioide kappa" },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "1–2 min", pt: "1–2 min" },
    duration: { en: "5–20 min", pt: "5–20 min" },
    durationMin: 20,
    halfLife: { en: "~1–2h (very short felt)", pt: "~1–2h (efeito muito curto)" },
    roa: { en: "Vaporized, sublingual (quid)", pt: "Vaporizado, sublingual" },
    tolerance: {
      en: "Minimal; no cross-tolerance with classic psychedelics",
      pt: "Mínima; sem tolerância cruzada com psicodélicos clássicos"
    },
    toxicity: { en: "No known lethal dose; psychological risk", pt: "Sem dose letal conhecida; risco psicológico" },
    firstUse: { en: "Traditional Mazatec; isolated 1982", pt: "Tradicional mazateca; isolada em 1982" },
    legal: { en: "Varies; legal in some regions, banned in others", pt: "Varia; legal em algumas regiões, proibida em outras" },
    dep: 1,
    toxScore: 1
  },
  mixing: ["diss", "kappa"],
  longTerm: {
    sev: 0,
    kind: "unknown",
    en: "No organ damage or characteristic physical injury is documented, and it does not act on the classic psychedelic or stimulant systems that produce cumulative harm. Long-term human data is essentially absent.",
    pt: "Nenhum dano a órgãos ou lesão física característica é documentado, e não age nos sistemas psicodélicos ou estimulantes clássicos que produzem dano cumulativo. Dados humanos de longo prazo são praticamente inexistentes."
  },
  lasting: {
    sev: 1,
    kind: "dissoc",
    txt: {
      en: "Not established either way — long-term human data is essentially absent",
      pt: "Não estabelecido em nenhum sentido — dados humanos de longo prazo são praticamente inexistentes"
    }
  },
  sources: [
    {
      ref: "Roth et al. (2002) — PNAS",
      url: "https://doi.org/10.1073/pnas.182234399",
      desc: {
        en: "Identification of salvinorin A as a potent kappa-opioid agonist",
        pt: "Identificação da salvinorina A como potente agonista opioide kappa"
      }
    },
    {
      ref: "Johnson et al. (2011) — Drug & Alcohol Dependence",
      url: "https://doi.org/10.1016/j.drugalcdep.2010.11.005",
      desc: {
        en: "Human psychopharmacology and dose-effects of salvinorin A",
        pt: "Psicofarmacologia humana e efeitos de dose da salvinorina A"
      }
    }
  ]
});
