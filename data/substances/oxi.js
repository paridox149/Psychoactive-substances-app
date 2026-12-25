// Oxi (Pasta Base). What each field means: NOTES.md, "A substance".
substance({
  id: "oxi",
  cat: "stimulant",
  color: "#aa7755",
  name: { en: "Oxi (Pasta Base)", pt: "Oxi (Pasta Base)" },
  aka: ["oxi", "oxidado", "pasta base", "paco"],
  unit: { en: "pedras (rocks) smoked", pt: "pedras fumadas" },
  desc: {
    en: "Brazilian crack variant made from coca paste oxidised with calcium oxide (lime) and organic solvents. Cheaper than crack and may carry solvent residues, though forensic analysis of seized samples found essentially the same cocaine base — it is just as destructive, not a different drug. Devastating addiction potential with rapid physical deterioration.",
    pt: "Variante brasileira do crack feita de pasta de coca oxidada com cal virgem e solventes orgânicos. Mais barato que o crack e pode conter resíduos de solvente, mas a análise forense de amostras apreendidas encontrou essencialmente a mesma base de cocaína — é tão destrutivo quanto, não uma droga diferente. Potencial devastador de adição com rápida deterioração física."
  },
  look: {
    forms: [
      { k: "rock", c: "#c79a4a", en: "Yellow-brown rocks", pt: "Pedras amarelo-amarronzadas" },
      { k: "rock", c: "#8a6a55", en: "Darker rocks", pt: "Pedras escuras" },
      { k: "paste", c: "#d8c49a", en: "Coca paste", pt: "Pasta base" }
    ],
    en: "Rough, irregular rocks or a crumbly paste, from whitish and yellow to brown or purplish, usually darker, greasier and less uniform than crack. It is often described as smelling of fuel or solvent.",
    pt: "Pedras ásperas e irregulares ou uma pasta que esfarela, do esbranquiçado e amarelo ao marrom ou arroxeado, em geral mais escuras, gordurosas e desiguais que o crack. Costuma ser descrita com cheiro de combustível ou solvente.",
    warn: {
      en: "The name covers different things. When Brazil’s Federal Police analysed 20 samples sold as oxi in Acre, they found ordinary coca paste or cocaine base, not a new drug. Colour does not reveal what a rock contains.",
      pt: "O nome cobre coisas diferentes. Quando a Polícia Federal analisou 20 amostras vendidas como oxi no Acre, encontrou pasta base ou cocaína base comuns, não uma droga nova. A cor não revela o que há em uma pedra."
    }
  },
  doses: [
    {
      id: "low",
      range: "1 pedra",
      fx: {
        en: "An immediate, intense rush of euphoria and energy that peaks within a minute or two and is often described as harsher than crack. It is gone within about ten minutes, and craving starts before the pleasure has fully faded. Coughing and a tight chest are common from the start.",
        pt: "Uma onda imediata e intensa de euforia e energia, com pico em um ou dois minutos, muitas vezes descrita como mais agressiva que o crack. Some em cerca de dez minutos, e a fissura começa antes de o prazer acabar. Tosse e aperto no peito são comuns desde o início."
      },
      m: [0, 0, 0, 1, 1, 3, 4, 2, 0, 0, 0, 2, 5, 0, 2, 4, 1, 4, 2, 5, 0]
    },
    {
      id: "med",
      range: "2–5 pedras (session)",
      fx: {
        en: "Binge use is the usual pattern. Each rush is followed quickly by emptiness, irritability and craving, so use continues for hours without food, water or sleep. Agitation, suspicion and aggression grow while the lungs and heart take more damage with every round.",
        pt: "O uso em maratona é o padrão comum. Cada onda é logo seguida de vazio, irritação e fissura, então o uso continua por horas sem comida, água ou sono. Agitação, desconfiança e agressividade crescem enquanto pulmões e coração sofrem mais a cada rodada."
      },
      m: [0, 0, 0, 1, 1, 2, 5, 1, 0, 0, 0, 4, 5, 0, 3, 5, 1, 4, 0, 5, 0]
    },
    {
      id: "high",
      range: "Many pedras / binge",
      fx: {
        en: "Long binges can end in psychosis, collapse of the heart and circulation, or severe lung injury. The person may be terrified, violent or unable to stop, and is often dehydrated and underfed. Physical decline and dependence can both be rapid.",
        pt: "Maratonas longas podem terminar em psicose, colapso do coração e da circulação ou lesão pulmonar grave. A pessoa pode ficar aterrorizada, violenta ou sem conseguir parar, e muitas vezes está desidratada e desnutrida. O declínio físico e a dependência podem ser rápidos."
      },
      m: [0, 1, 0, 0, 1, 1, 4, 1, 0, 0, 0, 5, 5, 0, 4, 5, 2, 5, 0, 5, 0]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: ["Fast heartbeat, high blood pressure", "A sharp jump within seconds, repeated with every round."],
      pt: ["Coração disparado e pressão alta", "Uma subida brusca em segundos, repetida a cada rodada."]
    },
    {
      l: "123",
      d: 0,
      en: ["Intense craving", "Begins almost as soon as the effect drops and pushes other needs aside."],
      pt: ["Fissura intensa", "Começa quase assim que o efeito cai e deixa as outras necessidades de lado."]
    },
    {
      l: "123",
      d: 0,
      en: ["Restlessness, then aggression", "On edge between rounds. With long use, anger and unpredictable behaviour are common."],
      pt: [
        "Inquietação, depois agressividade",
        "Tensão entre as rodadas. Com uso longo, raiva e comportamento imprevisível são comuns."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Coughing and tight chest", "Harsh smoke and possible solvent residue irritate the airways right away."],
      pt: ["Tosse e aperto no peito", "A fumaça agressiva e possíveis restos de solvente irritam as vias aéreas na hora."]
    },
    {
      l: "23",
      d: 0,
      en: ["Paranoia", "Suspicion and fear that grow with each hour of use and lack of sleep."],
      pt: ["Paranoia", "Desconfiança e medo que crescem a cada hora de uso e de falta de sono."]
    },
    {
      l: "3",
      d: 0,
      en: [
        "Severe weight loss and malnutrition",
        "People stop eating during binges, and the body wastes quickly with regular use."
      ],
      pt: [
        "Perda de peso severa e desnutrição",
        "A pessoa deixa de comer durante as maratonas, e o corpo se desgasta rápido com uso regular."
      ]
    },
    {
      l: "23",
      d: 1,
      en: [
        "Heart attack or irregular rhythm",
        "Chest pain, collapse or a chaotic pulse needs an ambulance. Sudden deaths are reported."
      ],
      pt: ["Infarto ou arritmia", "Dor no peito, colapso ou pulso desordenado exigem ambulância. Há relatos de morte súbita."]
    },
    {
      l: "23",
      d: 1,
      en: ["Lung injury", "Coughing blood, fever or increasing breathlessness points to damaged lungs and needs hospital care."],
      pt: ["Lesão pulmonar", "Tosse com sangue, febre ou falta de ar crescente indicam pulmões feridos e exigem hospital."]
    },
    {
      l: "3",
      d: 1,
      en: ["Psychosis", "Voices, extreme fear or violent behaviour. Keep a safe distance, stay calm and call for help."],
      pt: ["Psicose", "Vozes, medo extremo ou comportamento violento. Mantenha distância segura, fique calmo e chame ajuda."]
    }
  ],
  timeUnit: "min",
  timeline: [
    { t: "0s", low: 0, med: 0, high: 0 },
    { t: "30s", low: 50, med: 70, high: 85 },
    { t: "1m", low: 75, med: 92, high: 100 },
    { t: "2m", low: 70, med: 88, high: 98 },
    { t: "4m", low: 50, med: 72, high: 88 },
    { t: "6m", low: 30, med: 52, high: 70 },
    { t: "8m", low: 15, med: 32, high: 52 },
    { t: "10m", low: 6, med: 16, high: 32 },
    { t: "15m", low: 1, med: 5, high: 16 },
    { t: "20m", low: 0, med: 1, high: 6 },
    { t: "25m", low: 0, med: 0, high: 2 },
    { t: "30m", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (crude cocaine base)", pt: "Estimulante (base de cocaína bruta)" },
    mechanism: {
      en: "Dopamine / NE / serotonin reuptake inhibitor (+ toxic adulterants)",
      pt: "Inibidor de recaptação de dopamina / NA / serotonina (+ adulterantes tóxicos)"
    },
    onset: { en: "Seconds", pt: "Segundos" },
    peak: { en: "1–3 min", pt: "1–3 min" },
    duration: { en: "5–15 min", pt: "5–15 min" },
    durationMin: 15,
    halfLife: { en: "Short (~50 min)", pt: "Curta (~50 min)" },
    roa: { en: "Smoked", pt: "Fumado" },
    tolerance: {
      en: "Extremely rapid; intense compulsive use; rapid physical deterioration",
      pt: "Extremamente rápida; uso compulsivo intenso; rápida deterioração física"
    },
    toxicity: {
      en: "Extremely high; lung damage from solvents, kerosene and lime; cardiovascular failure; among the most dangerous street drugs",
      pt: "Extremamente alta; dano pulmonar por solventes, querosene e cal; falência cardiovascular; uma das drogas de rua mais perigosas"
    },
    firstUse: {
      en: "Emerged in Brazilian Amazon ~2004; epidemic in major cities by 2010s",
      pt: "Surgiu na Amazônia brasileira ~2004; epidemia nas grandes cidades nos anos 2010"
    },
    legal: { en: "Illegal (Schedule I equivalent); Controlled substance", pt: "Ilegal; substância controlada" },
    dep: 5,
    toxScore: 4
  },
  mixing: ["stim", "vaso", "qt", "adulterant", "short_redose"],
  longTerm: {
    sev: 3,
    kind: "resp",
    en: "Smoked cocaine base cut with kerosene or gasoline. The solvents plausibly add lung injury and liver and nerve damage on top of crack's pulmonary and cardiac harm. The rapid physical wasting associated with oxi is widely reported, but almost all of it comes from journalism and harm-reduction fieldwork rather than clinical study — treat the severity as real but the detail as unverified.",
    pt: "Base de cocaína fumada cortada com querosene ou gasolina. Os solventes plausivelmente somam lesão pulmonar e dano hepático e nervoso ao prejuízo pulmonar e cardíaco do crack. A rápida perda física associada ao oxi é amplamente relatada, mas quase tudo vem do jornalismo e do trabalho de campo em redução de danos, não de estudo clínico — trate a gravidade como real, mas o detalhe como não verificado."
  },
  lasting: { sev: 3, kind: "stimpsych" },
  sources: [
    {
      ref: "da Silva Junior et al. (2012) — Forensic Science International",
      url: "https://doi.org/10.1016/j.forsciint.2012.04.015",
      desc: {
        en: "Chemical analysis of “oxi” seized in Acre, which countered alarmist reports of a new drug",
        pt: "Análise química de “oxi” apreendido no Acre, que ajudou a conter relatos alarmistas sobre uma nova droga"
      }
    },
    {
      ref: "Fukushima et al. (2014) — Forensic Science International",
      url: "https://doi.org/10.1016/j.forsciint.2014.05.002",
      desc: {
        en: "Analysis of 404 crack samples seized in São Paulo: similar to coca paste, with smoke compounds that may add harm",
        pt: "Análise de 404 amostras de crack apreendidas em São Paulo: semelhantes à pasta base, com compostos na fumaça que podem agravar os danos"
      }
    }
  ]
});
