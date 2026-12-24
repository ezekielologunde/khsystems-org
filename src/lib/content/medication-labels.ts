import labels from "@/lib/content/medication-labels.json";

/** Plain-English summary of one FDA label. Needs clinical approval before it is indexed. */
export type DrugLabelSummary = {
  labelName: string;
  /** Effective date of the label used, YYYY-MM-DD. */
  labelDate: string;
  setId: string;
  boxedWarning: { title: string; text: string }[];
  getHelpNow: string[];
  common: string[];
  otherWarnings: string[];
  doNotTakeIf: string[];
  tellProvider: string[];
};

export const getDrugLabel = (slug: string): DrugLabelSummary | undefined =>
  (labels as Record<string, DrugLabelSummary>)[slug];
