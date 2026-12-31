/* ===== Long-term harm and risk model ===== */
var CHRONIC_KIND = {
  tissue: { en: "Tissue destruction", pt: "Destruição de tecido" },
  organ: { en: "Organ damage", pt: "Dano a órgão" },
  neuro: { en: "Nervous system", pt: "Sistema nervoso" },
  cardio: { en: "Heart & circulation", pt: "Coração e circulação" },
  resp: { en: "Lungs & airways", pt: "Pulmões e vias aéreas" },
  dental: { en: "Teeth & mouth", pt: "Dentes e boca" },
  endocrine: { en: "Hormones & gut", pt: "Hormônios e intestino" },
  vascular: { en: "Blood vessels", pt: "Vasos sanguíneos" },
  perceptual: { en: "Perception", pt: "Percepção" },
  none: { en: "None documented", pt: "Nenhum documentado" },
  unknown: { en: "Not studied", pt: "Não estudado" }
};

var LASTING_REASON = {
  hppd: {
    en: "HPPD is uncommon and usually mild; lasting psychosis is very rare in people with no personal or family history",
    pt: "HPPD é incomum e geralmente leve; psicose duradoura é muito rara em quem não tem histórico pessoal ou familiar"
  },
  psychosis: {
    en: "Uncommon overall, but markedly more likely with a personal or family history of psychosis",
    pt: "Incomum no geral, mas muito mais provável com histórico pessoal ou familiar de psicose"
  },
  stimpsych: {
    en: "Uncommon with occasional use; heavy or frequent use can cause lasting paranoia or psychosis",
    pt: "Incomum com uso ocasional; uso pesado ou frequente pode causar paranoia ou psicose duradoura"
  },
  dopaminergic: {
    en: "Well-documented dopaminergic neurotoxicity, but mainly from heavy, repeated, high-dose use",
    pt: "Neurotoxicidade dopaminérgica bem documentada, mas sobretudo por uso pesado, repetido e em altas doses"
  },
  serotonergic: {
    en: "Possible lasting serotonergic changes; risk rises sharply with frequent or high-dose use",
    pt: "Possíveis alterações serotoninérgicas duradouras; risco sobe muito com uso frequente ou em altas doses"
  },
  dissoc: {
    en: "Rare with occasional use; heavy use links to lasting memory and cognitive effects and psychosis risk",
    pt: "Raro com uso ocasional; uso pesado liga-se a efeitos de memória e cognição duradouros e risco de psicose"
  },
  b12: {
    en: "Only from repeated or heavy use, which depletes vitamin B12 and can cause nerve damage",
    pt: "Apenas por uso repetido ou pesado, que esgota a vitamina B12 e pode causar dano neural"
  },
  benzo_cog: {
    en: "Mainly from long-term daily use; occasional use rarely causes lasting impairment",
    pt: "Sobretudo por uso diário prolongado; uso ocasional raramente causa comprometimento duradouro"
  },
  alcohol_cog: {
    en: "From chronic heavy drinking over years; light use carries little lasting risk",
    pt: "Por consumo pesado crônico ao longo de anos; uso leve traz pouco risco duradouro"
  },
  opioid_cog: {
    en: "Uncommon; chronic dependence may cause lasting cognitive or mood effects",
    pt: "Incomum; dependência crônica pode causar efeitos cognitivos ou de humor duradouros"
  },
  solvent: {
    en: "Repeated solvent exposure can cause lasting, sometimes permanent, neurological damage",
    pt: "Exposição repetida a solventes pode causar dano neurológico duradouro, às vezes permanente"
  },
  deliriant: {
    en: "Little lasting harm at normal doses; the delirium and confusion are acute, not permanent",
    pt: "Pouco dano duradouro em doses normais; o delírio e a confusão são agudos, não permanentes"
  },
  none: { en: "No well-documented lasting psychological harm", pt: "Sem dano psicológico duradouro bem documentado" }
};
function riskProfile(sub, lang, di) {
  if (di === undefined) di = 2;
  var dm = sub.doses[di].m;
  var cardio = dm[15],
    body = dm[14],
    comedown = dm[19],
    sed = dm[13];
  var phys = Math.round((cardio + body + comedown) / 3);
  // Baseline (substance-intrinsic) acute toxicity: hand-verified score (0-5), not inferred from prose.
  var toxBase = sub.meta.toxScore !== undefined ? sub.meta.toxScore : 2;
  // Acute toxicity scales with dose: low dose ~ -2, med ~ -1, high = full baseline
  var toxAdj = [-2, -1, 0][di];
  var tox = Math.max(0, Math.min(5, toxBase + toxAdj));
  // floor: if a substance is intrinsically dangerous, even low dose keeps a minimum
  if (toxBase >= 5) tox = Math.max(tox, di === 0 ? 2 : di === 1 ? 3 : 5);
  else if (toxBase >= 4) tox = Math.max(tox, di === 0 ? 3 : di === 1 ? 3 : 4);
  // Dependence: intrinsic to the substance but the acute per-use pull rises with dose
  var depBase = sub.meta.dep;
  var dep = Math.max(0, Math.min(5, depBase - [2, 1, 0][di]));
  if (depBase >= 4) dep = Math.max(dep, di === 0 ? 2 : di === 1 ? 3 : depBase);
  phys = Math.max(0, Math.min(5, phys));
  var L = lang === "pt";
  var doseWord = L ? ["dose baixa", "dose média", "dose alta"][di] : ["low dose", "medium dose", "high dose"][di];
  // Where the levels have names of their own, as with fentanyl, none of them is a "low dose" to be called lower risk.
  var named = !!sub.doses[di].name,
    at = named ? "" : (L ? " em " : " at ") + doseWord;
  // Physical reason
  var physR;
  var mx = Math.max(cardio, body, comedown);
  if (phys <= 1) {
    physR = (L ? "Carga corporal leve" : "Light bodily load") + at;
  } else {
    var parts = [];
    if (cardio >= 3) parts.push(L ? "forte carga cardiovascular" : "high cardiovascular strain");
    if (sed >= 4) parts.push(L ? "sedação intensa" : "heavy sedation");
    if (body >= 3) parts.push(L ? "desconforto corporal" : "body load");
    if (comedown >= 3) parts.push(L ? "descida pesada" : "harsh comedown");
    if (!parts.length) {
      if (mx === cardio) parts.push(L ? "carga cardiovascular" : "cardiovascular load");
      else if (mx === body) parts.push(L ? "carga corporal" : "body load");
      else parts.push(L ? "descida" : "comedown");
    }
    physR = (L ? "Sobretudo por " : "Mainly from ") + parts.slice(0, 2).join(L ? " e " : " & ") + at;
  }
  // Toxicity reason
  var rawTox = (lang === "pt" ? sub.meta.toxicity.pt || sub.meta.toxicity.en : sub.meta.toxicity.en) || "";
  var toxR = rawTox.split(/[;—]/)[0].trim();
  if (!L && /^(very high|high|extremely high|moderate|low|very low|serious|severe|dangerous|variable)\.?$/i.test(toxR))
    toxR = toxR.replace(/\.$/, "") + " toxicity risk";
  if (L) {
    // Portuguese: name what is high or low ("toxicidade", "margem de segurança"), as the English does
    toxR = toxR
      .replace(/^Baixa agudamente$/, "Toxicidade aguda baixa")
      .replace(/\bsozinh[oa]\b/, "em uso isolado")
      .replace(/^(Alta|Baixa) margem(?! de segurança)/, "$1 margem de segurança")
      .replace(/^Margem extremamente alta/, "Margem de segurança extremamente alta");
    if (
      /^(muito alta|alta|extremamente alta|moderada|baixa|muito baixa|séria|grave|perigos[ao]|variável|não estudada)(?=$|\.$| em | e )/i.test(
        toxR
      )
    )
      toxR =
        "Toxicidade " +
        toxR
          .replace(/\.$/, "")
          .replace(/^Perigoso/, "perigosa")
          .replace(/^./, function (c) {
            return c.toLowerCase();
          });
  }
  var isSeverityClause = L || /(toxicity risk|safety margin|safety|narrow|risk|dangerous|moderate)/i.test(toxR);
  if (!named && di < 2 && tox < toxBase && isSeverityClause) {
    toxR = (L ? "Risco menor em " : "Lower risk at ") + doseWord + " — " + toxR.charAt(0).toLowerCase() + toxR.slice(1);
  } else if (!named && di < 2 && tox < toxBase) {
    toxR = toxR + (L ? " (menor em " + doseWord + ")" : " (lower risk at " + doseWord + ")");
  }
  // Dependence reason
  var depR;
  var tol = (lang === "pt" ? sub.meta.tolerance.pt || sub.meta.tolerance.en : sub.meta.tolerance.en) || "";
  if (dep <= 1) {
    depR = L ? "Baixo potencial de dependência" : "Low dependence potential";
  } else if (dep >= 4) {
    depR = (L ? "Alto potencial de vício: " : "Strong addiction potential: ") + tol.split(/[;—]/)[0].trim().toLowerCase();
  } else {
    depR = tol.split(/[;—]/)[0].trim();
  }
  // Lasting psychological harm: mechanism-based, dose-scaled
  var lk = LASTING[sub.id] || { sev: 0, kind: "none" };
  var lastBase = lk.sev;
  var last = lastBase === 0 ? 0 : Math.max(0, Math.min(5, lastBase - [2, 1, 0][di]));
  // floor: substances with serious lasting risk keep a minimum even at lower doses
  if (lastBase >= 4) last = Math.max(last, di === 0 ? 1 : di === 1 ? 2 : lastBase);
  else if (lastBase >= 3) last = Math.max(last, di === 0 ? 1 : di === 1 ? 2 : lastBase);
  var lr = lk.txt || LASTING_REASON[lk.kind] || LASTING_REASON.none;
  var lastR = lang === "pt" ? lr.pt : lr.en;
  return { phys: phys, dep: dep, tox: tox, last: last, physR: physR, toxR: toxR, depR: depR, lastR: lastR };
}
