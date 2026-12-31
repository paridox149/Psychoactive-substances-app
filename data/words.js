/* What readers type besides the names in data/substances/ and data/medicines.js. For the search only, both languages together. Nothing here
   changes a fact, a warning or a verdict. Capitals and accents do not matter; words are separated by |. How it is read: js/search.js */
const WORDS = {
  // Other names of things an entry already covers. The list says "includes beer", so nobody thinks the page is about beer alone.
  // Only what is certainly the same substance or belongs to the class the entry describes.
  more: {
    alcohol:
      "beer|wine|vodka|whisky|whiskey|rum|gin|tequila|liquor|spirits|cider|champagne|alcoholic drink|cerveja|vinho|uísque|cidra|champanhe|caipirinha|bebida alcoólica",
    amphetamine: "amfetamine|dexamphetamine|dexamfetamine|dextroamphetamine|dextroanfetamina|dexanfetamina",
    benzodiazepines:
      "benzodiazepine|lorazepam|ativan|lorax|bromazepam|lexotan|midazolam|dormonid|temazepam|oxazepam|nitrazepam|clobazam|etizolam|bromazolam|triazolam|chlordiazepoxide|librium|clordiazepóxido|frontal|apraz|xans|xanny|sleeping pill|remédio para dormir|remédio pra dormir",
    caffeine: "energy drink|red bull|coca cola|pepsi|espresso|guaraná|bebida energética|energético|chá mate|chá preto|chá verde",
    codeine: "codeine syrup|codeine cough syrup|cough syrup with codeine|xarope de codeína",
    crack: "rock cocaine|cocaine rock",
    dmt: "dimethyltryptamine|dimetiltriptamina",
    diphenhydramine: "dimenhydrinate|dimenidrinato|dramamine|zzzquil|nytol|sleeping pill|remédio para dormir|remédio pra dormir",
    dxm: "robitussin|delsym",
    fentanyl: "duragesic|durogesic|actiq",
    ghb: "gamma hydroxybutyrate|sodium oxybate|xyrem|gama hidroxibutirato",
    ketamine: "ketalar",
    lsd: "lysergic acid diethylamide|dietilamida do ácido lisérgico",
    mdma: "md|balinha|crystal mdma|mdma crystal|cristal de md|methylenedioxymethamphetamine|metilenodioximetanfetamina",
    methadone: "mytedom",
    methamphetamine: "desoxyn|pervitin|shabu",
    morphine: "ms contin",
    nicotine: "e-cigarette|cigar|snus|hookah|shisha|cigarro eletrônico|charuto|narguilé|nicotine pouch|zyn|juul",
    nitrous: "n2o|galaxy gas|whip its",
    oxycodone: "roxicodone|percodan",
    psilocybin: "magic truffles|psilocybe cubensis|cubensis|cogumelos mágicos|cogumelo mágico",
    spice: "k4|k9|jwh-018|synthetic marijuana|maconha sintética|drogas k",
    thc: "hash|hashish|haxixe|edible|joint|marihuana|dab|kush|skunk|sativa|indica|delta 9|delta-9-thc|tetrahydrocannabinol|tetraidrocanabinol",
    zolpidem: "sleeping pill|remédio para dormir|remédio pra dormir",
    med_ssri: "fluvoxamine|fluvoxamina|luvox|paxil|seroxat|celexa|cipralex|paroxetina",
    med_snri: "antidepressant|antidepressivo|desvenlafaxina|pristiq",
    med_maoi: "antidepressant|antidepressivo|fenelzina|tranilcipromina|moclobemida|selegilina",
    med_stim: "dexmethylphenidate|focalin|dexmetilfenidato"
  },

  // Known names without an entry. The search says so instead of guessing the nearest one. [English, Portuguese, other names, group].
  // The group is a CATS id and is given only where it is beyond doubt; the reader can then open that group.
  absent: [
    ["Hydrocodone", "Hidrocodona", "vicodin|norco|lortab|lorcet", "opioid"],
    ["Hydromorphone", "Hidromorfona", "dilaudid", "opioid"],
    ["Oxymorphone", "Oximorfona", "opana", "opioid"],
    ["Pethidine (Meperidine)", "Petidina (Meperidina)", "demerol", "opioid"],
    ["Tapentadol", "Tapentadol", "nucynta|palexia", "opioid"],
    ["Buprenorphine", "Buprenorfina", "suboxone|subutex|bupe", "opioid"],
    ["Dihydrocodeine", "Di-hidrocodeína", "", "opioid"],
    ["Desomorphine", "Desomorfina", "krokodil", "opioid"],
    ["Carfentanil", "Carfentanila", "carfentanyl", "opioid"],
    ["Nitazenes", "Nitazenos", "nitazene|isotonitazene|metonitazene|etonitazene|protonitazene|isotonitazeno|nitazeno", "opioid"],
    ["Opium", "Ópio", "", "opioid"],
    ["Naltrexone", "Naltrexona", "vivitrol|revia", ""],
    ["Mephedrone", "Mefedrona", "4-mmc|meow meow|methadrone", "stimulant"],
    ["Methylone", "Metilona", "", ""],
    [
      "Cathinones (bath salts)",
      "Catinonas (sais de banho)",
      "bath salts|cathinone|synthetic cathinones|catinona|catinonas sintéticas",
      "stimulant"
    ],
    ["MDPV", "MDPV", "", "stimulant"],
    ["Alpha-PVP", "Alfa-PVP", "flakka|a-pvp", "stimulant"],
    ["Khat", "Khat", "qat|catha edulis", "stimulant"],
    ["Ephedrine", "Efedrina", "", "stimulant"],
    ["Pseudoephedrine", "Pseudoefedrina", "sudafed", ""],
    ["Modafinil", "Modafinila", "provigil", ""],
    ["Atomoxetine", "Atomoxetina", "strattera", ""],
    ["MDA", "MDA", "methylenedioxyamphetamine|metilenodioxianfetamina", ""],
    ["6-APB", "6-APB", "benzo fury", ""],
    ["2C-E", "2C-E", "", "psychedelic"],
    ["2C-I", "2C-I", "", "psychedelic"],
    ["2C-P", "2C-P", "", "psychedelic"],
    ["2C-D", "2C-D", "", "psychedelic"],
    ["NBOMe", "NBOMe", "25i-nbome|25c-nbome|25b-nbome|n-bomb|nbomb|25i", "psychedelic"],
    ["DOM", "DOM", "", "psychedelic"],
    ["DOB", "DOB", "", "psychedelic"],
    ["Escaline", "Escalina", "", "psychedelic"],
    ["Allylescaline", "Alilescalina", "", "psychedelic"],
    ["Proscaline", "Proscalina", "", "psychedelic"],
    ["4-AcO-DMT", "4-AcO-DMT", "psilacetin|psilacetina", "psychedelic"],
    ["4-HO-MET", "4-HO-MET", "metocin", "psychedelic"],
    ["5-MeO-MiPT", "5-MeO-MiPT", "moxy", "psychedelic"],
    ["5-MeO-DiPT", "5-MeO-DiPT", "foxy methoxy", "psychedelic"],
    ["DPT", "DPT", "dipropyltryptamine", "psychedelic"],
    ["AMT", "AMT", "alpha-methyltryptamine", "psychedelic"],
    ["1P-LSD", "1P-LSD", "1cp-lsd|1v-lsd|1b-lsd", "psychedelic"],
    ["CBD", "CBD", "cannabidiol|canabidiol", "cannabinoid"],
    ["HHC", "HHC", "hexahydrocannabinol", "cannabinoid"],
    ["Delta-8-THC", "Delta-8-THC", "delta 8|d8", "cannabinoid"],
    ["Methoxetamine", "Metoxetamina", "mxe", "dissociative"],
    ["3-MeO-PCP", "3-MeO-PCP", "", "dissociative"],
    ["2-FDCK", "2-FDCK", "2f-dck|2-fluorodeschloroketamine|deschloroketamine|dck", "dissociative"],
    ["Esketamine", "Escetamina", "spravato", "dissociative"],
    ["Memantine", "Memantina", "", ""],
    ["Zopiclone", "Zopiclona", "eszopiclone|eszopiclona|lunesta|imovane", "depressant"],
    ["Zaleplon", "Zaleplona", "sonata", "depressant"],
    ["Barbiturates", "Barbitúricos", "barbiturate|barbitúrico|phenobarbital|fenobarbital|secobarbital|pentobarbital", "depressant"],
    ["Methaqualone", "Metaqualona", "quaalude|quaaludes|mandrax", "depressant"],
    ["Carisoprodol", "Carisoprodol", "", "depressant"],
    ["1,4-Butanediol", "1,4-Butanodiol", "butanediol|butanodiol|bdo", "depressant"],
    ["Phenibut", "Fenibut", "", "depressant"],
    ["Gabapentin", "Gabapentina", "neurontin", ""],
    ["Pregabalin", "Pregabalina", "lyrica", ""],
    ["Xylazine", "Xilazina", "tranq|tranq dope", ""],
    ["Medetomidine", "Medetomidina", "dexmedetomidine|dexmedetomidina", ""],
    ["Propofol", "Propofol", "", ""],
    ["Clonidine", "Clonidina", "", ""],
    ["Kava", "Kava", "kava kava", ""],
    ["Quetiapine", "Quetiapina", "seroquel", ""],
    ["Trazodone", "Trazodona", "", ""],
    ["Mirtazapine", "Mirtazapina", "remeron", ""],
    ["Bupropion", "Bupropiona", "wellbutrin|zyban", ""],
    [
      "Amitriptyline",
      "Amitriptilina",
      "tricyclic|tricyclics|tricyclic antidepressant|nortriptyline|nortriptilina|tricíclico|antidepressivo tricíclico",
      ""
    ],
    ["Scopolamine", "Escopolamina", "burundanga|hyoscine", "deliriant"],
    ["Belladonna", "Beladona", "deadly nightshade|atropa belladonna", "deliriant"],
    ["Benzydamine", "Benzidamina", "", ""],
    ["Promethazine", "Prometazina", "phenergan|fenergan", ""],
    ["Paracetamol", "Paracetamol", "acetaminophen|tylenol", ""],
    ["Ibuprofen", "Ibuprofeno", "advil", ""],
    ["Poppers", "Poppers", "amyl nitrite|butyl nitrite|nitrito de amila", "inhalant"],
    ["Ether", "Éter", "diethyl ether", "inhalant"],
    ["Chloroform", "Clorofórmio", "", "inhalant"],
    [
      "Glue and solvents",
      "Cola e solventes",
      "glue|glue sniffing|solvent|solvents|paint thinner|gasoline|butane|cola de sapateiro|solvente|solventes|thinner|gasolina|butano",
      "inhalant"
    ],
    ["Betel nut", "Noz de areca", "areca|areca nut|betel", ""],
    ["Kambo", "Kambô", "", ""],
    ["Blue lotus", "Lótus azul", "nymphaea caerulea", ""]
  ],

  // Words of someone in danger, or of someone looking for help. A star stands for any ending. They show the way to Emergency, above everything.
  danger:
    "overdos*|od|oding|emergenc*|unconscious*|unresponsive*|not respond*|wont respond|not moving|faint*|collaps*|seizure*|convuls*|chok*|gasp*|breath*|naloxone|narcan|nyxoid|poison*|ambulance*|911|112|192|193|samu|dying|died|dead|death*|dies|die|cpr|heart attack|cardiac arrest|chest pain|stroke|blue lips|lips are blue|lips turning blue|passed out|pass out|passing out|blacked out|wake|wakes|waking|woken|recovery position|bad trip*|date rape*|raped|panic*|freaking out|freak out|freaked out|serotonin syndrome|overheat*|heat stroke|heatstroke|vomit*|throwing up|threw up|took too much|too much|first aid|hospital*|help|spiked|drugged|lethal*|police|190" +
    "|inconscien*|nao respond*|nao reag*|nao se mexe|desmai*|colaps*|engasg*|sufoc*|respir*|falta de ar|naloxona|envenen*|intoxica*|ambulancia*|morrendo|morrer|morre|morreu|morte*|morto|morta|rcp|infart*|ataque cardiaco|parada cardiaca|avc|derrame|dor no peito|labios azu*|labios rox*|boca roxa|acord*|posicao de recuperacao|viagem ruim|ma viagem|na bad|deu bad|panico|surto|surtando|sindrome serotoninergica|superaquec*|passando mal|passou mal|passar mal|mal estar|estupr*|espuma na boca|tomei demais|tomou demais|usei demais|usou demais|primeiros socorros|bombeiro*|socorro|ajuda|policia*|letal|letais",
  // Words of someone who may be thinking of suicide or self-harm, or who looks for a crisis line. They show the crisis line as well.
  crisis:
    "suicid*|kill myself|killing myself|want to die|wanna die|wish i was dead|end my life|take my life|end it all|dont want to live|dont want to be alive|no reason to live|self harm*|selfharm*|hurt myself|hurting myself|harm myself|harming myself|cut myself|cutting myself|crisis line*|crisis hotline*|lifeline*|helpline*|hotline*|samaritans|need to talk|988|116 123|116123" +
    "|me matar|quero morrer|queria morrer|vontade de morrer|tirar minha vida|tirar a minha vida|acabar com minha vida|acabar com a minha vida|nao quero viver|nao quero mais viver|sem vontade de viver|automutil*|me machucar|me ferir|me cortar|preciso conversar|linha de apoio|linha de crise|cvv|188|1411",
  // The same, spelt out, to recognise them with a typing mistake.
  dangerFull:
    "overdose|overdosed|overdosing|emergency|unconscious|unresponsive|fainted|collapsed|seizure|convulsion|breathing|naloxone|poisoning|ambulance|suicide|suicidal|suicidio|emergencia|inconsciente|desmaiou|convulsao|respirando|respiracao|naloxona|intoxicacao|ambulancia",

  // Parts of a page. to: its section (NAV in js/ui/shell.js); label: its name there (js/text.js).
  parts: [
    { to: "look", label: "reagTitle", w: "reagent*|test kit*|testing kit*|test strip*|marquis|mecke|mandelin|ehrlich|froehde|reagente*" },
    {
      to: "look",
      label: "proofT",
      w: "fake|fakes|counterfeit*|laced|adulterant*|adulterated|falso|falsos|falsa|falsas|falsificad*|adulterad*|batizad*"
    },
    { to: "look", label: "lookT", w: "appearance|look like|looks like|identify|aparencia|se parece|identificar" },
    { to: "fx", label: "doseR", w: "dose|doses|dosage*|dosing|how much|microdos*|dosagem|dosagens|quanto|quantos|quanta" },
    { to: "fx", label: "fxT", w: "effect|effects|side effect*|symptom*|feel like|feels like|efeito|efeitos|efeitos colaterais|sintoma*" },
    {
      to: "risk",
      label: "rDep",
      w: "addict*|dependen*|withdrawal*|detox*|habit forming|desintoxica*|vicia|viciante|vicio|viciado|abstinencia|crise de abstinencia"
    },
    { to: "risk", label: "chronicT", w: "long term|chronic|longo prazo|cronico" },
    {
      to: "risk",
      label: "riskTitle",
      w: "risk|risks|risky|danger|dangers|dangerous|harm|harmful|safe|safety|risco*|perigo*|dano|danos|faz mal|seguro|segura"
    },
    { to: "mix", label: "xtolTitle", w: "cross tolerance|tolerancia cruzada" },
    { to: "mix", label: "comboTitle", w: "mix|mixes|mixed|mixing|mixture|combo*|combin*|interact*|mistur*|interac*|interage*" },
    { to: "time", label: "ssTitle", w: "set and setting|mindset" },
    { to: "time", label: "tl", w: "timeline|time line|linha do tempo" },
    { to: "pharma", label: "half", w: "half life|half lives|meia vida" },
    { to: "pharma", label: "onset", w: "onset|kick in|kicks in|come up|comeup|comeca a fazer efeito|bater|bate" },
    { to: "pharma", label: "peak", w: "peak|peaks|pico" },
    { to: "pharma", label: "dur", w: "duration|how long|last|lasts|wear off|wears off|duracao|dura|durar|quanto tempo" },
    { to: "pharma", label: "mech", w: "mechanism*|mode of action|how does it work|receptor*|mecanismo*|como funciona" },
    { to: "pharma", label: "tol", w: "tolerance|tolerancia" },
    { to: "pharma", label: "tox", w: "toxicity|toxic|toxicidade|toxico" },
    { to: "pharma", label: "legal", w: "legal|illegal|legality|legal status|law|ilegal|legalidade|proibido|proibida" },
    { to: "pharma", label: "pharma", w: "pharmacology|farmacologia" },
    { to: "met", label: "metrics", w: "metrics|metricas" },
    {
      to: "src",
      label: "sources",
      w: "source|sources|study|studies|research|reference|references|literature|evidence|fonte|fontes|estudo|estudos|referencia|referencias|literatura"
    }
  ],

  // Words that carry no meaning for the search: they are passed over, and never reported as not understood.
  skip:
    "a|an|the|and|or|with|without|of|on|in|at|to|from|for|by|as|is|are|was|be|been|it|its|this|that|these|those|i|im|me|my|you|your|he|she|his|her|him|they|them|their|we|someone|somebody|friend|friends|person|people|can|cant|could|should|would|will|wont|do|does|did|dont|not|no|yes|if|when|while|after|before|then|than|so|just|have|has|had|having|take|takes|taking|taken|took|use|using|used|do|doing|drug|drugs|substance|substances|pill|pills|tablet|tablets|patch|patches|powder|what|whats|which|who|why|how|where|together|same|time|plus|vs|versus|between|about|too|very|high|low|up|off|out|good|bad|ok|okay|happens|happen|there|mg|ml|g|ug|mcg|hour|hours|day|days|" +
    "o|os|as|um|uma|e|ou|de|do|da|dos|das|no|na|nos|nas|em|com|sem|por|para|pra|pro|que|se|eu|meu|minha|voce|ele|ela|eles|elas|alguem|amigo|amiga|pessoa|posso|pode|podem|deve|e|sao|foi|ser|estar|esta|estou|ta|to|nao|sim|quando|depois|antes|enquanto|junto|juntos|junta|juntas|mais|menos|muito|muita|tomar|tomei|tomou|tomando|usar|usei|usou|usando|droga|drogas|substancia|substancias|remedio|remedios|comprimido|comprimidos|qual|quais|como|porque|onde|mesmo|tempo|entre|sobre|ao|aos|acontece|hora|horas|dia|dias|faz|fazer|adesivo|adesivos|" +
    "show|shows|rave|love|blue|red|table|music|trip|trips|tripping|sitter|seed|seeds|plant|plants|leaf|leaves|root|extract|oil|gum|water|juice|food|liquid|smoke|smoking|smoked|snort|snorting|snorted|inject|injecting|injected|oral|orally|eat|eating|ate|drinking|drank|drunk|sleep|sleeping|work|works|night|morning|party|car|driving|drive|week|weeks|month|months|year|years|first|more|less|small|big|street|name|names|info|information|list|all|any|best|worst|real|pure|find|get|getting|feel|feeling|body|brain|heart|liver|mom|dad|kid|kids|child|girl|boy|man|woman|men|women|dog|baby|pregnant|pregnancy|sex|test|" +
    "semente|sementes|planta|plantas|folha|folhas|raiz|extrato|oleo|agua|suco|comida|liquido|fumar|fumei|fumando|cheirar|cheirei|injetar|injetei|comer|comi|beber|bebi|bebendo|bebado|bebada|dormir|sono|noite|manha|festa|carro|dirigir|semana|semanas|mes|meses|ano|anos|primeira|primeiro|vez|pequeno|grande|rua|nome|nomes|lista|tudo|todos|todas|melhor|pior|puro|pura|sentir|corpo|cerebro|coracao|figado|mae|pai|filho|filha|crianca|homem|mulher|cachorro|bebe|gravida|gravidez|sexo|teste|mata|matar|kill|kills"
};
