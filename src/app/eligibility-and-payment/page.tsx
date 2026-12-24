import type { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { company, managedCareOrganizations } from "@/lib/content/company";
import { adultPrpDiagnosisGroups, adultPrpDiagnosisSource } from "@/lib/content/prp-diagnoses";

export const metadata: Metadata = {
  alternates: { canonical: "/eligibility-and-payment" },
  title: "Eligibility and Payment",
  description:
    "King Health Systems, Inc. accepts Maryland Medicaid only. We do not accept self-pay or private insurance. How to start outpatient care or PRP.",
};

const LINK = "font-semibold text-primary underline underline-offset-4";

const adultPrpDiagnosisCount = adultPrpDiagnosisGroups.reduce((n, g) => n + g.diagnoses.length, 0);

/** Shown after a plan name, for members whose card still has the old one. */
const PLAN_NOTES: Record<string, string> = { "Wellpoint Maryland": "Formerly Amerigroup" };

const faqs = [
  {
    question: "Who is eligible for services?",
    answer:
      "Our services are available to children, adolescents, and adults with mental health needs who have Maryland Medicaid. The Psychiatric Rehabilitation Program (PRP) also requires a clinician referral and authorization.",
  },
  {
    question: "What insurance is accepted?",
    answer:
      "We accept Maryland Medicaid through all major managed care organizations, at no cost to the client. We do not accept self-pay or private insurance.",
  },
  {
    question: "Can I pay for services myself?",
    answer:
      "No. We accept Medicaid only and do not accept self-pay. If you have Maryland Medicaid, our team can help verify your eligibility for the service you need.",
  },
  {
    question: "How is payment handled?",
    answer:
      "King Health Systems, Inc. bills Medicaid directly on your behalf and handles all prior authorization and billing paperwork, so you don't have to.",
  },
  {
    question: "How do I start outpatient care (OMHC)?",
    answer: `You may refer yourself for outpatient mental health services or have someone make a referral on your behalf. Call ${company.phone}, request an appointment, or use our Referrals form. We review your needs and Medicaid eligibility with you.`,
  },
  {
    question: "How do I start psychiatric rehabilitation (PRP)?",
    answer:
      "A clinician referral is required. Ask your treating mental health clinician to complete the PRP referral form and provide the supporting clinical information. We review eligibility, clinical need, and required authorization as part of the referral.",
  },
];

export default function EligibilityAndPaymentPage() {
  return (
    <>
      <PageHero
        image="/images/stock/stock-family.jpg"
        imageAlt="A mother and daughter sharing a warm hug outdoors"
        eyebrow="Getting Started"
        title="Eligibility and Payment"
        description="We make it simple for Maryland Medicaid recipients to access high-quality mental health care."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <FadeIn className="lg:col-span-2">
            <Accordion className="divide-y divide-border">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-lg border border-border bg-muted p-6">
              <h2 className="font-heading text-lg font-semibold">
                Accepted Managed Care Organizations
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {managedCareOrganizations.map((mco) => (
                  <Badge key={mco} variant="secondary">
                    {PLAN_NOTES[mco] ? `${mco} (${PLAN_NOTES[mco]})` : mco}
                  </Badge>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section id="adult-prp-eligibility" className="scroll-mt-20 bg-muted">
        <h2 className="text-3xl font-bold sm:text-4xl">Adult PRP Eligibility: Qualifying Diagnoses</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/90">
          Maryland’s adult PRP priority population includes the following {adultPrpDiagnosisCount}{" "}
          ICD-10 diagnoses. A qualifying diagnosis alone does not guarantee eligibility; functional
          impairment, medical necessity, active treatment, referral requirements and authorization
          must also be reviewed. Exceptions to the diagnostic criteria may apply in limited
          circumstances.
        </p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          {adultPrpDiagnosisGroups.map((group) => (
            <div key={group.title} className="rounded-2xl bg-card p-6">
              <h3 className="text-lg font-bold">
                {group.title} ({group.diagnoses.length})
              </h3>
              <ul className="mt-4 space-y-2">
                {group.diagnoses.map((d) => (
                  <li key={d.code}>
                    <strong>{d.code}</strong> – {d.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-foreground/80">
          Source:{" "}
          <a
            href={adultPrpDiagnosisSource.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${adultPrpDiagnosisSource.label} (PDF, opens in a new tab)`}
            className={LINK}
          >
            {adultPrpDiagnosisSource.label}
          </a>{" "}
          (verified December 2026).
        </p>

        <h2 className="mt-12 text-2xl font-bold">Child and Adolescent PRP Eligibility</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-foreground/90">
          Children and adolescents have separate eligibility and medical necessity criteria. The
          adult diagnosis list above does not apply to them. Our team reviews each referral and
          supporting clinical information individually.
        </p>
        <p className="mt-6 max-w-3xl">
          For questions about eligibility or getting started, call our Cockeysville outreach office
          at{" "}
          <a href={company.phoneHref} className={LINK}>
            {company.phone}
          </a>{" "}
          or{" "}
          <Link href="/contact" className={LINK}>
            contact us
          </Link>
          . Clinicians can{" "}
          <Link href="/referrals" className={LINK}>
            make a PRP referral
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
