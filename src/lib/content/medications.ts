import { atomoxetineSheet, escitalopramSheet, type LicensedSheet } from "@/lib/content/medication-sheets";

// The full label pages are in medication-labels.json; the short lists below appear on the index page.
// IMPORTANT: The summaries below were authored independently for this rebuild and
// are NOT sourced from any printed information sheet. They are general,
// publicly-known side-effect information only.
// Clinical staff (see company.medicalDirector) must review and approve every
// entry below before this page is treated as an authoritative patient resource.
//
// Only atomoxetine and escitalopram may show a printed sheet's own text (openly licensed, see
// medication-sheets.ts). Do not copy text, tables or percentages from the printed sheets of the
// other medications: their authors have not given permission.

export type MedicationInfo = {
  slug: string;
  genericName: string;
  brandName: string;
  drugClass: string;
  commonSideEffects: string[];
  /** MedlinePlus search words, where the generic name alone does not bring up the right drug. */
  medlinePlusQuery?: string;
  /** Set when the search lists a different product first: links straight to this MedlinePlus drug page. */
  medlinePlusId?: string;
  /** The complete AAPP/NAMI fact sheet, shown instead of our summary on the medication's page. */
  licensedSheet?: { sheet: LicensedSheet; lastUpdated: string; sourceUrl: string };
};

export const medications: MedicationInfo[] = [
  {
    slug: "alprazolam",
    genericName: "Alprazolam",
    brandName: "Xanax",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Memory problems", "Risk of dependence with long-term use"],
  },
  {
    slug: "aripiprazole",
    genericName: "Aripiprazole",
    brandName: "Abilify",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Restlessness (akathisia)", "Nausea", "Headache", "Weight changes"],
  },
  {
    slug: "atomoxetine",
    genericName: "Atomoxetine",
    brandName: "Strattera",
    drugClass: "Non-stimulant ADHD medication",
    commonSideEffects: ["Upset stomach", "Decreased appetite", "Fatigue", "Mood changes"],
    licensedSheet: {
      sheet: atomoxetineSheet,
      lastUpdated: "January 2016",
      sourceUrl: "https://www.nami.org/treatments-and-approaches/mental-health-medications/types-of-medication/atomoxetine-strattera/",
    },
  },
  {
    slug: "bupropion-xr",
    genericName: "Bupropion extended-release",
    brandName: "Wellbutrin XL",
    drugClass: "Atypical antidepressant",
    commonSideEffects: ["Dry mouth", "Insomnia", "Headache", "Increased anxiety"],
    medlinePlusQuery: "Bupropion",
  },
  {
    slug: "buspirone",
    genericName: "Buspirone",
    brandName: "Buspar",
    drugClass: "Anti-anxiety medication",
    commonSideEffects: ["Dizziness", "Nausea", "Headache", "Nervousness"],
  },
  {
    slug: "carbamazepine",
    genericName: "Carbamazepine",
    brandName: "Tegretol",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Drowsiness", "Dizziness", "Nausea", "Requires periodic blood level monitoring"],
  },
  {
    slug: "citalopram",
    genericName: "Citalopram",
    brandName: "Celexa",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Dry mouth", "Drowsiness", "Sexual side effects"],
  },
  {
    slug: "clonazepam",
    genericName: "Clonazepam",
    brandName: "Klonopin",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Coordination problems", "Risk of dependence with long-term use"],
  },
  {
    slug: "clozapine",
    genericName: "Clozapine",
    brandName: "Clozaril",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Sedation", "Weight gain", "Drooling", "Requires regular blood count monitoring"],
  },
  {
    slug: "desvenlafaxine",
    genericName: "Desvenlafaxine",
    brandName: "Pristiq",
    drugClass: "SNRI antidepressant",
    commonSideEffects: ["Nausea", "Dizziness", "Sweating", "Increased blood pressure"],
  },
  {
    slug: "divalproex-sodium",
    genericName: "Divalproex sodium",
    brandName: "Depakote ER",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Nausea", "Tremor", "Weight gain", "Requires periodic blood level monitoring"],
  },
  {
    slug: "duloxetine",
    genericName: "Duloxetine",
    brandName: "Cymbalta",
    drugClass: "SNRI antidepressant",
    commonSideEffects: ["Nausea", "Dry mouth", "Fatigue", "Increased blood pressure"],
  },
  {
    slug: "escitalopram",
    genericName: "Escitalopram",
    brandName: "Lexapro",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Insomnia", "Fatigue", "Sexual side effects"],
    licensedSheet: {
      sheet: escitalopramSheet,
      lastUpdated: "June 2026",
      sourceUrl: "https://www.nami.org/treatments-and-approaches/mental-health-medications/types-of-medication/escitalopram-lexapro/",
    },
  },
  {
    slug: "fluoxetine",
    genericName: "Fluoxetine",
    brandName: "Prozac",
    drugClass: "SSRI antidepressant",
    commonSideEffects: ["Nausea", "Insomnia", "Anxiety", "Decreased appetite"],
  },
  {
    slug: "gabapentin",
    genericName: "Gabapentin",
    brandName: "Neurontin",
    drugClass: "Anticonvulsant / anxiety adjunct",
    commonSideEffects: ["Drowsiness", "Dizziness", "Fatigue", "Coordination problems"],
  },
  {
    slug: "guanfacine-er",
    genericName: "Guanfacine extended-release",
    brandName: "Intuniv",
    drugClass: "Non-stimulant ADHD medication",
    commonSideEffects: ["Drowsiness", "Fatigue", "Low blood pressure", "Dizziness"],
    medlinePlusQuery: "Guanfacine",
  },
  {
    slug: "lamotrigine",
    genericName: "Lamotrigine",
    brandName: "Lamictal",
    drugClass: "Mood stabilizer / anticonvulsant",
    commonSideEffects: ["Headache", "Dizziness", "Nausea", "Rash (report immediately - can signal a serious reaction)"],
  },
  {
    slug: "lisdexamfetamine",
    genericName: "Lisdexamfetamine",
    brandName: "Vyvanse",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
  },
  {
    slug: "lithium-carbonate",
    genericName: "Lithium carbonate",
    brandName: "Lithobid",
    drugClass: "Mood stabilizer",
    commonSideEffects: ["Tremor", "Increased thirst", "Nausea", "Requires regular blood level monitoring"],
    medlinePlusQuery: "Lithium",
  },
  {
    slug: "lorazepam",
    genericName: "Lorazepam",
    brandName: "Ativan",
    drugClass: "Benzodiazepine",
    commonSideEffects: ["Drowsiness", "Dizziness", "Weakness", "Risk of dependence with long-term use"],
  },
  {
    slug: "lurasidone",
    genericName: "Lurasidone",
    brandName: "Latuda",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Nausea", "Restlessness (akathisia)", "Drowsiness", "Should be taken with food"],
  },
  {
    slug: "methylphenidate-sr",
    medlinePlusId: "a682188",
    genericName: "Methylphenidate",
    brandName: "Ritalin SR",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
  },
  {
    slug: "mirtazapine",
    genericName: "Mirtazapine",
    brandName: "Remeron",
    drugClass: "Atypical antidepressant",
    commonSideEffects: ["Drowsiness", "Increased appetite", "Weight gain", "Dry mouth"],
  },
  {
    slug: "mixed-amphetamine-salts",
    genericName: "Mixed amphetamine salts",
    brandName: "Adderall XR",
    drugClass: "Stimulant (ADHD medication)",
    commonSideEffects: ["Decreased appetite", "Insomnia", "Increased heart rate", "Irritability"],
    medlinePlusQuery: "Dextroamphetamine and Amphetamine",
  },
  {
    slug: "olanzapine",
    medlinePlusId: "a601213",
    genericName: "Olanzapine",
    brandName: "Zyprexa",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Weight gain", "Drowsiness", "Increased appetite", "Metabolic changes"],
  },
  {
    slug: "quetiapine",
    genericName: "Quetiapine",
    brandName: "Seroquel",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Dizziness", "Weight gain", "Dry mouth"],
  },
  {
    slug: "risperidone",
    medlinePlusId: "a694015",
    genericName: "Risperidone",
    brandName: "Risperdal",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Weight gain", "Restlessness", "Elevated prolactin levels"],
  },
  {
    slug: "ziprasidone",
    genericName: "Ziprasidone",
    brandName: "Geodon",
    drugClass: "Atypical antipsychotic",
    commonSideEffects: ["Drowsiness", "Dizziness", "Nausea", "Should be taken with food"],
  },
  {
    slug: "zolpidem",
    genericName: "Zolpidem",
    brandName: "Ambien CR",
    drugClass: "Sedative-hypnotic (sleep aid)",
    commonSideEffects: ["Drowsiness", "Dizziness", "Headache", "Risk of dependence with long-term use"],
  },
];

export const getMedication = (slug: string) => medications.find((m) => m.slug === slug);

export const medlinePlusSearchUrl = (m: MedicationInfo) =>
  m.medlinePlusId
    ? `https://medlineplus.gov/druginfo/meds/${m.medlinePlusId}.html`
    : `https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%3Aproject=medlineplus&v%3Asources=medlineplus-bundle&query=${encodeURIComponent(m.medlinePlusQuery ?? m.genericName)}`;
