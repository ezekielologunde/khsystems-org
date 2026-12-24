import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { CallInstead } from "@/components/sections/call-instead";
import { FORMS_ENABLED } from "@/lib/content/site-options";
import { AppointmentForm } from "@/components/forms/appointment-form";

export const metadata: Metadata = {
  alternates: { canonical: "/appointments" },
  title: "Set an Appointment",
  description:
    "Request an appointment with King Health Systems, Inc. - available at our Baltimore, Laurel, and Cockeysville offices.",
};

export default function AppointmentsPage() {
  return (
    <>
      <PageHero
        image="/images/stock/stock-video.jpg"
        imageAlt="A man on a video call from home with a laptop and coffee"
        eyebrow="Get Started"
        title="Set an Appointment"
        description="Outpatient mental health care for children, teens, and adults with Maryland Medicaid."
      />
      <Section>
        <FadeIn className="mx-auto max-w-2xl">
          {FORMS_ENABLED ? (
            <AppointmentForm />
          ) : (
            <CallInstead title="Call to set up an appointment">
              <p>
                Tell us what kind of care you are looking for. We can also help check your Maryland
                Medicaid coverage.
              </p>
            </CallInstead>
          )}
        </FadeIn>
      </Section>
    </>
  );
}
