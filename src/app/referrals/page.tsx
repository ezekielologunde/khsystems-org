import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { CallInstead } from "@/components/sections/call-instead";
import { FORMS_ENABLED } from "@/lib/content/site-options";
import { ReferralForm } from "@/components/forms/referral-form";
import { company } from "@/lib/content/company";

export const metadata: Metadata = {
  alternates: { canonical: "/referrals" },
  title: "Referrals",
  description:
    "Refer yourself or someone else for outpatient care, or refer your client to PRP as their treating clinician, at King Health Systems, Inc.",
};

const LINK = "font-semibold text-primary underline underline-offset-4";

export default function ReferralsPage() {
  return (
    <>
      <PageHero
        image="/images/stock/stock-talk.jpg"
        imageAlt="Two friends sitting on the grass in a park, talking"
        eyebrow="Refer a Client"
        title="Referrals"
        description="Your recommendations are welcome at King Health Systems, Inc. Refer yourself or someone else for outpatient care, or refer your own client to PRP."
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
          <div className="mb-8 rounded-lg border border-border bg-muted p-6">
            <h2 className="text-lg font-bold">Before you begin a PRP referral</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
              <li>
                Have the client, guardian (if applicable), and referring clinician information
                available.
              </li>
              <li>
                Provide clinical information, diagnoses, medications, and the client’s goals and
                support needs.
              </li>
              <li>
                Include the most current psychosocial assessment and any applicable custody orders
                with the referral. Call{" "}
                <a href={company.phoneHref} className={LINK}>
                  {company.phone}
                </a>{" "}
                to arrange how to send them.
              </li>
            </ul>
            <p className="mt-3 text-foreground/80">
              The information provided supports review of medical necessity and authorization for PRP
              services.
            </p>
          </div>
          <p className="mb-8">
            Before making a referral, please review our{" "}
            <Link href="/eligibility-and-payment" className={LINK}>
              Eligibility &amp; Payment information
            </Link>
            , including the{" "}
            <Link href="/eligibility-and-payment#adult-prp-eligibility" className={LINK}>
              adult PRP qualifying diagnoses
            </Link>
            . King Health Systems accepts Medicaid only.
          </p>
          {FORMS_ENABLED ? (
            <ReferralForm />
          ) : (
            <CallInstead title="Call to make a referral">
              <p>
                Clinicians: have the information above ready. We will tell you how to send clinical
                documents. Please do not email them.
              </p>
            </CallInstead>
          )}
        </FadeIn>
      </Section>
    </>
  );
}
