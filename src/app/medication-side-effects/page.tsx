import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { MEDICATION_SHEETS_URL, medications, quickFactSheet } from "@/lib/content/medications";
import { medicationDisclaimer } from "@/lib/content/company";

export const metadata: Metadata = {
  alternates: { canonical: "/medication-side-effects" },
  title: "Possible Medication Side Effects",
  description:
    "General information about common side effects for medications prescribed through our Medication Management program.",
};

const LINK = "font-semibold text-primary underline underline-offset-4";

export default function MedicationSideEffectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Medication Management"
        title="Possible Medication Side Effects"
        description="General reference information on common side effects for medications our providers may prescribe."
      />
      <Section>
        <FadeIn className="mb-10 flex gap-3 rounded-lg border border-accent/30 bg-accent/10 p-5 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
          <p>
            This page provides general, publicly available side-effect
            information for reference only - it is not a substitute for
            guidance from your prescriber. {medicationDisclaimer} Always
            contact your care team with questions about your specific
            medication or if you experience side effects.
          </p>
        </FadeIn>

        <p className="mb-8 max-w-3xl">
          Each medication has an information sheet with its possible side effects. Each information
          sheet opens in a new tab as a PDF.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {medications.map((med, i) => (
            <FadeIn key={med.slug} delay={(i % 6) * 0.04}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base">
                    {med.genericName}
                    <span className="block text-sm font-normal text-muted-foreground">
                      {med.brandName}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Badge variant="secondary">{med.drugClass}</Badge>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {med.commonSideEffects.map((effect) => (
                      <li key={effect}>{effect}</li>
                    ))}
                  </ul>
                  <a
                    href={`${MEDICATION_SHEETS_URL}${med.sheet}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${med.genericName} (${med.brandName}) information sheet (PDF, opens in a new tab)`}
                    className={`inline-block py-1 text-sm ${LINK}`}
                  >
                    Information sheet (PDF)
                  </a>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold">Additional Medication Information</h2>
        <p className="mt-3">
          <a
            href={`${MEDICATION_SHEETS_URL}${quickFactSheet}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quick Medication Fact Sheet (PDF, opens in a new tab)"
            className={LINK}
          >
            Quick Medication Fact Sheet (PDF)
          </a>
        </p>
        <p className="mt-4 max-w-3xl text-sm text-foreground/80">
          Atomoxetine and Escitalopram fact sheets provided by the American Association of
          Psychiatric Pharmacists (AAPP) and NAMI under the{" "}
          <a href="https://creativecommons.org/licenses/by-nd/4.0/" className={LINK}>
            Creative Commons Attribution-NoDerivatives 4.0 International License
          </a>
          . Original sources:{" "}
          <a
            href="https://www.nami.org/treatments-and-approaches/mental-health-medications/types-of-medication/atomoxetine-strattera/"
            className={LINK}
          >
            Atomoxetine
          </a>{" "}
          and{" "}
          <a
            href="https://www.nami.org/treatments-and-approaches/mental-health-medications/types-of-medication/escitalopram-lexapro/"
            className={LINK}
          >
            Escitalopram
          </a>
          . Files reproduced without changes.
        </p>
      </Section>
    </>
  );
}
