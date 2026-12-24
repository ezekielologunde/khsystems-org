import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicensedFactSheet, MedicationPage } from "@/components/medications/medication-page";
import { DrugLabelPage } from "@/components/medications/drug-label-page";
import { getDrugLabel } from "@/lib/content/medication-labels";
import { getMedication, medications, medlinePlusSearchUrl } from "@/lib/content/medications";

type Props = { params: Promise<{ slug: string }> };

const LINK = "font-semibold text-primary underline underline-offset-4";

export function generateStaticParams() {
  return medications.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = getMedication(slug);
  if (!m) return {};
  return {
    alternates: { canonical: `/medication-side-effects/${m.slug}` },
    title: `${m.genericName} (${m.brandName}) Side Effects`,
    // Drafts stay out of search results until clinical staff approve them.
    robots: m.licensedSheet ? undefined : { index: false },
    description: `General information about possible side effects of ${m.genericName} (${m.brandName}).`,
  };
}

export default async function MedicationSideEffectPage({ params }: Props) {
  const { slug } = await params;
  const m = getMedication(slug);
  if (!m) notFound();
  const licensed = m.licensedSheet;
  const label = getDrugLabel(m.slug);

  return (
    <MedicationPage title={`${m.genericName} (${m.brandName})`} subtitle={m.drugClass}>
      {licensed ? (
        <>
          <p className="text-sm text-foreground/80">
            The fact sheet below is by the American Association of Psychiatric Pharmacists (AAPP) and
            the National Alliance on Mental Illness (NAMI), shared under the{" "}
            <a href="https://creativecommons.org/licenses/by-nd/4.0/" className={LINK}>
              Creative Commons Attribution-NoDerivatives 4.0 International License
            </a>
            . Last updated: {licensed.lastUpdated}. The full text is reproduced without changes; only
            the layout is adapted for the web and the logos are left out.{" "}
            <a href={licensed.sourceUrl} className={LINK}>
              See it on nami.org
            </a>
            .
          </p>
          <LicensedFactSheet sheet={licensed.sheet} />
        </>
      ) : label ? (
        <>
          <DrugLabelPage label={label} />
          <p>
            <a
              href={medlinePlusSearchUrl(m)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center ${LINK}`}
            >
              {m.medlinePlusId ? "Read" : "Search"} MedlinePlus {m.medlinePlusId ? "about" : "for"} {m.genericName} (opens in a new tab)
            </a>
          </p>
        </>
      ) : null}
    </MedicationPage>
  );
}
