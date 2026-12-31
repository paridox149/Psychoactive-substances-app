/* Lists shared by all substances, and the two functions that take in the files of data/. */

const METRICS = [
  {
    id: "color",
    s: "perceptual",
    en: "Colour Vibrancy",
    pt: "Vivacidade das Cores",
    dEn: "How noticeably colors intensify and saturate",
    dPt: "Quão intensamente as cores ficam saturadas e vibrantes"
  },
  {
    id: "visuals",
    s: "perceptual",
    en: "Visual Intensity",
    pt: "Intensidade Visual",
    dEn: "Strength of open-eye patterns, geometry, and morphing",
    dPt: "Intensidade de padrões, geometria e distorções de olhos abertos"
  },
  {
    id: "cev",
    s: "perceptual",
    en: "Closed-Eye Visuals",
    pt: "Visuais de Olhos Fechados",
    dEn: "Imagery and geometry seen behind closed eyelids",
    dPt: "Imagens e geometria vistas de olhos fechados"
  },
  {
    id: "sound",
    s: "perceptual",
    en: "Sound Enhancement",
    pt: "Enriquecimento Sonoro",
    dEn: "How much richer and more immersive sound and music become",
    dPt: "Quão mais rico e imersivo o som e a música ficam"
  },
  {
    id: "tactile",
    s: "perceptual",
    en: "Tactile Enhancement",
    pt: "Realce Tátil",
    dEn: "Heightening of touch, texture, and physical sensation",
    dPt: "Intensificação do toque, textura e sensação física"
  },
  {
    id: "clarity",
    s: "mind",
    en: "Mental Clarity",
    pt: "Clareza Mental",
    dEn: "How clear and lucid thinking remains (5 = fully clear)",
    dPt: "Quão clara e lúcida a mente permanece (5 = totalmente clara)"
  },
  {
    id: "euphoria",
    s: "mind",
    en: "Euphoria",
    pt: "Euforia",
    dEn: "Intensity of pleasure, joy, and positive emotional tone",
    dPt: "Intensidade de prazer, alegria e estado emocional positivo",
    var: "high"
  },
  {
    id: "emotion",
    s: "mind",
    en: "Emotional Openness",
    pt: "Abertura Emocional",
    dEn: "Access to and amplification of emotional and empathic states",
    dPt: "Acesso e amplificação de estados emocionais e empáticos",
    var: "high"
  },
  {
    id: "introspection",
    s: "mind",
    en: "Introspection",
    pt: "Introspecção",
    dEn: "Turn toward inner reflection, insight, and self-examination",
    dPt: "Voltar-se para reflexão interior, insight e autoexame",
    var: "high"
  },
  {
    id: "ego",
    s: "mind",
    en: "Ego Dissolution",
    pt: "Dissolução do Ego",
    dEn: "Loosening or loss of the ordinary sense of self",
    dPt: "Afrouxamento ou perda do senso comum de si mesmo",
    var: "high"
  },
  {
    id: "time",
    s: "mind",
    en: "Time Distortion",
    pt: "Distorção do Tempo",
    dEn: "How much time perception stretches or compresses",
    dPt: "Quanto a percepção do tempo se estende ou comprime",
    var: "high"
  },
  {
    id: "anxiety",
    s: "mind",
    en: "Anxiety Risk",
    pt: "Risco de Ansiedade",
    dEn: "Likelihood of anxiety, paranoia, or a difficult headspace",
    dPt: "Probabilidade de ansiedade, paranoia ou estado mental difícil",
    var: "high"
  },
  {
    id: "stimulation",
    s: "physical",
    en: "Stimulation",
    pt: "Estimulação",
    dEn: "Physical and mental energy, restlessness, and arousal",
    dPt: "Energia física e mental, inquietação e excitação"
  },
  {
    id: "sedation",
    s: "physical",
    en: "Sedation",
    pt: "Sedação",
    dEn: "Drowsiness and physical heaviness induced at this dose",
    dPt: "Sonolência e peso físico induzidos nessa dose"
  },
  {
    id: "body",
    s: "physical",
    en: "Body Load",
    pt: "Carga Corporal",
    dEn: "Physical discomfort, tension, tremor, or unease",
    dPt: "Desconforto físico, tensão, tremor ou mal-estar"
  },
  {
    id: "cardio",
    s: "physical",
    en: "Cardiovascular Load",
    pt: "Carga Cardiovascular",
    dEn: "Strain on heart rate and blood pressure",
    dPt: "Sobrecarga na frequência cardíaca e pressão arterial"
  },
  {
    id: "nausea",
    s: "physical",
    en: "Nausea Risk",
    pt: "Risco de Náusea",
    dEn: "Likelihood of nausea or gastrointestinal discomfort",
    dPt: "Probabilidade de náusea ou desconforto gastrointestinal"
  },
  {
    id: "depth",
    s: "overall",
    en: "Overall Depth",
    pt: "Profundidade Geral",
    dEn: "The combined weight of all effects — how profoundly the experience alters perception, emotion, and cognition",
    dPt: "O peso combinado de todos os efeitos — quão profundamente a experiência altera percepção, emoção e cognição",
    var: "high"
  },
  {
    id: "functionality",
    s: "overall",
    en: "Functionality",
    pt: "Funcionalidade",
    dEn: "Ability to function, communicate, and pass as sober (5 = fully functional)",
    dPt: "Capacidade de funcionar, comunicar e parecer sóbrio (5 = totalmente funcional)"
  },
  {
    id: "comedown",
    s: "overall",
    en: "Comedown Severity",
    pt: "Severidade da Descida",
    dEn: "How unpleasant the offset and aftermath tend to be",
    dPt: "Quão desagradável tende a ser a descida e o pós-efeito"
  },
  {
    id: "afterglow",
    s: "overall",
    en: "Afterglow",
    pt: "Resplendor",
    dEn: "Positive lingering mood and wellbeing after the experience",
    dPt: "Humor positivo e bem-estar persistentes após a experiência",
    var: "high"
  }
];

// High-variance metric lookup (inter-individual variance is large for these dimensions).
var HIVAR = (function () {
  var s = {};
  METRICS.forEach(function (m) {
    if (m.var === "high") s[m.id] = true;
  });
  return s;
})();
function fxLabel(ax, lang) {
  return (HIVAR[ax.id] ? "~" : "") + ax[lang];
}
const SECTIONS = [
  { id: "perceptual", icon: "◎", en: "Perceptual", pt: "Percepção" },
  { id: "mind", icon: "◇", en: "Mind & Emotion", pt: "Mente & Emoção" },
  { id: "physical", icon: "◆", en: "Physical", pt: "Físico" },
  { id: "overall", icon: "⬡", en: "Overall", pt: "Geral" }
];
const CATS = [
  { id: "psychedelic", en: "Psychedelic", pt: "Psicodélico" },
  { id: "empathogen", en: "Empathogen", pt: "Empatógeno" },
  { id: "stimulant", en: "Stimulant", pt: "Estimulante" },
  { id: "cannabinoid", en: "Cannabinoid", pt: "Canabinoide" },
  { id: "depressant", en: "Depressant", pt: "Depressor" },
  { id: "dissociative", en: "Dissociative", pt: "Dissociativo" },
  { id: "deliriant", en: "Deliriant", pt: "Delirante" },
  { id: "inhalant", en: "Inhalant", pt: "Inalante" },
  { id: "opioid", en: "Opioid", pt: "Opioide" }
];

// Cross-tolerance clusters: substances that build mutual tolerance via a shared primary target.
// Tolerance to one reduces effect of the others; spacing guidance helps planning.
var XTOL_GROUPS = [
  {
    id: "sero",
    target: "5-HT2A",
    en: "Classic serotonergic psychedelics",
    pt: "Psicodélicos serotoninérgicos clássicos",
    members: ["lsd", "psilocybin", "mescaline", "sanpedro", "mal", "dmt", "cb2", "lsa", "ayahuasca", "jurema", "5meo_dmt"],
    note: {
      en: "Tolerance builds within hours and fully resets in ~2 weeks. Taking any one reduces the others for days. DMT is the exception: it builds little or no tolerance.",
      pt: "A tolerância surge em horas e zera em ~2 semanas. Tomar um reduz os outros por dias. O DMT é a exceção: quase não gera tolerância."
    }
  },
  {
    id: "diss",
    target: "NMDA",
    en: "Dissociatives (NMDA antagonists)",
    pt: "Dissociativos (antagonistas NMDA)",
    members: ["ketamine", "dxm", "pcp", "nitrous"],
    note: {
      en: "Cross-tolerance is partial, and heavy use escalates quickly — the rising dose is what drives the bladder and memory damage.",
      pt: "A tolerância cruzada é parcial, e o uso pesado escala rápido — a dose crescente é o que causa o dano à bexiga e à memória."
    }
  },
  {
    id: "opioid",
    target: "μ-opioid",
    en: "Opioids (μ-receptor)",
    pt: "Opioides (receptor μ)",
    members: ["heroin", "morphine", "oxycodone", "codeine", "lean", "tramadol", "methadone", "fentanyl", "kratom"],
    note: {
      en: "Strong but incomplete cross-tolerance (switching opioids can still kill), and it fades fast after a break, so a previously normal dose can be fatal after even a few days abstinent. The leading cause of overdose deaths in former users.",
      pt: "Tolerância cruzada forte, mas incompleta (trocar de opioide ainda pode matar), e cai rápido após pausa, então uma dose antes normal pode ser fatal após poucos dias sem uso. Principal causa de mortes em ex-usuários."
    }
  },
  {
    id: "gaba",
    target: "GABA-A",
    en: "GABAergic depressants",
    pt: "Depressores GABAérgicos",
    members: ["alcohol", "benzodiazepines", "clonazepam", "flunitrazepam", "zolpidem", "ghb"],
    note: {
      en: "Cross-tolerance and cross-dependence; abrupt withdrawal from heavy use can cause dangerous seizures. Taper, don't stop suddenly.",
      pt: "Tolerância e dependência cruzadas; abstinência abrupta de uso pesado pode causar convulsões perigosas. Reduza gradualmente, não pare de repente."
    }
  },
  {
    id: "stim",
    target: "dopamine/NA",
    en: "Dopaminergic stimulants",
    pt: "Estimulantes dopaminérgicos",
    members: ["amphetamine", "vyvanse", "methamphetamine", "cocaine", "crack", "oxi"],
    note: {
      en: "Acute tolerance within a session (the chase) plus longer-term tolerance. Stacking or redosing mainly adds cardiovascular and neurotoxic risk.",
      pt: "Tolerância aguda na sessão (correr atrás do efeito) mais tolerância de longo prazo. Empilhar ou redosar adiciona sobretudo risco cardiovascular e neurotóxico."
    }
  }
];
function xtolFor(id) {
  for (var i = 0; i < XTOL_GROUPS.length; i++) {
    if (XTOL_GROUPS[i].members.indexOf(id) >= 0) return XTOL_GROUPS[i];
  }
  return null;
}

/* Each file in data/substances calls substance() once, with everything there is to know about it. Their order in index.html
   is the order of the list. Four fields are kept in tables of their own, because other parts look them up by id. */
const SUBSTANCES = [], MEDS = [];
// Reagent tests (Marquis, Mecke, Mandelin, Simon's ...). c is roughly the colour the reagent turns; "no reaction" shows it staying clear or amber.
const REAGENTS = {};
// What a substance does that matters in a mix. The words are explained in js/combinations.js (PROP_LABELS) and used by its rules.
const PROPS = {};
// Physical harm of long-term use, distinct from LASTING, which covers psychological after-effects.
// sev: 0 none documented / 1 mild or reversible / 2 serious / 3 disabling or irreversible.
// kind "none" = studied and nothing found. kind "unknown" = nobody has looked. Those are different claims and the app must not blur them.
const CHRONIC = {};
const LASTING = {};
// Sedatives found mixed into illegal opioids. The same warning and the same sources stand on the page of every opioid that is sold on the
// street as powder or fake pills. levels: the dose levels it is shown at, as in "l" of a side effect. Lab figures: notes/street-supply.md
const hiddenSedatives = levels => [
  {
    l: levels,
    d: 1,
    en: [
      "Hidden sedatives",
      "Xylazine and medetomidine, sedatives made for animals, are mixed into street opioids, mostly together with fentanyl. They cause deep, long sleep, a slow heartbeat and low blood pressure. Naloxone does not reverse them. Give it anyway, because an opioid is nearly always there too. What counts is that the person breathes, not that they wake up."
    ],
    pt: [
      "Sedativos escondidos",
      "Xilazina e medetomidina, sedativos feitos para animais, são misturadas a opioides de rua, quase sempre junto com fentanil. Causam sono profundo e longo, batimento lento e pressão baixa. A naloxona não reverte o efeito delas. Dê mesmo assim, porque quase sempre há um opioide junto. O que importa é a pessoa respirar, não acordar."
    ]
  },
  {
    l: levels,
    d: 1,
    later: true, // not a matter of minutes, so Emergency leaves it out
    en: [
      "Hidden sedatives: withdrawal and wounds",
      "Stopping medetomidine after regular use can bring severe withdrawal within hours: racing heart, very high blood pressure, shaking, vomiting and confusion. Go to hospital, because it can need intensive care. Xylazine can cause skin wounds that get worse quickly: have them treated early. Test strips exist for both but can miss them. Both are found mostly in the USA. In Brazil, xylazine turned up with a nitazene in 6 of 140 opioid seizures in São Paulo state (2022–2023). No report of medetomidine in Brazil was found up to December 2026."
    ],
    pt: [
      "Sedativos escondidos: abstinência e feridas",
      "Parar a medetomidina depois de uso regular pode causar abstinência grave em poucas horas: coração acelerado, pressão muito alta, tremor, vômito e confusão. Vá ao hospital, porque pode ser preciso tratamento intensivo. A xilazina pode causar feridas na pele que pioram rápido: trate-as cedo. Existem tiras de teste para as duas, mas elas podem falhar. As duas são encontradas sobretudo nos EUA. No Brasil, a xilazina apareceu com um nitazeno em 6 de 140 apreensões de opioides no estado de São Paulo (2022–2023). Não se encontrou relato de medetomidina no Brasil até dezembro de 2026."
    ]
  }
];
const SEDATIVE_SOURCES = [
  {
    ref: "CDC Health Alert Network (2026) — Medetomidine",
    url: "https://www.cdc.gov/han/php/notices/han00527.html",
    desc: {
      en: "Medetomidine in illegal opioids: naloxone, long sedation and withdrawal",
      pt: "Medetomidina em opioides ilegais: naloxona, sedação longa e abstinência"
    }
  },
  {
    ref: "CDC (2024) — What You Should Know About Xylazine",
    url: "https://www.cdc.gov/overdose-prevention/about/what-you-should-know-about-xylazine.html",
    desc: { en: "Xylazine: effects, wounds, naloxone and test strips", pt: "Xilazina: efeitos, feridas, naloxona e tiras de teste" }
  },
  {
    ref: "Araújo et al. (2024) — Forensic Science International: Reports",
    url: "https://doi.org/10.1016/j.fsir.2024.100375",
    desc: {
      en: "Nitazenes, some with xylazine, in opioid seizures in São Paulo state",
      pt: "Nitazenos, alguns com xilazina, em apreensões de opioides no estado de São Paulo"
    }
  }
];
function substance(s) {
  const { reagents, mixing, longTerm, lasting, ...rest } = s;
  SUBSTANCES.push(rest);
  if (reagents) REAGENTS[s.id] = reagents;
  if (mixing) PROPS[s.id] = mixing;
  if (longTerm) CHRONIC[s.id] = longTerm;
  if (lasting) LASTING[s.id] = lasting;
}
function medicine(m) {
  const { mixing, ...rest } = m;
  MEDS.push(rest);
  if (mixing) PROPS[m.id] = mixing;
}
function allEntities() {
  return SUBSTANCES.concat(MEDS);
}
function entById(id) {
  var e = byId(id);
  if (e) return e;
  for (var i = 0; i < MEDS.length; i++) if (MEDS[i].id === id) return MEDS[i];
  return null;
}
