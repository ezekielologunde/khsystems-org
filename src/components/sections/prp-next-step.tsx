"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/content/company";

type Medicaid = "yes" | "no" | "unsure";
type Clinician = "yes" | "no";
type NextStep = { title: string; text: string; link?: { label: string; href: string } };

/** Medicaid comes first: without it neither PRP nor therapy here is possible. */
function getNextStep(medicaid: Medicaid | null, clinician: Clinician | null): NextStep | null {
  if (medicaid === "no") {
    return {
      title: "Our services need Maryland Medicaid",
      text: "We do not accept self-pay or private insurance. If you think you might be covered, call us and we can help check.",
      link: { label: "See other community resources", href: "/resources" },
    };
  }
  if (!medicaid || !clinician) return null;

  const check = medicaid === "unsure" ? " We can help check your Medicaid when you call." : "";
  if (clinician === "yes") {
    return {
      title: "Ask your clinician for a PRP referral",
      text: `The clinician who treats you completes our referral form. We then review your eligibility and the authorization PRP needs. Call us if you or your clinician have questions.${check}`,
      link: { label: "Open the referral page", href: "/referrals" },
    };
  }
  return {
    title: "Start with outpatient care",
    text: `PRP needs a referral from a clinician who already treats you. You can refer yourself for outpatient mental health care with us, and ask your clinician whether PRP is right for you.${check}`,
    link: { label: "Request an appointment", href: "/appointments" },
  };
}

function Choices<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xl font-bold">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 cursor-pointer items-center rounded-full bg-background px-6 text-lg font-semibold transition-colors hover:bg-primary/10 has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Two questions, one next step. Answers stay in the browser: never store, send or log them. */
export function PrpNextStep() {
  const [medicaid, setMedicaid] = useState<Medicaid | null>(null);
  const [clinician, setClinician] = useState<Clinician | null>(null);
  const step = getNextStep(medicaid, clinician);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-8">
        <Choices
          legend="Do you have Maryland Medicaid?"
          name="medicaid"
          value={medicaid}
          onChange={setMedicaid}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
            { value: "unsure", label: "Not sure" },
          ]}
        />
        {medicaid === "no" ? null : (
          <Choices
            legend="Do you see a therapist or other mental health clinician now?"
            name="clinician"
            value={clinician}
            onChange={setClinician}
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
          />
        )}
        <p className="text-foreground/80">Your answers stay on this page. We do not save or send them.</p>
      </div>
      <div aria-live="polite" className="self-start rounded-2xl bg-secondary p-6 text-secondary-foreground sm:p-10">
        <h3 className="text-2xl font-bold sm:text-3xl">{step?.title ?? "Your next step"}</h3>
        <p className="mt-4 text-lg leading-relaxed">
          {step?.text ?? "Answer the two questions and we will show you what to do next. Or call and we will talk it through."}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button
            size="lg"
            className="bg-accent-yellow text-base font-bold text-accent-yellow-foreground hover:bg-accent-yellow/90"
            render={<a href={company.phoneHref} />}
          >
            <Phone aria-hidden />
            Call {company.phone}
          </Button>
          {step?.link ? (
            <Link href={step.link.href} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {step.link.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
