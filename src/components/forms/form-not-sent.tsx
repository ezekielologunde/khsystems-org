import { company } from "@/lib/content/company";

/** Stays on the page when a submission could not be delivered; the form keeps what was typed. */
export function FormNotSent({ what }: { what: string }) {
  return (
    <p role="alert" className="rounded-lg border-2 border-destructive p-4 font-medium">
      Your {what} was not sent. Please call us at{" "}
      <a href={company.phoneHref} className="underline underline-offset-4">
        {company.phone}
      </a>{" "}
      instead. In an emergency call 911, or call or text 988 for crisis support.
    </p>
  );
}
