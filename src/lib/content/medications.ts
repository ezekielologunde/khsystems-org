// IMPORTANT: These summaries were authored independently for this rebuild and
// are NOT sourced from King Health Systems' own information sheets (the PDFs
// linked by `sheet`). They are general, publicly-known side-effect information only.
// Clinical staff (see company.medicalDirector) must review and approve every
// entry below before this page is treated as an authoritative patient resource.

/**
 * Where the live site keeps its PDFs. They are not in this repo: they must be copied here, or this
 * folder kept online, before khsystems.org moves off WordPress.
 */
export const MEDICATION_SHEETS_URL = "https://www.khsystems.org/wp-content/uploads/2026/10/";

export const quickFactSheet = "KHS-Quick-Medication-Fact-Sheet.pdf";

export type MedicationInfo = {
  slug: string;
  genericName: string;
  brandName: string;
  /** File name of the KHS information sheet, under MEDICATION_SHEETS_URL. */
  sheet: string;
  drugClass: string;
  commonSideEffects: string[];
};

export const medications: MedicationInfo[] = [
  {
    slug: "alprazolam",
    genericName: "Alprazolam",
    brandName: "Xanax",
    sheet: "alprazolam-Xanax-Side-Effects.pdf",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Memory problems", "Risk of dependence with long-term use"],
  },
  {
    slug: "aripiprazole",
    genericName: "Aripiprazole",
    brandName: "Abilify",
    sheet: "aripiprazole-Abilify-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Restlessness (akathisia)", "Nausea", "Headache", "Weight changes"],
  },
  {
    slug: "atomoxetine",
    genericName: "Atomoxetine",
    brandName: "Strattera",
    sheet: "atomoxetine-Strattera-Side-Effects.pdf",
    drugClass: "Non-stimulant ADHD medication",
    commonSideEffects: ["Upset stomach", "Decreased appetite", "Fatigue", "Mood changes"],
  },
  {
    slug: "bupropion-xr",
    genericName: "Bupropion extended-release",
    brandName: "Wellbutrin XL",
    sheet: "bupropion-extended-release-Wellbutrin-XL-Side-Effects.pdf",
    drugClass: "Atypical antidepressant",
    commonSideEffects: ["Dry mouth", "Insomnia", "Headache", "Increased anxiety"],
  },
  {
    slug: "buspirone",
    genericName: "Buspirone",
    brandName: "Buspar",
    sheet: "buspirone-Buspar-Side-Effects.pdf",
    drugClass: "Anti-anxiety medication",
    commonSideEffects: ["Dizziness", "Nausea", "Headache", "Nervousness"],
  },
  {
    slug: "carbamazepine",
    genericName: "Carbamazepine",
    brandName: "Tegretol",
    sheet: "carbamazepine-Tegretol-Side-Effects.pdf",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Drowsiness", "Dizziness", "Nausea", "Requires periodic blood level monitoring"],
  },
  {
    slug: "citalopram",
    genericName: "Citalopram",
    brandName: "Celexa",
    sheet: "citalopram-Celexa-Side-Effects.pdf",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Dry mouth", "Drowsiness", "Sexual side effects"],
  },
  {
    slug: "clonazepam",
    genericName: "Clonazepam",
    brandName: "Klonopin",
    sheet: "clonazepam-Klonopin-Side-Effects.pdf",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Coordination problems", "Risk of dependence with long-term use"],
  },
  {
    slug: "clozapine",
    genericName: "Clozapine",
    brandName: "Clozaril",
    sheet: "clozapine-Clozaril-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Sedation", "Weight gain", "Drooling", "Requires regular blood count monitoring"],
  },
  {
    slug: "desvenlafaxine",
    genericName: "Desvenlafaxine",
    brandName: "Pristiq",
    sheet: "desvenlafaxine-Pristiq-Side-Effects.pdf",
    drugClass: "SNRI antidepressant",
    commonSideEffects: ["Nausea", "Dizziness", "Sweating", "Increased blood pressure"],
  },
  {
    slug: "divalproex-sodium",
    genericName: "Divalproex sodium",
    brandName: "Depakote ER",
    sheet: "divalproex-sodium-Depakote-ER-Side-Effects.pdf",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Nausea", "Tremor", "Weight gain", "Requires periodic blood level monitoring"],
  },
  {
    slug: "duloxetine",
    genericName: "Duloxetine",
    brandName: "Cymbalta",
    sheet: "duloxetine-Cymbalta-Side-Effects.pdf",
    drugClass: "SNRI antidepressant",
    commonSideEffects: ["Nausea", "Dry mouth", "Fatigue", "Increased blood pressure"],
  },
  {
    slug: "escitalopram",
    genericName: "Escitalopram",
    brandName: "Lexapro",
    sheet: "escitalopram-Lexapro-Side-Effects.pdf",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Insomnia", "Fatigue", "Sexual side effects"],
  },
  {
    slug: "fluoxetine",
    genericName: "Fluoxetine",
    brandName: "Prozac",
    sheet: "fluoxetine-Prozac-Side-Effects.pdf",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Insomnia", "Anxiety", "Decreased appetite"],
  },
  {
    slug: "gabapentin",
    genericName: "Gabapentin",
    brandName: "Neurontin",
    sheet: "gabapentin-Neurontin-Side-Effects.pdf",
    drugClass: "Anticonvulsant / anxiety adjunct",
    commonSideEffects: ["Drowsiness", "Dizziness", "Fatigue", "Coordination problems"],
  },
  {
    slug: "guanfacine-er",
    genericName: "Guanfacine extended-release",
    brandName: "Intuniv",
    sheet: "guanfacine-ER-Intuniv-Side-Effects.pdf",
    drugClass: "Non-stimulant ADHD medication",
    commonSideEffects: ["Drowsiness", "Fatigue", "Low blood pressure", "Dizziness"],
  },
  {
    slug: "lamotrigine",
    genericName: "Lamotrigine",
    brandName: "Lamictal",
    sheet: "lamotrigine-Lamictal-Side-Effects.pdf",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Headache", "Dizziness", "Nausea", "Rash (report immediately - can signal a serious reaction)"],
  },
  {
    slug: "lisdexamfetamine",
    genericName: "Lisdexamfetamine",
    brandName: "Vyvanse",
    sheet: "lisdexamfetamine-Vyvanse-Side-Effects.pdf",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
  },
  {
    slug: "lithium-carbonate",
    genericName: "Lithium carbonate",
    brandName: "Lithobid",
    sheet: "lithium-carbonate-Lithobid-Side-Effects.pdf",
    drugClass: "Mood stabilizer",
    commonSideEffects: ["Tremor", "Increased thirst", "Nausea", "Requires regular blood level monitoring"],
  },
  {
    slug: "lorazepam",
    genericName: "Lorazepam",
    brandName: "Ativan",
    sheet: "lorazepam-Ativan-Side-Effects.pdf",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Weakness", "Risk of dependence with long-term use"],
  },
  {
    slug: "lurasidone",
    genericName: "Lurasidone",
    brandName: "Latuda",
    sheet: "lurasidone-Latuda-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Nausea", "Restlessness (akathisia)", "Drowsiness", "Should be taken with food"],
  },
  {
    slug: "methylphenidate-sr",
    genericName: "Methylphenidate",
    brandName: "Ritalin SR",
    sheet: "methylphenidate-Ritalin-SR-Side-Effects.pdf",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
  },
  {
    slug: "mirtazapine",
    genericName: "Mirtazapine",
    brandName: "Remeron",
    sheet: "mirtazapine-Remeron-Side-Effects.pdf",
    drugClass: "Atypical antidepressant",
    commonSideEffects: ["Drowsiness", "Increased appetite", "Weight gain", "Dry mouth"],
  },
  {
    slug: "mixed-amphetamine-salts",
    genericName: "Mixed amphetamine salts",
    brandName: "Adderall XR",
    sheet: "mixed-amphetamine-salts-Adderall-XR-Side-Effects.pdf",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
  },
  {
    slug: "olanzapine",
    genericName: "Olanzapine",
    brandName: "Zyprexa",
    sheet: "olanzapine-Zyprexa-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Weight gain", "Drowsiness", "Increased appetite", "Metabolic changes"],
  },
  {
    slug: "quetiapine",
    genericName: "Quetiapine",
    brandName: "Seroquel",
    sheet: "quetiapine-Seroquel-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Dizziness", "Weight gain", "Dry mouth"],
  },
  {
    slug: "risperidone",
    genericName: "Risperidone",
    brandName: "Risperdal",
    sheet: "risperidone-Risperdal-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Weight gain", "Restlessness", "Elevated prolactin levels"],
  },
  {
    slug: "ziprasidone",
    genericName: "Ziprasidone",
    brandName: "Geodon",
    sheet: "ziprasidone-Geodon-Side-Effects.pdf",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Dizziness", "Nausea", "Should be taken with food"],
  },
  {
    slug: "zolpidem",
    genericName: "Zolpidem",
    brandName: "Ambien CR",
    sheet: "zolpidem-Ambien-CR-Side-Effects.pdf",
    drugClass: "Sedative-hypnotic (sleep aid)",
    commonSideEffects: ["Drowsiness", "Dizziness", "Headache", "Risk of dependence with long-term use"],
  },
];
