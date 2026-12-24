import { TriangleAlert } from "lucide-react";
import type { DrugLabelSummary } from "@/lib/content/medication-labels";

const HEADING = "font-heading text-2xl font-semibold";
const LIST = "mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed";
const LINK = "font-semibold text-primary underline underline-offset-4";

function Section({ id, title, items }: { id: string; title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={HEADING}>
        {title}
      </h2>
      <ul className={LIST}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

/** Our plain-English reading of the FDA label, safety information first. */
export function DrugLabelPage({ label }: { label: DrugLabelSummary }) {
  const [year, month, day] = label.labelDate.split("-").map(Number);
  const updated = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <>
      <p className="rounded-lg border border-border bg-muted p-4 font-semibold">
        Draft: this page has not yet been reviewed by our clinical staff.
      </p>
      <p className="text-lg leading-relaxed">
        In an emergency call <a href="tel:911" className={LINK}>911</a>. If you have thoughts of
        suicide, call or text <a href="tel:988" className={LINK}>988</a>. For an overdose or
        poisoning, call Poison Control at <a href="tel:18002221222" className={LINK}>1-800-222-1222</a>.
        Do not stop or change your medicine without talking to your prescriber, unless a doctor or
        emergency team tells you to.
      </p>

      {label.boxedWarning.length ? (
        <section aria-labelledby="boxed" className="rounded-lg border-2 border-foreground p-5">
          <h2 id="boxed" className={`flex items-start gap-2 ${HEADING}`}>
            <TriangleAlert aria-hidden="true" className="mt-1 size-6 shrink-0" />
            FDA boxed warning
          </h2>
          {label.boxedWarning.map((warning) => (
            <div key={warning.title} className="mt-4">
              <h3 className="text-lg font-semibold">{warning.title}</h3>
              <p className="mt-1 text-lg leading-relaxed">{warning.text}</p>
            </div>
          ))}
        </section>
      ) : null}

      <Section id="urgent" title="Get medical help right away if you notice" items={label.getHelpNow} />
      <Section id="common" title="Common side effects" items={label.common} />
      <Section id="warnings" title="Other serious warnings" items={label.otherWarnings} />
      <Section id="avoid" title="Do not take this medicine if" items={label.doNotTakeIf} />
      <Section id="tell" title="Tell your provider" items={label.tellProvider} />

      <p className="text-sm text-foreground/80">
        Written in our own words from the FDA-approved label for {label.labelName}, dated {updated}.
        It is not a complete list of side effects or warnings.{" "}
        <a
          href={`https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${label.setId}`}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          Read the full label on DailyMed (opens in a new tab)
        </a>
      </p>
    </>
  );
}
