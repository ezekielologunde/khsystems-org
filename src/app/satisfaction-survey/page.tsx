import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { CallInstead } from "@/components/sections/call-instead";
import { FORMS_ENABLED } from "@/lib/content/site-options";
import { SatisfactionSurveyForm } from "@/components/forms/satisfaction-survey-form";

export const metadata: Metadata = {
  alternates: { canonical: "/satisfaction-survey" },
  title: "Client Satisfaction Survey",
  description:
    "Share your experience with King Health Systems, Inc. staff and services.",
};

export default function SatisfactionSurveyPage() {
  return (
    <>
      <PageHero
        eyebrow="Your Feedback Matters"
        title="Client Satisfaction Survey"
        description="Your feedback on our staff and services helps us continue to improve."
      />
      <Section>
        <FadeIn className="mx-auto max-w-2xl">
          {FORMS_ENABLED ? (
            <SatisfactionSurveyForm />
          ) : (
            <CallInstead title="Share your feedback by phone">
              <p>Tell us how your care is going, what is working, and what we could do better.</p>
            </CallInstead>
          )}
        </FadeIn>
      </Section>
    </>
  );
}
