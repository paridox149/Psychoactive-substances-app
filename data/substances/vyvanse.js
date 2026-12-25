// Vyvanse (Lisdexamfetamine) / Venvanse (Lisdexanfetamina). What each field means: NOTES.md, "A substance".
substance({
  id: "vyvanse",
  cat: "stimulant",
  color: "#e89048",
  name: { en: "Vyvanse (Lisdexamfetamine)", pt: "Venvanse (Lisdexanfetamina)" },
  aka: ["lisdexamfetamine", "lisdexanfetamina", "venvanse", "elvanse"],
  unit: { en: "mg oral", pt: "mg oral" },
  desc: {
    en: "A prodrug stimulant: inactive lisdexamfetamine is converted in the blood into dextroamphetamine at a fixed rate. This gives a smoother, longer, more gradual effect than Adderall and lowers abuse potential, since crushing or snorting doesn't speed the release.",
    pt: "Estimulante pró-fármaco: a lisdexanfetamina inativa é convertida no sangue em dextroanfetamina a uma taxa fixa. Isso dá um efeito mais suave, longo e gradual que o Adderall e reduz o potencial de abuso, pois triturar ou cheirar não acelera a liberação."
  },
  look: {
    forms: [
      { k: "capsule", c: "#f08a2c|#fbfaf6", en: "30 mg", pt: "30 mg" },
      { k: "capsule", c: "#3f7fd0|#fbfaf6", en: "50 mg", pt: "50 mg" },
      { k: "capsule", c: "#f08a2c|#3f7fd0", en: "70 mg", pt: "70 mg" },
      { k: "powder", c: "#fbfaf6", en: "White powder inside", pt: "Pó branco por dentro" }
    ],
    en: "Hard capsules filled with fine white powder, printed ‘S489’ and the strength in black. In Brazil, Venvanse 30 mg is white with an orange cap, 50 mg is white with a blue cap and 70 mg is blue with an orange cap. Other countries also have more strengths and a chewable tablet. Generics can look different.",
    pt: "Cápsulas duras com pó branco fino, impressas em preto com “S489” e a dose. No Brasil, o Venvanse 30 mg é branco com tampa laranja, o de 50 mg é branco com tampa azul e o de 70 mg é azul com tampa laranja. Outros países têm mais doses e um comprimido mastigável. Os genéricos podem ter outra aparência.",
    warn: {
      en: "A capsule can be opened and refilled with anything, and loose white powder cannot be identified by eye. Only a sealed pharmacy bottle is reliable.",
      pt: "Uma cápsula pode ser aberta e preenchida com qualquer coisa, e pó branco solto não se identifica a olho. Só o frasco lacrado da farmácia é confiável."
    }
  },
  doses: [
    {
      id: "low",
      range: "20–30mg",
      fx: {
        en: "Focus and calm alertness build gradually over one to two hours, without a noticeable kick. Starting tasks feels easier, distractions weigh less and appetite drops. Most people feel like themselves, only more organised.",
        pt: "O foco e um alerta calmo sobem aos poucos ao longo de uma a duas horas, sem um impacto brusco. Começar tarefas fica mais fácil, as distrações pesam menos e o apetite cai. A maioria se sente como sempre, só mais organizada."
      },
      m: [0, 0, 0, 1, 1, 5, 2, 1, 1, 0, 0, 1, 3, 0, 1, 2, 0, 1, 5, 1, 1]
    },
    {
      id: "med",
      range: "40–60mg",
      fx: {
        en: "Steady concentration, motivation and a mild lift in mood, spread across the day. It is smoother than immediate-release amphetamine because the body has to convert it first. Talkativeness, tension or irritability can appear, and hunger may be absent until evening.",
        pt: "Concentração estável, motivação e leve melhora do humor, distribuídas ao longo do dia. É mais suave que a anfetamina de liberação imediata porque o corpo precisa convertê-la antes. Podem surgir fala excessiva, tensão ou irritação, e a fome pode só voltar à noite."
      },
      m: [0, 0, 0, 1, 1, 4, 3, 2, 1, 0, 1, 1, 4, 0, 1, 3, 0, 2, 4, 2, 1]
    },
    {
      id: "high",
      range: "70mg+",
      fx: {
        en: "Strong stimulation that lasts most of the waking day. Anxiety, restlessness and a driven, over-focused state become more likely, and nothing makes it end sooner. The comedown is late and drawn out, often followed by a poor night of sleep.",
        pt: "Estimulação forte que dura quase todo o dia acordado. Ansiedade, inquietação e um estado de foco exagerado ficam mais prováveis, e nada faz acabar antes. A descida é tardia e arrastada, muitas vezes seguida de uma noite mal dormida."
      },
      m: [0, 0, 0, 1, 1, 3, 3, 2, 1, 0, 1, 3, 5, 0, 2, 4, 1, 3, 2, 3, 1]
    }
  ],
  se: [
    {
      l: "123",
      d: 0,
      en: [
        "Loss of appetite",
        "The most common effect. Eating before it takes hold and again in the evening helps prevent weight loss."
      ],
      pt: [
        "Perda de apetite",
        "O efeito mais comum. Comer antes de o efeito começar e de novo à noite ajuda a evitar perda de peso."
      ]
    },
    {
      l: "123",
      d: 0,
      en: ["Trouble sleeping", "It works for 10 to 14 hours, so a late dose costs the night."],
      pt: ["Dificuldade para dormir", "Age por 10 a 14 horas, então tomar tarde custa a noite."]
    },
    {
      l: "123",
      d: 0,
      en: ["Dry mouth", "Common and usually mild. Regular water and dental care matter with daily use."],
      pt: ["Boca seca", "Comum e em geral leve. Água e cuidado com os dentes importam no uso diário."]
    },
    {
      l: "123",
      d: 0,
      en: [
        "Faster heartbeat, higher blood pressure",
        "Small at treatment doses, stronger with more. Blood pressure should be checked regularly during treatment."
      ],
      pt: [
        "Coração acelerado e pressão mais alta",
        "Pequeno em doses de tratamento, maior em doses mais altas. A pressão deve ser medida com regularidade durante o tratamento."
      ]
    },
    {
      l: "23",
      d: 0,
      en: ["Jaw tension", "Tightness or clenching, mostly in the later hours."],
      pt: ["Tensão na mandíbula", "Aperto ou bruxismo, principalmente nas horas finais."]
    },
    {
      l: "23",
      d: 0,
      en: ["Irritability as it fades", "A short temper or flat mood in the evening. At high doses it becomes a drawn-out crash."],
      pt: ["Irritação no fim do efeito", "Pavio curto ou humor apagado à noite. Em doses altas vira uma queda prolongada."]
    },
    {
      l: "23",
      d: 0,
      en: ["Anxiety", "Inner tension that can grow into marked anxiety above the usual dose range."],
      pt: ["Ansiedade", "Tensão interna que pode virar ansiedade acentuada acima da faixa habitual."]
    },
    {
      l: "3",
      d: 0,
      en: ["Palpitations", "Feeling the heart pound or skip for hours."],
      pt: ["Palpitações", "Sentir o coração bater forte ou falhar por horas."]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Chest pain, fainting or breathlessness",
        "Signs of a heart problem that need immediate care, above all with known heart disease."
      ],
      pt: [
        "Dor no peito, desmaio ou falta de ar",
        "Sinais de problema cardíaco que exigem atendimento imediato, sobretudo com doença cardíaca conhecida."
      ]
    },
    {
      l: "3",
      d: 1,
      en: [
        "Paranoia or mania",
        "New voices, false beliefs or an unnaturally elevated state are a reason to stop and see a doctor promptly."
      ],
      pt: [
        "Paranoia ou mania",
        "Vozes, crenças falsas ou um estado eufórico fora do normal são motivo para parar e procurar um médico logo."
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
    { t: "1h", low: 15, med: 22, high: 30 },
    { t: "2h", low: 35, med: 52, high: 64 },
    { t: "3h", low: 48, med: 68, high: 80 },
    { t: "4h", low: 52, med: 74, high: 86 },
    { t: "5h", low: 50, med: 72, high: 85 },
    { t: "6h", low: 45, med: 66, high: 80 },
    { t: "8h", low: 34, med: 52, high: 68 },
    { t: "10h", low: 22, med: 38, high: 54 },
    { t: "12h", low: 12, med: 24, high: 40 },
    { t: "14h", low: 4, med: 12, high: 26 },
    { t: "16h", low: 0, med: 5, high: 15 },
    { t: "20h", low: 0, med: 0, high: 3 },
    { t: "24h", low: 0, med: 0, high: 0 }
  ],
  meta: {
    cls: { en: "Stimulant (amphetamine prodrug)", pt: "Estimulante (pró-fármaco anfetamínico)" },
    mechanism: {
      en: "Prodrug → dextroamphetamine; dopamine & noradrenaline releaser",
      pt: "Pró-fármaco → dextroanfetamina; liberador de dopamina e noradrenalina"
    },
    onset: { en: "1–2 hours (gradual)", pt: "1–2 horas (gradual)" },
    peak: { en: "3–5 hours", pt: "3–5 horas" },
    duration: { en: "10–14 hours", pt: "10–14 horas" },
    durationMin: 840,
    halfLife: { en: "~10–12h (dextroamphetamine); prodrug <1h", pt: "~10–12h (dextroanfetamina); pró-fármaco <1h" },
    roa: { en: "Oral only (prodrug resists other routes)", pt: "Apenas oral (pró-fármaco resiste a outras vias)" },
    tolerance: {
      en: "Builds within weeks; psychological dependence (lower misuse potential than IR amphetamine)",
      pt: "Aumenta em semanas; dependência psicológica (menor potencial de abuso que anfetamina IR)"
    },
    toxicity: {
      en: "Moderate; cardiovascular strain; neurotoxic at high/frequent doses",
      pt: "Moderada; sobrecarga cardiovascular; neurotóxico em doses altas/frequentes"
    },
    firstUse: { en: "Approved 2007 (FDA)", pt: "Aprovado em 2007 (FDA)" },
    legal: { en: "Schedule II (US); prescription-only", pt: "Lista II (EUA); somente com receita" },
    dep: 3,
    toxScore: 2
  },
  mixing: ["stim", "vaso", "thermo", "sero_mild"],
  longTerm: {
    sev: 1,
    kind: "cardio",
    en: "At prescribed doses no characteristic tissue damage is documented, even over years. The measurable long-term effects are cardiovascular: modest sustained rises in heart rate and blood pressure, which matter if there is existing heart disease. Appetite suppression can affect growth in adolescents.",
    pt: "Em doses prescritas, nenhum dano tecidual característico é documentado, mesmo ao longo de anos. Os efeitos de longo prazo mensuráveis são cardiovasculares: aumentos modestos e sustentados de frequência cardíaca e pressão, relevantes se já houver doença cardíaca. A supressão do apetite pode afetar o crescimento em adolescentes."
  },
  lasting: { sev: 2, kind: "stimpsych" },
  sources: [
    {
      ref: "Goodman (2010) — Pharmacy & Therapeutics",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2873712/",
      desc: {
        en: "Lisdexamfetamine: prodrug pharmacology and clinical profile",
        pt: "Lisdexanfetamina: farmacologia do pró-fármaco e perfil clínico"
      }
    },
    {
      ref: "Jasinski & Krishnan (2009) — Journal of Psychopharmacology",
      url: "https://doi.org/10.1177/0269881109103113",
      desc: {
        en: "Abuse-liability trial: less drug liking than d-amphetamine at an equivalent dose, similar at a higher dose",
        pt: "Estudo de potencial de abuso: menor apreciação que a d-anfetamina em dose equivalente, semelhante em dose maior"
      }
    }
  ]
});
