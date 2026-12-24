import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicensedFactSheet, MedicationPage } from "@/components/medications/medication-page";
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
    description: `General information about possible side effects of ${m.genericName} (${m.brandName}).`,
  };
}

export default async function MedicationSideEffectPage({ params }: Props) {
  const { slug } = await params;
  const m = getMedication(slug);
  if (!m) notFound();
  const licensed = m.licensedSheet;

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
      ) : (
        <>
          <section aria-labelledby="effects">
            <h2 id="effects" className="font-heading text-2xl font-semibold">
              Common side effects and things to know
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
              {m.commonSideEffects.map((effect) => (
                <li key={effect}>{effect}</li>
              ))}
            </ul>
          </section>
          <p className="text-lg leading-relaxed">
            This is general information, not a complete list of side effects. Ask your provider about
            the side effects of your medication.
          </p>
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
      )}
    </MedicationPage>
  );
}
