import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, offices } from "@/lib/content/company";

/** Shown in place of a form while online forms are off (see site-options.ts). */
export function CallInstead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-muted p-6 sm:p-10">
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-3 max-w-2xl space-y-3 text-lg leading-relaxed">{children}</div>
      <Button
        size="lg"
        className="mt-6 bg-accent-yellow text-base font-bold text-accent-yellow-foreground hover:bg-accent-yellow/90"
        render={<a href={company.phoneHref} />}
      >
        <Phone aria-hidden />
        Call {company.phone}
      </Button>
      <p className="mt-3">{company.hours}</p>
      <h3 className="mt-8 text-lg font-bold">Or call an office</h3>
      <ul className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-3">
        {offices.map((o) => (
          <li key={o.id}>
            {o.city}
            <br />
            <a
              href={o.phoneHref}
              className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
            >
              {o.phone}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        In an emergency call 911. For crisis support, call or text 988 any time.
      </p>
    </div>
  );
}
