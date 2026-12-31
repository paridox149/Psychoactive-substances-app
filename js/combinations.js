/* ===== Combination safety engine ===== */
var COMBO_LEVELS = {
  dangerous: { en: "Dangerous", pt: "Perigoso", color: "#e0464a", sym: "✕", abbr: "D" },
  unsafe: { en: "Risky", pt: "Arriscado", color: "#e08a3c", sym: "▲", abbr: "R" },
  caution: { en: "Caution", pt: "Cuidado", color: "#d8b84a", sym: "◆", abbr: "C" },
  lowrisk: { en: "Low risk", pt: "Baixo risco", color: "#5aa86a", sym: "●", abbr: "L" },
  unknown: { en: "Unresearched", pt: "Sem dados", color: "#6e6690", sym: "?", abbr: "?" }
};
// substance-specific overrides for the most safety-critical pairs (keyed by sorted id pair)
// Curated named-combo overrides. Keys may be written in ANY order: they are normalised
// (alphabetically sorted) at load time by mkOverride(), so a mis-ordered key can never silently miss.
// "lowrisk" is a finding, not a default: a pair may only be called that when somebody studied it, with the study in src.
// js/check.js and tools/combos.mjs hold the guide to it.
var COMBO_OVERRIDE_RAW = {
  "caffeine|nicotine": {
    lvl: "lowrisk",
    src: "https://doi.org/10.1038/clpt.1993.131",
    en: "Studied in a small group of people: together they raise blood pressure by about the sum of the two. That matters with heart disease or high blood pressure",
    pt: "Estudado em um grupo pequeno de pessoas: juntas, elevam a pressão mais ou menos pela soma das duas. Isso importa para quem tem doença do coração ou pressão alta"
  },
  "caffeine|rape_snuff": {
    lvl: "unknown",
    en: "Rapé itself has not been studied together with caffeine. Its nicotine raises blood pressure, and caffeine adds to that",
    pt: "O rapé em si não foi estudado junto com a cafeína. A nicotina dele eleva a pressão, e a cafeína soma-se a isso"
  },
  "nicotine|rape_snuff": {
    lvl: "caution",
    en: "Rapé is tobacco, so this is nicotine on top of nicotine. Too much brings nausea, vomiting, sweating and a racing heart",
    pt: "Rapé é tabaco, então isto é nicotina sobre nicotina. Em excesso, causa náusea, vômito, suor e coração acelerado"
  },
  "med_lithium|thc": {
    lvl: "unknown",
    en: "Hardly studied: there are only reports of single cases, one of them of lithium poisoning after cannabidiol (CBD) was added. Shaking, confusion, vomiting or unsteady walking can mean too much lithium: get medical help",
    pt: "Quase não estudado: só há relatos de casos isolados, um deles de intoxicação por lítio depois que se acrescentou canabidiol (CBD). Tremor, confusão, vômito ou andar instável podem significar lítio demais: procure ajuda médica"
  },
  "alcohol|lanmaoa": {
    lvl: "unsafe",
    en: "Traditionally forbidden — in Yunnan, alcohol is banned alongside these mushrooms; it is associated with worse and more dangerous poisonings",
    pt: "Tradicionalmente proibido — em Yunnan, o álcool é proibido junto a esses cogumelos; associa-se a intoxicações piores e mais perigosas"
  },
  "alcohol|codeine": {
    lvl: "dangerous",
    en: "'Lean'-style mix — additive respiratory depression; a known cause of death",
    pt: "Mistura tipo 'lean' — depressão respiratória aditiva; causa conhecida de morte"
  },
  "codeine|ghb": {
    lvl: "dangerous",
    en: "Two respiratory depressants — high overdose risk",
    pt: "Dois depressores respiratórios — alto risco de overdose"
  },
  "mdma|tramadol": {
    lvl: "dangerous",
    en: "Both raise serotonin — serotonin syndrome risk, plus lowered seizure threshold",
    pt: "Ambos elevam serotonina — risco de síndrome serotoninérgica e limiar convulsivo reduzido"
  },
  "ayahuasca|tramadol": {
    lvl: "dangerous",
    en: "MAOI + serotonergic opioid — serotonin syndrome and seizures",
    pt: "IMAO + opioide serotoninérgico — síndrome serotoninérgica e convulsões"
  },
  "dxm|mdma": {
    lvl: "dangerous",
    en: "Both strongly serotonergic — serotonin syndrome risk",
    pt: "Ambos fortemente serotoninérgicos — risco de síndrome serotoninérgica"
  },
  "ayahuasca|dxm": {
    lvl: "dangerous",
    en: "MAOI + serotonergic dissociative — serotonin syndrome risk",
    pt: "IMAO + dissociativo serotoninérgico — risco de síndrome serotoninérgica"
  },
  "alcohol|zolpidem": {
    lvl: "dangerous",
    en: "Strong additive sedation, amnesia and respiratory depression",
    pt: "Forte sedação, amnésia e depressão respiratória aditivas"
  },
  "diphenhydramine|tramadol": {
    lvl: "dangerous",
    en: "Both lower the seizure threshold — high seizure risk",
    pt: "Ambos reduzem o limiar convulsivo — alto risco de convulsão"
  },
  "methadone|oxycodone": {
    lvl: "dangerous",
    en: "Stacked long- and short-acting opioids — severe overdose risk",
    pt: "Opioides de ação longa e curta somados — risco grave de overdose"
  },
  "caffeine|heroin": {
    lvl: "caution",
    en: "Mild stimulant can mask sedation; modest added heart strain",
    pt: "Estimulante leve pode mascarar sedação; leve sobrecarga cardíaca"
  },
  "caffeine|fentanyl": {
    lvl: "caution",
    en: "Mild stimulant can mask sedation; modest added heart strain",
    pt: "Estimulante leve pode mascarar sedação; leve sobrecarga cardíaca"
  },
  "caffeine|cocaine": {
    lvl: "caution",
    en: "Additive cardiovascular strain and jitteriness",
    pt: "Sobrecarga cardiovascular e agitação aditivas"
  },
  "caffeine|mdma": {
    lvl: "caution",
    en: "Adds to cardiovascular and hyperthermia load",
    pt: "Soma-se à carga cardiovascular e de hipertermia"
  },
  "alcohol|cocaine": {
    lvl: "dangerous",
    en: "Forms cocaethylene — longer-lasting, more cardiotoxic; raises sudden-death risk",
    pt: "Forma cocaetileno — mais duradouro e cardiotóxico; aumenta risco de morte súbita"
  },
  "alcohol|crack": {
    lvl: "dangerous",
    en: "Forms cocaethylene — more cardiotoxic than either alone",
    pt: "Forma cocaetileno — mais cardiotóxico que cada um isolado"
  },
  "alcohol|ghb": {
    lvl: "dangerous",
    en: "Profound respiratory depression and vomiting; a common fatal mix",
    pt: "Depressão respiratória profunda e vômito; mistura fatal comum"
  },
  "ghb|heroin": {
    lvl: "dangerous",
    en: "Two respiratory depressants — very high overdose risk",
    pt: "Dois depressores respiratórios — risco de overdose muito alto"
  },
  "ayahuasca|mdma": {
    lvl: "dangerous",
    en: "MAOI + serotonin releaser — serotonin syndrome risk",
    pt: "IMAO + liberador de serotonina — risco de síndrome serotoninérgica"
  },
  "jurema|mdma": {
    lvl: "dangerous",
    en: "Requires MAOI + serotonin releaser — serotonin syndrome risk",
    pt: "Requer IMAO + liberador de serotonina — risco de síndrome serotoninérgica"
  },
  "5meo_dmt|ayahuasca": { lvl: "dangerous", en: "5-MeO-DMT with an MAOI can be life-threatening", pt: "5-MeO-DMT com IMAO pode ser fatal" },
  "5meo_dmt|mdma": { lvl: "dangerous", en: "Serotonin syndrome risk", pt: "Risco de síndrome serotoninérgica" },
  "ayahuasca|cocaine": {
    lvl: "dangerous",
    en: "MAOI + stimulant — hypertensive crisis risk",
    pt: "IMAO + estimulante — risco de crise hipertensiva"
  },
  "amphetamine|ayahuasca": {
    lvl: "dangerous",
    en: "MAOI + stimulant — hypertensive crisis risk",
    pt: "IMAO + estimulante — risco de crise hipertensiva"
  },
  "ayahuasca|methamphetamine": {
    lvl: "dangerous",
    en: "MAOI + stimulant — hypertensive crisis risk",
    pt: "IMAO + estimulante — risco de crise hipertensiva"
  },
  "ayahuasca|jurema": {
    lvl: "caution",
    en: "Both DMT+MAOI sources — do not stack MAOIs",
    pt: "Ambos são fontes de DMT+IMAO — não empilhe IMAOs"
  },
  "mdma|mdma": {
    lvl: "unsafe",
    en: "Re-dosing sharply increases neurotoxicity and hyperthermia",
    pt: "Redosar aumenta muito neurotoxicidade e hipertermia"
  },
  "heroin|kratom": { lvl: "dangerous", en: "Additive opioid respiratory depression", pt: "Depressão respiratória opioide aditiva" },
  "alcohol|kratom": {
    lvl: "unsafe",
    en: "Opioid + depressant sedation; respiratory risk",
    pt: "Sedação opioide + depressora; risco respiratório"
  },
  "fentanyl|heroin": { lvl: "dangerous", en: "Extreme additive respiratory depression", pt: "Depressão respiratória aditiva extrema" },
  "alcohol|nitrous": { lvl: "caution", en: "Increased dizziness and fainting risk", pt: "Maior risco de tontura e desmaio" },
  "cocaine|mdma": { lvl: "unsafe", en: "Heavy cardiovascular and hyperthermia load", pt: "Carga cardiovascular e de hipertermia pesada" }
};
// The lithium- and SSRI-with-psychedelic interactions are identical across every classic psychedelic,
// so generate them from one list instead of hand-duplicating (and risking drift between copies).
// NOTE: ayahuasca and jurema are deliberately NOT in this list. They contain (or are
// taken with) an MAOI, so the generic "SSRI blunts psychedelics" caution is the wrong
// message -- the property engine's MAOI rules correctly return "dangerous" for them.
var PSYCHEDELICS_FOR_MEDS = ["mescaline", "sanpedro", "mal", "psilocybin", "lsd", "lsa", "dmt", "cb2", "5meo_dmt"];
// Lithium lowers the seizure threshold with EVERY psychedelic, MAOI brews included, so
// that list is the full set. The SSRI list above excludes the MAOI brews on purpose.
var PSYCHEDELICS_FOR_LITHIUM = PSYCHEDELICS_FOR_MEDS.concat(["ayahuasca", "jurema"]);
var LI_PSY = {
  lvl: "dangerous",
  en: "Lithium + psychedelic markedly lowers the seizure threshold — documented seizures and a genuinely dangerous combination",
  pt: "Lítio + psicodélico reduz muito o limiar convulsivo — convulsões documentadas e combinação genuinamente perigosa"
};
var SSRI_PSY = {
  lvl: "caution",
  en: "SSRIs blunt classic psychedelics — the danger is redosing into a much stronger experience as the SSRI wears off or is missed",
  pt: "ISRS atenuam psicodélicos clássicos — o risco é redosar e ter uma experiência muito mais forte quando o ISRS perde efeito ou é esquecido"
};
// Normalise every key to [a,b].sort().join("|") so lookups (which also sort) always hit.
function mkOverride() {
  var out = {};
  function put(a, b, val) {
    out[[a, b].sort().join("|")] = val;
  }
  Object.keys(COMBO_OVERRIDE_RAW).forEach(function (k) {
    var p = k.split("|");
    put(p[0], p[1], COMBO_OVERRIDE_RAW[k]);
  });
  PSYCHEDELICS_FOR_LITHIUM.forEach(function (psy) {
    put("med_lithium", psy, LI_PSY);
  });
  PSYCHEDELICS_FOR_MEDS.forEach(function (psy) {
    put("med_ssri", psy, SSRI_PSY);
  });
  return out;
}
var COMBO_OVERRIDE = mkOverride();

// ===== Property-based interaction engine (substance-specific) =====
// The properties of each substance are in its own file (mixing), those of the medicines in data/medicines.js.
function hasP(set, p) {
  return set.indexOf(p) >= 0;
}
function anyP(set, arr) {
  for (var i = 0; i < arr.length; i++) if (set.indexOf(arr[i]) >= 0) return true;
  return false;
}
// Each rule: test(a,b) on the two property sets (order-independent; called both ways), returns
// {sev, en, pt} when triggered. sev: 4 dangerous,3 unsafe,2 caution,1 lowrisk.
var RESP = ["resp", "resp_strong", "resp_mild"];
// Property families. The vocabulary has strong/mild variants; rules must reference the
// family, not just the strong member, or "mild" substances silently escape every rule.
var STIM_ANY = ["stim", "stim_mild"];
var OPIOID_ANY = ["opioid", "opioid_partial"];
var SEROT_ANY = ["sero_strong", "sero_mild"];
var QT_ANY = ["qt", "qt_strong"];
var DEPRESS_ANY = ["gaba", "resp", "resp_strong", "resp_mild", "opioid", "opioid_partial"];
var SERO_ANY = ["sero_strong", "sero_mild"];
var COMBO_RULES = [
  // ---- Respiratory / CNS depression stacks ----
  function (a, b) {
    if (anyP(a, ["resp", "resp_strong"]) && anyP(b, RESP))
      return {
        sev: 4,
        en: "Both suppress breathing — high risk of fatal respiratory depression",
        pt: "Ambos suprimem a respiração — alto risco de depressão respiratória fatal"
      };
  },
  function (a, b) {
    if (hasP(a, "opioid") && hasP(b, "gaba"))
      return {
        sev: 4,
        en: "Opioid + sedative — a leading cause of overdose death from stopped breathing",
        pt: "Opioide + sedativo — grande causa de morte por overdose por parada respiratória"
      };
  },
  function (a, b) {
    if (hasP(a, "gaba") && hasP(b, "gaba"))
      return {
        sev: 4,
        en: "Two CNS depressants — additive sedation, blackouts and overdose risk",
        pt: "Dois depressores do SNC — sedação aditiva, apagões e risco de overdose"
      };
  },
  function (a, b) {
    if (hasP(a, "opioid_partial") && anyP(b, ["gaba", "opioid", "resp"]))
      return {
        sev: 3,
        en: "Kratom adds opioid-like sedation — watch for slowed breathing",
        pt: "Kratom soma sedação opioide — observe respiração lenta"
      };
  },
  function (a, b) {
    if (hasP(a, "narrow_margin") && anyP(b, ["gaba", "resp", "resp_mild", "opioid"]))
      return {
        sev: 4,
        en: "GHB's razor-thin margin plus another depressant is frequently fatal",
        pt: "A margem mínima do GHB com outro depressor é frequentemente fatal"
      };
  },
  // ---- Serotonin syndrome ----
  function (a, b) {
    if (hasP(a, "maoi") && anyP(b, ["sero_strong", "sero_mild", "stim"]))
      return {
        sev: 4,
        en: "MAOI + serotonergic/stimulant — serotonin syndrome or hypertensive crisis",
        pt: "IMAO + serotoninérgico/estimulante — síndrome serotoninérgica ou crise hipertensiva"
      };
  },
  function (a, b) {
    if (hasP(a, "needs_maoi") && anyP(b, ["sero_strong", "stim"]))
      return {
        sev: 4,
        en: "Taken with its MAOI, adding a serotonergic drug risks serotonin syndrome",
        pt: "Tomado com seu IMAO, somar droga serotoninérgica arrisca síndrome serotoninérgica"
      };
  },
  function (a, b) {
    if (hasP(a, "sero_strong") && hasP(b, "sero_mild"))
      return {
        sev: 2,
        en: "Two serotonergic drugs — additive serotonin load and syndrome risk",
        pt: "Duas drogas serotoninérgicas — carga serotoninérgica aditiva e risco de síndrome"
      };
  },
  function (a, b) {
    if (hasP(a, "sero_strong") && hasP(b, "stim"))
      return {
        sev: 3,
        en: "Serotonergic drug plus a stimulant — serotonin syndrome and cardiovascular strain",
        pt: "Droga serotoninérgica com estimulante — síndrome serotoninérgica e sobrecarga cardiovascular"
      };
  },
  function (a, b) {
    if (hasP(a, "sero_strong") && hasP(b, "stim_mild"))
      return {
        sev: 2,
        en: "Mild stimulant adds to serotonergic load — watch heart rate and overheating",
        pt: "Estimulante leve soma à carga serotoninérgica — observe frequência cardíaca e superaquecimento"
      };
  },
  function (a, b) {
    if (hasP(a, "maoi") && hasP(b, "stim_mild"))
      return {
        sev: 3,
        en: "MAOI plus even a mild stimulant can raise blood pressure sharply",
        pt: "IMAO com estimulante mesmo leve pode elevar a pressão bruscamente"
      };
  },
  function (a, b) {
    if (hasP(a, "needs_maoi") && anyP(b, ["sero_mild", "stim_mild"]))
      return {
        sev: 3,
        en: "Taken with its MAOI, even a mild serotonergic or stimulant drug is risky",
        pt: "Tomado com seu IMAO, mesmo droga serotoninérgica ou estimulante leve é arriscada"
      };
  },
  function (a, b) {
    if (hasP(a, "sero_strong") && hasP(b, "sero_strong"))
      return {
        sev: 3,
        en: "Two strong serotonin drugs — serotonin syndrome risk",
        pt: "Duas drogas serotoninérgicas fortes — risco de síndrome serotoninérgica"
      };
  },
  // ---- Cardiovascular ----
  function (a, b) {
    if (anyP(a, ["qt", "qt_strong"]) && anyP(b, ["qt", "qt_strong", "vaso", "stim"]))
      return {
        sev: 3,
        en: "Combined arrhythmia / QT-prolongation risk — dangerous for the heart",
        pt: "Risco combinado de arritmia / prolongamento de QT — perigoso para o coração"
      };
  },
  function (a, b) {
    if (hasP(a, "vaso") && hasP(b, "vaso"))
      return {
        sev: 3,
        en: "Additive vasoconstriction and blood-pressure spikes; heart strain",
        pt: "Vasoconstrição aditiva e picos de pressão; sobrecarga cardíaca"
      };
  },
  function (a, b) {
    if (hasP(a, "stim") && hasP(b, "stim"))
      return {
        sev: 3,
        en: "Stacked stimulants — hypertension, arrhythmia and overheating risk",
        pt: "Estimulantes somados — risco de hipertensão, arritmia e superaquecimento"
      };
  },
  function (a, b) {
    if (hasP(a, "thermo") && anyP(b, ["stim", "thermo"]))
      return {
        sev: 3,
        en: "Compounded hyperthermia risk — dangerous in warm/active settings",
        pt: "Risco de hipertermia somado — perigoso em ambientes quentes/ativos"
      };
  },
  // ---- Opioid + stimulant (speedball) ----
  function (a, b) {
    if (hasP(a, "opioid") && hasP(b, "stim"))
      return {
        sev: 3,
        en: "Speedball: stimulant hides opioid overdose signs while straining the heart",
        pt: "Speedball: estimulante esconde sinais de overdose opioide e sobrecarrega o coração"
      };
  },
  function (a, b) {
    if (anyP(a, OPIOID_ANY) && hasP(b, "stim_mild"))
      return {
        sev: 2,
        en: "Mild stimulant can mask early opioid sedation; modest heart strain",
        pt: "Estimulante leve pode mascarar sedação opioide inicial; leve sobrecarga cardíaca"
      };
  },
  // ---- Inhalant cardiac sensitisation ----
  function (a, b) {
    if (hasP(a, "cardiosens") && anyP(b, ["stim", "stim_mild", "vaso", "vaso_mild"]))
      return {
        sev: 4,
        en: "Inhalant sensitises the heart to adrenaline — 'sudden sniffing death' risk",
        pt: "Inalante sensibiliza o coração à adrenalina — risco de 'morte súbita por inalação'"
      };
  },
  function (a, b) {
    if (hasP(a, "hypoxia") && anyP(b, ["resp", "resp_mild", "gaba", "opioid", "hypoxia"]))
      return {
        sev: 3,
        en: "Reduced oxygen plus a depressant — fainting and asphyxiation risk",
        pt: "Menos oxigênio mais depressor — risco de desmaio e asfixia"
      };
  },
  // ---- Nausea + sedation (aspiration) ----
  function (a, b) {
    if (hasP(a, "nausea") && anyP(b, ["gaba", "resp", "opioid", "resp_mild"]))
      return {
        sev: 3,
        en: "Vomiting while sedated — choking/aspiration risk; stay upright with a sitter",
        pt: "Vômito sedado — risco de engasgo/aspiração; fique sentado com acompanhante"
      };
  },
  // ---- Dissociative combos ----
  function (a, b) {
    if (hasP(a, "diss") && hasP(b, "diss"))
      return {
        sev: 3,
        en: "Two dissociatives — deep disorientation, airway and injury risk",
        pt: "Dois dissociativos — desorientação profunda, risco às vias aéreas e lesão"
      };
  },
  function (a, b) {
    if (hasP(a, "diss") && anyP(b, ["gaba", "opioid"]))
      return {
        sev: 3,
        en: "Dissociative blunts the gag reflex while a depressant sedates — aspiration risk",
        pt: "Dissociativo reduz o reflexo de vômito enquanto o depressor seda — risco de aspiração"
      };
  },
  // ---- Seizure threshold ----
  function (a, b) {
    if (hasP(a, "seizure") && anyP(b, DEPRESS_ANY.concat(QT_ANY, ["deliriant", "diss", "stim_mild"])))
      return {
        sev: 2,
        en: "One drug lowers the seizure threshold while the other burdens the CNS or heart — monitor and avoid stacking",
        pt: "Uma droga baixa o limiar convulsivo enquanto a outra sobrecarrega o SNC ou o coração — monitore e evite somar"
      };
  },
  function (a, b) {
    if (hasP(a, "qt_strong") && anyP(b, ["seizure", "sero_strong", "sero_mild", "thermo", "deliriant", "gaba"]))
      return {
        sev: 3,
        en: "Strong QT prolongation combined with another CNS or cardiac burden — arrhythmia risk",
        pt: "Forte prolongamento do QT somado a outra sobrecarga do SNC ou cardíaca — risco de arritmia"
      };
  },
  function (a, b) {
    if (hasP(a, "seizure") && anyP(b, ["stim", "seizure", "unpredictable"]))
      return { sev: 3, en: "Both can lower the seizure threshold", pt: "Ambos podem baixar o limiar convulsivo" };
  },
  // ---- Cannabis potentiation ----
  function (a, b) {
    if (hasP(a, "cannab") && hasP(b, "psych"))
      return {
        sev: 2,
        en: "Cannabis strongly potentiates psychedelics and can tip a trip toward anxiety",
        pt: "Cannabis potencia muito psicodélicos e pode levar a viagem à ansiedade"
      };
  },
  function (a, b) {
    if (hasP(a, "cannab") && anyP(b, STIM_ANY))
      return {
        sev: 2,
        en: "Cannabis plus a stimulant — racing heart, anxiety and panic are common",
        pt: "Cannabis com estimulante — coração acelerado, ansiedade e pânico são comuns"
      };
  },
  function (a, b) {
    if (hasP(a, "cannab") && hasP(b, "diss"))
      return { sev: 2, en: "Cannabis intensifies dissociation and disorientation", pt: "Cannabis intensifica dissociação e desorientação" };
  },
  function (a, b) {
    if (hasP(a, "cannab") && anyP(b, ["gaba"].concat(OPIOID_ANY)))
      return {
        sev: 2,
        en: "Added sedation and dizziness; watch breathing with opioids",
        pt: "Sedação e tontura adicionais; observe a respiração com opioides"
      };
  },
  // ---- Psychedelic + stimulant anxiety ----
  function (a, b) {
    if (anyP(a, ["psych", "psych_atypical"]) && anyP(b, ["psych", "psych_atypical"]))
      return {
        sev: 2,
        en: "Two psychedelics — unpredictable, intensified, longer experience",
        pt: "Dois psicodélicos — experiência imprevisível, intensificada e mais longa"
      };
  },
  function (a, b) {
    if (hasP(a, "psych") && anyP(b, ["stim", "stim_mild"]))
      return {
        sev: 2,
        en: "Stimulant can amplify anxiety and make a trip harder to manage",
        pt: "Estimulante pode amplificar ansiedade e dificultar o controle da viagem"
      };
  },
  function (a, b) {
    if (hasP(a, "psych") && anyP(b, ["gaba", "opioid", "diss"]))
      return {
        sev: 2,
        en: "Depressant/dissociative blunts and muddles the trip; impaired judgment",
        pt: "Depressor/dissociativo embota e confunde a viagem; juízo prejudicado"
      };
  },
  // ---- Stimulant + depressant masking ----
  function (a, b) {
    if (anyP(a, ["stim", "stim_mild"]) && anyP(b, ["gaba", "resp", "resp_mild"]))
      return {
        sev: 2,
        en: "Each masks the other — easy to over-take; strain plus delayed sedation",
        pt: "Um mascara o outro — fácil exagerar; sobrecarga e sedação atrasada"
      };
  },
  // ---- MDMA-specific: serotonergic + depressant blunts but adds dehydration/temp issues ----
  function (a, b) {
    if (hasP(a, "sero_strong") && anyP(b, ["gaba", "cannab", "diss"]))
      return {
        sev: 2,
        en: "Blunts the serotonergic drug's effects (risking re-dosing) while adding sedation and disorientation",
        pt: "Embota os efeitos da droga serotoninérgica (risco de redosar) e soma sedação e desorientação"
      };
  },
  // ---- Dissociative + stimulant: masks depth, cardiovascular ----
  function (a, b) {
    if (hasP(a, "diss") && anyP(b, ["stim", "stim_mild", "vaso", "sero_strong"]))
      return {
        sev: 2,
        en: "Stimulant masks dissociative depth; raised heart rate and disorientation",
        pt: "Estimulante mascara a profundidade dissociativa; frequência cardíaca e desorientação"
      };
  },
  // ---- Kappa-opioid (salvinorin/ibogaine) with anything intense ----
  function (a, b) {
    if (hasP(a, "kappa") && anyP(b, ["stim", "diss", "gaba", "sero_strong", "psych"]))
      return {
        sev: 2,
        en: "Intense, disorienting and unpredictable; physical-safety risk during peak",
        pt: "Intenso, desorientador e imprevisível; risco de segurança física no pico"
      };
  },
  // ---- Deliriant (muscimol) + other CNS-active ----
  function (a, b) {
    if (
      hasP(a, "deliriant") &&
      anyP(
        b,
        STIM_ANY.concat(OPIOID_ANY, SEROT_ANY, [
          "diss",
          "psych",
          "psych_atypical",
          "gaba",
          "cannab",
          "maoi",
          "deliriant",
          "kappa",
          "cardiosens",
          "hypoxia"
        ])
      )
    )
      return {
        sev: 2,
        en: "Unpredictable deliriant effects compounded with another active drug — worsened confusion and loss of control",
        pt: "Efeitos delirantes imprevisíveis somados a outra droga ativa — confusão piorada e perda de controle"
      };
  },
  // ---- 5-MeO-DMT atypical: powerful, low margin for combos ----
  function (a, b) {
    if (hasP(a, "psych_atypical") && anyP(b, STIM_ANY.concat(OPIOID_ANY, ["diss", "gaba", "cannab", "psych", "vaso", "vaso_mild"])))
      return {
        sev: 2,
        en: "5-MeO-DMT is overwhelming on its own; combining adds unpredictable risk",
        pt: "5-MeO-DMT já é avassalador sozinho; combinar adiciona risco imprevisível"
      };
  },
  // ---- nicotine/rape mild stimulant residual with cardio drugs ----
  function (a, b) {
    if (hasP(a, "vaso_mild") && anyP(b, ["vaso", "qt", "stim"]))
      return { sev: 2, en: "Adds modestly to cardiovascular load", pt: "Soma moderadamente à carga cardiovascular" };
  },
  // ---- Mild stimulant additive with stronger stimulant ----
  function (a, b) {
    if (hasP(a, "stim_mild") && hasP(b, "stim"))
      return { sev: 2, en: "Adds to stimulation, heart rate and jitteriness", pt: "Soma estimulação, frequência cardíaca e agitação" };
  },
  // ---- Serotonergic empathogen + opioid ----
  function (a, b) {
    if (hasP(a, "sero_strong") && anyP(b, ["opioid", "opioid_partial"]))
      return {
        sev: 2,
        en: "Watch breathing and serotonergic load; opioid sedation can sneak up",
        pt: "Observe respiração e carga serotoninérgica; a sedação opioide pode surpreender"
      };
  },
  // Fallback, kept last on purpose: it must set severity without stealing the wording
  // from a more specific rule that scores the same.
  function (a, b) {
    if (hasP(a, "unpredictable") && b.length > 0)
      return {
        sev: 2,
        en: "One of these has unpredictable, batch-to-batch effects — any combination compounds that uncertainty",
        pt: "Uma destas tem efeitos imprevisíveis, que variam por lote — qualquer combinação amplia essa incerteza"
      };
  }
];
// Re-dosing is not a generic hazard: for several substances it IS the characteristic
// way people die, and the reason differs each time. The generic "wait and assess" line
// cannot carry that, so these are curated. A REDOSE entry can only RAISE the level that
// COMBO_FLOOR and the property engine already produced, never lower it.
var REDOSE = {
  ghb: {
    lvl: "dangerous",
    en: "The classic GHB death. It feels like nothing is happening, so a second dose goes down, then both land at once. Never top up inside 2 hours, never after alcohol, and never let the person “sleep it off” unattended.",
    pt: "A morte clássica por GHB. Parece que nada está acontecendo, então vem a segunda dose, e as duas fazem efeito juntas. Nunca reforçar em menos de 2 horas, nunca depois de álcool, e nunca deixar a pessoa “dormir para passar” sozinha."
  },
  fentanyl: {
    lvl: "dangerous",
    en: "Re-dosing before the first dose has fully peaked is the most common fatal pattern with fentanyl. Wait, and keep naloxone within arm’s reach.",
    pt: "Reforçar antes de a primeira dose atingir o pico é o padrão fatal mais comum com fentanil. Espere, e mantenha naloxona ao alcance da mão."
  },
  lean: {
    lvl: "dangerous",
    en: "Lean takes 30–60 minutes to come on and is poured by the cup, so the second pour usually happens before the first has landed. Both then peak together.",
    pt: "O lean leva 30–60 minutos para subir e é servido em copo, então o segundo costuma ser servido antes de o primeiro agir. Os dois atingem o pico juntos."
  },
  datura: {
    lvl: "dangerous",
    en: "People re-dose deliriants because they cannot remember taking the first dose. Alkaloid content varies enormously between plants, so a second dose is not a known quantity.",
    pt: "As pessoas repetem deliriantes porque não lembram de ter tomado a primeira dose. O teor de alcaloides varia enormemente entre plantas, então a segunda dose não é quantidade conhecida."
  },
  mdma: {
    lvl: "unsafe",
    en: "A second dose returns a fraction of the effect and most of the neurotoxicity and comedown. If re-dosing at all: no later than 2 hours after the first, and no more than half of it.",
    pt: "A segunda dose devolve uma fração do efeito e quase toda a neurotoxicidade e ressaca. Se for redosar: no máximo 2 horas após a primeira, e no máximo metade dela."
  },
  cocaine: {
    lvl: "unsafe",
    en: "Cocaine drives compulsive re-dosing while cardiac strain accumulates faster than the high returns. Risk rises across the night even as the effect fades.",
    pt: "A cocaína leva a redosagem compulsiva enquanto a sobrecarga cardíaca acumula mais rápido do que o efeito volta. O risco sobe ao longo da noite mesmo com o efeito sumindo."
  },
  alcohol: {
    lvl: "unsafe",
    en: "Blood alcohol keeps climbing for 30–90 minutes after the last drink, so how you feel now is not where you will end up. Pace by the clock, not by feel.",
    pt: "O álcool no sangue continua subindo por 30–90 minutos depois do último gole, então como você se sente agora não é onde vai parar. Meça o ritmo pelo relógio, não pela sensação."
  },
  kanna: {
    lvl: "caution",
    en: "Tolerance to kanna builds fast and a second dose mostly adds sedation, nausea and headache rather than more mood lift. The dose that does nothing is usually the wrong product strength, not too little powder — raw powder and concentrated extracts differ roughly tenfold.",
    pt: "A tolerância à kanna sobe rápido e uma segunda dose soma sobretudo sedação, náusea e dor de cabeça, não mais elevação de humor. A dose que não faz nada costuma ser força errada de produto, não pó de menos — pó bruto e extratos concentrados diferem cerca de dez vezes."
  },
  lsd: {
    lvl: "caution",
    en: "Tolerance is immediate and near-total: a second dose taken the same day mostly adds body load and anxiety rather than effect. Waiting will not rescue a dose that feels weak.",
    pt: "A tolerância é imediata e quase total: uma segunda dose no mesmo dia adiciona sobretudo carga corporal e ansiedade, não efeito. Esperar não vai salvar uma dose que parece fraca."
  }
};
REDOSE.psilocybin = REDOSE.lsd;
REDOSE.mescaline = REDOSE.lsd;
REDOSE.mal = REDOSE.lsd;
REDOSE.oxi = REDOSE.cocaine;
REDOSE.crack = REDOSE.cocaine;
function evalCombo(idA, idB) {
  var A = PROPS[idA] || [],
    B = PROPS[idB] || [];
  var best = null;
  for (var i = 0; i < COMBO_RULES.length; i++) {
    var r = COMBO_RULES[i](A, B) || COMBO_RULES[i](B, A);
    if (r && (!best || r.sev > best.sev)) best = r;
  }
  return best; // may be null
}
// A rule can only warn: none of them may call a pair low risk.
var SEV_TO_LVL = { 4: "dangerous", 3: "unsafe", 2: "caution" };

// Human-readable labels for interaction-relevant properties (for the "show mechanism" view)
var PROP_LABELS = {
  narrow_margin: { en: "very small gap between dose and overdose", pt: "margem mínima entre dose e overdose" },
  nmda_anti: { en: "NMDA antagonist", pt: "antagonista NMDA" },
  resp: { en: "respiratory depressant", pt: "depressor respiratório" },
  resp_strong: { en: "strong respiratory depressant", pt: "forte depressor respiratório" },
  resp_mild: { en: "mild respiratory depressant", pt: "leve depressor respiratório" },
  opioid: { en: "opioid", pt: "opioide" },
  opioid_partial: { en: "partial opioid", pt: "opioide parcial" },
  gaba: { en: "GABAergic depressant", pt: "depressor GABAérgico" },
  sero_strong: { en: "strongly serotonergic", pt: "fortemente serotoninérgico" },
  sero_mild: { en: "mildly serotonergic", pt: "levemente serotoninérgico" },
  maoi: { en: "MAO inhibitor", pt: "inibidor de MAO" },
  needs_maoi: { en: "taken with an MAOI", pt: "tomado com IMAO" },
  stim: { en: "stimulant", pt: "estimulante" },
  stim_mild: { en: "mild stimulant", pt: "estimulante leve" },
  vaso: { en: "vasoconstrictor", pt: "vasoconstritor" },
  vaso_mild: { en: "mild vasoconstrictor", pt: "vasoconstritor leve" },
  qt: { en: "QT-prolonging", pt: "prolonga o QT" },
  qt_strong: { en: "strongly QT-prolonging", pt: "prolonga muito o QT" },
  thermo: { en: "raises body temperature", pt: "eleva a temperatura" },
  diss: { en: "dissociative", pt: "dissociativo" },
  psych: { en: "serotonergic psychedelic", pt: "psicodélico serotoninérgico" },
  psych_atypical: { en: "atypical psychedelic", pt: "psicodélico atípico" },
  cannab: { en: "cannabinoid", pt: "canabinoide" },
  nausea: { en: "causes nausea/vomiting", pt: "causa náusea/vômito" },
  cardiosens: { en: "sensitises the heart", pt: "sensibiliza o coração" },
  hypoxia: { en: "reduces oxygen", pt: "reduz oxigênio" },
  seizure: { en: "lowers seizure threshold", pt: "reduz limiar convulsivo" },
  kappa: { en: "kappa-opioid", pt: "kappa-opioide" },
  deliriant: { en: "deliriant", pt: "delirante" },
  neurotoxic: { en: "neurotoxic", pt: "neurotóxico" },
  potent: { en: "extremely potent", pt: "extremamente potente" },
  adulterant: { en: "often adulterated", pt: "frequentemente adulterado" },
  amnesia: { en: "causes amnesia", pt: "causa amnésia" },
  short_redose: { en: "invites redosing", pt: "induz a redosar" },
  unpredictable: { en: "unpredictable potency", pt: "potência imprevisível" },
  b12: { en: "depletes B12", pt: "esgota B12" },
  potent_benzo: { en: "potent benzodiazepine", pt: "benzodiazepínico potente" }
};
// Build a short mechanism explanation by listing each substance's notable interaction properties.
function comboMechanism(idA, idB, subs, lang) {
  var A = PROPS[idA] || [],
    B = PROPS[idB] || [];
  function lab(p) {
    var o = PROP_LABELS[p];
    return o ? o[lang] : p;
  }
  function topProps(arr) {
    return arr.slice(0, 4).map(lab);
  }
  var nameA = (
    subs.find(function (x) {
      return x.id === idA;
    }) || {}
  ).name;
  nameA = nameA ? nameA[lang] : idA;
  var nameB = (
    subs.find(function (x) {
      return x.id === idB;
    }) || {}
  ).name;
  nameB = nameB ? nameB[lang] : idB;
  // find shared property kinds (overlap in broad family)
  var fam = function (p) {
    if (["resp", "resp_strong", "resp_mild", "gaba", "opioid", "opioid_partial"].indexOf(p) >= 0) return "depressant";
    if (["sero_strong", "sero_mild", "maoi", "needs_maoi"].indexOf(p) >= 0) return "serotonergic";
    if (["stim", "stim_mild", "vaso", "vaso_mild", "qt", "qt_strong", "thermo"].indexOf(p) >= 0) return "cardio/stimulant";
    if (["diss"].indexOf(p) >= 0) return "dissociative";
    if (["seizure"].indexOf(p) >= 0) return "seizure-lowering";
    return null;
  };
  var famA = {},
    famB = {};
  A.forEach(function (p) {
    var f = fam(p);
    if (f) famA[f] = true;
  });
  B.forEach(function (p) {
    var f = fam(p);
    if (f) famB[f] = true;
  });
  var shared = Object.keys(famA).filter(function (f) {
    return famB[f];
  });
  return { a: { name: nameA, props: topProps(A) }, b: { name: nameB, props: topProps(B) }, shared: shared };
}

// Substances whose narrow margin / lethality raises the floor of ANY combination.
// floor = minimum severity; note = appended reason explaining why.
var COMBO_FLOOR = {
  oxycodone: {
    floor: "unsafe",
    en: "oxycodone strongly depresses breathing and is highly addictive",
    pt: "a oxicodona deprime fortemente a respiração e é muito viciante"
  },
  morphine: { floor: "unsafe", en: "morphine strongly depresses breathing", pt: "a morfina deprime fortemente a respiração" },
  lean: {
    floor: "unsafe",
    en: "lean stacks two respiratory depressants and naloxone reverses only one of them",
    pt: "o lean empilha dois depressores respiratórios e a naloxona reverte apenas um deles"
  },
  methadone: {
    floor: "unsafe",
    en: "methadone accumulates over days and prolongs QT",
    pt: "a metadona acumula ao longo de dias e prolonga o QT"
  },
  fentanyl: {
    floor: "dangerous",
    en: "fentanyl is extremely potent (≈2mg can be lethal) and a common hidden adulterant",
    pt: "o fentanil é extremamente potente (≈2mg pode ser letal) e um adulterante oculto comum"
  },
  ghb: {
    floor: "unsafe",
    en: "GHB has a razor-thin margin between dose and overdose",
    pt: "o GHB tem uma margem mínima entre dose e overdose"
  },
  heroin: {
    floor: "unsafe",
    en: "heroin’s purity is unpredictable and overdose risk is high",
    pt: "a pureza da heroína é imprevisível e o risco de overdose é alto"
  },
  oxi: { floor: "unsafe", en: "oxi is heavily adulterated with toxic solvents", pt: "o oxi é muito adulterado com solventes tóxicos" },
  crack: { floor: "unsafe", en: "crack causes intense cardiovascular strain", pt: "o crack causa forte sobrecarga cardiovascular" },
  flunitrazepam: {
    floor: "unsafe",
    en: "flunitrazepam strongly deepens sedation and amnesia",
    pt: "o flunitrazepam aprofunda muito a sedação e a amnésia"
  }
};
var COMBO_RANK = { lowrisk: 0, unknown: 1, caution: 2, unsafe: 3, dangerous: 4 };
function applyFloor(base, idA, idB) {
  // Find the strongest floor among the two substances.
  var strongest = null;
  [idA, idB].sort().forEach(function (id) {
    // sort() => same result whichever way the pair is passed
    var f = COMBO_FLOOR[id];
    if (f && (!strongest || COMBO_RANK[f.floor] > COMBO_RANK[strongest.floor])) strongest = f;
  });
  if (!strongest) return base;
  // If the floor raises the level above the base, bump it and explain why.
  if (COMBO_RANK[strongest.floor] > COMBO_RANK[base.lvl]) {
    return { lvl: strongest.floor, en: base.en + " — raised because " + strongest.en, pt: base.pt + " — elevado porque " + strongest.pt };
  }
  return base;
}
function comboForRules(idA, idB, subs) {
  if (idA === idB) {
    // Re-dosing still has to respect COMBO_FLOOR. Previously this returned early, so
    // re-dosing fentanyl or GHB -- the two substances where re-dosing most often kills --
    // showed the same mild "caution" as re-dosing caffeine.
    var rd = applyFloor(
      {
        lvl: "caution",
        en: "Re-dosing increases risk — wait and assess before taking more",
        pt: "Redosar aumenta o risco — espere e avalie antes de tomar mais"
      },
      idA,
      idB
    );
    // A substance stacked on itself is still a real pharmacological load: doubling a
    // serotonergic stimulant is not the same class of risk as a second coffee. Take the
    // engine's verdict when it is stronger, same as for curated overrides.
    // ...but capped at "unsafe". The rules were written for two DIFFERENT drugs, so
    // "two GABAergics" firing on alcohol+alcohol would label a second drink "dangerous"
    // and train people to ignore the label. COMBO_FLOOR can still reach "dangerous" on
    // its own for the substances where re-dosing genuinely kills (fentanyl, GHB).
    var rev = evalCombo(idA, idB);
    if (rev) {
      var lv = SEV_TO_LVL[rev.sev];
      if (COMBO_RANK[lv] > COMBO_RANK["unsafe"]) lv = "unsafe";
      if (COMBO_RANK[lv] > COMBO_RANK[rd.lvl]) {
        rd = { lvl: lv, en: rd.en + " — also: " + rev.en, pt: rd.pt + " — também: " + rev.pt };
      }
    }
    var cur = REDOSE[idA];
    if (cur) {
      rd = { lvl: COMBO_RANK[cur.lvl] > COMBO_RANK[rd.lvl] ? cur.lvl : rd.lvl, en: cur.en, pt: cur.pt };
    }
    return rd;
  }
  var ok = [idA, idB].sort().join("|");
  var base;
  if (COMBO_OVERRIDE[ok]) {
    // Curated named combo supplies the wording, but it must never DOWNGRADE the
    // mechanical engine. If the engine finds a stronger hazard, the level is
    // raised and the engine's reason is appended. Curation can add nuance,
    // never remove a warning.
    base = COMBO_OVERRIDE[ok];
    var evx = evalCombo(idA, idB);
    if (evx && COMBO_RANK[SEV_TO_LVL[evx.sev]] > COMBO_RANK[base.lvl]) {
      base = { lvl: SEV_TO_LVL[evx.sev], en: base.en + " — also: " + evx.en, pt: base.pt + " — também: " + evx.pt };
    }
  } else {
    var ev = evalCombo(idA, idB);
    if (ev) {
      base = { lvl: SEV_TO_LVL[ev.sev], en: ev.en, pt: ev.pt };
    } else {
      // No rule fired. That says something about the rules, nothing about the pair.
      base = {
        lvl: "unknown",
        en: "This guide has no adequate evidence on this pair. That is not a sign of safety: it means nobody has checked it well enough to say",
        pt: "Este guia não tem evidência suficiente sobre esta dupla. Isso não é sinal de segurança: significa que ninguém a verificou bem o bastante para dizer"
      };
    }
  }
  return applyFloor(base, idA, idB);
}

// ===== Pair floor =====
// Verdicts checked one by one against TripSit's combination chart. Where theirs was
// stricter and the reason held up, the pair is listed here. This only ever RAISES a
// verdict: if the engine above already returns something stronger, that one is kept.
var PAIR_FLOOR_RAW = [
  {
    a: ["cocaine", "crack", "oxi"],
    b: ["heroin", "morphine", "oxycodone", "codeine", "lean", "fentanyl", "methadone", "kratom"],
    lvl: "dangerous",
    en: "The stimulant hides how slow breathing has become. When it wears off first, the opioid can stop breathing.",
    pt: "O estimulante esconde o quanto a respiração ficou lenta. Quando ele passa primeiro, o opioide pode parar a respiração."
  },
  {
    a: ["cocaine", "crack", "oxi", "amphetamine", "vyvanse", "methamphetamine", "med_stim"],
    b: ["tramadol"],
    lvl: "dangerous",
    en: "Tramadol lowers the seizure threshold and raises serotonin; with a stimulant that means seizures, serotonin syndrome and heart strain together.",
    pt: "O tramadol baixa o limiar convulsivo e eleva a serotonina; com um estimulante isso significa convulsão, síndrome serotoninérgica e sobrecarga cardíaca ao mesmo tempo."
  },
  {
    a: ["ketamine"],
    b: [
      "alcohol",
      "diphenhydramine",
      "datura",
      "tramadol",
      "kratom",
      "heroin",
      "morphine",
      "oxycodone",
      "codeine",
      "lean",
      "fentanyl",
      "methadone"
    ],
    lvl: "dangerous",
    en: "Vomiting while too sedated to protect the airway. Choking is the documented cause of death in these mixes.",
    pt: "Vômito com a pessoa sedada demais para proteger as vias aéreas. O engasgo é a causa de morte documentada nessas misturas."
  },
  {
    a: ["dxm"],
    b: ["alcohol", "ghb", "kratom", "heroin", "morphine", "oxycodone", "codeine", "lean", "fentanyl", "methadone"],
    lvl: "dangerous",
    en: "Stacked sedation: slowed breathing plus a blunted gag reflex, so vomit is not cleared.",
    pt: "Sedação somada: respiração mais lenta e reflexo de vômito reduzido, então o vômito não é expelido."
  },
  {
    a: ["dxm"],
    b: ["med_ssri", "med_snri", "kanna", "tramadol", "med_lithium"],
    lvl: "dangerous",
    en: "DXM is strongly serotonergic — this is one of the best-documented routes to serotonin syndrome.",
    pt: "O DXM é fortemente serotoninérgico — esta é uma das rotas mais documentadas para a síndrome serotoninérgica."
  },
  {
    a: ["dxm"],
    b: ["pcp"],
    lvl: "dangerous",
    en: "Two dissociatives at once: deep confusion, loss of the airway and injury.",
    pt: "Dois dissociativos ao mesmo tempo: confusão profunda, perda das vias aéreas e lesão."
  },
  {
    a: ["tramadol"],
    b: [
      "heroin",
      "morphine",
      "oxycodone",
      "codeine",
      "lean",
      "fentanyl",
      "methadone",
      "kratom",
      "pcp",
      "datura",
      "med_lithium",
      "med_ssri",
      "med_snri",
      "kanna"
    ],
    lvl: "dangerous",
    en: "Tramadol is an opioid and a serotonergic drug at once: breathing, seizures and serotonin syndrome all stack. Kratom sold laced with its metabolite has killed.",
    pt: "O tramadol é opioide e serotoninérgico ao mesmo tempo: respiração, convulsões e síndrome serotoninérgica se somam. Kratom vendido com seu metabólito já matou."
  },
  {
    a: ["tramadol"],
    b: ["psilocybin", "lsd", "dmt", "cb2"],
    lvl: "unsafe",
    en: "Both raise serotonin and tramadol lowers the seizure threshold.",
    pt: "Ambos elevam a serotonina e o tramadol baixa o limiar convulsivo."
  },
  {
    a: ["mdma"],
    b: ["med_lithium"],
    lvl: "dangerous",
    en: "Lithium with MDMA markedly lowers the seizure threshold — documented seizures.",
    pt: "Lítio com MDMA reduz muito o limiar convulsivo — convulsões documentadas."
  },
  {
    a: ["datura"],
    b: ["alcohol", "ghb"],
    lvl: "dangerous",
    en: "An unpredictable poison plus a depressant: delirium with no memory of it, while breathing slows.",
    pt: "Um veneno imprevisível mais um depressor: delírio sem memória dele, enquanto a respiração fica mais lenta."
  },
  {
    a: ["datura"],
    b: [
      "benzodiazepines",
      "clonazepam",
      "flunitrazepam",
      "zolpidem",
      "heroin",
      "morphine",
      "oxycodone",
      "codeine",
      "lean",
      "fentanyl",
      "methadone",
      "kratom",
      "dxm",
      "med_maoi",
      "ayahuasca",
      "jurema"
    ],
    lvl: "unsafe",
    en: "Datura strength is unpredictable and the toxic amount is close to the active one; anything sedating makes the delirium harder to manage.",
    pt: "A força da datura é imprevisível e a quantidade tóxica é próxima da ativa; qualquer sedativo torna o delírio mais difícil de manejar."
  },
  {
    a: ["diphenhydramine"],
    b: ["med_ssri", "med_snri", "kanna"],
    lvl: "dangerous",
    en: "In large amounts diphenhydramine also raises serotonin; ordinary allergy doses are not reported to.",
    pt: "Em grandes quantidades a difenidramina também eleva a serotonina; doses comuns para alergia não têm esse relato."
  },
  {
    a: ["datura"],
    b: ["med_ssri", "med_snri", "kanna"],
    lvl: "dangerous",
    en: "Antimuscarinic delirium on top of an antidepressant: the signs overlap with serotonin syndrome, so the wrong treatment can be given, and some antidepressants add to the anticholinergic load.",
    pt: "Delírio antimuscarínico somado a um antidepressivo: os sinais se confundem com os da síndrome serotoninérgica, então o tratamento errado pode ser dado, e alguns antidepressivos somam carga anticolinérgica."
  },
  {
    a: ["med_maoi"],
    b: ["diphenhydramine"],
    lvl: "unsafe",
    en: "MAOIs slow the breakdown of antihistamines, deepening sedation and confusion.",
    pt: "IMAOs retardam a degradação de anti-histamínicos, aprofundando sedação e confusão."
  },
  {
    a: ["med_maoi"],
    b: ["alcohol"],
    lvl: "unsafe",
    en: "Beer and wine carry tyramine, which an MAOI cannot clear — blood pressure can spike dangerously.",
    pt: "Cerveja e vinho contêm tiramina, que o IMAO não consegue eliminar — a pressão pode disparar perigosamente."
  },
  {
    a: ["pcp"],
    b: ["ghb", "5meo_dmt"],
    lvl: "dangerous",
    en: "Unpredictable agitation and sedation together: the airway is at risk and the person cannot be reasoned with.",
    pt: "Agitação imprevisível e sedação juntas: as vias aéreas ficam em risco e não há como argumentar com a pessoa."
  },
  {
    a: ["kratom"],
    b: [
      "benzodiazepines",
      "clonazepam",
      "flunitrazepam",
      "zolpidem",
      "heroin",
      "morphine",
      "oxycodone",
      "codeine",
      "lean",
      "fentanyl",
      "methadone",
      "alcohol",
      "ghb"
    ],
    lvl: "dangerous",
    en: "Kratom acts on the same receptor as opioids; with another depressant breathing slows the same way.",
    pt: "O kratom age no mesmo receptor dos opioides; com outro depressor a respiração fica lenta do mesmo jeito."
  },
  {
    a: ["kratom"],
    b: ["cocaine"],
    lvl: "unsafe",
    en: "Opioid-like sedation under a stimulant is easy to miss until breathing is already slow.",
    pt: "A sedação de tipo opioide sob um estimulante passa despercebida até a respiração já estar lenta."
  }
];
var PAIR_FLOOR = (function () {
  var m = {};
  PAIR_FLOOR_RAW.forEach(function (r) {
    r.a.forEach(function (x) {
      r.b.forEach(function (y) {
        if (x === y) return;
        var k = [x, y].sort().join("|");
        // If two rules cover the same pair, the stronger one wins.
        if (!m[k] || COMBO_RANK[r.lvl] > COMBO_RANK[m[k].lvl]) m[k] = r;
      });
    });
  });
  return m;
})();
function comboFor(idA, idB, subs) {
  var base = comboForRules(idA, idB, subs);
  var f = PAIR_FLOOR[[idA, idB].sort().join("|")];
  if (!f || COMBO_RANK[base.lvl] >= COMBO_RANK[f.lvl]) return base;
  return { lvl: f.lvl, en: f.en, pt: f.pt };
}
