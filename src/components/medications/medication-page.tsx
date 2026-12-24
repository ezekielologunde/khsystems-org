import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { medicationDisclaimer } from "@/lib/content/company";
import type { LicensedSheet, SheetBlock } from "@/lib/content/medication-sheets";

const LINK = "font-semibold text-primary underline underline-offset-4";

export function MedicationDisclaimer() {
  return (
    <div className="flex gap-3 rounded-lg border border-accent/30 bg-accent/10 p-5 text-sm">
      <AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
      <p>
        This page provides general, publicly available side-effect information for reference only - it
        is not a substitute for guidance from your prescriber. {medicationDisclaimer} Always contact
        your care team with questions about your specific medication or if you experience side effects.
      </p>
    </div>
  );
}

/** Header with the way back to the list, the disclaimer, then the page's own content. */
export function MedicationPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-border bg-background">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb">
            <Link
              href="/medication-side-effects"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              &larr; Possible Medication Side Effects
            </Link>
          </nav>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-balance break-words sm:text-6xl">
            {title}
          </h1>
          {subtitle ? <p className="mt-5 text-xl text-foreground/80">{subtitle}</p> : null}
        </Container>
      </header>
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-8">
          <MedicationDisclaimer />
          {children}
        </div>
      </Container>
    </>
  );
}

/** Turns exact phrases of a text into links without changing its wording. */
function Linked({ text, links }: { text: string; links: Record<string, string> }) {
  return text.split(new RegExp(`(${Object.keys(links).join("|")})`)).map((part, i) =>
    links[part] ? (
      <a key={i} href={links[part]} className={LINK}>
        {part}
      </a>
    ) : (
      part
    )
  );
}

/** `nested` puts the headings one level down, for a sheet that has its own title. */
export function SheetBlocks({ blocks, nested }: { blocks: SheetBlock[]; nested?: boolean }) {
  const H2 = nested ? "h3" : "h2";
  const H3 = nested ? "h4" : "h3";
  return blocks.map((b, i) => {
    if (b.type === "ul")
      return (
        <ul key={i} className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-foreground/90">
          {b.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    if (b.type === "h2")
      return (
        <H2 key={i} className="pt-4 font-heading text-2xl font-semibold leading-tight">
          {b.text}
        </H2>
      );
    if (b.type === "h3")
      return (
        <H3 key={i} className="pt-2 text-lg font-bold">
          {b.text}
        </H3>
      );
    return (
      <p key={i} className="text-lg leading-[1.75] text-foreground/90">
        {b.text}
      </p>
    );
  });
}

/** A complete AAPP/NAMI fact sheet. Nothing of ours may be added inside the <article>. */
export function LicensedFactSheet({ sheet }: { sheet: LicensedSheet }) {
  return (
    <article className="space-y-4 rounded-2xl border border-border p-5 sm:p-8">
      <header>
        <p className="text-sm text-muted-foreground">
          American Association of Psychiatric Pharmacists (aapp.org)
        </p>
        <p className="mt-3 text-sm font-semibold uppercase tracking-wide">Medication Fact Sheet</p>
        <h2 className="font-heading text-3xl font-semibold">{sheet.title}</h2>
      </header>
      <p className="border-l-4 border-accent-yellow pl-4 italic">
        <Linked text={sheet.crisis} links={{ "nami.org": "https://www.nami.org/" }} />
      </p>
      <p className="rounded-lg bg-secondary p-4 text-secondary-foreground">{sheet.fdaNotice}</p>
      <ul className="list-disc space-y-2 pl-5">
        {sheet.products.map((p) => (
          <li key={p.name}>
            <span className="font-semibold">{p.name}</span>
            <ul className="list-[circle] pl-5">
              {p.forms.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <SheetBlocks blocks={sheet.blocks} nested />
      <footer className="space-y-4 border-t border-border pt-5 text-sm leading-relaxed text-foreground/80">
        <p>{sheet.disclosure}</p>
        <p>
          <Linked
            text={sheet.copyright}
            links={{
              "The American Association of Psychiatric Pharmacists": "https://aapp.org/",
              "Creative Commons Attribution-NoDerivatives 4.0 International License":
                "https://creativecommons.org/licenses/by-nd/4.0/",
            }}
          />
        </p>
      </footer>
    </article>
  );
}
