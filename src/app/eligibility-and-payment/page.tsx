import type { Metadata } from "next";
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

export const metadata: Metadata = {
  alternates: { canonical: "/eligibility-and-payment" },
  title: "Eligibility and Payment",
  description:
    "King Health Systems, Inc. accepts Maryland Medicaid only. We do not accept self-pay or private insurance. How to start outpatient care or PRP.",
};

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
    </>
  );
}
