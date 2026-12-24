import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { CallInstead } from "@/components/sections/call-instead";
import { FORMS_ENABLED } from "@/lib/content/site-options";
import { ContactForm } from "@/components/forms/contact-form";
import { company, offices } from "@/lib/content/company";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us",
  description:
    "Get in touch with King Health Systems, Inc. - phone numbers, email, and our three Maryland offices.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We're Here to Help"
        title="Contact Us"
        description="Your recommendations, questions, and comments are always welcome at King Health Systems, Inc."
        image="/images/bento-community-support.jpg"
        imageAlt="A diverse group of people stacking hands together in support"
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <FadeIn>
            <Card>
              <CardContent className="space-y-4 pt-6 text-sm">
                <div>
                  <h2 className="text-base font-bold">New-client appointments and authorizations</h2>
                  <p className="mt-1 text-muted-foreground">
                    Call Brooke-Lynn at our Cockeysville office to get started.
                  </p>
                  <a
                    href={company.phoneHref}
                    className="mt-2 flex items-center gap-2 font-semibold hover:underline"
                  >
                    <Phone className="size-4 text-primary" aria-hidden />
                    {company.phone}
                  </a>
                </div>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2 hover:underline"
                >
                  <Mail className="size-4 text-primary" aria-hidden />
                  {company.email}
                </a>
                {offices.map((office) => (
                  <div key={office.id} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>
                      {office.name}
                      <br />
                      {office.addressLines.join(", ")}, {office.city}, {office.state}{" "}
                      {office.zip}
                      <br />
                      <a
                        href={office.phoneHref}
                        aria-label={`Call the ${office.city} office at ${office.phone}`}
                        className="inline-block py-1 font-semibold hover:underline"
                      >
                        {office.phone}
                      </a>
                    </span>
                  </div>
                ))}
                <p className="text-muted-foreground">{company.hours}</p>
              </CardContent>
            </Card>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-2">
            {FORMS_ENABLED ? (
              <ContactForm />
            ) : (
              <CallInstead title="Call us">
                <p>
                  We are happy to answer questions about our services, coverage, and referrals. Please do
                  not send health information by email.
                </p>
              </CallInstead>
            )}
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
