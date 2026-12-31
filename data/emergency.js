/* Everything shown under Emergency. Changed only when the owner asks and a source supports it. */

// Per-category emergency response: overdose/crisis signs + first actions. Offline-critical content.
// One action per line, in the order someone would do them. Keep it that way: this is read
// by a frightened person on a phone, at night, with one hand.
// The call for help is the first line of every group (js/check.js looks). Watching over someone never replaces it.
// src: where the steps come from, by their names in EMG_SRC.
var EMERGENCY = {
  opioid: {
    src: ["cdcNaloxone", "samhsa", "ahaSpecial", "cdcMedetomidine"],
    signs: {
      en: [
        "Slow, shallow or stopped breathing",
        "Blue or grey lips or fingertips",
        "Pupils as small as a pin point",
        "Unresponsive, limp, gurgling or snoring"
      ],
      pt: [
        "Respiração lenta, superficial ou parada",
        "Lábios ou dedos azulados ou acinzentados",
        "Pupilas muito pequenas, como a ponta de um alfinete",
        "Sem resposta, mole, gorgolejando ou roncando"
      ]
    },
    actions: {
      en: [
        "Call emergency services now, phone on speaker",
        "Give naloxone (Narcan) right away if you have it; repeat every 2–3 min until they breathe normally. The aim is breathing, not waking up: sedatives mixed into the opioid can keep them asleep",
        "Not breathing, gasping or very slow breaths: CPR with rescue breaths. Can’t give breaths? Compressions only",
        "Breathing normally but won’t wake: recovery position; keep checking the breathing",
        "Stay until help arrives, even if they wake up: naloxone wears off in 30–90 min and the overdose can return. If they refuse help or none can come, stay for at least 4 hours after the last dose of naloxone, and call again if the breathing slows"
      ],
      pt: [
        "Ligue 192 (SAMU) agora, com o celular no viva-voz",
        "Dê naloxona (Narcan) imediatamente, se tiver; repita a cada 2–3 min até a respiração voltar ao normal. O objetivo é respirar, não acordar: sedativos misturados ao opioide podem manter a pessoa dormindo",
        "Não respira, só puxa o ar às vezes ou respira muito devagar: RCP com boca a boca. Não consegue soprar? Só compressões",
        "Respira normalmente, mas não acorda: posição de recuperação; vigie a respiração",
        "Fique até a ajuda chegar, mesmo que a pessoa acorde: o efeito da naloxona passa em 30–90 min e a overdose pode voltar. Se ela recusar ajuda ou ninguém puder vir, fique por no mínimo 4 horas depois da última dose de naloxona e ligue de novo se a respiração ficar lenta"
      ]
    }
  },
  ibogaine: {
    src: ["litjens"],
    signs: {
      en: ["Fainting, collapse, palpitations or chest pain, even days later", "Seizure", "Won’t wake up, or only gasping"],
      pt: ["Desmaio, colapso, palpitação ou dor no peito, mesmo dias depois", "Convulsão", "Não acorda ou só puxa o ar às vezes"]
    },
    actions: {
      en: [
        "Call emergency services now for any of these signs; say ibogaine was taken",
        "Won’t wake and not breathing normally: CPR, and an AED as soon as there is one",
        "Hospital and a heart tracing (ECG) even if they recover: the rhythm can fail again for days",
        "Don’t leave them alone"
      ],
      pt: [
        "Ligue 192 (SAMU) agora diante de qualquer um desses sinais; diga que foi ibogaína",
        "Não acorda e não respira normalmente: RCP, e desfibrilador (DEA) assim que houver um",
        "Hospital e eletrocardiograma (ECG) mesmo que a pessoa melhore: o ritmo do coração pode falhar de novo por dias",
        "Não deixe a pessoa sozinha"
      ]
    }
  },
  dissociative: {
    src: ["hseKetamine"],
    signs: {
      en: [
        "Cannot be woken, or breathing is slow or irregular",
        "Vomiting while barely conscious",
        "Dangerously high blood pressure and heart rate",
        "Agitation, confusion, or acting on things that are not there"
      ],
      pt: [
        "Não acorda, ou a respiração está lenta ou irregular",
        "Vômito com a pessoa quase inconsciente",
        "Pressão e batimentos perigosamente altos",
        "Agitação, confusão ou reagir a coisas que não existem"
      ]
    },
    actions: {
      en: [
        "Can’t be woken, slow or odd breathing, a seizure, chest pain or severe confusion: call emergency services now",
        "Recovery position if breathing normally; keep the airway clear. Not breathing normally: CPR",
        "Quiet, dim room; one calm person stays with them",
        "Do not leave them alone, near water, stairs or traffic"
      ],
      pt: [
        "Não acorda, respiração lenta ou estranha, convulsão, dor no peito ou confusão grave: ligue 192 (SAMU) agora",
        "Posição de recuperação se respira normalmente; mantenha as vias aéreas livres. Não respira normalmente: RCP",
        "Ambiente calmo e com pouca luz; uma pessoa tranquila fica junto",
        "Não deixe sozinha, nem perto de água, escadas ou trânsito"
      ]
    }
  },
  poisoning: {
    src: ["mlPoison", "cdcAmatoxin"],
    signs: {
      en: [
        "Persistent vomiting, diarrhoea, severe stomach cramps",
        "If wild mushrooms were eaten: vomiting or diarrhoea starting 6+ hours later (possible liver poisoning). Hospital now",
        "Confusion, drowsiness or a seizure",
        "Yellow skin or eyes, or very little urine"
      ],
      pt: [
        "Vômito persistente, diarreia, cólicas abdominais fortes",
        "Se foram cogumelos silvestres: vômito ou diarreia que começa 6 h ou mais depois (risco para o fígado). Hospital já",
        "Confusão, sonolência ou convulsão",
        "Pele ou olhos amarelados, ou urinar muito pouco"
      ]
    },
    actions: {
      en: [
        "Get medical care now, even if symptoms are mild or gone. Call emergency services for drowsiness, confusion, seizure or trouble breathing",
        "Call the poison line now: Brazil 0800 722 6001, US 1-800-222-1222, Canada 1-844-764-7669, Portugal 800 250 250",
        "Nothing to eat or drink unless the poison line says so; never make them vomit. Drowsy: recovery position",
        "Keep a sample, or a photo, of what was eaten for the hospital"
      ],
      pt: [
        "Procure atendimento médico agora, mesmo com sintomas leves ou que já passaram. Ligue 192 (SAMU) em caso de sonolência, confusão, convulsão ou falta de ar",
        "Ligue já para o Disque-Intoxicação: 0800 722 6001 (grátis, 24 h)",
        "Nada de comer ou beber, a não ser que o Disque-Intoxicação oriente; nunca provoque vômito. Sonolento: posição de recuperação",
        "Guarde uma amostra, ou uma foto, do que foi ingerido para o hospital"
      ]
    }
  },
  empathogen: {
    src: ["hseMdma", "niosh", "ahaSpecial", "mlSerotonin"],
    signs: {
      en: [
        "Very high temperature, skin drenched in sweat or hot and dry, cramps",
        "Confusion, severe headache or vomiting after drinking a lot of water",
        "Fainting, chest pain or an irregular heartbeat",
        "Rigid muscles, twitching or a seizure"
      ],
      pt: [
        "Temperatura muito alta, pele encharcada de suor ou quente e seca, cãibras",
        "Confusão, dor de cabeça forte ou vômito depois de beber muita água",
        "Desmaio, dor no peito ou batimento irregular",
        "Músculos rígidos, tremores ou convulsão"
      ]
    },
    actions: {
      en: [
        "Call emergency services for overheating, seizures, confusion, collapse or irregular heartbeat",
        "Get them somewhere cool and stop all activity. Very hot: outer clothes off, cold wet cloths or ice on the head, neck, armpits and groin, and fan them",
        "Sips of water only if fully awake. Headache, confusion or vomiting after a lot of water: no more water, call emergency services",
        "Stay with them and keep them still"
      ],
      pt: [
        "Ligue 192 (SAMU) em caso de superaquecimento, convulsão, confusão, desmaio ou batimento irregular",
        "Leve a um lugar fresco e pare toda atividade. Muito quente: tire as roupas de fora, ponha panos frios e molhados ou gelo na cabeça, no pescoço, nas axilas e na virilha, e abane a pessoa",
        "Goles de água só se a pessoa estiver bem acordada. Dor de cabeça, confusão ou vômito depois de muita água: pare a água e ligue 192 (SAMU)",
        "Fique junto e mantenha a pessoa em repouso"
      ]
    }
  },
  inhalant: {
    src: ["rch", "waVsu"],
    signs: {
      en: [
        "Collapse or fainting, especially after a fright or sudden exertion",
        "Irregular or racing heartbeat, chest pain",
        "Blue lips, confusion, seizure",
        "Won’t wake up"
      ],
      pt: [
        "Colapso ou desmaio, sobretudo após susto ou esforço repentino",
        "Batimento irregular ou acelerado, dor no peito",
        "Lábios azulados, confusão, convulsão",
        "Não acorda"
      ]
    },
    actions: {
      en: [
        "Call emergency services now",
        "Fresh air immediately, away from flames. Do not startle, chase or shout at them — adrenaline can stop a heart that solvents have made too sensitive",
        "Won’t wake and not breathing normally, or only gasping: CPR and an AED, away from the fumes. Don’t stop to look for a pulse",
        "Recovery position if breathing normally"
      ],
      pt: [
        "Ligue 192 (SAMU) agora",
        "Ar fresco imediatamente, longe de chamas. Não assuste, não corra atrás nem grite com a pessoa — a adrenalina pode parar um coração que o solvente deixou sensível demais",
        "Não acorda e não respira normalmente, ou só puxa o ar às vezes: RCP e desfibrilador (DEA), longe dos vapores. Não perca tempo procurando o pulso",
        "Posição de recuperação se respira normalmente"
      ]
    }
  },
  stimulant: {
    src: ["ahaSpecial", "niosh", "ahaFirstAid"],
    signs: {
      en: [
        "Chest pain, or a racing or irregular heartbeat",
        "Very hot skin, heavy sweating or no sweat at all",
        "Stroke signs: face drooping, weakness on one side, slurred speech",
        "Seizure, severe confusion or collapse"
      ],
      pt: [
        "Dor no peito, ou batimento acelerado ou irregular",
        "Pele muito quente, suor intenso ou nenhum suor",
        "Sinais de AVC: rosto torto, fraqueza de um lado, fala enrolada",
        "Convulsão, confusão grave ou desmaio"
      ]
    },
    actions: {
      en: [
        "Call emergency services for chest pain, seizure, overheating, collapse, confusion or stroke signs",
        "Very hot: cool them down fast. Shade, outer clothes off, cold wet cloths or ice on the head, neck, armpits and groin, and fan them",
        "Quiet, calm surroundings; stop any further use",
        "Sips of water only if fully awake and not vomiting"
      ],
      pt: [
        "Ligue 192 (SAMU) em caso de dor no peito, convulsão, superaquecimento, desmaio, confusão ou sinais de AVC",
        "Muito quente: resfrie rápido. Sombra, roupas de fora tiradas, panos frios e molhados ou gelo na cabeça, no pescoço, nas axilas e na virilha, e abane a pessoa",
        "Ambiente calmo e silencioso; pare qualquer uso",
        "Goles de água só se a pessoa estiver bem acordada e sem vomitar"
      ]
    }
  },
  psychedelic: {
    src: ["hseTrip", "mlSerotonin"],
    signs: {
      en: [
        "Panic that will not settle, or trying to run or climb",
        "Not recognising people or surroundings at all",
        "Very hot skin, rigid or twitching muscles",
        "Chest pain, seizure, or cannot be woken"
      ],
      pt: [
        "Pânico que não passa, ou tentar correr ou escalar",
        "Não reconhecer pessoas nem o ambiente",
        "Pele muito quente, músculos rígidos ou tremendo",
        "Dor no peito, convulsão ou não acordar"
      ]
    },
    actions: {
      en: [
        "Call emergency services for high fever, rigidity, seizures, chest pain, collapse, or if they can’t be woken (serotonin syndrome is a medical emergency)",
        "Calm voice, dim light, somewhere familiar; remind them it is the drug and it will pass",
        "One trusted person stays; move them away from water, traffic, balconies and stairs",
        "Do not argue with what they are seeing, and do not restrain them unless they are about to be hurt"
      ],
      pt: [
        "Ligue 192 (SAMU) em caso de febre alta, rigidez, convulsão, dor no peito, desmaio ou se a pessoa não acordar (síndrome serotoninérgica é emergência médica)",
        "Voz calma, pouca luz, lugar conhecido; lembre que é a droga e vai passar",
        "Uma pessoa de confiança fica junto; afaste de água, trânsito, sacadas e escadas",
        "Não discuta com o que a pessoa está vendo, e não a contenha a não ser que vá se machucar"
      ]
    }
  },
  cannabinoid: {
    src: ["cdcSynthetic"],
    signs: {
      en: [
        "Fainting, or a racing or irregular heartbeat",
        "Repeated vomiting (heavy long-term use or synthetics)",
        "Severe panic, confusion or hallucinations",
        "Seizure, or cannot be woken"
      ],
      pt: [
        "Desmaio, ou batimento acelerado ou irregular",
        "Vômitos repetidos (uso intenso e prolongado ou sintéticos)",
        "Pânico forte, confusão ou alucinações",
        "Convulsão, ou não acordar"
      ]
    },
    actions: {
      en: [
        "Call emergency services for chest pain, seizure, collapse, severe confusion, or if they can’t be woken (more likely with synthetics)",
        "Sit or lie them down somewhere quiet; slow breathing together",
        "Reassure them: the panic passes. Chest pain or fainting is not “just panic”",
        "Faint or vomiting: lie them on their side; nothing by mouth until fully awake"
      ],
      pt: [
        "Ligue 192 (SAMU) em caso de dor no peito, convulsão, colapso, confusão grave ou se a pessoa não acordar (mais comum com sintéticos)",
        "Sente ou deite a pessoa em lugar tranquilo; respirem devagar juntos",
        "Tranquilize: o pânico passa. Dor no peito ou desmaio não são “só pânico”",
        "Desmaio ou vômito: deite a pessoa de lado; nada pela boca até ela estar bem acordada"
      ]
    }
  },
  depressant: {
    src: ["niaaa", "ahaFirstAid"],
    signs: {
      en: [
        "Cannot be woken by shouting and a firm shake",
        "Slow, shallow or noisy breathing",
        "Vomiting while unconscious",
        "Cold, clammy or bluish skin"
      ],
      pt: [
        "Não acorda com grito e um sacudir firme",
        "Respiração lenta, superficial ou ruidosa",
        "Vômito com a pessoa inconsciente",
        "Pele fria, pegajosa ou azulada"
      ]
    },
    actions: {
      en: [
        "Call emergency services now",
        "Breathing normally: recovery position, so vomit drains out. Not breathing normally: CPR",
        'Stay with them and keep checking the breathing — do not let them "sleep it off" alone',
        "Don’t give food or drink, don’t make them vomit, no cold shower, don’t walk them around"
      ],
      pt: [
        "Ligue 192 (SAMU) agora",
        "Respira normalmente: posição de recuperação, para não engasgar com o vômito. Não respira normalmente: RCP",
        'Fique junto e vigie a respiração — não deixe a pessoa "dormir para passar" sozinha',
        "Não dê comida nem bebida, não provoque vômito, não dê banho frio e não force a pessoa a andar"
      ]
    }
  },
  deliriant: {
    src: ["mlDatura"],
    signs: {
      en: [
        "Does not know where they are, or who you are",
        "Hot, dry skin, fever, pupils wide and unreactive",
        "Racing heart, retching, unable to pass urine",
        "Seizure, or cannot be woken"
      ],
      pt: [
        "Não sabe onde está, nem quem você é",
        "Pele quente e seca, febre, pupilas dilatadas sem reagir",
        "Coração acelerado, ânsia de vômito, não consegue urinar",
        "Convulsão, ou não acordar"
      ]
    },
    actions: {
      en: [
        "Call emergency services — this is a poisoning, not a trip",
        "Keep them physically safe: away from stairs, roads, water and anything sharp",
        "Cool them if hot, and keep the room dim and quiet",
        "Don’t try to convince them the hallucinations are not real — keep them calm and safe",
        "Keep the plant, seeds, pills or packaging to show the medical team"
      ],
      pt: [
        "Ligue 192 (SAMU) — isto é uma intoxicação, não uma viagem",
        "Mantenha a pessoa em segurança: longe de escadas, ruas, água e objetos cortantes",
        "Resfrie se estiver quente, e mantenha o ambiente com pouca luz e silencioso",
        "Não tente convencer a pessoa de que as alucinações não são reais — mantenha-a calma e em segurança",
        "Guarde a planta, as sementes, os comprimidos ou a embalagem para mostrar à equipe médica"
      ]
    }
  }
};

/* ===== Emergency: numbers to call, signs and actions, a rhythm to follow, recovery position ===== */
// [number, who answers, kind]. Shown for both languages; the reader's own country comes first, and in it the number for a medical emergency.
// kind: "now" stays in view while the steps are read; "talk" is a crisis line, drawn apart from the numbers for a body in danger.
// Where each number was looked up: CALL_SRC.
const CALLS = {
  br: [
    ["192", "SAMU", "now"],
    ["193", { en: "Fire and rescue", pt: "Bombeiros" }, "now"],
    ["190", { en: "Police", pt: "Polícia" }],
    ["0800 722 6001", { en: "Poison line", pt: "Disque-Intoxicação" }],
    [
      "188",
      {
        en: "CVV: emotional support and suicide prevention, free, 24\u00a0h",
        pt: "CVV: apoio emocional e prevenção do suicídio, grátis, 24\u00a0h"
      },
      "talk"
    ]
  ],
  us: [
    ["911", { en: "Emergency", pt: "Emergência" }, "now"],
    ["1-800-222-1222", { en: "Poison Help (US only)", pt: "Poison Help (intoxicação, só EUA)" }],
    ["1-844-764-7669", { en: "Poison centre (Canada, not Québec)", pt: "Intoxicações (Canadá, exceto Québec)" }],
    [
      "988",
      { en: "Suicide and crisis line: call or text, 24\u00a0h", pt: "Crise e prevenção do suicídio: ligação ou SMS, 24\u00a0h" },
      "talk"
    ]
  ],
  eu: [
    ["112", { en: "Emergency", pt: "Emergência" }, "now"],
    ["800 250 250", { en: "Poison line (Portugal)", pt: "Intoxicações (Portugal)" }],
    ["1411", { en: "Suicide prevention (Portugal), free, 24\u00a0h", pt: "Prevenção do suicídio (Portugal), grátis, 24\u00a0h" }, "talk"],
    [
      "116 123",
      {
        en: "Samaritans: emotional support (UK and Ireland), free, 24\u00a0h",
        pt: "Samaritans: apoio emocional (Reino Unido e Irlanda), grátis, 24\u00a0h"
      },
      "talk"
    ]
  ]
};
const PLACES = { br: { en: "Brazil", pt: "Brasil" }, us: { en: "USA and Canada", pt: "EUA e Canadá" }, eu: { en: "Europe", pt: "Europa" } };
/* ===== Where the steps and the numbers come from ===== */
// The day everything on this list was last read and compared with the texts above. Change it only after doing that again.
const EMG_CHECKED = { en: "31 December 2026", pt: "31 de dezembro de 2026" };
// The year is that of the page or of its last review.
const EMG_SRC = {
  ahaBls: {
    ref: "American Heart Association (2025) — Adult Basic Life Support",
    url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support-",
    desc: {
      en: "CPR: when to start, rate, depth, breaths, AED",
      pt: "RCP: quando começar, ritmo, profundidade, ventilações, desfibrilador"
    }
  },
  ahaSpecial: {
    ref: "American Heart Association (2025) — Special Circumstances of Resuscitation",
    url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation",
    desc: {
      en: "Opioid overdose and naloxone; rapid cooling when stimulants overheat the body",
      pt: "Overdose de opioides e naloxona; resfriamento rápido quando estimulantes superaquecem o corpo"
    }
  },
  ahaFirstAid: {
    ref: "American Heart Association and Red Cross (2024) — First Aid Guidelines",
    url: "https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines",
    desc: { en: "Recovery position, seizures, chest pain, stroke", pt: "Posição de recuperação, convulsões, dor no peito, AVC" }
  },
  cdcSeizure: {
    ref: "CDC — First Aid for Seizures",
    url: "https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html",
    desc: { en: "What to do and what not to do", pt: "O que fazer e o que não fazer" }
  },
  mlPoison: {
    ref: "MedlinePlus (2025) — Poisoning first aid",
    url: "https://medlineplus.gov/ency/article/007579.htm",
    desc: { en: "No vomiting on purpose, nothing by mouth unless told so", pt: "Não provocar vômito, nada pela boca sem orientação" }
  },
  cdcNaloxone: {
    ref: "CDC (2024) — About Naloxone",
    url: "https://www.cdc.gov/overdose-prevention/reversing-overdose/about-Naloxone.html",
    desc: {
      en: "Wait 2 to 3 minutes between doses, stay until help arrives, no harm if it was not an opioid",
      pt: "Espere 2 a 3 minutos entre as doses, fique até a ajuda chegar, não faz mal se não era opioide"
    }
  },
  samhsa: {
    ref: "SAMHSA (2023) — Overdose Prevention and Response Toolkit",
    url: "https://store.samhsa.gov/sites/default/files/sma18-4742.pdf",
    desc: {
      en: "Naloxone lasts 30 to 90 minutes; at least 4 hours beside someone who declines care",
      pt: "A naloxona dura de 30 a 90 minutos; no mínimo 4 horas junto de quem recusa atendimento"
    }
  },
  cdcMedetomidine: {
    ref: "CDC Health Alert Network (2026) — Medetomidine",
    url: "https://www.cdc.gov/han/php/notices/han00527.html",
    desc: {
      en: "Naloxone does not reverse sedatives mixed into opioids: judge it by the breathing",
      pt: "A naloxona não reverte sedativos misturados a opioides: observe a respiração"
    }
  },
  litjens: {
    ref: "Litjens and Brunt (2016) — Clinical Toxicology",
    url: "https://doi.org/10.3109/15563650.2016.1138226",
    desc: { en: "How toxic is ibogaine? Heart rhythm and deaths", pt: "Quão tóxica é a ibogaína? Ritmo cardíaco e mortes" }
  },
  hseKetamine: {
    ref: "HSE Ireland (2025) — Reducing risks from ketamine",
    url: "https://www.hse.ie/living-well/drugs/types/ketamine/reducing-harm/",
    desc: { en: "When to call, and what to do until help arrives", pt: "Quando ligar e o que fazer até a ajuda chegar" }
  },
  hseMdma: {
    ref: "HSE Ireland (2025) — Reducing risks from MDMA",
    url: "https://www2.hse.ie/living-well/drugs/types/mdma/reducing-harm/",
    desc: { en: "When to call, overheating, too much water", pt: "Quando ligar, superaquecimento, água demais" }
  },
  hseTrip: {
    ref: "HSE Ireland (2025) — Challenging experiences",
    url: "https://www.hse.ie/living-well/drugs/emergencies/challenging-experiences/",
    desc: { en: "How to help someone who is panicking or confused", pt: "Como ajudar alguém em pânico ou confuso" }
  },
  hseEmergency: {
    ref: "HSE Ireland (2026) — What to do in a drug emergency",
    url: "https://www2.hse.ie/living-well/drugs/emergencies/what-to-do/",
    desc: { en: "The first steps, whatever was taken", pt: "Os primeiros passos, seja qual for a substância" }
  },
  niosh: {
    ref: "CDC, NIOSH (2026) — Heat-related Illnesses",
    url: "https://www.cdc.gov/niosh/heat-stress/about/illnesses.html",
    desc: { en: "Heat stroke: how to cool someone quickly", pt: "Insolação grave: como resfriar alguém rápido" }
  },
  mlSerotonin: {
    ref: "MedlinePlus (2026) — Serotonin syndrome",
    url: "https://medlineplus.gov/ency/article/007272.htm",
    desc: { en: "Signs, and why it is an emergency", pt: "Sinais, e por que é uma emergência" }
  },
  rch: {
    ref: "Royal Children’s Hospital Melbourne (2020) — Volatile substance use",
    url: "https://www.rch.org.au/clinicalguide/guideline_index/inhalants_volatile_substance_use/",
    desc: { en: "Solvents make the heart oversensitive to adrenaline", pt: "Solventes deixam o coração sensível demais à adrenalina" }
  },
  waVsu: {
    ref: "Western Australia Mental Health Commission (2025) — Acute intoxication",
    url: "https://vsu.mhc.wa.gov.au/about-vsu/intoxication/acute-intoxication",
    desc: { en: "Fresh air, never chase or hold down someone who inhaled", pt: "Ar fresco, nunca correr atrás nem segurar quem inalou" }
  },
  cdcSynthetic: {
    ref: "CDC — About Synthetic Cannabinoids",
    url: "https://www.cdc.gov/nceh/hsb/chemicals/sc/About.html",
    desc: { en: "Severe effects, and to seek help at once", pt: "Efeitos graves, e procurar ajuda imediatamente" }
  },
  niaaa: {
    ref: "NIAAA (2023) — Understanding the Dangers of Alcohol Overdose",
    url: "https://pubs.niaaa.nih.gov/publications/AlcoholOverdoseFactsheet/Overdosefact.pdf",
    desc: {
      en: "Do not let them sleep it off; no cold shower, coffee or walking",
      pt: "Não deixar dormir para passar; nada de banho frio, café ou caminhada"
    }
  },
  mlDatura: {
    ref: "MedlinePlus (2025) — Jimsonweed poisoning",
    url: "https://medlineplus.gov/ency/article/002881.htm",
    desc: { en: "Signs, and what the medical team needs to know", pt: "Sinais, e o que a equipe médica precisa saber" }
  },
  cdcAmatoxin: {
    ref: "CDC, MMWR (2026) — Mushroom poisoning with amatoxins",
    url: "https://www.cdc.gov/mmwr/volumes/75/wr/mm7520a2.htm",
    desc: {
      en: "Vomiting that starts more than 6 hours after the meal can mean liver poisoning",
      pt: "Vômito que começa mais de 6 horas depois da refeição pode ser intoxicação do fígado"
    }
  }
};
// Behind ANY_CASE, GENERAL, RECOVERY and the rhythm, so named under every substance.
const EMG_SRC_ALL = ["hseEmergency", "ahaBls", "ahaFirstAid", "cdcSeizure", "cdcNaloxone", "mlPoison"];
// The official page each number was compared with. None of the numbers was dialled.
const CALL_SRC = [
  { n: "192", ref: "Ministério da Saúde — SAMU 192", url: "https://www.gov.br/saude/pt-br/composicao/saes/samu-192" },
  {
    n: "193",
    ref: "Governo do Paraná — Bombeiros 193",
    url: "https://www.parana.pr.gov.br/servicos/Politicas-Publicas/Emergencia/Acionar-Corpo-de-Bombeiros-193-0A30a4rk"
  },
  { n: "190", ref: "gov.br — Polícia Militar 190", url: "https://www.gov.br/en/state-services/servico_estadual?id=19800" },
  {
    n: "0800 722 6001",
    ref: "Agência Gov, Anvisa (2025) — Disque-Intoxicação",
    url: "https://agenciagov.ebc.com.br/noticias/202510/anvisa-publica-edital-de-chamamento-internacional-para-aquisicao-de-antidoto-para-metanol"
  },
  {
    n: "188",
    ref: "Conass — CVV 188",
    url: "https://www.conass.org.br/prevencao-ao-suicidio-conta-com-ligacao-gratuita-em-todo-pais/"
  },
  { n: "911", ref: "911.gov — Calling 911", url: "https://www.911.gov/calling-911" },
  { n: "1-800-222-1222", ref: "HRSA — Poison Help", url: "https://poisonhelp.hrsa.gov/what-you-can-do" },
  {
    n: "1-844-764-7669",
    ref: "Health Canada — 1-844 POISON-X",
    url: "https://www.canada.ca/en/health-canada/news/2023/03/canada-launches-new-toll-free-1-844-poison-x-number-for-poison-centres.html"
  },
  { n: "988", ref: "SAMHSA — 988 (USA)", url: "https://www.samhsa.gov/mental-health/988/faqs" },
  { n: "988", ref: "988.ca — 988 (Canada)", url: "https://988.ca/about" },
  { n: "112", ref: "European Commission — 112", url: "https://digital-strategy.ec.europa.eu/en/policies/112" },
  {
    n: "800 250 250",
    ref: "gov.pt — Linhas de apoio",
    url: "https://www.gov.pt/guias/linhas-de-apoio-e-outros-contactos-uteis"
  },
  {
    n: "1411",
    ref: "Governo de Portugal — 1411",
    url: "https://portugal.gov.pt/gc25/comunicacao/noticias/nova-linha-de-prevencao-do-suicidio-entra-em-funcionamento"
  },
  { n: "116 123", ref: "Samaritans — 116 123", url: "https://www.samaritans.org/how-we-can-help/contact-samaritan/" }
];
// True whatever was taken. Shown on its own when nobody knows, and under each
// substance's own steps, because the person reading may have the wrong card open.
const ANY_CASE = {
  en: [
    "Won't wake, seizure or trouble breathing: call now, on speaker. Say what was taken.",
    "Won't wake and not breathing normally, or only gasping: start CPR and use an AED.",
    "Won't wake but breathing normally: recovery position. Keep checking the breathing.",
    "Seizure: don't hold them down, nothing in the mouth, clear the area, turn on their side.",
    "Agitated: give them space and never pin them face down.",
    "Drowsy, confused or vomiting: nothing to eat or drink. Never make them vomit, and never rub them with alcohol.",
    "Not sure what they took? Give naloxone if you have it; it won't harm them."
  ],
  pt: [
    "Não acorda, convulsão ou falta de ar: ligue 192 já, no viva-voz. Diga o que foi usado.",
    "Não acorda e não respira normalmente, ou só puxa o ar às vezes: RCP e desfibrilador.",
    "Não acorda, mas respira normalmente: posição de recuperação. Vigie a respiração.",
    "Convulsão: não segure a pessoa, nada na boca, afaste objetos e vire-a de lado.",
    "Agitada: dê espaço e nunca a prenda de bruços.",
    "Sonolência, confusão ou vômito: nada de comer ou beber. Nunca provoque vômito, e nunca passe álcool na pele.",
    "Não sabe o que a pessoa tomou? Dê naloxona se tiver; não faz mal."
  ]
};
const GENERAL = {
  signs: {
    en: [
      "Cannot be woken by shouting and a firm shake of the shoulders",
      "Not breathing normally, gasping, snoring or gurgling",
      "Blue or grey lips",
      "A seizure, chest pain, or very hot skin"
    ],
    pt: [
      "Não acorda com gritos e um sacudir firme dos ombros",
      "Não respira normalmente, ofega, ronca ou gorgoleja",
      "Lábios azulados ou acinzentados",
      "Convulsão, dor no peito ou pele muito quente"
    ]
  },
  actions: { en: ANY_CASE.en, pt: ANY_CASE.pt }
};
const RECOVERY = {
  en: [
    "Only if breathing normally: kneel at their side and lay both legs out straight",
    "Near arm: out to the side at a right angle, elbow bent, palm up",
    "Far arm: across the chest, back of the hand on the cheek nearest you. Hold it there",
    "Bend the far knee and pull it towards you to roll them over. Leave that leg bent",
    "Tip the head back, mouth open and pointing down. Keep checking the breathing"
  ],
  pt: [
    "Só se respira normalmente: ajoelhe ao lado e deixe as duas pernas esticadas",
    "Braço mais perto de você: aberto em ângulo reto, cotovelo dobrado, palma para cima",
    "Braço mais distante: cruze no peito, costas da mão na bochecha do seu lado. Segure ali",
    "Dobre o joelho mais distante e puxe-o para virar a pessoa. Deixe essa perna dobrada",
    "Incline a cabeça para trás, boca aberta e para baixo. Continue vigiando a respiração"
  ]
};
const RHYTHM = { cpr: { ms: 60000 / 110 }, breath: { ms: 5500 } };
const EMG_UI = {
  en: {
    rhy: "Follow the rhythm",
    cpr: "Chest compressions",
    cprN: "Not breathing normally. Push hard and fast on the centre of the chest, 100 to 120 times a minute. Press 5 to 6 cm deep and let the chest come fully back up. Not trained? Compressions only, without stopping. Trained: 30 compressions, 2 breaths.",
    breath: "Rescue breaths",
    breathN:
      "Opioid overdose, not breathing but with a pulse, or after compressions if you are trained. One breath every 5 to 6 seconds — the chest must rise.",
    stop: "Stop",
    sound: "Sound on",
    mute: "Sound off",
    push: "Push",
    blow: "Breathe",
    wait: "Wait",
    rec: "Recovery position",
    recN: "For someone who is breathing but does not wake.",
    steps: "What to do"
  },
  pt: {
    rhy: "Siga o ritmo",
    cpr: "Massagem cardíaca",
    cprN: "Não respira normalmente. Comprima forte e rápido o centro do peito, 100 a 120 vezes por minuto. Afunde o peito 5 a 6 cm e deixe-o voltar por completo a cada compressão. Sem treino? Só compressões, sem parar. Com treino: 30 compressões e 2 sopros.",
    breath: "Ventilações",
    breathN:
      "Overdose de opioide, sem respirar mas com pulso, ou depois das compressões se você tem treino. Um sopro a cada 5 a 6 segundos — o peito deve subir.",
    stop: "Parar",
    sound: "Som ligado",
    mute: "Som desligado",
    push: "Comprima",
    blow: "Sopre",
    wait: "Espere",
    rec: "Posição de recuperação",
    recN: "Para quem respira, mas não acorda.",
    steps: "O que fazer"
  }
};
