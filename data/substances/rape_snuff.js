// Rapé (Amazonian Snuff) / Rapé Amazônico. What each field means: NOTES.md, "A substance".
substance({
  id: "rape_snuff",
  cat: "stimulant",
  color: "#c07348",
  name: { en: "Rapé (Amazonian Snuff)", pt: "Rapé Amazônico" },
  aka: ["rapé", "rape", "hapé", "amazonian snuff", "snuff"],
  unit: { en: "pinches (blown into nostrils)", pt: "pitadas (sopradas nas narinas)" },
  desc: {
    en: "Traditional Amazonian snuff blown into the nostrils via bone/bamboo pipe (tepi). High-nicotine tobacco mixed with ashes and medicinal plants. Used ceremonially across Amazonian peoples and Brazil's neo-shamanic scene.",
    pt: "Rapé amazônico tradicional soprado nas narinas por tubo de osso/bambu (tepi). Tabaco com alta nicotina misturado com cinzas e plantas medicinais. Usado cerimonialmente por povos amazônicos e na cena neoxamânica do Brasil."
  },
  look: {
    forms: [
      { k: "powder", c: "#a08a6a", en: "Grey-brown powder", pt: "Pó marrom-acinzentado" },
      { k: "powder", c: "#7d8a55", en: "Greenish blends", pt: "Misturas esverdeadas" },
      { k: "jar", c: "#6b4a30", en: "Small bottles", pt: "Frasquinhos" }
    ],
    en: "A very fine, dry powder, from pale grey and beige to green or dark brown, depending on the tobacco, ash and plants used. It smells of strong tobacco, ash and herbs. It is usually sold in small bottles or bags named after a people or a blend.",
    pt: "Um pó seco e muito fino, do cinza-claro e bege ao verde ou marrom-escuro, conforme o tabaco, as cinzas e as plantas usadas. Tem cheiro de tabaco forte, cinza e ervas. Costuma ser vendido em frasquinhos ou saquinhos com o nome de um povo ou de uma mistura.",
    warn: {
      en: "Labels rarely list every plant or the nicotine content, and blends that look alike can differ a lot in strength. Yopo, a different snuff with psychedelic compounds, can look much the same.",
      pt: "Os rótulos raramente listam todas as plantas ou o teor de nicotina, e misturas parecidas podem diferir muito na força. O yopo, outro rapé, com compostos psicodélicos, pode ter quase a mesma aparência."
    }
  },
  doses: [
    {
      id: "low",
      range: "1 light blow",
      fx: {
        en: "A sharp sting, then watering eyes, a clear nose and a brief feeling of focus and stillness. Thoughts quiet down and the body feels grounded or slightly heavy. It passes within about half an hour.",
        pt: "Uma ardência aguda, depois olhos lacrimejando, nariz desentupido e uma breve sensação de foco e quietude. Os pensamentos se acalmam e a pessoa se sente com os pés no chão ou com o corpo um pouco pesado. Passa em cerca de meia hora."
      },
      m: [0, 0, 0, 1, 1, 3, 2, 2, 1, 0, 0, 2, 3, 0, 2, 2, 2, 1, 4, 1, 2]
    },
    {
      id: "med",
      range: "1-2 full blows",
      fx: {
        en: "A stronger hit: burning in the nose and throat, pressure in the head, a fast pulse and intense alertness that turns into calm. Sweating, sneezing, spitting and vomiting are common, and in ceremonies they are seen as cleansing.",
        pt: "Um impacto mais forte: ardência no nariz e na garganta, pressão na cabeça, pulso rápido e um alerta intenso que vira calma. Suor, espirros, cuspe e vômito são comuns e, em cerimônias, vistos como limpeza."
      },
      m: [0, 0, 1, 1, 2, 2, 2, 3, 2, 1, 1, 3, 3, 1, 3, 3, 3, 2, 3, 1, 2]
    },
    {
      id: "high",
      range: "Multiple blows / strong blend",
      fx: {
        en: "Nicotine overload. Dizziness, cold sweat, trembling legs and repeated vomiting take over, and some people faint. If the blend holds other psychoactive plants, visions or confusion may be added. It is exhausting but usually eases within an hour.",
        pt: "Excesso de nicotina. Tontura, suor frio, pernas trêmulas e vômitos repetidos tomam conta, e algumas pessoas desmaiam. Se a mistura tiver outras plantas psicoativas, pode haver visões ou confusão. É exaustivo, mas costuma aliviar em uma hora."
      },
      m: [0, 1, 2, 2, 3, 1, 2, 2, 2, 2, 2, 3, 3, 1, 4, 3, 4, 3, 1, 2, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Nasal burning", "Sharp pain that fades in minutes. Frequent use leaves the lining dry, crusted and prone to bleeding."],
      pt: [
        "Ardência no nariz",
        "Dor aguda que passa em minutos. O uso frequente deixa a mucosa seca, com crostas e propensa a sangrar."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Watering eyes and runny nose", "An immediate reflex that clears the sinuses."],
      pt: ["Olhos lacrimejando e nariz escorrendo", "Um reflexo imediato que desentope os seios da face."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nausea", "Brief at small amounts, with vomiting at medium ones and severe vomiting at high ones."],
      pt: ["Náusea", "Breve em pequenas quantidades, com vômito nas médias e vômito severo nas altas."]
    },
    {
      l: "23",
      d: 0,
      en: ["Sneezing and thick mucus", "The body tries to expel the powder, sometimes for the next hour or two."],
      pt: ["Espirros e muco", "O corpo tenta expulsar o pó, às vezes por uma ou duas horas."]
    },
    {
      l: "23",
      d: 0,
      en: [
        "Faster heartbeat, higher blood pressure",
        "A strong nicotine effect. Risky for people with heart disease or high blood pressure."
      ],
      pt: [
        "Coração acelerado e pressão mais alta",
        "Efeito forte da nicotina. Arriscado para quem tem doença cardíaca ou pressão alta."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Dizziness or fainting", "Sitting down with support behind the back prevents falls."],
      pt: ["Tontura ou desmaio", "Sentar com apoio nas costas evita quedas."]
    },
    {
      l: "123",
      d: 0,
      en: ["Nicotine dependence", "Regular use creates the same craving as cigarettes, even when it began as a ritual."],
      pt: ["Dependência de nicotina", "O uso regular cria a mesma fissura do cigarro, mesmo quando começou como ritual."]
    },
    {
      l: "123",
      d: 0,
      en: ["Infections from shared pipes", "Tiny nosebleeds can pass on hepatitis and other infections between people."],
      pt: [
        "Infecções por aplicadores compartilhados",
        "Pequenos sangramentos no nariz podem transmitir hepatite e outras infecções entre pessoas."
      ]
    },
    {
      l: "3",
      d: 1,
      en: ["Nicotine poisoning", "Repeated vomiting with weakness, confusion, twitching or slow breathing needs an ambulance."],
      pt: ["Intoxicação por nicotina", "Vômitos repetidos com fraqueza, confusão, espasmos ou respiração lenta exigem ambulância."]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0", low: 0, med: 0, high: 0 },
    { t: "1m", low: 40, med: 65, high: 80 },
    { t: "2m", low: 75, med: 90, high: 100 },
    { t: "3m", low: 80, med: 95, high: 100 },
    { t: "5m", low: 75, med: 88, high: 95 },
    { t: "8m", low: 60, med: 75, high: 85 },
    { t: "12m", low: 45, med: 60, high: 72 },
    { t: "20m", low: 28, med: 42, high: 58 },
    { t: "30m", low: 15, med: 25, high: 40 },
    { t: "45m", low: 5, med: 12, high: 22 },
    { t: "60m", low: 0, med: 4, high: 10 },
    { t: "90m", low: 0, med: 0, high: 2 },
    { t: "120m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant / entheogen (botanical)", pt: "Estimulante / enteógeno (botânico)" },
    mechanism: {
      en: "Nicotinic acetylcholine receptor agonist + variable plant admixtures",
      pt: "Agonista dos receptores nicotínicos + mistura variável de plantas"
    },
    onset: { en: "30-90 seconds", pt: "30-90 segundos" },
    peak: { en: "2-5 min", pt: "2-5 min" },
    duration: { en: "15-45 min", pt: "15-45 min" },
    durationMin: 45,
    halfLife: { en: "~2 hours (nicotine)", pt: "~2 horas (nicotina)" },
    roa: { en: "Insufflated (blown into nostrils)", pt: "Insuflado (soprado nas narinas)" },
    tolerance: { en: "Nicotine tolerance builds rapidly", pt: "Tolerância à nicotina aumenta rapidamente" },
    toxicity: {
      en: "Variable; tobacco is addictive; some admixtures have extra pharmacological activity",
      pt: "Variável; tabaco é viciante; algumas adições têm atividade farmacológica adicional"
    },
    firstUse: {
      en: "Millennia of Amazonian indigenous use; growing urban use since 2000s",
      pt: "Milênios de uso indígena amazônico; uso urbano crescente desde anos 2000"
    },
    legal: {
      en: "Legal in Brazil; tobacco products age-restricted",
      pt: "Legal no Brasil; produtos de tabaco com restrição de idade"
    },
    dep: 3,
    toxScore: 2
  },
  mixing: ["stim_mild", "vaso_mild"],
  longTerm: {
    sev: 2,
    kind: "tissue",
    en: "Powdered tobacco held against the nasal lining causes chronic mucosal damage, loss of smell, and lesions that carry a raised risk of nasal and oral cancer, as with any smokeless tobacco. Nicotine dependence develops the same way as with smoking.",
    pt: "Tabaco em pó contra a mucosa nasal causa dano crônico da mucosa, perda do olfato e lesões com risco aumentado de câncer nasal e oral, como qualquer tabaco sem fumaça. A dependência de nicotina se instala como no cigarro."
  },
  lasting: { sev: 0, kind: "none" },
  sources: [
    {
      ref: "Stanfill et al. (2015) — Food and Chemical Toxicology",
      url: "https://doi.org/10.1016/j.fct.2015.04.016",
      desc: {
        en: "Chemical analysis of rapé: nicotine plus known or probable carcinogens",
        pt: "Análise química do rapé: nicotina e substâncias cancerígenas conhecidas ou prováveis"
      }
    },
    {
      ref: "De Smet (1985) — Journal of Ethnopharmacology",
      url: "https://doi.org/10.1016/0378-8741(85)90060-1",
      desc: {
        en: "Review of ritual snuffs in the Americas, including tobacco: plants, chemistry and nasal absorption",
        pt: "Revisão sobre rapés rituais das Américas, incluindo os de tabaco: plantas, química e absorção nasal"
      }
    }
  ]
});
