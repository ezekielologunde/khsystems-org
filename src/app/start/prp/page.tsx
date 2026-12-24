import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { PrpNextStep } from "@/components/sections/prp-next-step";
import { accreditation, company, managedCareOrganizations, offices } from "@/lib/content/company";

// Landing page for ads. noindex, so it does not compete with the PRP service page in search.
export const metadata: Metadata = {
  title: "Hands-On Help With Daily Life (PRP)",
  description:
    "Your own Rehabilitation Counselor, up to six visits a month, in the Baltimore area. Maryland Medicaid accepted.",
  robots: { index: false },
};

const H2 = "text-3xl font-bold sm:text-4xl";
const LINK = "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";

// The services listed on the PRP page, grouped by the part of life they help with.
const HELP = [
  { title: "Your home", text: "Keeping up your living space, and referrals to housing." },
  { title: "Your money", text: "Budgeting, managing money, and applying for benefits." },
  { title: "Your day", text: "Self-care, hygiene, and managing your time." },
  { title: "Your relationships", text: "Social skills, solving conflicts, and managing anger." },
  { title: "Your symptoms", text: "Skills to manage symptoms, and support in a crisis." },
  { title: "Getting around", text: "Referrals for mobility services." },
];

const VISITS = [
  { title: "Your own counselor", text: "You work with a Rehabilitation Counselor on the goals in your plan." },
  { title: "Up to six visits a month", text: "At our office, in your home, or in your community." },
  { title: "No cost to eligible clients", text: "We accept Maryland Medicaid and handle the billing paperwork." },
];

export default function PrpStartPage() {
  return (
    <>
      <div className="bg-secondary text-secondary-foreground">
        <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
              Hands-on help with everyday life
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed">
              The Psychiatric Rehabilitation Program (PRP) gives people living with mental illness
              support beyond therapy. For adults and children in the Baltimore area with Maryland
              Medicaid.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                size="lg"
                className="bg-accent-yellow text-base font-bold text-accent-yellow-foreground hover:bg-accent-yellow/90"
                render={<a href={company.phoneHref} />}
              >
                <Phone aria-hidden />
                Call {company.phone}
              </Button>
              <a href="#next-step" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Find your next step
              </a>
            </div>
            <p className="mt-4">{company.hours}</p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/images/stock/stock-talk.jpg"
              alt="Two women sitting on the grass in a park, smiling and talking"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </Container>
      </div>

      <Section id="next-step" className="scroll-mt-20 bg-muted">
        <h2 className={H2}>Find your next step</h2>
        <p className="mt-3 mb-10 max-w-2xl text-lg leading-relaxed">
          PRP starts with a referral from the mental health clinician who treats you. Two questions
          will show you where to begin.
        </p>
        <PrpNextStep />
      </Section>

      <Section>
        <h2 className={H2}>What your counselor can help with</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {HELP.map((h) => (
            <div key={h.title}>
              <dt className="text-2xl font-bold text-primary">{h.title}</dt>
              <dd className="mt-2 text-lg leading-relaxed">{h.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="bg-primary text-primary-foreground">
        <h2 className={H2}>What to expect</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {VISITS.map((v) => (
            <li key={v.title}>
              <h3 className="text-2xl font-bold">{v.title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={H2}>Three offices near you</h2>
            <ul className="mt-8 space-y-6">
              {offices.map((o) => (
                <li key={o.id}>
                  <h3 className="text-xl font-bold">{o.name}</h3>
                  <p className="mt-1 text-lg">
                    {[...o.addressLines, `${o.city}, ${o.state} ${o.zip}`].join(", ")}
                  </p>
                  <a href={o.phoneHref} className={LINK}>
                    {o.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2}>Medicaid plans we accept</h2>
            <ul className="mt-8 list-disc space-y-2 pl-5 text-lg">
              {managedCareOrganizations.map((plan) => (
                <li key={plan}>{plan}</li>
              ))}
            </ul>
            <p className="mt-8 text-lg leading-relaxed">
              {accreditation.licensure} {accreditation.carf}
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-muted">
        <div className="grid gap-12 text-lg leading-relaxed lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className={H2}>Are you a clinician?</h2>
            <p>
              You can refer a client you already treat. Please include the most current psychosocial
              assessment and any applicable custody orders.
            </p>
            <Link href="/referrals" className={LINK}>
              Make a PRP referral
            </Link>
          </div>
          <div className="space-y-4">
            <h2 className={H2}>Need help right now?</h2>
            <p>
              Call or text <a href="tel:988" className={LINK}>988</a> any time for crisis support. In
              an emergency, call <a href="tel:911" className={LINK}>911</a>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
