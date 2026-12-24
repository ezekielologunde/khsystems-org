/**
 * Maryland's adult PRP priority population, as listed on the live Eligibility & Payment page.
 * Source: Carelon Maryland, Appendix C (verified by KHS December 2026). Adults only.
 */
export const adultPrpDiagnosisGroups: {
  title: string;
  diagnoses: { code: string; name: string }[];
}[] = [
  {
    title: "Schizophrenia spectrum and psychotic disorders",
    diagnoses: [
      { code: "F20.0", name: "Paranoid schizophrenia" },
      { code: "F20.1", name: "Disorganized schizophrenia" },
      { code: "F20.2", name: "Catatonic schizophrenia" },
      { code: "F20.3", name: "Undifferentiated schizophrenia" },
      { code: "F20.5", name: "Residual schizophrenia" },
      { code: "F20.81", name: "Schizophreniform disorder" },
      { code: "F20.89", name: "Other schizophrenia" },
      { code: "F20.9", name: "Unspecified schizophrenia" },
      { code: "F22", name: "Delusional disorder" },
      { code: "F25.0", name: "Schizoaffective disorder, bipolar type" },
      { code: "F25.1", name: "Schizoaffective disorder, depressive type" },
      { code: "F25.8", name: "Other schizoaffective disorders" },
      { code: "F25.9", name: "Unspecified schizoaffective disorder" },
      { code: "F28", name: "Other specified schizophrenia spectrum and psychotic disorder" },
      { code: "F29", name: "Unspecified psychotic disorder" },
    ],
  },
  {
    title: "Bipolar disorders",
    diagnoses: [
      { code: "F31.0", name: "Bipolar I, hypomanic episode" },
      { code: "F31.13", name: "Bipolar I, severe manic episode without psychotic features" },
      { code: "F31.2", name: "Bipolar I, manic episode with psychotic features" },
      { code: "F31.4", name: "Bipolar I, severe depressive episode without psychotic features" },
      { code: "F31.5", name: "Bipolar I, depressive episode with psychotic features" },
      { code: "F31.63", name: "Bipolar I, severe mixed episode without psychotic features" },
      { code: "F31.64", name: "Bipolar I, severe mixed episode with psychotic features" },
      { code: "F31.81", name: "Bipolar II disorder" },
      { code: "F31.9", name: "Bipolar disorder, unspecified" },
    ],
  },
  {
    title: "Depressive and personality disorders",
    diagnoses: [
      { code: "F33.2", name: "Major depressive disorder, recurrent, severe, without psychotic features" },
      { code: "F33.3", name: "Major depressive disorder, recurrent, with psychotic features" },
      { code: "F60.3", name: "Borderline personality disorder" },
    ],
  },
];

export const adultPrpDiagnosisSource = {
  label: "Carelon Maryland – Appendix C: Adult Priority Population Diagnosis Codes",
  url: "https://s18637.pcdn.co/wp-content/uploads/sites/75/Appendix-C-PPD-SMI-Diagnosis-Codes_1.12.21.pdf",
};
