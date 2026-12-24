import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  alternates: { canonical: "/messaging-terms-conditions" },
  title: "Messaging Terms & Conditions",
  description:
    "Terms for text messages from King Health Systems, Inc.: what we send, how to get help, and how to opt out.",
};

const LINK = "font-semibold text-primary underline underline-offset-4";

// Legal text, copied word for word from khsystems.org/messaging-terms-conditions (updated
// 2026-12-08), including its phone number. Change it only when King Health Systems does.
export default function MessagingTermsPage() {
  return (
    <>
      <PageHero title="Messaging Terms & Conditions" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-5 leading-relaxed text-foreground/90">
          <p>
            By opting in, you agree to receive informational text messages from King Health Systems,
            Inc. These may include appointment reminders, scheduling updates, and responses to your
            inquiries and service requests.
          </p>
          <p>
            <strong>Message frequency varies.</strong> Message and data rates may apply.
          </p>
          <p>
            For help, reply <strong>HELP</strong>, email{" "}
            <a href="mailto:admin@kinghealthsystems.org" className={LINK}>
              admin@kinghealthsystems.org
            </a>
            , or call{" "}
            <a href="tel:4105784340" className={LINK}>
              410-578-4340
            </a>
            .
          </p>
          <p>
            You can opt out at any time by replying <strong>STOP</strong> to cancel text messages
            from King Health Systems.
          </p>
          <p>
            See our{" "}
            <Link href="/privacy-policy#sms-privacy" className={LINK}>
              SMS and Text Messaging Privacy Policy
            </Link>{" "}
            for details about how we use and protect your mobile information.
          </p>
        </div>
      </Section>
    </>
  );
}
