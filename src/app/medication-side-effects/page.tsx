import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { MedicationDisclaimer } from "@/components/medications/medication-page";
import { medications } from "@/lib/content/medications";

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
        <FadeIn className="mb-10">
          <MedicationDisclaimer />
        </FadeIn>

        <p className="mb-8 max-w-3xl">
          Each medication has its own page. Choose one to read more about it.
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
                  <Link
                    href={`/medication-side-effects/${med.slug}`}
                    className={`inline-flex min-h-11 items-center text-sm ${LINK}`}
                  >
                    Read about {med.genericName}
                  </Link>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold">Additional Medication Information</h2>
        <p className="mt-3">
          <Link
            href="/medication-side-effects/quick-medication-fact-sheet"
            className={`inline-flex min-h-11 items-center ${LINK}`}
          >
            Quick Medication Fact Sheet
          </Link>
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
          . Text reproduced without changes.
        </p>
      </Section>
    </>
  );
}
