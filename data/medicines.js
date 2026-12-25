/* Prescription medicines: only offered in Mix check and in pair checks, never listed as substances. */
medicine({
  id: "med_ssri",
  color: "#7d9ec0",
  cat: "medication",
  name: { en: "SSRI antidepressant", pt: "Antidepressivo ISRS" },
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
