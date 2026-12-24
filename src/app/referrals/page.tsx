import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { ReferralForm } from "@/components/forms/referral-form";

export const metadata: Metadata = {
  alternates: { canonical: "/referrals" },
  title: "Referrals",
  description:
    "Refer yourself or someone else for outpatient care, or refer your client to PRP as their treating clinician, at King Health Systems, Inc.",
};

export default function ReferralsPage() {
  return (
    <>
      <PageHero
        image="/images/stock/stock-talk.jpg"
        imageAlt="Two friends sitting on the grass in a park, talking"
        eyebrow="Refer a Client"
        title="Referrals"
        description="Your recommendations are welcome at King Health Systems, Inc. Please submit the information below and our intake team will follow up."
      />
      <Section>
        <FadeIn className="mx-auto max-w-2xl">
          <dl className="mb-8 space-y-4 rounded-lg border border-border bg-muted p-6">
            <div>
              <dt className="font-bold">Outpatient Mental Health Clinic (OMHC)</dt>
              <dd className="mt-1 text-foreground/80">
                Refer yourself, or make a referral on someone else&apos;s behalf.
              </dd>
            </div>
            <div>
              <dt className="font-bold">Psychiatric Rehabilitation Program (PRP)</dt>
              <dd className="mt-1 text-foreground/80">
                A clinician referral is required. It must come from a licensed mental health
                clinician with an established clinical relationship with the client. We review
                eligibility, clinical need, and authorization as part of the referral.
              </dd>
            </div>
          </dl>
          <ReferralForm />
        </FadeIn>
      </Section>
    </>
  );
}
