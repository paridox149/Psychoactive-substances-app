/* Prescription medicines: only offered in Mix check, in pair checks and in "My medicines", never listed as substances. eg: examples, for a
   reader who knows the name on the box and not the group. */
medicine({
  id: "med_ssri",
  color: "#7d9ec0",
  cat: "medication",
  name: { en: "SSRI antidepressant", pt: "Antidepressivo ISRS" },
  eg: {
    en: "fluoxetine, sertraline, escitalopram, citalopram, paroxetine",
    pt: "fluoxetina, sertralina, escitalopram, citalopram, paroxetina"
  },
  aka: [
    "ssri",
    "prozac",
    "fluoxetine",
    "sertraline",
    "zoloft",
    "escitalopram",
    "lexapro",
    "citalopram",
    "paroxetine",
    "fluoxetina",
    "sertralina",
    "antidepressant",
    "antidepressivo"
  ],
  meta: {
    cls: { en: "SSRI antidepressant", pt: "Antidepressivo ISRS" },
    mechanism: { en: "Serotonin reuptake inhibitor", pt: "Inibidor de recaptação de serotonina" }
  },
  mixing: ["sero_strong"]
});

medicine({
  id: "med_snri",
  color: "#7d9ec0",
  cat: "medication",
  name: { en: "SNRI antidepressant", pt: "Antidepressivo IRSN" },
  eg: { en: "venlafaxine, desvenlafaxine, duloxetine", pt: "venlafaxina, desvenlafaxina, duloxetina" },
  aka: ["snri", "venlafaxine", "effexor", "duloxetine", "cymbalta", "desvenlafaxine", "venlafaxina", "duloxetina"],
  meta: {
    cls: { en: "SNRI antidepressant", pt: "Antidepressivo IRSN" },
    mechanism: { en: "Serotonin–noradrenaline reuptake inhibitor", pt: "Inibidor de recaptação de serotonina-noradrenalina" }
  },
  mixing: ["sero_strong", "stim_mild", "seizure"]
});

medicine({
  id: "med_maoi",
  color: "#c08a7d",
  cat: "medication",
  name: { en: "MAOI antidepressant", pt: "Antidepressivo IMAO" },
  eg: { en: "phenelzine, tranylcypromine, moclobemide, selegiline", pt: "fenelzina, tranilcipromina, moclobemida, selegilina" },
  aka: ["maoi", "phenelzine", "nardil", "tranylcypromine", "parnate", "isocarboxazid", "moclobemide", "selegiline", "imao"],
  meta: {
    cls: { en: "MAOI antidepressant", pt: "Antidepressivo IMAO" },
    mechanism: { en: "Monoamine oxidase inhibitor", pt: "Inibidor da monoamina oxidase" }
  },
  mixing: ["maoi", "sero_strong"]
});

medicine({
  id: "med_lithium",
  color: "#9d9ec0",
  cat: "medication",
  name: { en: "Lithium", pt: "Lítio" },
  eg: { en: "lithium carbonate", pt: "carbonato de lítio" },
  aka: ["lithium", "litio", "lítio", "lithium carbonate", "mood stabiliser", "mood stabilizer", "estabilizador de humor"],
  meta: {
    cls: { en: "Mood stabiliser", pt: "Estabilizador de humor" },
    mechanism: { en: "Mood stabiliser (multiple mechanisms)", pt: "Estabilizador de humor (múltiplos mecanismos)" }
  },
  mixing: ["seizure", "sero_mild"]
});

medicine({
  id: "med_stim",
  color: "#c0a87d",
  cat: "medication",
  name: { en: "Prescribed stimulant", pt: "Estimulante prescrito" },
  eg: { en: "methylphenidate (Ritalin, Concerta)", pt: "metilfenidato (Ritalina, Concerta)" },
  aka: [
    "adderall",
    "ritalin",
    "methylphenidate",
    "concerta",
    "metilfenidato",
    "prescribed stimulant",
    "adhd medication",
    "medicacao tdah"
  ],
  meta: {
    cls: { en: "Prescription stimulant (ADHD)", pt: "Estimulante prescrito (TDAH)" },
    mechanism: { en: "Dopamine/noradrenaline reuptake inhibitor or releaser", pt: "Inibidor/liberador de dopamina/noradrenalina" }
  },
  mixing: ["stim", "vaso", "sero_mild"]
});

/* What a reader can put on the list "My medicines": the ones above, and the substances of the guide that people also take at home as a
   medicine, on prescription or from a pharmacy. The page of
   every substance then begins with what comboFor() says about each of them. */
const MY_MEDICINES = MEDS.map(m => m.id).concat([
  "amphetamine",
  "vyvanse",
  "thc",
  "benzodiazepines",
  "clonazepam",
  "flunitrazepam",
  "zolpidem",
  "ghb",
  "ketamine",
  "dxm",
  "diphenhydramine",
  "codeine",
  "tramadol",
  "oxycodone",
  "morphine",
  "methadone",
  "fentanyl"
]);
