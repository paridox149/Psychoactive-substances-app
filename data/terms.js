/* Technical terms of the guide in plain words, both languages. Nothing here changes a fact, a warning or a verdict: a term says what a word
   means, never how much to take or what to mix. How the words are found in a text: js/terms.js. Tested by: node tools/terms.mjs

   name    the term as a heading, with what the letters of an abbreviation stand for
   words   every spelling the texts use, separated by |. Small letters match any case; a word written with a capital matches only as it is
           written, so that the abbreviation IR is not the Portuguese verb "ir". The longest spelling wins.
   en, pt  the explanation, for a reader without medical training. One to three short sentences without other terms of this list.

   The less obvious facts were checked on 2026-12-26: US schedules on dea.gov, British classes on gov.uk, the PDE4, GHB, cocaethylene,
   levamisole, sigma, nitrous oxide, zolpidem and GHB withdrawal lines in review articles on PubMed, HPPD at Cleveland Clinic. */
const TERMS = [];
function term(id, name, words, en, pt) {
  TERMS.push({ id, name: { en: name[0], pt: name[1] }, words: { en: words[0], pt: words[1] }, txt: { en, pt } });
}
// A word of Portuguese that is not technical, only little known. It has no English side: the English text says it with a common word.
function termPt(name, words, pt) {
  const id =
    "pt_" +
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_");
  term(id, ["", name], ["", words], "", pt);
}
// Phrases in which a word above means something else. They stay plain text.
const NOT_TERMS = {
  en: "NE Brazil|sugar cravings",
  pt: "tom agudo|dor aguda|ardência aguda|subida e descida|crises de pânico|som agudo|é agudo e fino|tão agudo quanto|o delírio de estar|maratona que o corpo|adesivos no peito|dor de cabeça leve|extrato do banco|inativa a vitamina|o estômago fica inquieto|vozes na margem|ficam mais pálidas|são pálidas|fica pálido e não conta|cópias pálidas|o dia seguinte é pálido|são pálidos e inofensivos|o vale fica pálido|o som perfura a cabeça|outro rapé|alterações visuais|mudanças visuais|distúrbios visuais"
};

/* ===== How a substance acts ===== */
term(
  "mechanism",
  ["Mechanism", "Mecanismo"],
  ["mechanism|mechanisms", "mecanismo|mecanismos"],
  "What a substance does inside the body to cause its effects.",
  "O que a substância faz dentro do corpo para causar seus efeitos."
);
term(
  "psychoactive",
  ["Psychoactive", "Psicoativo"],
  ["psychoactive", "psicoativo|psicoativa|psicoativos|psicoativas"],
  "Acts on the brain and changes mood, thoughts, perception or behaviour.",
  "Age no cérebro e muda o humor, os pensamentos, a percepção ou o comportamento."
);
term(
  "receptor",
  ["Receptor", "Receptor"],
  ["receptor|receptors", "receptor|receptores"],
  "A docking point on a cell. When a substance or one of the body’s own messengers attaches to it, the cell reacts.",
  "Ponto de encaixe em uma célula. Quando uma substância ou um mensageiro do próprio corpo se prende a ele, a célula reage."
);
term(
  "agonist",
  ["Agonist", "Agonista"],
  ["agonist|agonists|agonism", "agonista|agonistas|agonismo"],
  "A substance that attaches to a docking point on cells and switches it on.",
  "Substância que se prende a um ponto de encaixe das células e o ativa."
);
term(
  "full_agonist",
  ["Full agonist", "Agonista total"],
  ["full agonist|full agonists", "agonista total|agonistas totais"],
  "A substance that can switch a docking point on cells on completely, for the strongest effect that point can give.",
  "Substância capaz de ativar por completo um ponto de encaixe das células, até o efeito mais forte que ele pode dar."
);
term(
  "partial_agonist",
  ["Partial agonist", "Agonista parcial"],
  ["partial agonist|partial agonists|partial opioid", "agonista parcial|agonistas parciais|opioide parcial"],
  "A substance that switches a docking point on cells on only partway, however much is taken. This limits one of its effects, not all of its dangers.",
  "Substância que ativa um ponto de encaixe das células só em parte, por mais que se tome. Isso limita um dos efeitos, não todos os perigos."
);
term(
  "antagonist",
  ["Antagonist", "Antagonista"],
  ["antagonist|antagonists", "antagonista|antagonistas"],
  "A substance that blocks a docking point on cells. What normally acts there then does little or nothing.",
  "Substância que bloqueia um ponto de encaixe das células. O que normalmente age ali passa a fazer pouco ou nada."
);
term(
  "modulator",
  ["Positive modulator", "Modulador positivo"],
  [
    "positive allosteric modulators|positive allosteric modulator|positive modulator",
    "moduladores alostéricos positivos|modulador alostérico positivo|modulador positivo"
  ],
  "A substance that attaches beside a docking point on cells and makes the body’s own messenger work more strongly there. “Allosteric” means “at another place”.",
  "Substância que se prende ao lado de um ponto de encaixe das células e faz o mensageiro do próprio corpo agir ali com mais força. “Alostérico” quer dizer “em outro lugar”."
);
term(
  "reuptake",
  ["Reuptake", "Recaptação"],
  [
    "reuptake inhibitors|reuptake inhibitor|reuptake inhibition|reuptake",
    "inibidores de recaptação|inibidor de recaptação|inibidor da recaptação|inibição da recaptação|recaptação"
  ],
  "Nerve cells take their messengers back in after use. A reuptake inhibitor slows this down, so more of the messenger stays active.",
  "Depois do uso, as células nervosas recolhem seus mensageiros. Um inibidor de recaptação freia isso, e mais mensageiro continua ativo."
);
term(
  "releaser",
  ["Releaser", "Liberador"],
  ["releaser|releasers", "liberador|liberadores"],
  "A substance that makes nerve cells pour out their own messengers, such as serotonin or dopamine.",
  "Substância que faz as células nervosas despejarem seus próprios mensageiros, como a serotonina ou a dopamina."
);
term(
  "transporter",
  ["Serotonin transporter", "Transportador de serotonina"],
  ["serotonin transporter|serotonin transporters", "transportador de serotonina|transportadores de serotonina"],
  "The part of a nerve cell that takes the messenger serotonin back in after use.",
  "A parte da célula nervosa que recolhe o mensageiro serotonina depois do uso."
);
term(
  "terminals",
  ["Nerve terminals", "Terminais nervosos"],
  ["nerve terminals", "terminais nervosos"],
  "The ends of nerve cells, where they pass their messages on to the next cell.",
  "As pontas das células nervosas, onde elas passam suas mensagens para a célula seguinte."
);
term(
  "prodrug",
  ["Prodrug", "Pró-fármaco"],
  ["prodrug|prodrugs", "pró-fármaco|pró-fármacos"],
  "A substance that the body first turns into another one, which then does most or all of the work.",
  "Substância que o corpo primeiro transforma em outra, e é essa que causa a maior parte do efeito, ou todo ele."
);
term(
  "metabolite",
  ["Metabolite", "Metabólito"],
  ["metabolite|metabolites", "metabólito|metabólitos"],
  "What the body makes out of a substance while breaking it down. Some of these products have effects of their own.",
  "O que o corpo produz ao decompor uma substância. Alguns desses produtos têm efeito próprio."
);
term(
  "metaboliser",
  ["Metaboliser", "Metabolizador"],
  ["metaboliser|metabolisers", "metabolizador|metabolizadores"],
  "How fast someone’s body breaks down a drug. It depends partly on genes: in some people the same amount acts longer and more strongly.",
  "Diz quão rápido o corpo de alguém decompõe a droga. Depende em parte dos genes: em algumas pessoas a mesma quantidade age por mais tempo e com mais força."
);
term(
  "enzyme",
  ["Enzyme", "Enzima"],
  ["enzyme|enzymes", "enzima|enzimas"],
  "A protein that speeds up a chemical reaction in the body, such as breaking down a drug.",
  "Proteína que acelera uma reação química no corpo, como a que decompõe uma droga."
);
term(
  "cyp3a",
  ["CYP3A", "CYP3A"],
  ["CYP3A|CYP3A4", "CYP3A|CYP3A4"],
  "A protein in the gut and liver that breaks down many medicines. When it is blocked, more of them reaches the blood.",
  "Proteína do intestino e do fígado que decompõe muitos remédios. Quando ela é bloqueada, uma parte maior deles chega ao sangue."
);
term(
  "pde4",
  ["PDE4", "PDE4"],
  ["PDE4", "PDE4"],
  "A protein inside cells that switches certain signals off. Some medicines against inflammation work by blocking it.",
  "Proteína dentro das células que desliga certos sinais. Alguns remédios contra inflamação agem bloqueando-a."
);
term(
  "endogenous",
  ["Endogenous", "Endógeno"],
  ["endogenous", "endógeno|endógena|endógenos|endógenas"],
  "Made naturally inside a living body, not only in a laboratory.",
  "Produzido naturalmente dentro de um corpo vivo, não só em laboratório."
);
term(
  "pharmacokinetic",
  ["Pharmacokinetic", "Farmacocinético"],
  ["pharmacokinetic|pharmacokinetics", "farmacocinético|farmacocinéticos|farmacocinética"],
  "About what the body does with a drug: how it takes it up, spreads it, breaks it down and gets rid of it.",
  "Sobre o que o corpo faz com a droga: como ela entra no sangue, se espalha, é transformada e sai."
);
term(
  "pharmacology",
  ["Pharmacology", "Farmacologia"],
  ["pharmacology|pharmacological|pharmacologically", "farmacologia|farmacológico|farmacológica|farmacologicamente"],
  "The science of how drugs act on the body.",
  "A ciência que estuda como as drogas e os remédios agem no corpo."
);
term(
  "zero_order",
  ["Zero-order", "Ordem zero"],
  ["zero-order", "ordem zero"],
  "The body removes it at a steady pace, however much there is. Coffee or a cold shower does not speed it up.",
  "O corpo elimina em ritmo constante, não importa quanto haja. Café ou banho frio não aceleram."
);
term(
  "half_life",
  ["Half-life", "Meia-vida"],
  ["half-life|half-lives", "meia-vida|meias-vidas"],
  "The time the body needs to bring the amount in the blood down by half. The effect can end sooner, and traces stay much longer.",
  "O tempo que o corpo leva para reduzir à metade a quantidade no sangue. O efeito pode acabar antes, e restos ficam por bem mais tempo."
);
term(
  "biphasic",
  ["Biphasic", "Bifásico"],
  ["biphasic", "bifásica|bifásico"],
  "Two different effects depending on the dose: one at low doses, another at higher ones.",
  "Dois efeitos diferentes conforme a dose: um em doses baixas, outro em doses mais altas."
);
term(
  "dose_response",
  ["Dose-response", "Dose-resposta"],
  ["dose-response curve|dose–response curve|dose-response|dose–response", "curva dose-resposta|dose-resposta|resposta precisa à dose"],
  "How the effect grows as the dose goes up. A steep curve means that a little more can do much more.",
  "Como o efeito cresce quando a dose aumenta. Uma curva muito inclinada quer dizer que um pouco mais pode fazer muito mais."
);
term(
  "ceiling",
  ["Ceiling effect", "Efeito-teto"],
  ["ceiling on the effect|ceiling effect", "efeito-teto"],
  "The point from which taking more no longer makes the effect stronger. Side effects can still get worse.",
  "O ponto a partir do qual tomar mais não deixa o efeito mais forte. Os efeitos colaterais ainda podem piorar."
);
term(
  "additive",
  ["Additive", "Aditivo"],
  ["additive", "aditiva|aditivas|aditivo|aditivos"],
  "The effects of the substances add up.",
  "Os efeitos das substâncias se somam."
);
term(
  "synergy",
  ["Synergistic", "Sinérgico"],
  ["synergistically|synergistic|synergy", "sinergicamente|sinérgico|sinérgica|sinergia"],
  "Together they do more than their two effects added up.",
  "Juntas, fazem mais do que a soma dos dois efeitos."
);
term(
  "potency",
  ["Potency", "Potência"],
  ["potency|high-potency", "potência|alta potência"],
  "How little is enough for an effect. High potency means tiny amounts, so a small measuring mistake matters. It says nothing about quality.",
  "Quão pouco basta para haver efeito. Alta potência significa quantidades minúsculas, em que um pequeno erro de medida pesa muito. Não diz nada sobre qualidade."
);
term(
  "multi_target",
  ["Multi-target", "Multialvo"],
  ["multi-target", "multialvo"],
  "Acts on several different docking points in the brain at the same time.",
  "Age em vários pontos de encaixe diferentes do cérebro ao mesmo tempo."
);
term(
  "paradoxical",
  ["Paradoxical", "Paradoxal"],
  ["paradoxical", "paradoxal"],
  "The opposite of what one would expect.",
  "O contrário do que se esperaria."
);

/* ===== Messengers ===== */
term(
  "serotonin",
  ["Serotonin", "Serotonina"],
  ["serotonin", "serotonina"],
  "A messenger made by the body. It affects mood, sleep, perception, the gut and body temperature.",
  "Mensageiro produzido pelo próprio corpo. Influencia o humor, o sono, a percepção, o intestino e a temperatura."
);
term(
  "dopamine",
  ["Dopamine", "Dopamina"],
  ["dopamine", "dopamina"],
  "A messenger made by the body. It drives motivation, reward and movement, and the urge to repeat what felt good.",
  "Mensageiro produzido pelo próprio corpo. Comanda a motivação, a recompensa, os movimentos e a vontade de repetir o que foi bom."
);
term(
  "noradrenaline",
  ["Noradrenaline (norepinephrine, NE)", "Noradrenalina (NA)"],
  ["noradrenaline|norepinephrine|NE", "noradrenalina|NA"],
  "A messenger made by the body. It raises alertness, heart rate and blood pressure.",
  "Mensageiro produzido pelo próprio corpo. Aumenta o estado de alerta, os batimentos e a pressão."
);
term(
  "adrenaline",
  ["Adrenaline", "Adrenalina"],
  ["adrenaline", "adrenalina"],
  "The body’s alarm hormone, released by fright or effort. It makes the heart beat faster and harder.",
  "O hormônio de alarme do corpo, liberado por susto ou esforço. Faz o coração bater mais rápido e mais forte."
);
term(
  "acetylcholine",
  ["Acetylcholine", "Acetilcolina"],
  ["acetylcholine", "acetilcolina"],
  "A messenger made by the body. Memory, attention, muscles, saliva and sweat depend on it.",
  "Mensageiro produzido pelo próprio corpo. A memória, a atenção, os músculos, a saliva e o suor dependem dele."
);
term(
  "histamine",
  ["Histamine", "Histamina"],
  ["histamine", "histamina"],
  "A messenger made by the body. When it is set free in the skin, it causes itching, redness and swelling.",
  "Mensageiro produzido pelo próprio corpo. Quando é liberado na pele, causa coceira, vermelhidão e inchaço."
);
term(
  "adenosine",
  ["Adenosine", "Adenosina"],
  ["adenosine", "adenosina"],
  "A messenger that builds up in the brain during the day and makes us sleepy. Caffeine blocks it.",
  "Mensageiro que se acumula no cérebro ao longo do dia e dá sono. A cafeína o bloqueia."
);
term(
  "serotonergic",
  ["Serotonergic", "Serotoninérgico"],
  ["serotonergic|serotonergics", "serotoninérgico|serotoninérgica|serotoninérgicos|serotoninérgicas"],
  "Acts on the system of the messenger serotonin, by raising it or by imitating it. Combining some of these drugs can overload that system.",
  "Age no sistema do mensageiro serotonina, elevando-o ou imitando-o. Combinar algumas dessas drogas pode sobrecarregar esse sistema."
);
term(
  "dopaminergic",
  ["Dopaminergic", "Dopaminérgico"],
  ["dopaminergic", "dopaminérgico|dopaminérgica|dopaminérgicos|dopaminérgicas"],
  "Acts on the system of the messenger dopamine, which drives motivation, reward and movement.",
  "Age no sistema do mensageiro dopamina, que comanda a motivação, a recompensa e os movimentos."
);
term(
  "adrenergic",
  ["Adrenergic", "Adrenérgico"],
  ["adrenergic", "adrenérgico|adrenérgica|adrenérgicos|adrenérgicas"],
  "Acts on the system of the messengers adrenaline and noradrenaline: alertness, heart rate and blood pressure.",
  "Age no sistema dos mensageiros adrenalina e noradrenalina: estado de alerta, batimentos e pressão."
);
term(
  "gabaergic",
  ["GABAergic", "GABAérgico"],
  ["GABAergic", "GABAérgico|GABAérgica|GABAérgicos|GABAérgicas"],
  "Acts on the system of GABA, the brain’s main calming messenger.",
  "Age no sistema do GABA, o principal mensageiro calmante do cérebro."
);
term(
  "anticholinergic",
  ["Anticholinergic", "Anticolinérgico"],
  [
    "anticholinergic|antimuscarinic",
    "anticolinérgico|anticolinérgica|anticolinérgicos|anticolinérgicas|antimuscarínico|antimuscarínica|antimuscarínicos"
  ],
  "Blocks the messenger acetylcholine. The result is a dry mouth, wide pupils, a fast heart and trouble urinating; in larger amounts, deep confusion and seeing things that are not there.",
  "Bloqueia o mensageiro acetilcolina. O resultado é boca seca, a bolinha preta dos olhos muito aberta, coração acelerado e dificuldade para fazer xixi; em quantidades maiores, confusão profunda e ver coisas que não existem."
);

/* ===== Docking points ===== */
term(
  "ht2a",
  ["5-HT2A receptor", "Receptor 5-HT2A"],
  ["5-HT2A receptors|5-HT2A receptor|5-HT2A", "receptores 5-HT2A|receptor 5-HT2A|5-HT2A"],
  "A docking point of the messenger serotonin in the brain. LSD, psilocybin and similar drugs change perception mainly through it.",
  "Ponto de encaixe do mensageiro serotonina no cérebro. É principalmente por ele que o LSD, a psilocibina e drogas parecidas mudam a percepção."
);
term(
  "ht1a",
  ["5-HT1A receptor", "Receptor 5-HT1A"],
  ["5-HT1A receptor|5-HT1A", "receptor 5-HT1A|5-HT1A"],
  "Another docking point of the messenger serotonin in the brain. It takes part in mood and anxiety.",
  "Outro ponto de encaixe do mensageiro serotonina no cérebro. Participa do humor e da ansiedade."
);
term(
  "ht3",
  ["5-HT3 receptor", "Receptor 5-HT3"],
  ["5-HT3 receptor|5-HT3", "receptor 5-HT3|5-HT3"],
  "A docking point of the messenger serotonin in the gut and brain that triggers nausea and vomiting.",
  "Ponto de encaixe do mensageiro serotonina no intestino e no cérebro que provoca enjoo e vômito."
);
term(
  "nmda",
  ["NMDA receptor", "Receptor NMDA"],
  ["NMDA receptors|NMDA receptor|NMDA", "receptores NMDA|receptor NMDA|NMDA"],
  "A docking point that nerve cells need for learning, memory and pain. Drugs that block it make a person feel cut off from the body and the surroundings.",
  "Ponto de encaixe de que as células nervosas precisam para o aprendizado, a memória e a dor. Drogas que o bloqueiam fazem a pessoa se sentir desligada do corpo e do ambiente."
);
term(
  "gaba_a",
  ["GABA-A receptor", "Receptor GABA-A"],
  ["GABA-A receptors|GABA-A receptor|GABA-A", "receptores GABA-A|receptor GABA-A|GABA-A"],
  "The main docking point of GABA, the brain’s calming messenger. Drugs that strengthen it bring calm and sleep; too much of them, or several together, can stop the breathing.",
  "O principal ponto de encaixe do GABA, o mensageiro calmante do cérebro. Drogas que o reforçam trazem calma e sono; em excesso, ou várias juntas, podem parar a respiração."
);
term(
  "gaba_b",
  ["GABA-B receptor", "Receptor GABA-B"],
  ["GABA-B receptor|GABA-B", "receptor GABA-B|GABA-B"],
  "Another docking point of GABA, the brain’s calming messenger. It brings sleepiness and loose muscles and, when pushed too far, unconsciousness.",
  "Outro ponto de encaixe do GABA, o mensageiro calmante do cérebro. Traz sono e músculos soltos e, quando forçado demais, desmaio."
);
term(
  "ghb_receptor",
  ["GHB receptor", "Receptor GHB"],
  ["GHB-receptor|GHB receptor", "receptor GHB"],
  "A docking point in the brain to which GHB itself attaches. What it does is not fully understood.",
  "Ponto de encaixe do cérebro ao qual o próprio GHB se prende. O que ele faz ainda não é bem compreendido."
);
term(
  "cb1",
  ["CB1 receptor", "Receptor CB1"],
  ["CB1 receptor|CB1", "receptor CB1|CB1"],
  "The docking point in the brain through which cannabis causes its high.",
  "O ponto de encaixe do cérebro pelo qual a cannabis dá a sua “onda”."
);
term(
  "mu",
  ["Mu-opioid receptor (μ)", "Receptor mu-opioide (μ)"],
  ["mu-opioid receptor|mu-opioid|μ-opioid|μ-receptor", "receptor mu-opioide|mu-opioide|μ-opioide|receptor μ"],
  "The docking point through which morphine, heroin and similar drugs relieve pain and bring euphoria. The same point slows the breathing.",
  "O ponto de encaixe pelo qual a morfina, a heroína e drogas parecidas aliviam a dor e trazem bem-estar intenso. O mesmo ponto deixa a respiração lenta."
);
term(
  "kappa",
  ["Kappa-opioid receptor", "Receptor opioide kappa"],
  ["kappa-opioid receptor|kappa-opioid", "receptor opioide kappa|agonista opioide kappa|opioide kappa|kappa-opioide"],
  "Related to the docking point of morphine, but with other effects: it distorts perception and often feels unpleasant instead of bringing euphoria.",
  "Parente do ponto de encaixe da morfina, mas com outros efeitos: muda o que a pessoa vê e sente e costuma ser desagradável, em vez de trazer bem-estar."
);
term(
  "h1",
  ["H1 receptor", "Receptor H1"],
  ["H1", "H1"],
  "A docking point of the messenger histamine. Blocking it relieves allergies; if the medicine reaches the brain, it also makes people sleepy.",
  "Ponto de encaixe do mensageiro histamina. Bloqueá-lo alivia alergias; se o remédio chega ao cérebro, também dá sono."
);
term(
  "sigma",
  ["Sigma receptor", "Receptor sigma"],
  ["sigma-1 receptor|sigma-2 receptor|sigma-1|sigma-2", "receptor sigma-1|receptor sigma-2|sigma-1|sigma-2"],
  "A protein in cells to which many drugs attach. Its role is not fully understood.",
  "Proteína das células à qual muitas drogas se prendem. Seu papel ainda não é bem compreendido."
);
term(
  "nicotinic",
  ["Nicotinic receptor", "Receptor nicotínico"],
  [
    "nicotinic acetylcholine receptors|nicotinic acetylcholine receptor|nicotinic",
    "receptores nicotínicos de acetilcolina|receptores nicotínicos|receptor nicotínico|nicotínicos"
  ],
  "A docking point of the messenger acetylcholine, in the brain, nerves and muscles. Nicotine fits it too, which gave it its name.",
  "Ponto de encaixe do mensageiro acetilcolina, no cérebro, nos nervos e nos músculos. A nicotina também se encaixa nele, daí o nome."
);
term(
  "muscarinic",
  ["Muscarinic receptor", "Receptor muscarínico"],
  [
    "muscarinic acetylcholine receptors|muscarinic acetylcholine receptor|muscarinic",
    "receptores muscarínicos de acetilcolina|receptores muscarínicos|receptor muscarínico|muscarínicos"
  ],
  "A docking point of the messenger acetylcholine, in the brain, heart, eyes, glands and bladder.",
  "Ponto de encaixe do mensageiro acetilcolina, no cérebro, no coração, nos olhos, nas glândulas e na bexiga."
);
term(
  "alpha1",
  ["α1-selective", "Seletivo α1"],
  ["α1-selective", "seletivo α1"],
  "Acts mainly on one type of the brain’s calming docking points, the type most linked to falling asleep.",
  "Age principalmente em um dos tipos de pontos de encaixe calmantes do cérebro, o mais ligado a adormecer."
);
term(
  "sensitises_heart",
  ["Sensitises the heart", "Sensibiliza o coração"],
  ["sensitises the heart", "sensibiliza o coração"],
  "Makes the heart react too strongly to the body’s own alarm hormone. A fright or a run can then be enough to stop it.",
  "Faz o coração reagir demais ao hormônio de alarme do próprio corpo. Um susto ou uma corrida pode então bastar para pará-lo."
);

/* ===== Kinds of substances ===== */
term(
  "cns",
  ["CNS (central nervous system)", "SNC (sistema nervoso central)"],
  ["CNS", "SNC"],
  "The brain and the spinal cord.",
  "O cérebro e o cabo de nervos dentro da coluna."
);
term(
  "depressant",
  ["Depressant", "Depressor"],
  ["depressant|depressants", "depressor|depressores|depressora"],
  "Slows the brain down: calm, sleepiness and poor coordination; too much, or several together, can stop the breathing. The word does not mean that it causes sadness.",
  "Desacelera o cérebro: calma, sono e falta de coordenação; em excesso, ou vários juntos, pode parar a respiração. A palavra não quer dizer que cause tristeza."
);
term(
  "stimulant",
  ["Stimulant", "Estimulante"],
  ["stimulant|stimulants", "estimulante|estimulantes"],
  "Speeds up body and mind: more energy, a faster heart, less sleep and less hunger.",
  "Acelera o corpo e a mente: mais energia, coração mais rápido, menos sono e menos fome."
);
term(
  "psychedelic",
  ["Psychedelic", "Psicodélico"],
  ["psychedelic|psychedelics", "psicodélico|psicodélica|psicodélicos|psicodélicas"],
  "Strongly changes perception, thoughts, feelings and the sense of self, such as LSD or psilocybin mushrooms.",
  "Muda muito a percepção, os pensamentos, os sentimentos e a noção de si, como o LSD ou os cogumelos com psilocibina."
);
term(
  "empathogen",
  ["Empathogen", "Empatógeno"],
  ["empathogen|empathogens", "empatógeno|empatógenos"],
  "Brings feelings of closeness, warmth and openness towards others. The best known is MDMA.",
  "Traz sensação de proximidade, carinho e abertura para os outros. O mais conhecido é o MDMA."
);
term(
  "entactogen",
  ["Entactogen", "Entactógeno"],
  ["entactogen|entactogens|entactogenic", "entactógeno|entactógenos|entactogênica"],
  "Means “touching within”: brings people into contact with their own feelings and closer to others, as MDMA does.",
  "Quer dizer “que toca por dentro”: aproxima a pessoa dos próprios sentimentos e dos outros, como faz o MDMA."
);
term(
  "dissociative",
  ["Dissociative", "Dissociativo"],
  ["dissociative|dissociatives", "dissociativo|dissociativa|dissociativos|dissociativas"],
  "Makes a person feel cut off from the body and the surroundings, and dulls pain. Ketamine is one example.",
  "Faz a pessoa se sentir desligada do corpo e do ambiente, e diminui a dor. A cetamina é um exemplo."
);
term(
  "dissociation",
  ["Dissociation", "Dissociação"],
  ["dissociation", "dissociação"],
  "Feeling cut off from one’s own body, thoughts or surroundings, as if watching from outside.",
  "Sentir-se desligado do próprio corpo, dos pensamentos ou do ambiente, como se visse tudo de fora."
);
term(
  "deliriant",
  ["Deliriant", "Delirante"],
  ["deliriant|deliriants", "delirante|delirantes|deliriantes"],
  "Causes deep confusion in which people see and hear things that are not there and take them for real.",
  "Causa uma confusão profunda em que a pessoa vê e ouve coisas que não existem e acredita que são reais."
);
term(
  "cannabinoid",
  ["Cannabinoid", "Canabinoide"],
  ["cannabinoid|cannabinoids", "canabinoide|canabinoides"],
  "A substance that acts like those in cannabis. Some come from the plant, such as THC; others are made in a laboratory and can be far stronger.",
  "Substância que age como as da cannabis. Algumas vêm da planta, como o THC; outras são feitas em laboratório e podem ser muito mais fortes."
);
term(
  "inhalant",
  ["Inhalant", "Inalante"],
  ["inhalant|inhalants", "inalante|inalantes"],
  "A gas or vapour that is breathed in for its effect, such as solvents or glue.",
  "Gás ou vapor respirado pelo efeito, como o de cola ou tíner."
);
term(
  "opioid",
  ["Opioid", "Opioide"],
  ["opioid|opioids", "opioide|opioides"],
  "A drug that acts like morphine: it relieves pain, brings calm and euphoria, and can stop the breathing. Heroin, fentanyl, codeine and tramadol are opioids.",
  "Droga que age como a morfina: alivia a dor, traz calma e bem-estar intenso, e pode parar a respiração. Heroína, fentanil, codeína e tramadol são opioides."
);
term(
  "nitazene",
  ["Nitazene", "Nitazeno"],
  ["nitazene|nitazenes", "nitazeno|nitazenos"],
  "A group of lab-made drugs that act like heroin, some of them stronger than fentanyl. They are often sold as something else.",
  "Grupo de drogas de laboratório que agem como a heroína, algumas mais fortes que o fentanil. Muitas vezes são vendidas como outra coisa."
);
term(
  "benzodiazepine",
  ["Benzodiazepine", "Benzodiazepínico"],
  ["benzodiazepine|benzodiazepines|benzos", "benzodiazepínico|benzodiazepínicos|benzos"],
  "A group of calming medicines against anxiety, sleeplessness and seizures, such as diazepam (Valium), alprazolam (Xanax) and clonazepam (Klonopin).",
  "Grupo de remédios calmantes contra ansiedade, falta de sono e ataques em que o corpo se sacode, como diazepam (Valium), alprazolam (Frontal) e clonazepam (Rivotril)."
);
term(
  "z_drug",
  ["Z-drug", "Droga Z"],
  ["Z-drug|Z-drugs", "droga Z|drogas Z"],
  "A sleeping pill of the group of zolpidem, zopiclone and zaleplon, named after their first letter.",
  "Remédio para dormir do grupo do zolpidem, da zopiclona e do zaleplon, assim chamado pela primeira letra."
);
term(
  "ssri",
  ["SSRI (selective serotonin reuptake inhibitor)", "ISRS (inibidor seletivo de recaptação de serotonina)"],
  ["SSRI|SSRIs", "ISRS"],
  "The most common kind of antidepressant, such as fluoxetine or sertraline. It keeps more of the messenger serotonin active.",
  "O tipo mais comum de antidepressivo, como fluoxetina ou sertralina. Mantém mais do mensageiro serotonina ativo."
);
term(
  "snri",
  ["SNRI (serotonin–noradrenaline reuptake inhibitor)", "IRSN (inibidor de recaptação de serotonina e noradrenalina)"],
  ["SNRI|SNRIs", "IRSN"],
  "A kind of antidepressant, such as venlafaxine or duloxetine. It keeps more of the messengers serotonin and noradrenaline active.",
  "Um tipo de antidepressivo, como venlafaxina ou duloxetina. Mantém mais dos mensageiros serotonina e noradrenalina ativos."
);
term(
  "maoi",
  ["MAOI (monoamine oxidase inhibitor)", "IMAO (inibidor da monoamina oxidase)"],
  [
    "MAOI|MAOIs|MAO inhibitor|MAO inhibitors|monoamine oxidase inhibitor",
    "IMAO|IMAOs|inibidor de MAO|inibidor da MAO|inibidor da monoamina oxidase"
  ],
  "Stops the body from breaking down serotonin and similar messengers. Found in some antidepressants and in ayahuasca. Many drugs, medicines and even some foods become dangerous with it.",
  "Impede o corpo de decompor a serotonina e mensageiros parecidos. Está em alguns antidepressivos e na ayahuasca. Com ele, muitas drogas, remédios e até alguns alimentos se tornam perigosos."
);
term(
  "antihistamine",
  ["Antihistamine", "Anti-histamínico"],
  ["antihistamine|antihistamines", "anti-histamínico|anti-histamínicos"],
  "A medicine against allergies. The older ones also make people sleepy and, in large amounts, confused.",
  "Remédio contra alergias. Os mais antigos também dão sono e, em grande quantidade, confusão."
);
term(
  "antipsychotic",
  ["Antipsychotic", "Antipsicótico"],
  ["antipsychotic|antipsychotics", "antipsicótico|antipsicóticos"],
  "A medicine mainly for people who have lost touch with what is real, for example by hearing voices.",
  "Remédio principalmente para quem perdeu o contato com a realidade, por exemplo por ouvir vozes."
);
term(
  "anxiolytic",
  ["Anxiolytic", "Ansiolítico"],
  ["anxiolytic|anxiolytics", "ansiolítico|ansiolíticos|ansiolítica"],
  "Reduces anxiety.",
  "Diminui a ansiedade."
);
term(
  "analgesic",
  ["Analgesic", "Analgésico"],
  ["analgesic|analgesics|analgesia", "analgésico|analgésicos|analgésica|analgésicas|analgesia"],
  "Relieves pain. Analgesia is the relief itself.",
  "Alivia a dor. Analgesia é o próprio alívio."
);
term(
  "anaesthetic",
  ["Anaesthetic", "Anestésico"],
  ["local anaesthetic|anaesthetic|anaesthetics|anaesthesia", "anestésico local|anestésico|anestésicos|anestesia"],
  "Takes away feeling or consciousness, as for surgery. A local anaesthetic only numbs the place it touches.",
  "Tira a sensibilidade ou a consciência, como em uma cirurgia. Um anestésico local só adormece o lugar que toca."
);
term(
  "sedation",
  ["Sedation", "Sedação"],
  ["sedation|sedative|sedatives|sedating", "sedação|sedativo|sedativa|sedativos|sedativas|sedante"],
  "Calm and sleepiness caused by a drug. When it goes too deep, the person cannot be woken and may stop breathing.",
  "Calma e sono causados por uma droga. Quando fica profunda demais, a pessoa não acorda e pode parar de respirar."
);
term(
  "hypnotic",
  ["Hypnotic", "Hipnótico"],
  ["sedative-hypnotic|hypnotic", "sedativo-hipnótico|hipnótico"],
  "Brings on sleep. Here the word does not mean hypnosis.",
  "Faz dormir. Aqui a palavra não quer dizer hipnose."
);
term(
  "decongestant",
  ["Decongestant", "Descongestionante"],
  ["decongestant|decongestants", "descongestionante|descongestionantes"],
  "A medicine for a blocked nose. Many of them raise blood pressure and heart rate.",
  "Remédio para nariz entupido. Muitos deles aumentam a pressão e os batimentos."
);
term(
  "paracetamol",
  ["Paracetamol (acetaminophen)", "Paracetamol"],
  ["paracetamol|acetaminophen", "paracetamol"],
  "A common painkiller, sold as Tylenol. Too much of it destroys the liver, and at first there may be no sign of it.",
  "Remédio comum para dor, vendido como Tylenol. Em excesso destrói o fígado, e no começo pode não haver nenhum sinal."
);
term(
  "naloxone",
  ["Naloxone", "Naloxona"],
  ["naloxone", "naloxona"],
  "The antidote to an overdose of heroin, fentanyl and similar drugs, as a nose spray or an injection. Its effect can end before theirs, and the breathing can stop again. It does not act on other drugs.",
  "O remédio que corta a overdose de heroína, fentanil e drogas parecidas, em spray nasal ou injeção. O efeito pode acabar antes do efeito delas, e a respiração pode parar de novo. Não age sobre outras drogas."
);
term(
  "levamisole",
  ["Levamisole", "Levamisol"],
  ["levamisole", "levamisol"],
  "A medicine against worms that is often mixed into cocaine. It can wipe out the blood cells that fight infections.",
  "Remédio contra vermes muitas vezes misturado à cocaína. Pode acabar com as células do sangue que combatem infecções."
);
term(
  "entheogen",
  ["Entheogen", "Enteógeno"],
  ["entheogen|entheogens", "enteógeno|enteógenos"],
  "A plant or substance that changes consciousness and is used in religious or spiritual ceremonies.",
  "Planta ou substância que altera a consciência e é usada em cerimônias religiosas ou espirituais."
);
term(
  "phenethylamine",
  ["Phenethylamine", "Fenetilamina"],
  ["phenethylamine|phenethylamines", "fenetilamina|fenetilaminas|fenetilamínico|fenetilamínicos"],
  "A family of substances with a similar chemical build. Mescaline, 2C-B, MDMA and amphetamine belong to it.",
  "Família de substâncias com estrutura química parecida. Mescalina, 2C-B, MDMA e anfetamina fazem parte dela."
);
term(
  "tryptamine",
  ["Tryptamine", "Triptamina"],
  ["tryptamine|tryptamines", "triptamina|triptaminas|triptamínico|triptamínicos"],
  "A family of substances with a similar chemical build. Psilocybin, DMT and the body’s own serotonin belong to it.",
  "Família de substâncias com estrutura química parecida. Psilocibina, DMT e a serotonina do próprio corpo fazem parte dela."
);
term(
  "ergoline",
  ["Ergoline", "Ergolina"],
  ["ergoline|ergolines", "ergolina|ergolinas|ergolínico|ergolínicos"],
  "The chemical family of LSD. Natural members are found in the ergot fungus and in some seeds.",
  "A família química do LSD. Existem versões naturais no fungo ergot, ou esporão-do-centeio, e em algumas sementes."
);
term(
  "xanthine",
  ["Xanthine", "Xantina"],
  ["xanthine|xanthines", "xantina|xantinas|xantínico"],
  "The chemical family of caffeine. Tea and cocoa contain other members of it.",
  "A família química da cafeína. O chá e o cacau contêm outras substâncias dela."
);
term(
  "indole",
  ["Indole", "Indol"],
  ["indole", "indólico|indol"],
  "The name of a chemical structure that ibogaine shares with serotonin and psilocybin, among others.",
  "Nome de uma estrutura química que a ibogaína tem em comum com a serotonina e a psilocibina, entre outras."
);
term(
  "alkaloid",
  ["Alkaloid", "Alcaloide"],
  ["alkaloid|alkaloids", "alcaloide|alcaloides"],
  "An active, usually bitter substance, made mostly by plants and fungi. Caffeine, nicotine, morphine and cocaine are examples.",
  "Substância ativa, em geral amarga, produzida principalmente por plantas e fungos. Cafeína, nicotina, morfina e cocaína são exemplos."
);
term(
  "tropane",
  ["Tropane alkaloids", "Alcaloides tropânicos"],
  [
    "tropane alkaloids|tropane alkaloid|scopolamine|atropine|hyoscyamine",
    "alcaloides tropânicos|alcaloide tropânico|escopolamina|atropina|hiosciamina"
  ],
  "A family of plant substances. Those in datura (scopolamine, atropine and hyoscyamine) are poisons that cause deep confusion, a racing heart and a dry mouth.",
  "Família de substâncias de plantas. As da datura (escopolamina, atropina e hiosciamina) são venenos que causam confusão profunda, coração disparado e boca seca."
);
term(
  "harmala",
  ["Harmala", "Harmala"],
  ["harmala alkaloids|harmala MAOIs|harmala MAOI|harmala", "alcaloides de harmala|IMAOs de harmala|IMAO de harmala|harmala"],
  "Plant substances found in the ayahuasca vine and in Syrian rue. They stop the gut and liver from breaking down DMT. Many drugs, medicines and some foods become dangerous with them.",
  "Substâncias da planta trepadeira da ayahuasca e da arruda-síria. Impedem o intestino e o fígado de decompor o DMT. Com elas, muitas drogas, remédios e alguns alimentos se tornam perigosos."
);
term(
  "analogue",
  ["Analogue", "Análogo"],
  ["analogue|analogues|analog|analogs", "análogo|análoga|análogos|análogas"],
  "A substance built almost like another one. Its strength and its dangers can be quite different.",
  "Substância com estrutura quase igual à de outra. A força e os perigos podem ser bem diferentes."
);
term(
  "analog_laws",
  ["Analogue laws", "Leis de análogos"],
  ["analog laws|analogue laws", "leis de análogos"],
  "Laws that also ban substances built almost like a banned one.",
  "Leis que também proíbem substâncias de estrutura quase igual à de uma proibida."
);
term(
  "semisynthetic",
  ["Semi-synthetic", "Semissintético"],
  ["semi-synthetic|semisynthetic", "semissintético|semissintética|semissintéticos|semissintéticas"],
  "Made in a laboratory out of a natural substance.",
  "Feito em laboratório a partir de uma substância natural."
);

/* ===== Forms and ways of taking ===== */
term(
  "freebase",
  ["Freebase", "Base livre (freebase)"],
  ["freebase", "base livre|freebase"],
  "The form of a drug that turns to vapour when heated and can be smoked. The usual powder is mostly destroyed by the heat.",
  "A forma da droga que vira vapor quando aquecida e pode ser fumada. O pó comum é em grande parte destruído pelo calor."
);
term(
  "adulterant",
  ["Adulterant", "Adulterante"],
  [
    "adulterant|adulterants|adulterated|adulteration|cutting agent",
    "adulterante|adulterantes|adulterado|adulterada|adulterados|adulteradas|adulteração"
  ],
  "Something mixed in without the buyer knowing, to stretch the drug or imitate its effect. It can be more dangerous than the drug itself.",
  "Algo misturado sem que o comprador saiba, para render mais ou imitar o efeito. Pode ser mais perigoso que a própria droga."
);
term(
  "slow_release",
  ["Extended-release (ER, XR)", "Liberação prolongada (ER, XR)"],
  ["extended-release|slow-release|ER|XR", "liberação prolongada|liberação lenta|ER|XR"],
  "A tablet or capsule that lets its drug out slowly over many hours. Crushed or chewed, it lets everything out at once, which can kill.",
  "Comprimido ou cápsula que solta a droga aos poucos, por muitas horas. Esmagado ou mastigado, solta tudo de uma vez, o que pode matar."
);
term(
  "immediate_release",
  ["Immediate-release (IR)", "Liberação imediata (IR)"],
  ["immediate-release|IR", "liberação imediata|IR"],
  "A tablet or capsule that lets out all of its drug right away, not spread over hours.",
  "Comprimido ou cápsula que solta toda a droga logo, sem distribuí-la por horas."
);
term(
  "decarboxylated",
  ["Decarboxylated", "Descarboxilado"],
  ["decarboxylated", "descarboxilado"],
  "Changed by drying or heating. In the fly agaric this turns part of the ibotenic acid, which can harm nerve cells, into muscimol.",
  "Modificado por secagem ou calor. No matador-de-moscas isso transforma parte de uma substância que faz mal às células nervosas em muscimol."
);
term(
  "cocaethylene",
  ["Cocaethylene", "Cocaetileno"],
  ["cocaethylene", "cocaetileno"],
  "What the liver makes when cocaine and alcohol are in the body together. It lasts longer than cocaine and is harder on the heart.",
  "O que o fígado produz quando há cocaína e álcool no corpo ao mesmo tempo. Dura mais que a cocaína e pesa mais no coração."
);
term(
  "insufflated",
  ["Insufflated", "Insuflado"],
  ["insufflated", "insuflado|insuflada|insuflados|insufladas"],
  "Taken through the nose, snorted or blown in.",
  "Usado pelo nariz, cheirado ou soprado para dentro."
);
term("intranasal", ["Intranasal", "Intranasal"], ["intranasal", "intranasal"], "Taken through the nose.", "Usado pelo nariz.");
term(
  "sublingual",
  ["Sublingual", "Sublingual"],
  ["sublingual", "sublingual"],
  "Held under the tongue until it is absorbed there.",
  "Mantido embaixo da língua até entrar no sangue por ali."
);
term(
  "quid",
  ["Quid", "Quid"],
  ["quid", "quid"],
  "A wad of leaves that is chewed and held in the cheek.",
  "Bolo de folhas que se mastiga e se mantém na bochecha."
);
term(
  "iv",
  ["IV (intravenous)", "IV (intravenoso)"],
  ["IV", "IV"],
  "Injected into a vein. The whole amount arrives at once, so an overdose can come within seconds.",
  "Injetado na veia. Tudo chega de uma vez, por isso uma overdose pode vir em segundos."
);
term("im", ["IM (intramuscular)", "IM (intramuscular)"], ["IM", "IM"], "Injected into a muscle.", "Injetado em um músculo.");
term(
  "subcutaneous",
  ["Subcutaneous", "Subcutâneo"],
  ["subcutaneous", "subcutânea|subcutâneo"],
  "Injected under the skin.",
  "Injetado embaixo da pele."
);
term(
  "transdermal",
  ["Transdermal", "Transdérmico"],
  ["transdermal", "transdérmico|transdérmica"],
  "Taken in through the skin, for example from a patch.",
  "Entra no corpo pela pele, por exemplo de um curativo com remédio."
);

/* ===== Use, tolerance and stopping ===== */
term(
  "tolerance",
  ["Tolerance", "Tolerância"],
  ["tolerance", "tolerância"],
  "The body gets used to a substance, so the same amount does less. After a break this is lost, and the old amount can be far too much.",
  "O corpo se acostuma com a substância, e a mesma quantidade faz menos efeito. Depois de uma pausa isso se perde, e a quantidade de antes pode ser demais."
);
term(
  "cross_tolerance",
  ["Cross-tolerance", "Tolerância cruzada"],
  ["cross-tolerance|cross-tolerant", "tolerância cruzada|tolerância e dependência cruzadas"],
  "Getting used to one substance also weakens the effect of related ones. This is often only partial and does not protect against an overdose.",
  "Acostumar-se com uma substância também enfraquece o efeito de outras parecidas. Muitas vezes é só em parte e não protege contra uma overdose."
);
term(
  "dependence",
  ["Dependence", "Dependência"],
  ["dependence|cross-dependence", "dependência"],
  "Body or mind has got used to a substance: without it the person feels ill or has a strong urge to use again. This also happens with prescribed medicines.",
  "O corpo ou a mente se acostumou com a substância: sem ela, a pessoa passa mal ou sente forte vontade de usar de novo. Acontece também com remédios receitados."
);
term(
  "addiction",
  ["Addiction", "Vício (adição)"],
  ["addiction|addictive", "vício|adição|viciante|viciantes"],
  "Losing control over the use: it goes on in spite of the harm, and stopping takes far more than willpower.",
  "Perder o controle sobre o uso: ele continua apesar dos danos, e parar exige muito mais que força de vontade."
);
term(
  "craving",
  ["Craving", "Fissura"],
  ["craving|cravings", "fissura|fissuras"],
  "A very strong urge to use again that is hard to resist.",
  "Vontade muito forte de usar de novo, difícil de resistir."
);
term(
  "withdrawal",
  ["Withdrawal", "Abstinência"],
  ["withdrawal", "abstinência"],
  "What happens when someone who uses regularly stops or takes less: often the opposite of the drug’s effect. After daily use of alcohol, benzodiazepines or GHB it can kill.",
  "O que acontece quando quem usa com frequência para ou diminui: muitas vezes, o contrário do efeito da droga. Depois de uso diário de álcool, benzodiazepínicos ou GHB, pode matar."
);
term(
  "discontinuation",
  ["Discontinuation", "Descontinuação"],
  ["discontinuation|antidepressant-discontinuation", "descontinuação"],
  "Stopping a medicine. The body needs time to adapt and can react with dizziness, restlessness or low mood.",
  "Parar de tomar um remédio. O corpo precisa de tempo para se adaptar e pode reagir com agitação, desânimo ou a sensação de que tudo gira."
);
term(
  "rebound",
  ["Rebound", "Rebote"],
  ["rebound", "rebote"],
  "What the drug was holding down comes back for a while, stronger than before.",
  "Aquilo que a droga segurava volta por um tempo, mais forte que antes."
);
term(
  "taper",
  ["Taper", "Desmame"],
  ["taper|tapering", "desmame"],
  "Lowering the dose in small steps with a doctor’s help, instead of stopping at once.",
  "Diminuir a dose aos poucos com ajuda médica, em vez de parar de uma vez."
);
term(
  "maintenance",
  ["Maintenance therapy", "Terapia de manutenção"],
  ["maintenance therapy", "terapia de manutenção"],
  "Treatment with a steady, supervised dose of a medicine that replaces the street drug, so that the person neither feels ill nor needs to buy.",
  "Tratamento com dose estável e acompanhada de um remédio que substitui a droga da rua, para que a pessoa não passe mal nem precise comprar."
);
term(
  "comedown",
  ["Comedown", "Descida"],
  ["comedown", "descida"],
  "The time when the effect fades and shortly after, often with tiredness, low mood and irritability.",
  "O período em que o efeito passa e logo depois, muitas vezes com cansaço, desânimo e irritação."
);
term(
  "redosing",
  ["Redosing", "Redosagem"],
  ["redosing|re-dosing|re-dose", "redosagem|redosar|redose"],
  "Taking more while the first amount is still working or just fading.",
  "Tomar mais enquanto a primeira quantidade ainda age ou começa a passar."
);
term(
  "binge",
  ["Binge", "Maratona de uso"],
  ["binge|binges", "maratona|maratonas"],
  "Using again and again for hours or days, almost without eating or sleeping.",
  "Usar repetidamente por horas ou dias, quase sem comer nem dormir."
);
term(
  "acute",
  ["Acute", "Agudo"],
  ["acute|acutely", "agudo|aguda|agudos|agudas|agudamente"],
  "Comes on quickly, during or soon after use. It can be severe or deadly, and it does not always pass. “Chronic”, the opposite, means long-lasting.",
  "Aparece rápido, durante o uso ou logo depois. Pode ser grave ou matar, e nem sempre passa. “Crônico”, o contrário, quer dizer duradouro."
);
term(
  "chronic",
  ["Chronic", "Crônico"],
  ["chronic|chronically", "crônico|crônica|crônicos|crônicas|cronicamente"],
  "Lasts for a long time or keeps coming back: months or years.",
  "Dura muito tempo ou sempre volta: meses ou anos."
);
term(
  "toxicity",
  ["Toxicity", "Toxicidade"],
  ["acute toxicity|toxicity", "toxicidade aguda|toxicidade"],
  "How poisonous a substance is to the body. Acute toxicity is the danger of being poisoned by a single use.",
  "Quão venenosa a substância é para o corpo. Toxicidade aguda é o perigo de envenenamento em um único uso."
);
term(
  "safety_margin",
  ["Safety margin", "Margem de segurança"],
  ["safety margin|safety margins", "margem de segurança|margem fisiológica de segurança"],
  "The gap between the amount that has the wanted effect and the amount that poisons. When it is narrow, a small mistake is enough for an overdose.",
  "A distância entre a quantidade que dá o efeito buscado e a que envenena. Quando é estreita, um pequeno erro basta para uma overdose."
);
term(
  "therapeutic_index",
  ["Therapeutic index", "Índice terapêutico"],
  ["therapeutic index", "índice terapêutico"],
  "The gap between the amount that works as a medicine and the amount that poisons. The narrower it is, the easier an overdose.",
  "A distância entre a quantidade que funciona como remédio e a que envenena. Quanto mais estreito, mais fácil uma overdose."
);
term(
  "body_load",
  ["Body load", "Carga corporal"],
  ["body load|bodily load", "carga corporal"],
  "Physical discomfort that comes with the effect, such as heaviness, tension, trembling or nausea.",
  "Desconforto físico que vem com o efeito, como peso, tensão, tremor ou enjoo."
);
term(
  "ego_dissolution",
  ["Ego dissolution", "Dissolução do ego"],
  ["ego dissolution|ego-dissolving", "dissolução do ego"],
  "The feeling that the border between oneself and the world disappears. It can be peaceful or terrifying.",
  "Sensação de que a fronteira entre si e o mundo desaparece. Pode ser tranquila ou aterrorizante."
);
term(
  "sub_perceptual",
  ["Sub-perceptual", "Subperceptual"],
  ["sub-perceptual", "subperceptual|sub-perceptual"],
  "So little that the person notices almost nothing.",
  "Tão pouco que a pessoa quase não percebe nada."
);
term(
  "plateau",
  ["Plateau", "Platô"],
  ["plateaus|high-plateau", "platôs|platô alto"],
  "One of the stages of the DXM effect, from light to completely cut off from the body.",
  "Uma das etapas do efeito do DXM, da mais leve até a pessoa ficar totalmente desligada do corpo."
);

/* ===== Breathing, heart and temperature ===== */
term(
  "respiratory_depression",
  ["Respiratory depression", "Depressão respiratória"],
  [
    "respiratory depression|respiratory depressant|respiratory depressants",
    "depressão respiratória|depressor respiratório|depressores respiratórios"
  ],
  "Breathing becomes slow and shallow and can stop. It is the main way in which heroin and similar drugs kill.",
  "A respiração fica lenta e fraca e pode parar. É a principal forma como a heroína e drogas parecidas matam."
);
term(
  "hypoxia",
  ["Hypoxia", "Hipóxia"],
  ["hypoxia|hypoxic", "hipóxia|hipóxica|hipóxico"],
  "Too little oxygen in the body. The brain can be damaged within minutes.",
  "Falta de oxigênio no corpo. O cérebro pode sofrer danos em poucos minutos."
);
term(
  "asphyxiation",
  ["Asphyxiation", "Asfixia"],
  ["asphyxiation", "asfixia"],
  "Suffocation: no air, or no oxygen, reaches the lungs.",
  "Sufocamento: o ar, ou o oxigênio, não chega aos pulmões."
);
term(
  "aspiration",
  ["Aspiration", "Aspiração"],
  ["aspiration", "aspiração"],
  "Vomit, saliva or food gets into the airway and lungs instead of being swallowed or coughed up.",
  "Vômito, saliva ou comida entra nos pulmões, em vez de ser engolido ou posto para fora pela tosse."
);
term(
  "gag_reflex",
  ["Gag reflex", "Reflexo de vômito"],
  ["gag reflex", "reflexo de vômito"],
  "The reflex that closes the throat and pushes out what does not belong there. Without it, a person can choke on vomit.",
  "O reflexo que fecha a garganta e expulsa o que não deve entrar. Sem ele, a pessoa pode se engasgar com o próprio vômito."
);
term(
  "sleep_apnoea",
  ["Sleep apnoea", "Apneia do sono"],
  ["sleep apnoea|sleep apnea|apnoea|apnea", "apneia do sono|apneia"],
  "An illness in which breathing keeps pausing during sleep. Loud snoring and tiredness by day are signs of it.",
  "Doença em que a respiração faz pausas repetidas durante o sono. Ronco alto e cansaço de dia são sinais dela."
);
term(
  "arrhythmia",
  ["Arrhythmia", "Arritmia"],
  ["arrhythmia|arrhythmias", "arritmia|arritmias"],
  "The heart beats unevenly, too fast or too slowly. Some kinds kill within minutes.",
  "O coração bate de forma irregular, rápido demais ou lento demais. Alguns tipos matam em minutos."
);
term(
  "qt",
  ["QT interval", "Intervalo QT"],
  ["QT-prolonging|QT prolongation|QT interval|QT", "prolongamento de QT|prolongamento do QT|intervalo QT|QT"],
  "A part of each heartbeat that can be measured on a heart tracing. When it gets too long, the heart can suddenly fall into a deadly rhythm.",
  "Um trecho de cada batimento que se mede no eletrocardiograma. Quando fica longo demais, o coração pode entrar de repente em um ritmo mortal."
);
term(
  "ecg",
  ["ECG (electrocardiogram)", "ECG (eletrocardiograma)"],
  ["ECG|ECGs", "ECG"],
  "A painless recording of the heartbeat, taken with small pads on the skin.",
  "Registro dos batimentos do coração, sem dor, feito com pequenas etiquetas coladas na pele."
);
term(
  "mi",
  ["MI (heart attack)", "Infarto"],
  ["MI", "infarto do miocárdio|infarto agudo do miocárdio"],
  "Myocardial infarction, a heart attack: a vessel of the heart is blocked and part of the heart muscle dies.",
  "Ataque do coração: um vaso do coração entope e uma parte do músculo cardíaco morre."
);
term(
  "tachycardia",
  ["Tachycardia", "Taquicardia"],
  ["tachycardia", "taquicardia"],
  "The heart beats too fast.",
  "O coração bate rápido demais."
);
term(
  "palpitations",
  ["Palpitations", "Palpitações"],
  ["palpitations", "palpitações|palpitação"],
  "Feeling the heart race, pound or skip a beat.",
  "Sentir o coração disparar, bater forte ou falhar."
);
term(
  "cardiovascular",
  ["Cardiovascular", "Cardiovascular"],
  ["cardiovascular", "cardiovascular|cardiovasculares"],
  "About the heart and the blood vessels.",
  "Que diz respeito ao coração e às veias e artérias."
);
term(
  "cardiotoxic",
  ["Cardiotoxic", "Cardiotóxico"],
  ["cardiotoxic", "cardiotóxico|cardiotóxica"],
  "Damages the heart.",
  "Faz mal ao coração."
);
term(
  "cardiomyopathy",
  ["Cardiomyopathy", "Cardiomiopatia"],
  ["cardiomyopathy", "cardiomiopatia"],
  "The heart muscle is damaged and no longer pumps well. Signs are breathlessness, swollen legs and tiredness.",
  "O músculo do coração está doente e já não bombeia bem. Os sinais são falta de ar, pernas inchadas e cansaço."
);
term(
  "vasoconstriction",
  ["Vasoconstriction", "Vasoconstrição"],
  ["vasoconstriction|vasoconstrictor", "vasoconstrição|vasoconstritor"],
  "The blood vessels get narrower. Blood pressure rises, and hands and feet turn cold.",
  "As veias e artérias ficam mais finas. A pressão sobe, e as mãos e os pés esfriam."
);
term("hypertension", ["Hypertension", "Hipertensão"], ["hypertension", "hipertensão"], "High blood pressure.", "Pressão alta.");
term(
  "pulmonary_hypertension",
  ["Pulmonary hypertension", "Hipertensão pulmonar"],
  ["pulmonary hypertension", "hipertensão pulmonar"],
  "High pressure in the blood vessels of the lungs. It wears out the heart and causes breathlessness.",
  "Pressão alta do sangue dentro dos pulmões. Desgasta o coração e causa falta de ar."
);
term(
  "hypertensive_crisis",
  ["Hypertensive crisis", "Crise hipertensiva"],
  ["hypertensive crisis", "crise hipertensiva|crise de pressão"],
  "Blood pressure suddenly gets so high that it can injure the brain and heart. Signs are a violent headache, chest pain or blurred vision. It is an emergency.",
  "A pressão sobe de repente a ponto de poder machucar o cérebro e o coração. Os sinais são dor de cabeça violenta, dor no peito ou visão borrada. É uma emergência."
);
term(
  "atherosclerosis",
  ["Atherosclerosis", "Aterosclerose"],
  ["atherosclerosis", "aterosclerose"],
  "Deposits of fat and calcium narrow the arteries. This leads to heart attacks and strokes.",
  "Depósitos de gordura e cálcio estreitam as artérias. Isso pode parar o sangue que vai para o coração ou para o cérebro."
);
term(
  "endocarditis",
  ["Endocarditis", "Endocardite"],
  ["infective endocarditis|endocarditis", "endocardite infecciosa|endocardite"],
  "An infection of the inside of the heart, by germs that reached the blood, for example with a needle.",
  "Infecção da parte interna do coração, por germes que chegaram ao sangue, por exemplo com uma agulha."
);
term(
  "hyperthermia",
  ["Hyperthermia", "Hipertermia"],
  ["hyperthermia", "hipertermia"],
  "The body gets dangerously hot because it can no longer cool itself. It is an emergency.",
  "O corpo esquenta perigosamente porque já não consegue se resfriar. É uma emergência."
);
term(
  "hyponatremia",
  ["Hyponatraemia", "Hiponatremia"],
  ["hyponatraemia|hyponatremia", "hiponatremia"],
  "Too little salt in the blood, for example after drinking far too much water. The brain can swell. It is an emergency.",
  "Sal de menos no sangue, por exemplo depois de beber água demais. O cérebro pode inchar. É uma emergência."
);
term(
  "serotonin_syndrome",
  ["Serotonin syndrome", "Síndrome serotoninérgica"],
  ["serotonin syndrome|serotonin-syndrome", "síndrome serotoninérgica"],
  "A dangerous overload of the messenger serotonin, mostly from mixing: agitation, sweating, trembling, twitching or stiff muscles, fever. It is an emergency.",
  "Excesso perigoso do mensageiro serotonina, quase sempre por mistura: agitação, suor, tremor, músculos duros ou que se apertam sozinhos, febre. É uma emergência."
);

/* ===== Brain and nerves ===== */
term(
  "seizure_threshold",
  ["Seizure threshold", "Limiar convulsivo"],
  ["seizure threshold", "limiar convulsivo"],
  "How much it takes to set off a seizure. When it is lowered, a seizure comes more easily, even in people who never had one.",
  "O quanto é preciso para começar um ataque em que o corpo se sacode sem controle. Quando ele baixa, o ataque vem mais fácil, mesmo em quem nunca teve."
);
term(
  "delirium",
  ["Delirium", "Delirium (delírio agudo)"],
  ["delirium", "delirium|delírio"],
  "Severe confusion that starts suddenly: the person does not know where they are, sees things that are not there and cannot be reasoned with. It needs medical help.",
  "Confusão grave que começa de repente: a pessoa não sabe onde está, vê coisas que não existem e não adianta argumentar. Precisa de atendimento médico."
);
term(
  "delusion",
  ["Delusions", "Delírios (ideias falsas)"],
  ["delusions|delusion", "delírios"],
  "Firm beliefs that are not true and that no argument can shake, such as being followed.",
  "Crenças firmes que não são verdade e que nenhum argumento muda, como a de estar sendo seguido."
);
term(
  "psychosis",
  ["Psychosis", "Psicose"],
  ["psychosis|psychotic", "psicose|psicótico|psicótica|psicóticos|psicóticas"],
  "Losing touch with what is real: hearing voices, seeing things or believing something false without doubt.",
  "Perder o contato com a realidade: ouvir vozes, ver coisas ou acreditar sem dúvida em algo falso."
);
term(
  "hppd",
  ["HPPD (hallucinogen persisting perception disorder)", "HPPD (transtorno perceptivo persistente por alucinógenos)"],
  ["HPPD", "HPPD"],
  "Changes in vision that stay for weeks, months or longer after the drug is gone, such as flickering dots, trails behind moving things or halos.",
  "Alterações da visão que continuam por semanas, meses ou mais depois que a droga saiu do corpo, como pontinhos tremendo, rastros atrás do que se move ou halos."
);
term(
  "visual_snow",
  ["Visual snow", "Chuvisco visual"],
  ["visual snow", "chuvisco visual"],
  "Countless tiny flickering dots over everything one sees, like an old television without a signal.",
  "Inúmeros pontinhos tremendo sobre tudo o que se vê, como uma televisão antiga sem sinal."
);
term(
  "afterimages",
  ["After-images", "Pós-imagens"],
  ["after-images|afterimages", "pós-imagens"],
  "The picture of a thing stays in view for a while after looking away.",
  "A imagem de uma coisa continua à vista por um tempo depois que se olha para outro lado."
);
term(
  "amnesia",
  ["Amnesia", "Amnésia"],
  ["amnesia", "amnésia"],
  "A gap in the memory: things that happened cannot be recalled.",
  "Falha na memória: não dá para lembrar de coisas que aconteceram."
);
term(
  "anterograde",
  ["Anterograde amnesia", "Amnésia anterógrada"],
  ["anterograde amnesia", "amnésia anterógrada"],
  "While the drug works, no new memories are kept. The person can talk and act, and later know nothing about it.",
  "Enquanto a droga age, nenhuma lembrança nova é guardada. A pessoa pode falar e agir, e depois não saber de nada."
);
term(
  "cognitive",
  ["Cognitive", "Cognitivo"],
  ["cognitive|cognition", "cognitivo|cognitiva|cognitivos|cognitivas|cognição"],
  "About thinking: memory, attention, understanding and judgement.",
  "Que diz respeito ao pensamento: memória, atenção, compreensão e julgamento."
);
term(
  "stupor",
  ["Stupor", "Estupor"],
  ["stupor", "estupor"],
  "A deep daze: the person barely moves and hardly reacts.",
  "A pessoa quase não se move nem reage, como em um sono muito pesado."
);
term(
  "neurotoxic",
  ["Neurotoxic", "Neurotóxico"],
  ["neurotoxic|neurotoxicity", "neurotóxico|neurotóxica|neurotóxicos|neurotoxicidade"],
  "Damages nerve cells.",
  "Faz mal às células nervosas."
);
term(
  "neuropathy",
  ["Neuropathy", "Neuropatia"],
  ["neuropathy", "neuropatia"],
  "Damaged nerves: numbness, tingling, pain or weakness, mostly in the feet and hands.",
  "Nervos danificados: falta de sensibilidade, formigamento, dor ou fraqueza, principalmente nos pés e nas mãos."
);
term(
  "neuropathic_pain",
  ["Nerve pain", "Dor neuropática"],
  ["nerve pain", "dor neuropática"],
  "Pain that comes from the nerves themselves, often burning, stabbing or like an electric shock.",
  "Dor que vem dos próprios nervos, muitas vezes em queimação, pontada ou choque."
);
term(
  "ataxia",
  ["Ataxia", "Ataxia"],
  ["ataxia", "ataxia"],
  "Loss of control over movements: unsteady walking, clumsy hands, slurred speech.",
  "Perda do controle dos movimentos: andar sem firmeza, mãos sem jeito, fala arrastada."
);
term(
  "cerebellum",
  ["Cerebellum", "Cerebelo"],
  ["cerebellum|cerebellar", "cerebelo"],
  "The part at the back of the brain that controls balance and movement.",
  "A parte de trás do cérebro que controla o equilíbrio e os movimentos."
);
term(
  "purkinje",
  ["Purkinje cells", "Células de Purkinje"],
  ["Purkinje cell|Purkinje cells", "células de Purkinje"],
  "Large nerve cells that help to steer balance and movement.",
  "Células nervosas grandes que ajudam a controlar o equilíbrio e os movimentos."
);
term(
  "myelin",
  ["Myelin", "Mielina"],
  ["myelin", "mielina"],
  "The insulating layer around nerves. Without it their signals slow down or get lost.",
  "A camada isolante em volta dos nervos. Sem ela, os sinais ficam lentos ou se perdem."
);
term(
  "leukoencephalopathy",
  ["Leukoencephalopathy", "Leucoencefalopatia"],
  ["toxic leukoencephalopathy|leukoencephalopathy|white-matter", "leucoencefalopatia tóxica|leucoencefalopatia|substância branca"],
  "Damage to the white matter, the wiring that connects the parts of the brain. Thinking, walking and speech suffer.",
  "Dano à substância branca, a fiação que liga as partes do cérebro. O pensamento, o andar e a fala sofrem."
);
term(
  "bruxism",
  ["Bruxism", "Bruxismo"],
  ["bruxism", "bruxismo"],
  "Clenching or grinding the teeth without meaning to.",
  "Apertar ou esfregar os dentes uns nos outros sem querer."
);
term(
  "hyperalgesia",
  ["Hyperalgesia", "Hiperalgesia"],
  ["hyperalgesia", "hiperalgesia"],
  "Being more sensitive to pain than before, so that things hurt more. Long use of strong painkillers can cause it.",
  "Ficar mais sensível à dor que antes, de modo que tudo dói mais. O uso por muito tempo de remédios fortes para dor pode causar isso."
);
term(
  "ptsd",
  ["PTSD (post-traumatic stress disorder)", "TEPT (transtorno de estresse pós-traumático)"],
  ["PTSD", "TEPT"],
  "An illness after a terrible experience: memories and fear of it keep coming back, by day or in dreams.",
  "Doença que surge depois de uma experiência terrível: as lembranças e o medo sempre voltam, de dia ou em sonhos."
);
term(
  "adhd",
  ["ADHD (attention deficit hyperactivity disorder)", "TDAH (transtorno do déficit de atenção com hiperatividade)"],
  ["ADHD", "TDAH"],
  "A condition that begins in childhood: hard to concentrate, to sit still or to think before acting.",
  "Condição que começa na infância: dificuldade de se concentrar, de ficar quieto ou de pensar antes de agir."
);
term(
  "narcolepsy",
  ["Narcolepsy", "Narcolepsia"],
  ["narcolepsy", "narcolepsia"],
  "An illness with sudden attacks of sleep during the day.",
  "Doença com ataques repentinos de sono durante o dia."
);

/* ===== Other organs ===== */
term(
  "rhabdomyolysis",
  ["Rhabdomyolysis", "Rabdomiólise"],
  ["rhabdomyolysis", "rabdomiólise"],
  "Muscles break down and what is left of them harms the kidneys. Signs are strong muscle pain, weakness and dark urine. It is an emergency.",
  "Os músculos se desfazem e o que sobra deles prejudica os rins. Os sinais são dor muscular forte, fraqueza e urina escura. É uma emergência."
);
term("hepatic", ["Hepatic", "Hepático"], ["hepatic", "hepático|hepática|hepáticos|hepáticas"], "Of the liver.", "Do fígado.");
term("renal", ["Renal", "Renal"], ["renal", "renal|renais"], "Of the kidneys.", "Dos rins.");
term(
  "hepatitis",
  ["Hepatitis", "Hepatite"],
  ["hepatitis", "hepatite"],
  "An inflammation of the liver, often caused by a virus that passes from one person’s blood to another’s on shared needles or straws.",
  "Inflamação do fígado, muitas vezes por um vírus que passa do sangue de uma pessoa para o de outra em agulhas ou canudos compartilhados."
);
term(
  "fibrosis",
  ["Fibrosis", "Fibrose"],
  ["liver fibrosis|fibrosis", "fibrose hepática|fibrose"],
  "Scars replace healthy tissue, here in the liver.",
  "Cicatrizes tomam o lugar do tecido saudável, aqui no fígado."
);
term(
  "cirrhosis",
  ["Cirrhosis", "Cirrose"],
  ["cirrhosis", "cirrose"],
  "The liver is so full of scars that it can no longer do its work.",
  "O fígado tem tantas cicatrizes que já não consegue fazer seu trabalho."
);
term(
  "cholestatic",
  ["Cholestatic", "Colestático"],
  ["cholestatic", "colestática|colestático"],
  "Bile, the fluid of the liver that helps to digest fat, can no longer drain and builds up in the blood.",
  "A bile, o líquido do fígado que ajuda a digerir gordura, já não escoa e se acumula no sangue."
);
term(
  "biliary",
  ["Bile ducts", "Vias biliares"],
  ["biliary duct|biliary ducts|biliary", "vias biliares"],
  "The tubes that carry bile from the liver to the gut.",
  "Os canais que levam a bile do fígado ao intestino."
);
term(
  "jaundice",
  ["Jaundice", "Icterícia"],
  ["jaundice", "icterícia"],
  "The skin and the whites of the eyes turn yellow, a sign of trouble in the liver.",
  "A pele e o branco dos olhos ficam amarelados, sinal de problema no fígado."
);
term(
  "pancreatitis",
  ["Pancreatitis", "Pancreatite"],
  ["pancreatitis", "pancreatite"],
  "An inflammation of the pancreas, the gland behind the stomach. It causes severe pain in the upper belly and can be fatal.",
  "Inflamação da glândula que fica atrás do estômago. Causa dor forte na parte de cima da barriga e pode matar."
);
term("nephropathy", ["Nephropathy", "Nefropatia"], ["nephropathy", "nefropatia"], "Disease of the kidneys.", "Doença dos rins.");
term(
  "dialysis",
  ["Dialysis", "Diálise"],
  ["dialysis", "diálise"],
  "A machine cleans the blood because the kidneys cannot.",
  "Uma máquina limpa o sangue porque os rins não conseguem."
);
term(
  "cystitis",
  ["Cystitis", "Cistite"],
  ["ulcerative cystitis|cystitis", "cistite ulcerativa|cistite"],
  "An inflammation of the bladder. “Ulcerative” means that open sores form in it.",
  "Inflamação da bexiga. “Ulcerativa” quer dizer que se formam feridas abertas nela."
);
term(
  "urinary_retention",
  ["Urinary retention", "Retenção urinária"],
  ["urinary retention", "retenção urinária"],
  "The bladder is full, but the urine will not come out. It hurts and needs medical help.",
  "A bexiga está cheia, mas a urina não sai. Dói e precisa de atendimento médico."
);
term(
  "constipation",
  ["Constipation", "Constipação (intestino preso)"],
  ["constipation", "constipação"],
  "Hard stools that come rarely and with effort.",
  "Fezes duras, que saem raramente e com esforço."
);
term(
  "gastrointestinal",
  ["Gastrointestinal", "Gastrointestinal"],
  ["gastrointestinal", "gastrointestinal|gastrointestinais"],
  "Of the stomach and the gut.",
  "Do estômago e do intestino."
);
term(
  "purgative",
  ["Purgative", "Purgativo"],
  ["purgative", "purgativa|purgativas|purgativo"],
  "Causes vomiting or diarrhoea.",
  "Causa vômito ou diarreia."
);
term(
  "emphysema",
  ["Emphysema", "Enfisema"],
  ["emphysema", "enfisema"],
  "The tiny air sacs of the lungs are destroyed and do not grow back. Breathing gets harder and harder.",
  "Os pequenos sacos de ar dos pulmões são destruídos e não voltam a crescer. Respirar fica cada vez mais difícil."
);
term(
  "copd",
  ["COPD (chronic obstructive pulmonary disease)", "DPOC (doença pulmonar obstrutiva crônica)"],
  ["COPD", "DPOC"],
  "A lasting lung disease, mostly from smoking: narrowed airways, cough and shortness of breath that does not go away.",
  "Doença permanente dos pulmões, quase sempre por fumar: o caminho do ar fica estreito, tosse e falta de ar que não passa."
);
term(
  "pneumonitis",
  ["Eosinophilic pneumonitis", "Pneumonite eosinofílica"],
  ["eosinophilic pneumonitis|pneumonitis", "pneumonite eosinofílica|pneumonite"],
  "An inflammation of the lungs in which certain defence cells of the body gather there. It causes fever, cough and shortness of breath.",
  "Inflamação dos pulmões em que certas células de defesa do corpo se acumulam ali. Causa febre, tosse e falta de ar."
);
term(
  "septum",
  ["Nasal septum", "Septo nasal"],
  ["nasal septum|septum", "septo nasal|septo"],
  "The wall between the two nostrils.",
  "A parede entre as duas narinas."
);
term(
  "mucosa",
  ["Mucosa", "Mucosa"],
  ["mucosal|mucosa", "mucosa|mucosas"],
  "The moist lining inside the nose, mouth and other parts of the body.",
  "A pele fina e úmida de dentro do nariz, da boca e de outras partes do corpo."
);
term(
  "necrosis",
  ["Necrosis", "Necrose"],
  ["skin necrosis|necrosis", "necrose de pele|necrose"],
  "A part of the body dies. The skin often turns black there.",
  "Uma parte do corpo morre. A pele ali costuma ficar preta."
);
term(
  "abscess",
  ["Abscess", "Abscesso"],
  ["abscess|abscesses", "abscesso|abscessos"],
  "A pocket of pus under the skin or deeper, from an infection. It is hot, swollen and painful.",
  "Bolsa de pus embaixo da pele ou mais fundo, por infecção. Fica quente, inchada e dolorida."
);
term(
  "white_cells",
  ["White blood cells", "Glóbulos brancos (leucócitos)"],
  ["white blood cells|white-cell counts|white-cell", "glóbulos brancos|leucócitos"],
  "The blood cells that fight infections. With too few of them, a small infection can become deadly.",
  "As células do sangue que combatem infecções. Quando são poucas, uma infecção pequena pode se tornar mortal."
);
term(
  "endocrine",
  ["Endocrine", "Endócrino"],
  ["endocrine", "endócrina|endócrino"],
  "About the hormones.",
  "Que diz respeito aos hormônios."
);
term(
  "b12",
  ["Vitamin B12", "Vitamina B12"],
  ["vitamin B12|B12", "vitamina B12|B12"],
  "A vitamin that the nerves and the blood need. Nitrous oxide makes it useless, even when there is enough in the food.",
  "Vitamina de que os nervos e o sangue precisam. O gás do riso a estraga, mesmo quando há bastante na comida."
);
term(
  "thiamine",
  ["Thiamine", "Tiamina"],
  ["thiamine", "tiamina"],
  "Vitamin B1. The brain cannot work without it, and heavy drinkers often have too little.",
  "Vitamina B1. O cérebro não funciona sem ela, e quem bebe muito costuma ter pouca."
);

/* ===== Tests and evidence ===== */
term(
  "reagent",
  ["Reagent", "Reagente"],
  ["reagent|reagents", "reagente|reagentes"],
  "A liquid that changes colour when it touches certain drugs. It hints at what may be there, never at how much or how pure.",
  "Líquido que muda de cor ao tocar certas drogas. Dá uma pista do que pode haver ali, nunca de quanto nem de quão puro."
);
term(
  "presumptive",
  ["Presumptive", "Presuntivo"],
  ["presumptive", "presuntivo|presuntivos"],
  "Gives a hint, not proof.",
  "Dá uma pista, não uma prova."
);
term(
  "confirmatory",
  ["Confirmatory", "Confirmatório"],
  ["confirmatory", "confirmatório|confirmatórios"],
  "Proves which substance it is, as a laboratory can.",
  "Prova qual é a substância, como um laboratório consegue."
);
term(
  "gcms",
  ["GC-MS", "GC-MS"],
  ["GC-MS", "GC-MS"],
  "A laboratory test that separates a sample into its parts and identifies each one.",
  "Exame de laboratório que separa a amostra em suas partes e identifica cada uma."
);
term(
  "test_strips",
  ["Test strips", "Tiras de teste"],
  [
    "fentanyl strips|nitazene strips|test strip|test strips",
    "tiras de fentanil|tira de fentanil|tiras de nitazeno|tira de teste|tiras de teste"
  ],
  "Paper strips that are dipped into a little of the drug dissolved in water. They show one kind of drug only and can miss it.",
  "Tiras de papel mergulhadas em um pouco da droga dissolvida em água. Mostram só um tipo de droga e podem deixar de detectá-la."
);
term(
  "in_vitro",
  ["In vitro", "In vitro"],
  ["in vitro", "in vitro"],
  "Measured on cells in a laboratory, not in living people. In the body it may turn out differently.",
  "Medido em células de laboratório, não em pessoas. No corpo pode ser diferente."
);
term(
  "ki",
  ["Ki", "Ki"],
  ["Ki", "Ki"],
  "A laboratory measure of how tightly a substance holds on to its docking point: the lower the number, the tighter. It says nothing about a safe amount.",
  "Medida de laboratório de quão firme a substância se prende ao seu ponto de encaixe: quanto menor o número, mais firme. Não diz nada sobre uma quantidade segura."
);
term(
  "efficacy",
  ["Efficacy", "Eficácia"],
  ["efficacy", "eficácia"],
  "How strongly a substance can switch on its docking point, compared with a reference that counts as 100%.",
  "Com que força a substância consegue ativar seu ponto de encaixe, em comparação com uma referência que vale 100%."
);
term(
  "controlled_trial",
  ["Controlled trial", "Ensaio controlado"],
  [
    "placebo-controlled trial|placebo-controlled|controlled trials|controlled trial|controlled study",
    "ensaio controlado por placebo|ensaios controlados|ensaio controlado|estudo controlado"
  ],
  "A study that compares people who take the substance with people who take something else, often a look-alike without effect.",
  "Estudo que compara pessoas que tomam a substância com pessoas que tomam outra coisa, muitas vezes algo igual por fora e sem efeito."
);
term(
  "clinical_trials",
  ["Clinical trials", "Ensaios clínicos"],
  ["clinical trials|clinical trial", "ensaios clínicos|ensaio clínico"],
  "Studies that test a treatment on volunteers under medical supervision.",
  "Estudos que testam um tratamento em voluntários, com acompanhamento médico."
);
term(
  "case_reports",
  ["Case reports", "Relatos de caso"],
  ["case reports|case report|case series", "relatos de caso|relato de caso|séries de casos|série de casos"],
  "Published accounts of single patients. They show that something can happen, not how often.",
  "Descrições publicadas de pacientes individuais. Mostram que algo pode acontecer, não com que frequência."
);
term(
  "cohort",
  ["Cohort study", "Estudo de coorte"],
  ["cohort studies|cohort study", "estudos de coorte|estudo de coorte"],
  "A study that follows a group of people for years. It can show that two things go together, not that one causes the other.",
  "Estudo que acompanha um grupo de pessoas por anos. Pode mostrar que duas coisas andam juntas, não que uma causa a outra."
);
term(
  "bioassay",
  ["Bioassay", "Bioensaio"],
  ["bioassay|bioassays", "bioensaio|bioensaios"],
  "Trying a substance on living beings to see what it does. Here: the chemist and a few volunteers took it themselves.",
  "Testar uma substância em seres vivos para ver o que ela faz. Aqui: o próprio químico e alguns voluntários a tomaram."
);
term(
  "anecdotal",
  ["Anecdotal", "Anedótico"],
  ["anecdotal", "anedótico|anedótica|anedóticos|anedóticas"],
  "Based on what single people tell, not on studies.",
  "Baseado no que algumas pessoas contam, não em estudos."
);

/* ===== Law ===== */
term(
  "schedule",
  ["Schedules I to V", "Listas I a V"],
  ["Schedule II–V|Schedule III|Schedule II|Schedule IV|Schedule V|Schedule I", "Lista II–V|Lista III|Lista II|Lista IV|Lista V|Lista I"],
  "Drug lists of United States law, from I (no accepted medical use) to V (the least strict). United Nations treaties have lists of their own. The number is about the law, not about how dangerous something is.",
  "Listas de drogas da lei dos Estados Unidos, de I (sem uso médico aceito) a V (a de regras mais leves). Os tratados das Nações Unidas têm listas próprias. O número diz respeito à lei, não ao perigo da substância."
);
term(
  "class_uk",
  ["Class A, B and C", "Classes A, B e C"],
  ["Class A|Class B|Class C", "Classe A|Classe B|Classe C"],
  "Drug classes of British law, from A, with the highest penalties, to C.",
  "Classes de drogas da lei britânica, de A, com as penas mais altas, a C."
);
term(
  "portaria",
  ["Portaria 344/98", "Portaria 344/98"],
  ["Portaria 344/98|List F1|List F2|list F1|list F2", "Portaria 344/98|Lista F1|Lista F2|lista F1|lista F2"],
  "The Brazilian rule that lists the controlled substances. What stands on its F lists is banned.",
  "A norma brasileira que lista as substâncias controladas. O que está nas listas F é proibido."
);
term(
  "otc",
  ["OTC (over the counter)", "Venda livre"],
  ["OTC|over-the-counter", "venda livre"],
  "Sold without a prescription. It does not mean harmless.",
  "Vendido sem receita. Não quer dizer que não faz mal."
);

/* ===== Portuguese: words that are not technical but that many readers do not know, and technical ones that the English text says with a
   common word. Collected on 2027-01-01 by reading every Portuguese text as a reader without much schooling would. Same rules as above. ===== */
termPt("Abrangente", "abrangente|abrangentes", "Que pega muitas coisas ao mesmo tempo.");
termPt("Abrupta", "de forma abrupta|abruptamente|abrupta|abrupto", "De uma vez só, sem ir diminuindo aos poucos.");
termPt(
  "Abalado",
  "abalo|abalado|abalada|abalados|abaladas",
  "Abalado é quem ficou muito mexido por dentro depois de um susto ou de algo forte. Abalo é esse estado."
);
termPt("Absorção", "absorção|absorver|absorve|absorvido|absorvida", "Entrada de uma substância no corpo até chegar ao sangue.");
termPt("Abstrato", "abstratas|abstrata|abstratos|abstrato", "Que não mostra uma coisa reconhecível, só formas ou sensações.");
termPt("Acentuado", "acentuada|acentuado|acentuadas|acentuados", "Forte, fácil de notar.");
termPt("Acolhimento", "acolhimento", "Receber a pessoa com calma e carinho, sem julgar, para ela se sentir segura.");
termPt("Acúmulo", "acúmulo", "O que vai se juntando aos poucos.");
termPt("Adesivo", "adesivo|adesivos", "Aqui: um curativo colado na pele que solta o remédio aos poucos.");
termPt("Afrouxamento", "afrouxamento|afrouxar", "Ficar mais solto, menos preso.");
termPt("Agravado", "agravada|agravado|agravam|agrava", "Que ficou pior ou mais perigoso.");
termPt("Alcatrão", "alcatrão", "Massa preta e grudenta, parecida com asfalto derretido. Aqui: um tipo de heroína com essa aparência.");
termPt("Alternadamente", "alternadamente", "Uma coisa de cada vez, trocando de uma para a outra.");
termPt("Alucinógeno", "alucinógeno|alucinógenos|alucinógena", "Que faz ver, ouvir ou sentir coisas que não existem ou que estão mudadas.");
termPt("Amida do ácido d-lisérgico", "amida do ácido d-lisérgico", "Nome químico da ergina, também chamada de LSA. É parente do LSD.");
termPt(
  "Amplificado",
  "amplificados|amplificadas|amplificado|amplificada|amplificação|amplificar|amplifica",
  "Deixado mais forte. Amplificar é aumentar a força de alguma coisa."
);
termPt("Ampola", "ampola|ampolas", "Frasquinho de vidro fechado com líquido dentro, em geral para injeção.");
termPt("Analogia", "por analogia", "Comparação com algo parecido. Aqui, ela é usada porque faltam estudos sobre o próprio caso.");
termPt("Ancestrais", "ancestrais|ancestral|antepassados", "Parentes de muito tempo atrás: bisavós e os que vieram antes deles.");
termPt("Apreensão", "apreensões|apreensão", "Quando a polícia recolhe drogas ou outros produtos proibidos.");
termPt("Apreendido", "apreendidas|apreendidos|apreendida|apreendido", "Recolhido pela polícia.");
termPt("Ardência", "ardência|ardor", "Sensação de queimação.");
termPt("Aromatizante", "aromatizante|aromatizantes", "Produto que dá cheiro ou sabor a alguma coisa.");
termPt("Arroxeado", "arroxeado|arroxeada|vermelho-arroxeado|cinza-arroxeado|marrom-arroxeado", "Puxando para o roxo.");
termPt("Arvoreta", "arvoreta", "Árvore pequena.");
termPt("Asfixiar", "asfixiar", "Ficar sem ar até o corpo não receber mais oxigênio.");
termPt("Assentado", "assentado|assentada", "Aqui: de volta ao normal, com a cabeça no lugar.");
termPt("Assimilar", "assimilá-la|assimilar", "Entender e aceitar aos poucos o que aconteceu.");
termPt("Assombro", "assombro", "Espanto muito grande, misturado com admiração ou medo.");
termPt("Atenuar", "atenuam|atenua|atenuar|atenuado", "Deixar mais fraco.");
termPt("Atípico", "atípico|atípica|atípicos|atípicas", "Que não funciona do mesmo jeito que os outros do seu grupo.");
termPt("Auge", "auge", "O ponto mais alto ou mais forte. Estar no auge é se sentir no melhor momento.");
termPt("Avassalador", "avassalador|avassaladora|avassaladores|avassaladoras", "Forte demais, que toma conta da pessoa inteira.");
termPt("Aos trancos", "aos trancos", "Aos pulos, parando e voltando, em vez de seguir sempre igual.");
termPt("Baixo ventre", "baixo ventre", "A parte de baixo da barriga, abaixo do umbigo.");
termPt("Barato", "um barato|o barato|nenhum barato", "Gíria para a sensação gostosa que uma droga dá. Também se diz onda ou brisa.");
termPt("Basal", "basal", "O nível normal, de antes de usar.");
termPt(
  "Boa noite, Cinderela",
  "boa noite cinderela",
  "Golpe em que alguém põe droga ou remédio na bebida da vítima para ela apagar e ser roubada ou abusada. A droga usada também recebe esse nome."
);
termPt("Bobo da corte", "bobo da corte", "Palhaço que divertia os reis antigamente, com roupa colorida e guizos.");
termPt("Bolete", "bolete|boletes", "Cogumelo que tem furinhos embaixo do chapéu, como uma esponja, em vez de lâminas.");
termPt("Brando", "brando|branda", "Leve, fraco.");
termPt("Bronquite", "bronquite", "Inflamação dos canais que levam o ar para dentro dos pulmões. Causa tosse com gosma.");
termPt("Brusco", "bruscamente|brusco|brusca|bruscos|bruscas", "De repente e com força.");
termPt("Bufo alvarius", "Bufo alvarius", "Nome científico de um sapo do deserto, no norte do México e no sul dos Estados Unidos.");
termPt("Bwiti", "Bwiti", "Religião de povos do Gabão, na África, que usa uma raiz africana em suas cerimônias.");
termPt("Cabecear", "cabeceia", "A cabeça vai caindo de sono e volta, várias vezes.");
termPt("Cabeça leve", "cabeça leve", "Sensação de que a cabeça flutua ou de que a pessoa vai cair.");
termPt("Cal virgem", "cal virgem", "Pó branco usado em obras. Queima a pele e os pulmões.");
termPt("Calafrio", "calafrio|calafrios", "Arrepio de frio com tremor, que pode vir mesmo sem estar frio.");
termPt(
  "Caleidoscópio",
  "caleidoscópio|caleidoscópios|caleidoscópica|caleidoscópico",
  "Brinquedo em forma de tubo. Ao girar, pedacinhos coloridos e espelhos formam desenhos que mudam sem parar."
);
termPt("Cambalear", "cambaleia|cambalear|cambaleando", "Andar torto, quase caindo.");
termPt("Canabidiol", "canabidiol|CBD", "Substância da maconha que não dá onda.");
termPt(
  "Canais elétricos do coração",
  "canais elétricos do coração",
  "Passagens muito pequenas nas células do coração. Elas controlam o ritmo das batidas."
);
termPt("Carga", "carga física", "Aqui: o esforço que a droga cobra do corpo.");
termPt("Caricatura", "caricatura|caricaturas", "Desenho de uma pessoa com os traços exagerados.");
termPt("Carbonizar", "carbonizando", "Queimar até ficar preto como carvão. Aqui, quem queima é o ácido, sem fogo.");
termPt("Catatonia", "catatonia", "Estado em que a pessoa fica parada, sem falar nem reagir, mesmo de olhos abertos.");
termPt("Catimbó", "Catimbó", "Religião do Nordeste do Brasil, de origem indígena, que usa a bebida da jurema.");
termPt("Catinonas", "catinonas|catinona", "Família de drogas de laboratório que aceleram o corpo, conhecidas como “sais de banho”.");
termPt("Cautela", "cautela", "Cuidado.");
termPt("Célebre", "célebre", "Famoso.");
termPt("Ceroso", "ceroso", "Parecido com cera de vela.");
termPt("Changa", "changa", "Mistura de ervas secas com DMT, feita para fumar.");
termPt("Chapéu-da-morte", "chapéu-da-morte", "Cogumelo muito venenoso. Destrói o fígado e pode matar.");
termPt("Cintilar", "cintilar|cintila|cintilação", "Brilhar tremendo, como uma estrela.");
termPt("Clandestino", "clandestinos|clandestino|clandestina|clandestinas", "Feito escondido, sem nenhum controle.");
termPt("Cloridrato", "cloridrato", "Forma de sal de uma substância. Muitos remédios são feitos assim.");
termPt("Cloroetano", "cloroetano", "Líquido que vira gás muito depressa. É a base do lança-perfume tradicional.");
termPt(
  "Clorofórmio",
  "clorofórmio",
  "Líquido de cheiro doce que foi usado para fazer pacientes dormirem em cirurgias. É perigoso para o coração e o fígado."
);
termPt("Coerência", "coerência|coerente", "Falar coisas que fazem sentido e combinam entre si.");
termPt("Colapso", "colapso|colapsos", "Quando a pessoa cai ou o corpo para de aguentar de repente.");
termPt("Colunar", "colunares|colunar", "Em forma de coluna, alto e reto.");
termPt("Composto", "composto|compostos", "Substância química.");
termPt("Comprometimento", "comprometimento", "Aqui: prejuízo. A pessoa pensa, lembra, anda ou reage pior do que o normal.");
termPt("Compulsivo", "compulsivo|compulsiva|compulsivos|compulsivas", "Que a pessoa repete sem conseguir parar.");
termPt("Consecutivo", "consecutivas|consecutivos", "Uma logo depois da outra.");
termPt("Consentir", "consentir|consentimento", "Concordar por vontade própria, sabendo o que está acontecendo.");
termPt("Consistência", "consistência", "Aqui: se o efeito é sempre parecido ou muda de uma vez para outra.");
termPt(
  "Consistente",
  "consistentes|inconsistente",
  "Que se repete sempre do mesmo jeito. Inconsistente é o contrário: muda de uma vez para outra."
);
termPt("Contenção", "contenção", "Segurar a pessoa, no hospital, para que ela não se machuque nem machuque outras.");
termPt("Contentamento", "contentamento", "Sensação de estar contente e satisfeito.");
termPt("Contorcer", "contorcem|contorcer|contorce", "Torcer o corpo de um lado para o outro.");
termPt(
  "Contrair",
  "contraem|contrai|contrair|contraídos|contração|contrações",
  "Apertar ou encolher. Vale para músculos e também para veias e artérias."
);
termPt(
  "Conversores rápidos",
  "conversores rápidos",
  "Pessoas cujo fígado transforma a codeína em morfina muito depressa. Nelas, mesmo uma dose normal pode ser demais."
);
termPt("Convulsão", "convulsão|convulsões", "Ataque em que a pessoa desmaia e o corpo fica duro ou se sacode sem controle.");
termPt("Coriáceo", "coriáceos|coriáceo|coriácea|coriáceas", "Duro e dobrável como couro.");
termPt("Coriza", "coriza", "Nariz escorrendo.");
termPt("Cortada", "cortada com|cortado com", "Misturada com outro produto, para render mais.");
termPt(
  "Crack lung",
  "crack lung",
  "Nome em inglês para uma inflamação grave do pulmão que aparece depois de fumar crack. Causa dor no peito, febre e falta de ar."
);
termPt("Crescer de forma espontânea", "cresce espontânea", "Nascer e crescer sem ninguém plantar.");
termPt("Cristalino", "cristalino|cristalina", "Feito de cristais, como sal ou açúcar.");
termPt("Cumulativo", "cumulativo|cumulativa|cumulativos|cumulativas", "Que vai se somando a cada uso.");
termPt("Cunha", "em forma de cunha", "Grosso de um lado e fino do outro, como uma fatia de bolo.");
termPt(
  "Curva de dose",
  "curva de dose",
  "Mostra quanto o efeito aumenta quando a dose aumenta. Se é muito inclinada, um pouco a mais já muda tudo."
);
termPt("Câncer nasal e oral", "câncer nasal e oral", "Câncer do nariz e da boca.");
termPt("Decocção", "decocção", "Bebida feita fervendo a planta na água por bastante tempo.");
termPt("Defensiva", "a defensiva", "A vontade de se fechar e se proteger dos outros.");
termPt(
  "Degeneração",
  "degeneração|degeneram|degenerar",
  "Estrago que vai aumentando com o tempo. Aqui, a droga vai destruindo uma parte do cérebro."
);
termPt(
  "Degeneração combinada subaguda",
  "degeneração combinada subaguda",
  "Doença da medula, o cabo de nervos dentro da coluna. Tira a sensibilidade e a firmeza das pernas."
);
termPt("Degradação", "degradação", "Aqui: quando o corpo quebra uma substância em partes para eliminá-la.");
termPt("Declínio", "declínio", "Piora que vai aumentando aos poucos.");
termPt("Deficiência", "deficiência de|deficiência", "Falta de algo que o corpo precisa ter.");
termPt("Demência", "demência", "Doença em que a pessoa perde a memória e a capacidade de pensar, como no Alzheimer.");
termPt("Denso", "densa|denso|densos|densas", "Muito cheio ou apertado, com pouco espaço entre as partes.");
termPt("Densidade óssea", "densidade óssea", "O quanto o osso é cheio e firme. Quando ela cai, o osso quebra com mais facilidade.");
termPt("Depleção", "depleção", "Quando as reservas de algo no corpo acabam.");
termPt("Deprimir", "deprime fortemente|deprime|deprimem", "Aqui: deixar mais fraco e mais lento.");
termPt("Descarga emocional", "descarga emocional", "Quando sentimentos guardados saem todos de uma vez, como no choro.");
termPt(
  "Descriminalizado",
  "descriminalizada|descriminalizado|descriminalizadas",
  "Usar ou ter um pouco deixa de ser crime, mas a venda continua proibida."
);
termPt("Desencadear", "desencadear|desencadeia|desencadeiam", "Fazer começar.");
termPt("Desinibido", "desinibidas|desinibida|desinibido|desinibição", "Sem vergonha nem freio: faz e fala o que normalmente seguraria.");
termPt("Desintoxicação", "desintoxicação", "Período sem a droga, em geral com ajuda médica, para o corpo se livrar dela.");
termPt("Desorientação", "desorientação|desorientado|desorientada", "Não saber direito onde está, que dia é ou o que está acontecendo.");
termPt("Despercebido", "despercebido|despercebida|despercebidos|despercebidas", "Sem ninguém notar.");
termPt("Desproporcional", "desproporcional", "Muito maior do que se esperaria.");
termPt("Destilado", "destilados|destilado", "Bebida alcoólica forte, como cachaça, vodca ou uísque.");
termPt("Detectável", "detectável|detectáveis", "Que um teste consegue achar.");
termPt("Deterioração", "deterioração", "Piora grande do corpo ou da mente.");
termPt("Devastador", "devastador|devastadora|devastadoramente", "Que destrói ou faz um estrago enorme.");
termPt("Dextroanfetamina", "dextroanfetamina", "Um tipo de anfetamina, droga que acelera o corpo e prende a atenção.");
termPt("Diazepam", "diazepam", "Calmante conhecido pela marca Valium.");
termPt("Diclorometano", "diclorometano", "Líquido usado para tirar tinta e dissolver produtos. É tóxico.");
termPt("Dietilamida do ácido lisérgico", "dietilamida do ácido lisérgico", "Nome químico completo do LSD.");
termPt(
  "Dilatado",
  "dilatadas|dilatada|dilatado|dilatam|dilatação",
  "Mais aberto ou mais largo. Nos olhos, é a bolinha preta do meio muito aberta."
);
termPt("Diluir", "dilua|dilui|diluir|diluído|diluída", "Misturar com água ou outro líquido para ficar mais fraco.");
termPt(
  "Discinesia tardia",
  "discinesia tardia",
  "Movimentos que a pessoa não controla, em geral na boca e na língua, causados por anos de certos remédios."
);
termPt("Discreto", "discretamente|discreta|discreto", "Pouco, difícil de notar.");
termPt("Dispensado", "dispensada em clínica", "Entregue ao paciente na própria clínica.");
termPt("Dispersão", "dispersão", "Falta de atenção, com a cabeça pulando de uma coisa para outra.");
termPt("Dissociado", "dissociada|dissociado", "Que se sente separado do próprio corpo ou do que está em volta.");
termPt("Distinguir", "distinguir|distingue|distinguem|distingui-los", "Perceber a diferença entre uma coisa e outra.");
termPt("Distorção", "distorções|distorção|distorcida|distorcido|distorcidos|distorce", "Quando algo parece torto ou diferente do que é.");
termPt("Distúrbio", "distúrbio|distúrbios", "Quando alguma coisa no corpo ou na mente não funciona direito.");
termPt("Divindade", "divindades|divindade", "Um deus ou ser sagrado.");
termPt("Dopar", "dopar|dopado|dopada", "Dar droga ou remédio a alguém para deixar a pessoa sem reação.");
termPt("Dormência", "dormência|dormente|dormentes", "Perda da sensibilidade, como a boca depois da injeção do dentista.");
termPt("Dose-dependente", "dose-dependente", "Que fica mais forte quando a dose é maior.");
termPt("DXM", "DXM|dextrometorfano", "Dextrometorfano, um remédio para tosse. Em doses altas, é usado como droga.");
termPt("Déficit", "déficit|déficits", "Falta ou perda de alguma capacidade, como a memória.");
termPt("Déjà vu", "déjà vu", "Sensação de já ter vivido aquele mesmo momento antes.");
termPt(
  "Ego",
  "dissolução completa do ego|do ego",
  "O “eu”: a sensação de ser uma pessoa separada do resto. Na dissolução, essa sensação some por um tempo."
);
termPt("Embebido", "embebido|embebidos|embebida", "Molhado até o líquido entrar por completo.");
termPt("Embotar", "embota|embotamento", "Deixar fraco ou apagado, como um sentimento, um sentido ou o efeito de outra droga.");
termPt("Embriagado", "embriagada|embriagado|embriaguez", "Bêbado, ou com a mesma sensação de quem bebeu.");
termPt("Embutidos", "embutidos", "Salame, linguiça, salsicha, presunto e parecidos.");
termPt("Empatia", "empatia", "Capacidade de sentir o que a outra pessoa sente.");
termPt("Encoberto", "encoberta pelo|encoberta|encobrem|encobre", "Escondido por outra coisa.");
termPt("Enevoado", "enevoado|enevoada", "Confuso e lento, como quem olha através de neblina.");
termPt("Engrenagem", "engrenagens|engrenagem", "Roda com dentes que se encaixa em outra e faz uma máquina girar.");
termPt("Enrijecer", "enrijecer|enrijece", "Ficar duro.");
termPt("Ensaio", "ensaio|ensaios", "Aqui: um estudo em que cientistas testam algo em pessoas.");
termPt("Entorno", "entorno", "O que está em volta.");
termPt("Envolvente", "envolvente|envolventes", "Que prende a atenção.");
termPt(
  "Epilepsia",
  "epilepsia",
  "Doença do cérebro que causa ataques repetidos. A pessoa pode desmaiar e o corpo se sacudir, ou só ficar parada, sem responder."
);
termPt(
  "Equivalente diazepam",
  "equivalente diazepam",
  "Quantidade comparada com a do calmante diazepam, que serve de medida para os outros."
);
termPt("Errático", "errática|errático", "Que muda sem regra, impossível de prever.");
termPt(
  "Escala logarítmica",
  "escala logarítmica",
  "Régua em que cada passo multiplica o valor, em vez de só somar. Serve para mostrar juntos números muito pequenos e muito grandes."
);
termPt("Escalada", "escalada de dose|escalada", "Ir aumentando cada vez mais.");
termPt("Escalina", "escalina|escalinas", "Família de drogas de laboratório parecidas com a mescalina.");
termPt("Escasso", "escassos|escassa|escasso|escassas", "Muito pouco, difícil de achar.");
termPt("Escamas", "em escamas|brilho e escamas", "Pedacinhos finos e chatos, como os da pele do peixe.");
termPt("Espasmo", "espasmos|espasmo", "Quando um músculo aperta ou dá trancos de repente, sem a pessoa controlar.");
termPt("Esôfago", "esôfago", "O tubo que leva a comida da garganta ao estômago.");
termPt("Estabilizador de humor", "estabilizador de humor", "Remédio que evita altos e baixos muito fortes nos sentimentos.");
termPt("Estimulação", "estimulação", "Quando o corpo e a mente ficam mais acelerados.");
termPt("Estrogênio", "estrogênio", "Hormônio presente principalmente no corpo das mulheres.");
termPt("Estudos de seguimento", "estudos de seguimento", "Estudos que acompanham as mesmas pessoas por muito tempo.");
termPt("Etanol", "etanol", "O álcool que existe nas bebidas, como cerveja, vinho e cachaça.");
termPt(
  "Etnobotânico",
  "etnobotânicos|etnobotânico",
  "Ligado a plantas usadas por povos tradicionais. Lojas usam a palavra para vender plantas que dão onda."
);
termPt("Euforia", "euforia|eufórico|eufórica", "Alegria e bem-estar maiores do que o normal.");
termPt(
  "Evidência",
  "evidência mista|evidência observacional|evidências|evidência",
  "O que os estudos mostram. Mista: uns mostram uma coisa e outros não. Observacional: os cientistas só acompanharam as pessoas, sem fazer um teste."
);
termPt("Expelido", "expelido|expelida", "Posto para fora.");
termPt("Extasiante", "extasiante", "Que dá uma felicidade enorme.");
termPt(
  "Extrato",
  "extratos concentrados|extrato concentrado|extratos|extrato em água|extrato",
  "Produto tirado de uma planta, em geral bem mais forte do que ela."
);
termPt("Êxtase", "êxtase", "Felicidade extrema, em que a pessoa esquece todo o resto.");
termPt("Fadiga", "fadiga", "Cansaço forte.");
termPt("Falência", "falência", "Quando um órgão para de funcionar.");
termPt("Feltro", "feltro", "Pano grosso e peludo, como o que cobre a mesa de sinuca.");
termPt("Fenciclidina", "fenciclidina", "Nome químico do PCP, uma droga que foi criada para fazer pacientes dormirem em cirurgias.");
termPt(
  "Fentanil",
  "fentanila|fentanil",
  "Remédio para dor muitas vezes mais forte que a morfina. Uma quantidade minúscula pode parar a respiração."
);
termPt(
  "Fermentado",
  "fermentados|fermentada|fermentado|fermentação",
  "Que passou por uma mudança feita por bactérias ou fungos, como no pão, no queijo e na cerveja."
);
termPt("Fibroso", "fibroso|fibrosa|fibrosas|fibrosos", "Cheio de fiapos, como palha.");
termPt("Flancos", "flancos|flanco", "Os lados do corpo, entre as costelas e o quadril.");
termPt(
  "Flashback",
  "flashbacks|flashback",
  "Quando uma lembrança ou sensação da viagem volta de repente, dias ou semanas depois, como se acontecesse de novo."
);
termPt("Geometria fluida", "geometria fluida", "Desenhos de formas que se repetem e se mexem sem parar, como líquido.");
termPt("Forense", "análise forense|forense", "Exame feito em laboratório para a polícia ou a justiça.");
termPt("Fração", "fração da|uma fração|fração", "Uma parte pequena.");
termPt("Fresta", "frestas|fresta", "Abertura estreita.");
termPt("Fricção", "fricção", "Esfregar com força.");
termPt("Fungicida", "fungicidas|fungicida", "Veneno que mata mofo e outros fungos.");
termPt("Gama-hidroxibutirato", "gama-hidroxibutirato", "Nome químico completo do GHB.");
termPt(
  "GBL",
  "GBL",
  "Produto químico industrial que vira GHB dentro do corpo. Bate mais rápido e mais forte que o próprio GHB, e pode matar."
);
termPt("GHB", "GHB", "Droga líquida que derruba, conhecida como “gota”. Entre a dose que relaxa e a que pode matar, a diferença é mínima.");
termPt("Genuinamente", "genuinamente", "De verdade.");
termPt("Geometria", "geometria", "Aqui: desenhos de linhas, círculos, triângulos e outras formas que se repetem.");
termPt("Gesticular", "gesticula|gesticular", "Mexer as mãos enquanto fala.");
termPt(
  "Gengival",
  "retração gengival|gengival",
  "Da gengiva, a carne em volta dos dentes. Retração é quando ela encolhe e mostra a raiz do dente."
);
termPt(
  "Gorgolejo",
  "gorgolejo|gorgolejar|gorgolejando|gorgoleja",
  "Barulho de líquido na garganta ao respirar, parecido com o de quem faz gargarejo."
);
termPt("Gradual", "gradualmente|gradual", "Aos poucos.");
termPt("Grânulos", "grânulos", "Bolinhas ou grãos bem pequenos.");
termPt("Habitual", "habitual", "O de sempre, o mais comum.");
termPt("Haxixe", "haxixe", "A parte grudenta da maconha, apertada em um bloco. É mais forte que a planta.");
termPt("Herbal", "herbal", "Em forma de erva, a planta seca.");
termPt("Hiperêmese", "hiperêmese", "Vômitos fortes que não param.");
termPt("Humor apagado", "humor apagado", "Desânimo, falta de alegria.");
termPt("Iboga", "Tabernanthe iboga|iboga", "Arbusto da África. A casca da raiz é usada em cerimônias e contém ibogaína.");
termPt("Ilícito", "ilicitamente|ilícita|ilícitas|ilícito|ilícitos", "Proibido por lei.");
termPt("Imersão", "imersão", "Sensação de mergulhar por completo em alguma coisa.");
termPt("Imperceptível", "imperceptível", "Tão fraco que não dá para notar.");
termPt("Impregnado", "impregnadas|impregnado|impregnada", "Com a substância colocada por dentro, como um pano que absorveu um líquido.");
termPt("Imprudente", "imprudentes|imprudente", "Que se arrisca sem pensar.");
termPt("Impulsivo", "impulsivo|impulsiva", "Que age sem pensar antes.");
termPt("Impureza", "impurezas", "Restos de outras substâncias misturados no produto.");
termPt("Inalar", "inalação|inalações|inalada|inalado|inalar|inalou", "Puxar para dentro dos pulmões, respirando.");
termPt("Inativo", "inativa|inativo", "Que não faz efeito.");
termPt(
  "Incapacitante",
  "incapacitante|incapacitada",
  "Incapacitante é o que deixa a pessoa sem conseguir fazer quase nada. Incapacitada é a pessoa que ficou assim."
);
termPt("Inconsciente", "inconsciente|inconsciência", "Desmaiado, sem acordar.");
termPt("Incolor", "incolor", "Sem cor, transparente como água.");
termPt("Indefeso", "indefeso|indefesa", "Sem poder se defender.");
termPt("Indiferente", "indiferente|indiferença", "Sem ligar para nada.");
termPt("Indistinguível", "indistinguíveis", "Tão parecido que não dá para ver a diferença.");
termPt("Indutor do sono", "indutor do sono", "Remédio que faz dormir.");
termPt(
  "Indevidamente",
  "indevidamente",
  "De um jeito errado ou proibido, sem ser como remédio receitado. Aqui: para apagar pessoas sem elas saberem."
);
termPt("Induzido", "induzida por|induzido por|induzida", "Causado por alguma coisa, como uma droga.");
termPt("Infarto", "infarto", "Quando o sangue para de chegar a uma parte do coração. É uma emergência.");
termPt("Infertilidade", "infertilidade", "Dificuldade ou impossibilidade de ter filhos.");
termPt("Inibir", "inibe|inibidor|inibidores", "Bloquear ou diminuir a ação de alguma coisa. Inibidor é o que faz isso.");
termPt("Inibição", "inibições|inibição", "O freio interno que faz a pessoa se segurar. Na química do corpo, é o bloqueio de alguma ação.");
termPt("Inofensivo", "inofensivo|inofensiva|inofensivos|inofensivas", "Que não faz mal.");
termPt("Inquietação", "inquietação|inquieto|inquieta|inquietos|inquietas", "Agitação, não conseguir ficar parado ou tranquilo.");
termPt(
  "Insight",
  "insights|insight",
  "Entender algo importante de repente, em geral sobre si mesmo. “Sem insight” quer dizer sem perceber que está fora da realidade."
);
termPt("Insônia", "insônia", "Não conseguir dormir.");
termPt(
  "Instável",
  "instável|instáveis",
  "Que não fica firme e pode mudar de repente. No coração, quer dizer que as batidas podem sair do ritmo, o que é perigoso."
);
termPt("Insuficiência", "insuficiência", "Quando um órgão não consegue mais fazer o seu trabalho.");
termPt(
  "Interação",
  "interações|interação",
  "Quando um remédio, uma droga ou uma comida muda o efeito de outra substância no corpo. Pode ser perigoso."
);
termPt(
  "Disfunção intestinal",
  "disfunção intestinal",
  "Problema no funcionamento do intestino. Aqui, ele fica quase parado, e a pessoa não consegue fazer cocô."
);
termPt(
  "Intoxicação",
  "intoxicações|intoxicação|intoxicada|intoxicado",
  "Quando uma droga, um remédio ou um veneno faz mal ao corpo ou à mente."
);
termPt("Introspecção", "introspectivos|introspectivo|introspectiva|introspecção", "Olhar para dentro de si e pensar na própria vida.");
termPt("Involuntário", "involuntários|involuntário|involuntária", "Que acontece sem a pessoa querer.");
termPt("Irreversível", "irreversível|irreversíveis", "Que não tem volta.");
termPt(
  "Isento",
  "isento|isenta",
  "Livre de alguma coisa. “Não é isento de risco” quer dizer que tem risco. Na lei, isento é o que fica fora da proibição."
);
termPt("Janela de dose", "janela de dose", "A faixa entre a dose que já faz efeito e a que já é perigosa.");
termPt("Juízo prejudicado", "juízo prejudicado", "Não conseguir avaliar direito o que é certo ou perigoso.");
termPt("Kambô", "kambô", "Veneno de uma rã da Amazônia, aplicado em pequenas queimaduras feitas na pele. Provoca vômito forte.");
termPt("K-hole", "K-hole", "“Buraco K”: estado em que a cetamina desliga a pessoa do corpo e da sala em volta.");
termPt("Khoisan", "Khoisan", "Povos antigos do sul da África.");
termPt("Lacrado", "lacrados|lacrado", "Fechado de fábrica, sem nunca ter sido aberto.");
termPt(
  "Lacrimejar",
  "lacrimejar|lacrimejam|lacrimejando|lacrimejarem|lacrimejamento",
  "Quando os olhos se enchem de lágrimas sem a pessoa estar chorando."
);
termPt("Lampejo", "lampejos|lampejo", "Lembranças ou luzes rápidas, que aparecem e somem.");
termPt("Lapso de memória", "lapsos de memória|lapsos|lapso", "Buraco na memória: um pedaço do tempo de que a pessoa não se lembra.");
termPt("Lasca", "lascas", "Pedaços finos que se soltaram de algo duro.");
termPt("Lâmina do cogumelo", "lâminas brancas", "As dobras finas embaixo do chapéu do cogumelo.");
termPt("Latejar", "latejante|latejando|lateja|latejar", "Doer em batidas, no ritmo do coração.");
termPt("Laxante", "laxante|laxantes", "Remédio que solta o intestino.");
termPt("Lenhoso", "lenhoso|lenhosa", "Duro como madeira.");
termPt("Lesão", "lesões|lesão|lesa|lesados|lesado|lesar", "Machucado ou estrago em uma parte do corpo.");
termPt("Letal", "letal|letais", "Que pode matar.");
termPt("Lidocaína", "lidocaína", "Remédio que o dentista usa para tirar a dor. É misturado à cocaína para imitar o formigamento dela.");
termPt(
  "Liliputiano",
  "liliputianas",
  "De gente minúscula. O nome vem de Lilipute, o país de pessoas pequeninas do livro “As Viagens de Gulliver”."
);
termPt("Linha média da face", "linha média da face", "O meio do rosto: nariz, céu da boca e o que há entre eles.");
termPt("Lítio", "carbonato de lítio|lítio", "Remédio para transtorno bipolar, que evita altos e baixos muito fortes.");
termPt("Livro pop-up", "livro pop-up", "Livro infantil com figuras que se levantam quando a página é aberta.");
termPt("Loló", "loló", "Droga caseira de cheirar, parecida com o lança-perfume, feita com produtos químicos misturados.");
termPt("Losango", "losangos|losango", "Forma de quatro lados, como a parte amarela da bandeira do Brasil.");
termPt("Lote", "lotes|lote", "Conjunto de produtos feitos de uma só vez. De um para outro, a força pode mudar.");
termPt("Lúcido", "lúcida|lúcido|lúcidos|lúcidas|lucidez", "Com a cabeça clara, sabendo o que está acontecendo.");
termPt(
  "Macropsia e micropsia",
  "macropsia e micropsia|macropsia|micropsia",
  "Ver as coisas maiores (macropsia) ou menores (micropsia) do que são."
);
termPt("Mandíbula", "mandíbula", "O osso de baixo da boca, o queixo.");
termPt("Manejar", "manejar", "Controlar, tratar.");
termPt(
  "Mania",
  "paranoia ou mania",
  "Paranoia é achar que os outros querem fazer mal a você. Mania é ficar agitado demais, quase sem dormir, e se achar capaz de tudo."
);
termPt("Maravilhamento", "maravilhamento", "Sensação de estar encantado, de achar tudo maravilhoso.");
termPt("Marcha instável", "marcha instável", "Andar sem firmeza, balançando.");
termPt("Mareação", "mareação", "Nome do efeito da ayahuasca nas cerimônias. Lembra o enjoo de quem está em um barco.");
termPt(
  "Margem de segurança",
  "margem extremamente alta|margem mínima|alta margem|margem",
  "Aqui: a distância entre a dose que faz efeito e a que pode matar. Quanto menor, maior o risco. Mesmo com margem alta, existe perigo."
);
termPt("Marionete", "marionetes|marionete", "Boneco movido por fios.");
termPt("Mascar", "mascada|mascadas|mascado|mascar", "Mastigar por muito tempo sem engolir.");
termPt("Mascarar", "mascarar|mascara", "Esconder os sinais de alguma coisa.");
termPt("Matcha", "matcha", "Chá verde japonês em pó.");
termPt("MDA", "MDA", "Droga parecida com o MDMA, que dura mais e é mais tóxica.");
termPt("Medicamentoso", "medicamentosas|medicamentosa", "De remédios.");
termPt("Medula espinhal", "medula espinhal", "O cabo de nervos dentro da coluna, que liga o cérebro ao corpo.");
termPt("Membros", "membros", "Os braços e as pernas.");
termPt("Mensurável", "mensuravelmente|mensuráveis|mensurável", "Que dá para medir.");
termPt(
  "Mesembrina",
  "mesembrina|mesembrenona",
  "Mesembrina e mesembrenona são substâncias da planta kanna. Elas causam boa parte do efeito."
);
termPt("Metabolizar", "metabolizado|metabolizada|metaboliza", "Transformar uma substância dentro do corpo para eliminá-la.");
termPt("Metadona", "metadona", "Remédio forte para dor, também usado para tratar quem depende de heroína. Dura muito tempo no corpo.");
termPt("Metais pesados", "metais pesados", "Metais tóxicos, como chumbo e mercúrio, que se juntam no corpo.");
termPt("Metanol", "metanol", "Álcool venenoso que aparece em bebidas falsificadas. Pode cegar e matar.");
termPt(
  "Metilfenidato",
  "metilfenidato",
  "Remédio para um transtorno que causa falta de atenção e agitação. É vendido como Ritalina e Concerta."
);
termPt("Microdose", "microdoses|microdose", "Dose tão pequena que quase não se sente.");
termPt(
  "Micrograma",
  "microgramas|doses microgrâmicas|microgrâmicas",
  "Medida muito pequena: um grama tem um milhão de microgramas. Não dá para ver nem pesar em casa."
);
termPt("Milênio", "milênios", "Mil anos.");
termPt("Mitraginina", "mitraginina", "A principal substância ativa da folha do kratom.");
termPt("Mística", "mística|místicas|místico", "Ligada ao sagrado, como a sensação de estar com Deus ou de ser um com tudo.");
termPt("Moderado", "moderada|moderado|moderadas|moderados", "Médio, nem fraco nem forte.");
termPt("Modesto", "modesto|modesta|modestos|modestas", "Pequeno.");
termPt("Muco", "muco", "Gosma do nariz ou do pulmão.");
termPt("Murmúrio", "murmúrio|murmuradas|murmurada|murmura", "Fala muito baixa, difícil de entender.");
termPt("Murcho", "murchos|murcho", "Seco e sem força, como uma flor velha.");
termPt(
  "Native American Church",
  "membros da Native American Church|Native American Church",
  "Igreja de povos indígenas da América do Norte que usa o cacto peiote em suas cerimônias."
);
termPt("Náusea", "náusea|náuseas", "Enjoo, vontade de vomitar.");
termPt("Neoxamânico", "neoxamânica|neoxamânico", "De grupos atuais que copiam ou adaptam rituais indígenas de cura.");
termPt("Neural", "dano neural|neural", "Dos nervos e do cérebro.");
termPt("Neurônio", "neurônios|neurônio", "Célula do cérebro e dos nervos, que leva mensagens pelo corpo.");
termPt("Nistagmo", "nistagmo", "Quando os olhos se mexem sozinhos, tremendo de um lado para o outro.");
termPt("Nítido", "nitidamente|nítida|nítidas|nítido|nítidos|nitidez", "Claro, fácil de ver ou ouvir.");
termPt("nM", "nM", "Nanomolar, uma medida de laboratório. Aqui, quanto menor o número, mais a substância gruda no seu alvo.");
termPt("Noribogaína", "noribogaína", "Substância em que o corpo transforma a ibogaína. Fica ativa por mais tempo do que ela.");
termPt(
  "Não regulada",
  "não regulada|não regulado|não regulamentado|não regulamentada",
  "Sem regras próprias na lei, nem proibida nem controlada."
);
termPt("Névoa", "névoa mental|névoa", "Neblina. Névoa mental é ficar com o pensamento lento e confuso.");
termPt("Níveis plasmáticos", "níveis plasmáticos", "Quanto da substância ainda há no sangue.");
termPt("Óbito", "óbitos|óbito", "Morte.");
termPt("Obstrução", "obstrução", "Entupimento.");
termPt("Ofegante", "ofegantes|ofegante|ofega", "Respirando rápido e com esforço, como depois de correr.");
termPt("Ofuscar", "ofusca|ofuscar", "Atrapalhar a visão por ser forte demais, como um farol na cara.");
termPt("Olfato", "olfato", "A capacidade de sentir cheiros.");
termPt("Oliva", "oliva", "Aqui: verde-escuro, da cor da azeitona.");
termPt("Ondular", "ondulam|ondula|ondular|onduladas|ondulante", "Mexer-se em ondas.");
termPt("Onírico", "onírica|onírico", "Parecido com um sonho.");
termPt("Opaco", "verde-opaco|opaco|opaca", "Sem brilho ou que não deixa ver através.");
termPt("Ópio", "ópio", "Suco seco de uma flor. Dele vem a morfina.");
termPt("Oral", "oral", "Pela boca: engolido, bebido ou mastigado.");
termPt(
  "Ordem de grandeza",
  "uma ordem de grandeza|ordem de grandeza",
  "Uma diferença de umas dez vezes: um produto pode ser dez vezes mais forte do que o outro."
);
termPt("Oscilar", "oscilam|oscila|oscilação|oscilações", "Ir e voltar, subir e descer sem parar.");
termPt("Ouvido interno", "ouvido interno", "A parte de dentro do ouvido. Ela também cuida do equilíbrio.");
termPt("Oxibato de sódio", "oxibato de sódio", "O GHB em forma de remédio, usado em uma doença rara do sono.");
termPt("Oxidado", "oxidada|oxidado", "Que passou por uma reação química com oxigênio ou outro produto.");
termPt("Padrão-ouro", "padrão-ouro", "O remédio de referência, com o qual os outros são comparados. Não quer dizer que não tenha risco.");
termPt("Palato duro", "palato duro|palato", "A parte da frente do céu da boca, que é dura porque tem osso.");
termPt(
  "Palidez",
  "palidez|pálida|pálidas|pálido|pálidos",
  "Pele sem a cor normal, esbranquiçada ou acinzentada. Em pele negra, dá para ver melhor nos lábios, nas gengivas e na parte de dentro do olho, embaixo."
);
termPt("Palmo", "palmo", "O tamanho de uma mão aberta, uns vinte centímetros.");
termPt("Pálpebra", "pálpebras|pálpebra", "A pele que fecha o olho.");
termPt("Papelote", "papelotes|papelote", "Pacotinho de papel com droga dentro.");
termPt("Papoula", "papoula", "Flor de onde se tira a matéria-prima da morfina e da heroína.");
termPt("Parada respiratória", "parada respiratória", "Quando a pessoa para de respirar.");
termPt("Paranoia", "paranoia", "Certeza falsa de estar sendo perseguido ou ameaçado.");
termPt("Pareado", "pareados", "Aqui: escolhido por ser parecido em idade e modo de vida, para a comparação ser justa.");
termPt("Parapeito", "parapeito", "A parte de baixo da janela, onde se apoia o braço.");
termPt(
  "Pasta base",
  "pasta base|pasta de coca",
  "Produto bruto tirado da folha de coca, antes de virar cocaína em pó. Tem restos de produtos químicos."
);
termPt("Pastilha", "pastilhas|pastilha", "Remédio que se dissolve na boca, como uma bala.");
termPt("Pavio curto", "pavio curto", "Irritação fácil, por qualquer coisinha.");
termPt("Penugem", "penugem", "Pelinhos finos e macios.");
termPt("Perceptivo", "perceptivo|perceptiva", "Ligado ao que se vê, ouve ou sente.");
termPt("Perceptível", "perceptível|perceptíveis", "Que dá para notar.");
termPt("Perfuração", "perfurações|perfura|perfuração", "Furo.");
termPt("Persistir", "persistir|persistente|persistentes|persiste|persistem", "Continuar por muito tempo.");
termPt("Piche", "piche", "Massa preta e grudenta usada no asfalto.");
termPt("PiHKAL", "PiHKAL", "Livro em que o químico Alexander Shulgin conta como fez e testou muitas drogas, várias delas criadas por ele.");
termPt("Pinos", "pinos", "Tubinhos de plástico usados para vender droga.");
termPt("Pintalgado", "pintalgado|pintalgada", "Cheio de pintinhas.");
termPt("Placebo", "placebo", "Remédio falso, sem efeito, usado em estudos para comparar com o verdadeiro.");
termPt("Planície", "planície", "Terreno grande e plano.");
termPt("Platô", "platô", "Tempo em que o efeito fica forte e igual, sem subir nem descer.");
termPt("Plausível", "plausivelmente", "É bem possível, mas ainda não foi provado.");
termPt("Porcini", "porcini", "Cogumelo muito usado na comida italiana.");
termPt("Poros", "poros", "Furinhos muito pequenos.");
termPt(
  "Posição de recuperação",
  "posição de recuperação",
  "Para quem está desacordado, mas respira: deitar a pessoa de lado, com a cabeça um pouco para trás e a boca virada para o chão. Assim o ar passa e o vômito sai."
);
termPt("Potencial de abuso", "potencial de abuso", "O risco de alguém começar a usar demais ou sem receita.");
termPt("Potencializar", "potencia muito|potencia", "Deixar mais forte.");
termPt("Prensado", "prensada|prensado|prensados", "Apertado com força até virar um bloco ou comprimido.");
termPt("Prescrito", "prescrita|prescritas|prescrito|prescritos|prescrição", "Receitado por um médico.");
termPt("Prisão de ventre", "prisão de ventre", "Intestino preso, dificuldade de fazer cocô.");
termPt("Prejuízo", "ao prejuízo", "Aqui: dano.");
termPt("Prolongado", "prolongado|prolongada|prolongados|prolongadas", "Que dura muito tempo.");
termPt("Prometazina", "prometazina", "Remédio para alergia e enjoo que dá muito sono. É vendido também como Fenergan.");
termPt("Propenso", "propensa|propenso", "Que tem mais chance de ter um problema. Aqui: que sangra com mais facilidade.");
termPt("Protótipo", "protótipo", "Aqui: o modelo do grupo, com o qual os outros são comparados.");
termPt("Pseudoefedrina", "pseudoefedrina", "Remédio para nariz entupido que acelera o coração.");
termPt("Psiconauta", "psiconautas|psiconauta", "Pessoa que usa drogas para explorar a própria mente.");
termPt("Psicotrópico", "psicotrópicos|psicotrópico", "Que age no cérebro.");
termPt("Psilocina", "psilocina", "A substância em que o corpo transforma a psilocibina. É ela que faz efeito.");
termPt("Psilocibina", "psilocibina", "A substância dos “cogumelos mágicos” que causa a viagem.");
termPt("Pulmonar", "pulmonar|pulmonares", "Do pulmão.");
termPt("Pulso", "o pulso|pulso", "O batimento do coração, que se sente com os dedos no pescoço ou no punho.");
termPt("Puntiforme", "puntiformes|puntiforme", "Do tamanho de um ponto, muito pequeno.");
termPt("Pupila", "pupilas|pupila", "A bolinha preta no meio do olho.");
termPt("Purga", "purga", "Vômito e diarreia, vistos no ritual como uma limpeza do corpo.");
termPt("Pâncreas", "pâncreas", "Órgão atrás do estômago que ajuda na digestão e controla o açúcar do sangue.");
termPt(
  "Queijo curado",
  "queijo curado|alimentos curados",
  "Queijo ou outra comida que ficou semanas ou meses descansando para secar e ganhar sabor, como parmesão, provolone e salame."
);
termPt("Quebradiço", "quebradiços|quebradiço|quebradiças", "Que quebra com facilidade.");
termPt("Quietude", "quietude", "Calma e silêncio.");
termPt("Ramificar", "ramificam|ramificada|ramificar", "Dividir-se em vários caminhos, como os galhos de uma árvore.");
termPt("Ranger", "ranger|rangem|rangendo|range", "Esfregar os dentes de cima nos de baixo com força.");
termPt("Rapé", "rapé", "Pó de tabaco, puro ou com outras plantas, soprado ou puxado para dentro do nariz.");
termPt(
  "RCP",
  "RCP",
  "Massagem no coração de quem está desacordado e não respira normalmente: apertar o meio do peito com força e rápido, sem parar, até o socorro chegar."
);
termPt("Realce", "realce|realçado|realçada", "Quando algo fica mais forte e chama mais atenção.");
termPt("Rebordosa", "rebordosa", "O mal-estar depois que o efeito da droga acaba, parecido com uma ressaca.");
termPt("Receita retida", "receita retida", "A farmácia fica com a receita na hora da compra, para controle.");
termPt("Recreativo", "recreativamente|recreativa|recreativas|recreativo|recreativos", "Por diversão, e não por motivo médico.");
termPt("Redução de danos", "redução de danos", "Cuidados e informações para diminuir os riscos de quem usa drogas.");
termPt("Reenvasado", "reenvasados|reenvasado", "Posto de novo em outra garrafa, como se fosse original.");
termPt("Refluxo", "refluxo", "Quando o ácido do estômago volta e queima a garganta.");
termPt("Refutado", "refutado|refutada", "Que se provou errado.");
termPt("Regulado", "regulada|regulado|regulamentado|regulamentada", "Que tem regras próprias na lei.");
termPt(
  "Repartição de benefícios",
  "repartição de benefícios",
  "Regra que manda dividir o lucro com o povo que já conhecia e usava a planta."
);
termPt(
  "Research chemical",
  "research chemicals|research chemical",
  "“Produto químico de pesquisa”: nome usado para vender drogas novas, que quase ninguém estudou em pessoas."
);
termPt("Residual", "residual", "Que sobra depois que o efeito principal acaba.");
termPt("Resina", "resina", "Substância grudenta que sai de algumas plantas.");
termPt("Resíduo", "resíduos|resíduo", "Resto de um produto que ficou no meio de outro.");
termPt("Retardar", "retardam|retarda", "Deixar mais lento ou atrasar.");
termPt("Reter", "reter", "Segurar, não deixar sair.");
termPt("Reverter", "reversível|reverter|reverte|revertem", "Desfazer, fazer voltar ao normal.");
termPt("Revestido", "revestidas|revestidos|revestida|revestido|revestimento", "Coberto com uma camada de outra coisa.");
termPt("Rigidez", "rigidez|rígida|rígidas|rígido|rígidos", "Dureza: os músculos ficam duros e o corpo quase não se mexe nem dobra.");
termPt("Ritual", "ritualmente", "Cerimônia religiosa. “Ritualmente” quer dizer em cerimônias.");
termPt("Rush", "rush", "Onda muito forte que bate logo depois do uso e dura pouco.");
termPt("Sachê", "sachês|sachê", "Saquinho pequeno. O de nicotina fica entre a gengiva e o lábio.");
termPt("Salivação", "salivação|salivando", "Boca cheia de saliva, babando.");
termPt("Salmonella", "Salmonella", "Bactéria que causa diarreia, febre e vômito.");
termPt(
  "Santo Daime, UDV, Barquinha",
  "UDV, Barquinha|UDV|Barquinha",
  "Religiões brasileiras que bebem ayahuasca nas cerimônias. UDV é a União do Vegetal."
);
termPt("Saturado", "saturadas|saturada", "De cor muito forte e viva.");
termPt("Sais", "sais do corpo", "Minerais do corpo, como o sódio e o potássio. O coração precisa deles para bater no ritmo certo.");
termPt("Secreção", "secreção", "Líquido que o corpo solta. Aqui, pela pele de um sapo ou de uma rã.");
termPt("Sedado", "sedada|sedado|sedados|sedadas", "Com muito sono, lento e difícil de acordar por causa de uma droga ou de um remédio.");
termPt("Sedimento", "sedimento", "Restinhos que ficam no fundo do líquido.");
termPt("Seios da face", "seios da face", "Espaços com ar dentro dos ossos do rosto, em volta do nariz. É o que dói na sinusite.");
termPt("Sequela", "sequelas|sequela", "Problema que fica depois que a doença ou o acidente passou.");
termPt("Set e setting", "set e setting", "O estado da pessoa (set) e o lugar e a companhia (setting). Os dois mudam muito uma viagem.");
termPt("Severo", "severa|severas|severo|severos", "Muito forte, grave.");
termPt("Shulgin", "Shulgin", "Alexander Shulgin, químico americano que criou e testou em si mesmo muitas drogas.");
termPt("Similaridade", "similaridade", "O quanto duas coisas são parecidas.");
termPt("Simétrico", "simétrica|simétrico", "Igual dos dois lados.");
termPt("Síndrome", "síndromes|síndrome", "Conjunto de sinais que aparecem juntos e mostram um problema.");
termPt(
  "Síndrome de Wernicke-Korsakoff",
  "síndrome de Wernicke-Korsakoff",
  "Doença grave do cérebro por falta de vitamina B1, quase sempre em quem bebe muito. Causa confusão e perda de memória que pode não ter volta."
);
termPt("Sintético", "sintética|sintéticas|sintético|sintéticos", "Feito em laboratório, não tirado da natureza.");
termPt("Sobrecarga", "sobrecarga", "Esforço ou peso maior do que o corpo ou a mente aguenta bem.");
termPt("Sobretudo", "sobretudo", "Principalmente.");
termPt("Sóbrio", "sóbrio|sóbria|sóbrios|sobriedade", "Sem ter bebido nem usado droga nenhuma.");
termPt("Sociável", "sociável|sociabilidade", "Com vontade de conversar e estar com outras pessoas.");
termPt("Solavanco", "solavancos|solavanco", "Sacudida forte e repentina.");
termPt("Solução oral", "solução oral", "Remédio líquido para beber.");
termPt(
  "Solvente",
  "solventes orgânicos|solventes industriais|solventes|solvente",
  "Líquido que dissolve outras coisas, como tíner, acetona ou gasolina. Respirar o vapor faz mal."
);
termPt("Sonambulismo", "sonambulismo", "Levantar, andar ou fazer coisas dormindo.");
termPt("Sonolência", "sonolência|sonolento|sonolenta|sonolentos", "Muito sono, vontade forte de dormir.");
termPt("Sonora", "deserto de Sonora", "Região seca entre o México e os Estados Unidos.");
termPt("Sósia", "sósias|sósia", "Aqui: drogas que parecem a original e são vendidas no lugar dela.");
termPt("Speed", "speed", "Nome de rua da anfetamina em pó.");
termPt(
  "Speedball",
  "speedball",
  "Mistura de cocaína com heroína, ou de drogas parecidas com elas. Uma esconde os sinais de perigo da outra, e isso pode matar."
);
termPt("Subanestésico", "subanestésicas|subanestésica", "Dose menor do que a usada para fazer alguém dormir em uma cirurgia.");
termPt("Submissão química", "submissão química", "Crime de drogar alguém para abusar da pessoa ou roubá-la.");
termPt("Dose ativa", "quantidade ativa|dose ativa", "Quantidade que já basta para a droga fazer efeito.");
termPt("Suculenta", "suculenta", "Planta de folhas grossas que guardam água, como o cacto e a babosa.");
termPt("Sulco", "sulco|sulcos", "Risco fundo no comprimido, que ajuda a partir ao meio.");
termPt("Suprimir", "suprime|suprimem|supressor|supressão", "Cortar ou diminuir muito alguma coisa.");
termPt("Surto de casos", "causaram surtos", "Muitos casos da mesma doença em pouco tempo.");
termPt("Sustentado", "foco sustentado|sustentado|sustentados|sustentada", "Que continua firme por muito tempo.");
termPt("Sutil", "sutis|sutil", "Tão leve que é difícil notar.");
termPt("Súbito", "súbita|súbitas|súbito|súbitos", "Que acontece de repente.");
termPt("Talo", "talos|talo", "O cabo do cogumelo ou da planta.");
termPt("Taninos", "taninos|tanino", "Substâncias amargas de plantas, as que “amarram” a boca na banana verde.");
termPt("Tátil", "tátil", "Do tato, do toque na pele.");
termPt("Tecidual", "tecidual", "Dos tecidos do corpo, como músculo e pele.");
termPt("Teor", "teor", "A quantidade de uma substância dentro de um produto.");
termPt("Tepezcohuite", "tepezcohuite", "Nome mexicano da casca da jurema-preta.");
termPt("Tepi", "tepi", "Tubo de osso ou bambu. Uma pessoa sopra de um lado e o pó entra no nariz da outra.");
termPt("Ternura", "ternura", "Carinho.");
termPt("Terroso", "terroso", "Com cheiro ou gosto de terra.");
termPt("Testosterona", "testosterona", "Hormônio presente principalmente no corpo dos homens.");
termPt("Tintura", "tinturas", "Aqui: líquido com a planta dissolvida, em geral em álcool.");
termPt(
  "Tolueno",
  "tolueno",
  "Líquido usado no tíner e em algumas colas. Respirar o vapor pode parar o coração e, com o tempo, estraga o cérebro."
);
termPt("Tomografia", "tomografias|tomografia", "Exame que mostra o corpo por dentro, em imagens.");
termPt(
  "Torsades de pointes",
  "torsades de pointes",
  "Nome francês de um tipo de batimento muito rápido e descontrolado do coração, que pode matar."
);
termPt("Tórax", "tórax", "O peito.");
termPt("Toxicológico", "toxicológico|toxicológica", "De veneno: o mal que a própria substância faz ao corpo.");
termPt(
  "Tramadol",
  "tramadol",
  "Remédio forte para dor, da família da morfina, que também mexe com o humor. Pode parar a respiração e causar ataques em que o corpo se sacode, mesmo na dose receitada."
);
termPt("Transtorno do pânico", "transtorno do pânico", "Doença em que crises de medo muito forte voltam sem aviso.");
termPt("Traqueia", "traqueia", "O tubo que leva o ar da garganta aos pulmões.");
termPt("Trêmulo", "trêmulas|trêmula|trêmulo|trêmulos", "Tremendo.");
termPt("Tricloroetileno", "tricloroetileno", "Líquido de limpar peças de metal. Faz mal ao coração, ao fígado e ao cérebro.");
termPt("TripSit", "TripSit", "Site de voluntários que informa sobre drogas e misturas.");
termPt("Triturado", "trituradas|triturado|triturados|triturar", "Esmagado até virar pedacinhos ou pó.");
termPt(
  "Trombeteira",
  "trombeteira|zabumba|figueira-do-inferno",
  "Nomes populares de plantas venenosas com flores em forma de corneta. Causam confusão mental grave."
);
termPt("Trouxinha", "trouxinhas", "Pacotinho de plástico amarrado, com droga dentro.");
termPt("Trufa", "trufas", "Aqui: a parte do cogumelo que cresce embaixo da terra.");
termPt("Tufo", "tufos", "Montinho de pelo ou de lã.");
termPt("Turquesa", "turquesa", "Cor entre o azul e o verde.");
termPt("Ulcerar", "ulcera", "Abrir feridas.");
termPt(
  "Vasos sanguíneos",
  "vasos sanguíneos|estreitamento dos vasos|contrai vasos|vasos",
  "Os canos por onde o sangue corre: artérias e veias. Quando eles se estreitam, passa menos sangue."
);
termPt("Veias colapsadas", "veias colapsadas", "Veias fechadas ou estragadas por muitas injeções.");
termPt(
  "Ventilação de resgate",
  "ventilações de resgate|ventilação de resgate",
  "Respiração boca a boca: soprar ar para dentro dos pulmões de quem não respira ou quase não respira."
);
termPt("Vertigem do balanço", "wobbles", "“Balanços”, em inglês: sensação de que o mundo balança.");
termPt("Via de uso", "outras vias", "Jeitos de usar: engolir, fumar, cheirar ou injetar.");
termPt("Vias aéreas", "vias aéreas", "O caminho do ar, do nariz e da boca até os pulmões.");
termPt("Viscoso", "viscoso|viscosa", "Grosso e pegajoso, como mel.");
termPt("Visão em túnel", "visão em túnel", "Enxergar só o que está bem à frente, com os lados escuros.");
termPt("Visionário", "visionários|visionária|visionárias|visionário", "Com visões, como em um sonho acordado.");
termPt("Visuais", "efeitos visuais|visuais", "As imagens, cores e movimentos que a droga faz ver.");
termPt("Vitral", "vitrais|vitral", "Janela de vidros coloridos, como nas igrejas.");
termPt("Vítreo", "vítreas|vítreos|vítreo", "Com aparência de vidro.");
termPt("Vívido", "vívidas|vívidos|vívida|vívido", "Muito vivo e claro. Um sonho vívido parece real.");
termPt("Volátil", "voláteis|volátil", "Que vira vapor com facilidade.");
termPt("Válvulas do coração", "válvulas cardíacas", "Portinhas dentro do coração que fazem o sangue andar só para um lado.");
termPt("Yopo", "yopo", "Pó de sementes de uma árvore sul-americana, soprado no nariz em rituais. Causa visões.");
termPt("Yunnan", "Yunnan", "Região do sul da China.");
termPt(
  "Zumbido",
  "zumbido|zumbidos|zumbem|zumbe",
  "Som contínuo como o de uma abelha, às vezes só dentro do ouvido. Também pode ser um tremor fininho sentido no corpo."
);
termPt("À deriva", "à deriva", "Sem rumo, indo para qualquer lado.");
termPt("À flor da pele", "à flor da pele", "Muito sensível: qualquer coisa emociona ou irrita.");
termPt("À parte", "à parte", "Separado.");
termPt("Ácido ibotênico", "ácido ibotênico", "Veneno de alguns cogumelos que ataca os nervos.");
termPt("Âmbar", "âmbar", "Aqui: cor amarelo-escura, como a do mel.");
termPt("Ânsia de vômito", "ânsias|ânsia de vômito|ânsia", "Quando o corpo faz força para vomitar, mesmo sem sair nada.");
termPt("Área cinzenta", "área cinzenta", "Situação em que a lei não diz claramente se pode ou não.");
termPt("Éter", "éter", "Líquido de cheiro forte, usado para dissolver outros produtos e, antigamente, para fazer pacientes dormirem.");
termPt("Óxido nitroso", "óxido nitroso", "O gás do riso, usado por dentistas e em latas de chantilly.");
termPt("Íngreme", "íngreme", "Muito inclinado. Aqui: um pouco a mais já aumenta muito o efeito.");
// Words of the trip texts and of Emergency that stay as they are
termPt("Acre", "gosto acre", "Forte e amargo, que arde na boca.");
termPt("Alarde", "alarde", "Barulho para chamar atenção. “Sem alarde” é sem ninguém notar.");
termPt("Ameno", "ameno", "Agradável, nem frio nem quente.");
termPt("Arquear", "arqueia", "Curvar as costas para trás, como um arco.");
termPt("Assentar", "assentar", "Voltar ao lugar, ficar calmo de novo.");
termPt("Auréola", "auréola", "Roda de luz, como a que se pinta em volta da cabeça dos santos.");
termPt("AVC", "AVC", "Falta de sangue ou sangramento no cérebro. Também chamado de derrame.");
termPt("Berrante", "Berrantes", "Fortes demais, que chamam muito a atenção.");
termPt("Bifurcar", "bifurca", "Dividir-se em dois, como um caminho.");
termPt("Cantarolar", "cantarola", "Cantar baixinho, muitas vezes sem a letra.");
termPt("Ceder", "cedem", "Perder a força e dobrar.");
termPt("Centrifugação", "centrifugação", "A hora em que a máquina de lavar gira bem rápido para tirar a água da roupa.");
termPt("Compressões", "compressões", "Empurrar com as mãos o centro do peito, forte e rápido, para o sangue continuar circulando.");
termPt("Constranger", "constrange", "Dar vergonha.");
termPt("Corar", "corar", "Ficar com o rosto vermelho.");
termPt("Cordilheira", "cordilheira", "Fileira de montanhas.");
termPt("Cúpula", "cúpulas", "Tetos redondos, como os de algumas igrejas.");
termPt("De bruços", "de bruços", "Deitado com a barriga e o rosto para baixo.");
termPt("Desconexo", "desconexas", "Sem ligação entre si.");
termPt("Desenrolar", "o desenrolar", "O jeito como algo vai acontecendo, do começo ao fim.");
termPt("Desfibrilador", "desfibrilador", "Aparelho que dá um choque no peito para tentar fazer o coração voltar ao ritmo certo.");
termPt("Devaneio", "Devaneios|devaneio", "Pensamentos soltos, como quem sonha acordado.");
termPt("Empalidecer", "empalidecer", "Perder a cor.");
termPt("Enfurecer-se", "enfurece", "Ter um ataque de raiva.");
termPt("Entreaberto", "entreabertos", "Meio abertos.");
termPt("Ereto", "ereta", "Com as costas retas.");
termPt("Escamoso", "escamosos", "Cheios de escamas, como a pele de um peixe ou de uma cobra.");
termPt("Escápulas", "escápulas", "Os dois ossos largos no alto das costas, atrás dos ombros.");
termPt("Escoar", "começa a escoar|O ânimo escoa|Escoa como|Vai escoando", "Ir embora aos poucos, como água pelo ralo.");
termPt("Espaçado", "espaçadas|espaçada", "Com pausas longas entre uma e outra.");
termPt("Estepe", "uma estepe", "Campo plano e sem árvores, que parece não ter fim.");
termPt("Estridente", "estridentes", "Muito agudas e altas, que doem no ouvido.");
termPt("Estroboscópica", "luz estroboscópica", "Luz que pisca muito rápido, como nas baladas.");
termPt("Franjas", "franjas coloridas", "Aqui: bordas de cor em volta da luz.");
termPt("Geada", "geada", "Camada fina de gelo que se forma em noites muito frias.");
termPt("Granulado", "granulada", "Cheia de grãos.");
termPt("Gritante", "Gritantes", "Fortes demais, que chamam muito a atenção.");
termPt("Grogue", "grogue", "Meio tonto e lento, como quem acabou de acordar.");
termPt("Hematoma", "hematomas|hematoma", "Mancha roxa na pele, causada por uma pancada.");
termPt("Holofote", "holofote", "Lâmpada muito forte que ilumina um ponto distante.");
termPt("Impreciso", "imprecisos", "Pouco exatos.");
termPt("Invulnerável", "invulnerável", "Que nada consegue ferir.");
termPt("Irrealidade", "irrealidade", "Sensação de que nada em volta é real.");
termPt("Lacuna", "lacunas na memória|lacuna na memória|uma lacuna", "Buraco na memória: um pedaço do tempo de que a pessoa não se lembra.");
termPt("Leme", "no leme", "A peça que dirige o navio. Quem está no leme está no comando.");
termPt("Lubrificado", "lubrificadas", "Com óleo, para deslizar sem atrito.");
termPt("Massagem cardíaca", "massagem cardíaca", "Empurrar o centro do peito, forte e rápido, quando a pessoa não respira normalmente.");
termPt("Meio-fio", "meio-fio", "A beirada da calçada, junto da rua.");
termPt("Nebuloso", "Nebuloso", "Confuso, sem clareza.");
termPt("Oco", "ocas", "Vazias por dentro. Uma voz oca soa como se viesse de dentro de um cano.");
termPt("Panturrilha", "panturrilhas|panturrilha", "A batata da perna.");
termPt("Pender", "pende", "Cair ou se inclinar para um lado.");
termPt("Picotado", "picotados", "Cortados em pedacinhos.");
termPt("Prontidão", "prontidão", "Estar pronto para agir.");
termPt("Quicar", "quica", "Pular como uma bola.");
termPt("Reboco", "reboco", "A massa que cobre os tijolos da parede.");
termPt(
  "Respiração superficial",
  "respiração lenta, superficial|respiração superficial",
  "Respiração em que entra pouco ar e o peito quase não se mexe."
);
termPt("Semicerrado", "semicerrados", "Meio fechados.");
termPt("Sensato", "sensata", "Que faz sentido.");
termPt("Serpentear", "serpenteiam", "Andar fazendo curvas, como uma cobra.");
termPt("Surda", "pressão surda|dor de cabeça surda", "Fraca e constante, sem um ponto certo.");
termPt("Suspenso", "é suspenso", "Deixar de ser tomado.");
termPt("Torpor", "torpor", "Estado em que a pessoa quase não sente nem reage.");
termPt("Traiçoeiro", "traiçoeiro", "Que engana: parece seguro, mas não é.");
termPt("Treliça", "treliça", "Grade feita de tiras cruzadas.");
termPt("Tremulação", "tremulações", "Luzes que tremem ou piscam.");
termPt("Uniforme", "pesado e uniforme", "Igual em toda parte.");
termPt("Vago", "fica vago", "Pouco claro.");
termPt("Veios", "nos veios", "As linhas da madeira.");
termPt("Vinco", "um vinco", "Marca que fica em um papel ou tecido dobrado.");
termPt("Virilha", "virilha", "A dobra entre a coxa e a barriga.");
termPt("Ângulo reto", "ângulo reto", "Formando um L, como o canto de uma folha de papel.");
termPt("Silvestre", "cogumelos silvestres", "Que nascem sozinhos na natureza, sem ninguém plantar.");
