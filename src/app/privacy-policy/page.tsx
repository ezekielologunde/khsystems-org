import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import {
  privacyPolicyIntro,
  privacyPolicySections,
  type PolicyBlock,
} from "@/lib/content/privacy-policy";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy",
  description:
    "Notice of Policies and Practices to Protect the Privacy of Your Health Information at King Health Systems, Inc., including text messages.",
};

const H2 = "font-heading text-xl font-semibold";
const LINK = "font-semibold text-primary underline underline-offset-4";

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("subheading" in block) return <h3 className="pt-2 font-bold">{block.subheading}</h3>;
  return (
    <ul className="list-disc space-y-3 pl-5">
      {block.list.map((paragraphs) => (
        <li key={paragraphs[0]} className="space-y-3">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Notice of Privacy Practices"
        title="Privacy Policy"
        description="How King Health Systems, Inc. protects the privacy of your health information."
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10 leading-relaxed text-foreground/90">
          <div className="space-y-4">
            <p>{privacyPolicyIntro.title}</p>
            <p>
              <strong>{privacyPolicyIntro.notice}</strong>
            </p>
          </div>

          {privacyPolicySections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className={H2}>{section.heading}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}

          {/* Also copied word for word from the live notice. */}
          <section id="sms-privacy" className="scroll-mt-28 space-y-4">
            <h2 className={H2}>SMS and Text Messaging Privacy</h2>
            <p>
              <strong>Messaging consent and use.</strong> When you opt in to receive text messages
              from King Health Systems, Inc., we use your mobile number to communicate with you
              about your inquiries and the services you request. We use your opt-in information to
              record and honor your messaging preferences.
            </p>
            <p>
              <strong>Mobile information and sharing.</strong> We do not share mobile information
              with third parties or affiliates for marketing or promotional purposes. Text messaging
              opt-in data and consent are excluded from the information-sharing practices described
              elsewhere in this policy. We do not share text messaging opt-in data or consent with
              any third parties.
            </p>
            <p>
              <strong>Opting out.</strong> To stop receiving text messages from King Health Systems,
              reply <strong>STOP</strong> to a text message you received from us.
            </p>
            <p>
              <strong>Questions or help.</strong> Call King Health Systems at{" "}
              <a href="tel:4105784340" className={LINK}>
                410-578-4340
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className={LINK}>
                Contact Us
              </Link>{" "}
              page.
            </p>
            <p>
              See our{" "}
              <Link href="/messaging-terms-conditions" className={LINK}>
                Messaging Terms &amp; Conditions
              </Link>{" "}
              for more information about our text messages.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>Contact King Health Systems</h2>
            <p>
              For privacy questions or concerns, contact the Clinical Director at{" "}
              <a href="tel:4105784340" className={LINK}>
                410-578-4340
              </a>
              .
            </p>
            <p>
              Written privacy complaints may be mailed to King Health Systems, Inc., 3502 W Rogers
              Avenue, Suite 1, Baltimore, MD 21215.
            </p>
            <p>
              <Link href="/contact" className={LINK}>
                Contact Us
              </Link>
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
