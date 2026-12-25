// Ayahuasca. What each field means: NOTES.md, "A substance".
substance({
  id: "ayahuasca",
  cat: "psychedelic",
  color: "#b06a3e",
  name: { en: "Ayahuasca", pt: "Ayahuasca" },
  aka: ["aya", "yage", "yagé", "daime", "santo daime", "hoasca", "caapi", "vegetal"],
  unit: { en: "cups / doses (oral decoction)", pt: "xícaras / doses (decocção oral)" },
  desc: {
    en: "A sacred Amazonian brew combining Banisteriopsis caapi vine (harmala MAOIs) and Psychotria viridis leaves (DMT). Used for millennia by indigenous peoples and legally protected in Brazil for religious use. Produces long, intensely visionary and purgative experiences.",
    pt: "Bebida sagrada amazônica combinando o cipó Banisteriopsis caapi (IMAOs de harmala) e folhas de Psychotria viridis (DMT). Usada há milênios por povos indígenas e legalmente protegida no Brasil para uso religioso. Produz experiências longas, intensamente visionárias e purgativas."
  },
  look: {
    forms: [
      { k: "brew", c: "#4a2413", en: "Dark brown brew", pt: "Bebida marrom-escura" },
      { k: "vine", c: "#7a5434", en: "Vine", pt: "Cipó" },
      { k: "leaf", c: "#4f7a3a", en: "Leaves", pt: "Folhas" }
    ],
    en: "A thick, opaque, reddish-brown to almost black liquid with sediment at the bottom. It smells earthy, sour or fermented and tastes intensely bitter. It is usually kept in reused plastic or glass bottles and served in small cups. The plants behind it are a woody vine and green leaves.",
    pt: "Um líquido grosso e opaco, de marrom-avermelhado a quase preto, com sedimento no fundo. Tem cheiro de terra, azedo ou fermentado e gosto muito amargo. Costuma ficar em garrafas reaproveitadas de plástico ou vidro e ser servido em copos pequenos. As plantas de origem são um cipó lenhoso e folhas verdes.",
    warn: {
      en: "Two brews that look the same can differ many times over in strength. Some makers add other plants, including toé (Brugmansia), a dangerous deliriant, so it matters who prepared it and what went in.",
      pt: "Duas bebidas iguais na aparência podem ter forças muito diferentes, uma muitas vezes maior que a outra. Alguns preparadores acrescentam outras plantas, inclusive toé (Brugmansia), um delirante perigoso, então importa quem fez e o que colocou."
    }
  },
  doses: [
    {
      id: "low",
      range: "1 cup (threshold)",
      fx: {
        en: "Warmth, heaviness or tingling in the body come first, then soft patterns behind closed eyes and emotions that feel close to the surface. Awareness of the surroundings remains. Nausea is normal, and vomiting or diarrhoea, called the purge, may already begin.",
        pt: "Primeiro vêm calor, peso ou formigamento no corpo; depois, padrões suaves de olhos fechados e emoções à flor da pele. A noção do ambiente continua. Náusea é normal, e vômito ou diarreia, a chamada purga, já podem começar."
      },
      m: [2, 3, 3, 3, 2, 3, 3, 4, 4, 2, 3, 2, 1, 1, 2, 2, 3, 3, 3, 2, 4]
    },
    {
      id: "med",
      range: "2 cups (ceremony)",
      fx: {
        en: "Vivid visions behind closed eyes, strong emotions and long reviews of personal memories or relationships, arriving in waves. Many people feel they are being shown or told something, or sense other presences; serpents, deities and ancestors are common themes in traditional settings. Vomiting often brings relief. The boundaries of the self soften, and fear and gratitude can alternate.",
        pt: "Visões vívidas de olhos fechados, emoções fortes e longas revisões de memórias ou relações, chegando em ondas. Muita gente sente que algo lhe é mostrado ou dito, ou percebe outras presenças; serpentes, divindades e ancestrais são temas comuns em contextos tradicionais. Vomitar costuma trazer alívio. Os limites do eu se suavizam, e medo e gratidão podem se alternar."
      },
      m: [4, 5, 5, 4, 3, 2, 3, 5, 5, 4, 4, 3, 1, 2, 3, 2, 4, 5, 1, 2, 5]
    },
    {
      id: "high",
      range: "3+ cups (mareação forte)",
      fx: {
        en: "Overwhelming visions that replace the surroundings for long periods, in repeated waves. People may be unable to walk, speak or tell how much time has passed. Terror and ecstasy are both common, together with heavy purging. It can take days to feel settled again and make sense of it.",
        pt: "Visões avassaladoras que substituem o ambiente por longos períodos, em ondas repetidas. A pessoa pode não conseguir andar, falar ou saber quanto tempo passou. Terror e êxtase são comuns, junto com purga intensa. Pode levar dias para se sentir assentado de novo e dar sentido ao que viveu."
      },
      m: [4, 5, 5, 4, 4, 1, 3, 5, 5, 5, 5, 4, 1, 3, 4, 3, 5, 5, 0, 3, 4]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Vomiting and diarrhoea (the purge)",
        "Expected at every dose and intense from medium doses on. Clean water afterwards matters."
      ],
      pt: [
        "Vômito e diarreia (a purga)",
        "Esperados em qualquer dose e intensos a partir das médias. Água limpa depois é importante."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Trembling and cold sweat", "Shaking, chills and clammy skin, mostly before the visions begin."],
      pt: ["Tremores e suor frio", "Tremor, calafrios e pele úmida, principalmente antes de as visões começarem."]
    },
    {
      l: "123",
      d: 0,
      en: ["Emotional sensitivity", "Crying, grief or tenderness come easily, and buried memories can surface without warning."],
      pt: ["Sensibilidade emocional", "Choro, luto ou ternura vêm com facilidade, e memórias enterradas podem surgir sem aviso."]
    },
    {
      l: "23",
      d: 0,
      en: ["Raised heart rate and blood pressure", "Usually moderate, but relevant for people with heart disease."],
      pt: ["Frequência cardíaca e pressão elevadas", "Em geral moderadas, mas relevantes para quem tem doença cardíaca."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Fear and overwhelm",
        "Frightening visions or the feeling of dying. An experienced, sober guide makes a large difference."
      ],
      pt: ["Medo e sobrecarga", "Visões assustadoras ou a sensação de morrer. Um guia experiente e sóbrio faz muita diferença."]
    },
    {
      l: "23",
      d: 0,
      en: ["Ego dissolution", "The usual sense of self softens or disappears for a while."],
      pt: ["Dissolução do ego", "A noção habitual de si se suaviza ou some por um tempo."]
    },
    {
      l: "3",
      d: 0,
      en: ["Loss of movement control", "Walking to the toilet alone can end in a fall. Someone should help."],
      pt: ["Perda de controle dos movimentos", "Ir ao banheiro sozinho pode acabar em queda. Alguém deve ajudar."]
    },
    {
      l: "3",
      d: 0,
      en: ["Unsettled for days", "Tiredness, vivid dreams and raw emotions can continue for several days."],
      pt: ["Abalo por dias", "Cansaço, sonhos vívidos e emoções à flor da pele podem continuar por vários dias."]
    },
    {
      l: "123",
      d: 1,
      en: [
        "Dangerous with many medicines",
        "The vine blocks the enzyme MAO. With SSRIs, SNRIs, tramadol, DXM, MDMA or stimulants it can cause serotonin syndrome or a blood pressure crisis. Both are life-threatening: call an ambulance."
      ],
      pt: [
        "Perigoso com muitos remédios",
        "O cipó bloqueia a enzima MAO. Com ISRS, IRSN, tramadol, DXM, MDMA ou estimulantes pode causar síndrome serotoninérgica ou crise de pressão. As duas ameaçam a vida: chame a ambulância."
      ]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Reaction to some foods",
        "Aged cheese, cured meat, soy sauce and draught beer can push blood pressure up while MAO is blocked. A sudden pounding headache is the warning sign and needs emergency care."
      ],
      pt: [
        "Reação a alguns alimentos",
        "Queijo curado, embutidos, molho de soja e chope podem elevar a pressão enquanto a MAO está bloqueada. Dor de cabeça súbita e latejante é o sinal de alerta e exige socorro."
      ]
    }
  ],
  timeUnit: "h",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "30m", low: 10, med: 20, high: 30 },
    { t: "1h", low: 35, med: 55, high: 70 },
    { t: "1.5h", low: 55, med: 75, high: 85 },
    { t: "2h", low: 65, med: 82, high: 90 },
    { t: "2.5h", low: 62, med: 78, high: 88 },
    { t: "3h", low: 55, med: 70, high: 82 },
    { t: "3.5h", low: 42, med: 58, high: 70 },
    { t: "4h", low: 28, med: 42, high: 58 },
    { t: "4.5h", low: 15, med: 26, high: 40 },
    { t: "5h", low: 6, med: 12, high: 24 },
    { t: "5.5h", low: 1, med: 5, high: 12 },
    { t: "6h", low: 0, med: 1, high: 5 },
    { t: "7h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Tryptamine psychedelic (MAOI combination)", pt: "Psicodélico triptamínico (combinação com IMAO)" },
    mechanism: {
      en: "DMT (5-HT2A agonist) + harmala alkaloids (MAOI)",
      pt: "DMT (agonista 5-HT2A) + alcaloides de harmala (IMAO)"
    },
    onset: { en: "30–60 min", pt: "30–60 min" },
    peak: { en: "1.5–3 hours", pt: "1,5–3 horas" },
    duration: { en: "4–6 hours", pt: "4–6 horas" },
    durationMin: 360,
    halfLife: { en: "~2–4 hours (DMT extended by MAOI)", pt: "~2–4 horas (DMT estendido pelo IMAO)" },
    roa: { en: "Oral", pt: "Oral" },
    tolerance: {
      en: "Cross-tolerant with LSD and psilocybin; unlike them, a controlled study of two doses hours apart found no clear tolerance",
      pt: "Tolerância cruzada com LSD e psilocibina; ao contrário deles, um estudo controlado com duas doses a horas de distância não encontrou tolerância clara"
    },
    toxicity: {
      en: "Low acute toxicity; dietary restrictions needed with harmala MAOIs; serotonin syndrome risk with SSRIs",
      pt: "Baixa toxicidade aguda; restrições dietéticas necessárias; risco de síndrome serotoninérgica com ISRS"
    },
    firstUse: {
      en: "Millennia of Amazonian indigenous use; earliest chemical evidence of a harmine + DMT preparation ~1000 CE (Bolivia)",
      pt: "Milênios de uso indígena amazônico; evidência química mais antiga de um preparo com harmina + DMT ~1000 d.C. (Bolívia)"
    },
    legal: {
      en: "Legal in Brazil for religious use (Santo Daime, UDV, Barquinha); controlled elsewhere",
      pt: "Legal no Brasil para uso religioso (Santo Daime, UDV, Barquinha); controlado em outros países"
    },
    dep: 1,
    toxScore: 2
  },
  mixing: ["psych", "maoi", "sero_strong", "nausea"],
  longTerm: {
    sev: 0,
    kind: "none",
    en: "Studies of ritual users drinking regularly for decades found no organ damage, no cognitive decline, and in some measures better outcomes than matched non-users. The genuine long-term hazard is not the brew but the MAOI: dietary and drug interactions remain dangerous for as long as it is used.",
    pt: "Estudos com usuários rituais que bebem regularmente por décadas não encontraram dano a órgãos nem declínio cognitivo, e em algumas medidas resultados melhores que não usuários pareados. O perigo real de longo prazo não é a bebida, mas o IMAO: interações alimentares e medicamentosas seguem perigosas enquanto for usado."
  },
  lasting: { sev: 1, kind: "hppd" },
  sources: [
    {
      ref: "Riba et al. (2001) — Psychopharmacology",
      url: "https://doi.org/10.1007/s002130000606",
      desc: {
        en: "Subjective effects and tolerability of the South American psychoactive brew ayahuasca",
        pt: "Efeitos subjetivos e tolerabilidade da ayahuasca"
      }
    },
    {
      ref: "Bouso et al. (2012) — PLoS ONE",
      url: "https://doi.org/10.1371/journal.pone.0042421",
      desc: {
        en: "Personality, psychopathology, life attitudes and neuropsychological performance in ayahuasca users",
        pt: "Personalidade, psicopatologia e desempenho neuropsicológico em usuários de ayahuasca"
      }
    },
    {
      ref: "MacRae (1992) — Guiado pela Lua",
      url: "https://openlibrary.org/works/OL749589W",
      desc: {
        en: "Ethnographic study of Santo Daime ayahuasca religion in Brazil",
        pt: "Estudo etnográfico da religião ayahuasca Santo Daime no Brasil"
      }
    }
  ]
});
