import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import {
  BreadcrumbStructuredData,
  FaqStructuredData,
  ServiceStructuredData,
} from "@/components/structured-data";
import { clinicians } from "@/lib/content/clinicians";
import { clinicianCredentials, company, offices } from "@/lib/content/company";
import { faqCategories, type FaqItem } from "@/lib/content/faq";
import { getServiceBySlug } from "@/lib/content/services";

const service = getServiceBySlug("individual-therapy")!;
const PATH = "/services/individual-therapy";
const DESCRIPTION =
  "One-on-one therapy for children, teens, and adults in Baltimore, Laurel, and Cockeysville, MD, in person or by telehealth. Maryland Medicaid accepted.";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "Individual Therapy in Baltimore, Laurel & Cockeysville, MD",
  description: DESCRIPTION,
};

const FACTS = [
  { label: "How we meet", value: "In person or by telehealth" },
  { label: "Hours", value: company.hours },
  { label: "How often", value: "Usually weekly, more often when clinically appropriate" },
  { label: "Cost", value: "No cost to eligible Maryland Medicaid clients" },
];

const TOPICS = [
  { label: "Anxiety", href: "/conditions/anxiety-treatment-maryland" },
  { label: "Depression", href: "/conditions/depression-treatment-maryland" },
  { label: "Trauma and PTSD", href: "/conditions/trauma-and-ptsd-treatment-maryland" },
  { label: "ADHD", href: "/conditions/adhd-evaluation-and-treatment-maryland" },
  { label: "Children and teens", href: "/conditions/child-and-teen-mental-health-care-maryland" },
  { label: "Adults 55 and older", href: "/conditions/older-adult-mental-health-care-maryland" },
];

const STEPS = [
  {
    title: "Reach out",
    text: `Call ${company.phone} or request an appointment online. We confirm your Maryland Medicaid coverage with you.`,
  },
  {
    title: "Talk with a clinician",
    text: "A licensed clinician asks what is going on, about your history, and what you want from care. You can ask questions at any time.",
  },
  {
    title: "Make a plan together",
    text: "You and your clinician set goals that matter to you. The plan is reviewed as things change.",
  },
];

const COMPARE = [
  { label: "What it is", therapy: "Talking one-on-one with a therapist", medication: "An evaluation and ongoing medication care" },
  { label: "Who you see", therapy: "A licensed therapist", medication: "A Psychiatric Nurse Practitioner" },
  { label: "Medication", therapy: "Not prescribed by your therapist", medication: "Medication may be prescribed" },
  { label: "How you meet", therapy: "In person or by telehealth", medication: "In person or by telehealth" },
];

// Only therapists whose own profile lists individual therapy.
const THERAPISTS = clinicians.filter((c) => c.photo && /\bindividual\b/i.test(c.focus));

// Answers shared with /faq come from there, so the two pages cannot disagree.
function fromFaq(question: string): FaqItem {
  const item = faqCategories.flatMap((c) => c.items).find((i) => i.question === question);
  if (!item) throw new Error(`No FAQ item: ${question}`);
  return item;
}

const FAQ: FaqItem[] = [
  fromFaq("What insurance do you accept?"),
  fromFaq("What if I don't have Medicaid?"),
  fromFaq("Do I need a referral from my doctor to be seen?"),
  fromFaq("Do you offer telehealth?"),
  {
    question: "Do you see children and teens?",
    answer:
      "Yes. We offer individual therapy for children, adolescents, and adults. Some therapists work with certain ages, so tell us the client's age when you call.",
  },
  {
    question: "How often are therapy sessions?",
    answer:
      "Sessions can be scheduled weekly, with more frequent sessions available when clinically appropriate. You and your clinician decide together.",
  },
];

export default function Page() {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
          { name: service.title, path: PATH },
        ]}
      />
      <ServiceStructuredData name={service.title} description={DESCRIPTION} path={PATH} />
      <FaqStructuredData
        categories={[{ key: "individual-therapy", title: service.title, items: FAQ }]}
      />

      <PageHero
        title="Individual therapy in Baltimore, Laurel and Cockeysville"
        description="One-on-one support for children, teens, and adults, in person or by telehealth. Maryland Medicaid accepted."
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            render={<Link href="/appointments" />}
            size="lg"
            className="h-12 bg-accent-yellow px-6 text-base font-bold text-accent-yellow-foreground hover:bg-accent-yellow/90"
          >
            Request an appointment
          </Button>
          <Button
            render={<a href={company.phoneHref} />}
            size="lg"
            variant="outline"
            className="h-12 border-white/40 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
          >
            Call {company.phone}
          </Button>
        </div>
        <p className="mt-4 text-secondary-foreground/80">
          No doctor&apos;s referral needed.{" "}
          <Link href="/insurance-check" className="font-semibold text-white underline underline-offset-4">
            Check your insurance
          </Link>
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">A private place to talk it through</h2>
            <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/90">
              <p>
                You meet one-on-one with a licensed therapist. You can come with a clear goal, or
                just a sense that something is not right.
              </p>
              <p>
                People come to us for anxiety, depression, trauma, grief, and big life changes. We
                can also bring in family or couples sessions when that fits your goals.
              </p>
            </div>
            <h3 className="mt-8 text-lg font-bold">Read more about</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="inline-flex min-h-11 items-center rounded-lg bg-muted px-4 font-medium text-primary hover:underline"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid content-start gap-5 rounded-2xl bg-muted p-6 sm:p-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="font-bold">{f.label}</dt>
                <dd className="mt-0.5 text-foreground/80">{f.value}</dd>
              </div>
            ))}
            <div>
              <dt className="font-bold">Therapist licenses</dt>
              <dd className="mt-0.5 text-foreground/80">{clinicianCredentials.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section className="bg-muted">
        <h2 className="text-3xl font-bold sm:text-4xl">How to get started</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span
                aria-hidden
                className="flex size-10 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-primary-foreground"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-foreground/80">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link
          href="/first-visit"
          className="mt-8 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          See what to bring to your first visit
        </Link>
      </Section>

      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">Some of our therapists</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {THERAPISTS.map((c) => (
            <li key={c.name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={c.photo!}
                  alt={`${c.name}, ${c.credentials}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug">
                {c.name}, {c.credentials}
              </h3>
              <p className="mt-1 text-foreground/80">{c.ages}</p>
              {c.availability ? <p className="text-foreground/80">{c.availability}</p> : null}
            </li>
          ))}
        </ul>
        <Link
          href="/team"
          className="mt-8 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          Meet all our clinicians
        </Link>
      </Section>

      <Section className="bg-muted">
        <h2 className="text-3xl font-bold sm:text-4xl">Therapy or medication?</h2>
        <p className="mt-4 max-w-2xl text-lg text-foreground/90">
          We offer both. You do not have to know which one you need before you call.
        </p>
        <div className="mt-8 overflow-hidden rounded-2xl bg-background">
          <table className="w-full table-fixed text-left align-top">
            <thead>
              <tr className="bg-secondary text-secondary-foreground">
                <th scope="col" className="hidden w-1/5 p-4 sm:table-cell sm:px-6">
                  <span className="sr-only">Compare</span>
                </th>
                <th scope="col" className="p-4 font-bold sm:px-6">Individual therapy</th>
                <th scope="col" className="p-4 font-bold sm:px-6">Medication management</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.label} className="border-t border-border align-top">
                  <th scope="row" className="hidden p-4 font-bold sm:table-cell sm:px-6">
                    {r.label}
                  </th>
                  <td className="p-4 sm:px-6">{r.therapy}</td>
                  <td className="p-4 sm:px-6">{r.medication}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link
          href="/services/medication-management"
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          About medication management
        </Link>
      </Section>

      <Section>
        <h2 className="text-3xl font-bold sm:text-4xl">Common questions</h2>
        <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {FAQ.map((f) => (
            <div key={f.question}>
              <dt className="text-lg font-bold">{f.question}</dt>
              <dd className="mt-2 leading-relaxed text-foreground/80">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="bg-muted">
        <h2 className="text-3xl font-bold sm:text-4xl">Find the office near you</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {offices.map((o) => (
            <li key={o.id}>
              <h3 className="text-xl font-bold">{o.city}</h3>
              <address className="mt-2 not-italic text-foreground/80">
                {o.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
                {o.city}, {o.state} {o.zip}
              </address>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get directions to the ${o.city} office (opens in a new tab)`}
                className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
              >
                Get directions
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
