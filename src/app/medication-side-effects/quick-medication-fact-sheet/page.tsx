import type { Metadata } from "next";
import { MedicationPage, SheetBlocks } from "@/components/medications/medication-page";
import { quickFactSheet } from "@/lib/content/medication-sheets";

export const metadata: Metadata = {
  alternates: { canonical: "/medication-side-effects/quick-medication-fact-sheet" },
  title: "Quick Medication Fact Sheet",
  description: "King Health Systems' quick fact sheet on common types of mental health medication.",
};

export default function QuickMedicationFactSheetPage() {
  return (
    <MedicationPage title="Quick Medication Fact Sheet">
      <article className="space-y-4">
        <SheetBlocks blocks={quickFactSheet} />
      </article>
    </MedicationPage>
  );
}
