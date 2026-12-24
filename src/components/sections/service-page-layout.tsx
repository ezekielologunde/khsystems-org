import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { PlanMarquee } from "@/components/sections/plan-marquee";
import {
  BreadcrumbStructuredData,
  FaqStructuredData,
  ServiceStructuredData,
} from "@/components/structured-data";
import { clinicians } from "@/lib/content/clinicians";
import { company, offices } from "@/lib/content/company";
import { serviceDescription, type ServicePageContent } from "@/lib/content/services";

const H2 = "text-3xl font-bold sm:text-4xl";
const LINK =
  "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";

/** Every service page. A section shows only when the service has content for it. */
export function ServicePageLayout({ service }: { service: ServicePageContent }) {
  const path = `/services/${service.slug}`;
  const cta = service.cta ?? { label: "Request an appointment", href: "/appointments" };
  const therapists = service.therapists
    ? clinicians.filter((c) => c.photo && service.therapists!.test(c.focus))
    : [];

  // Sections alternate between plain and tinted, whichever of them are shown.
  const sections: { key: string; content: React.ReactNode }[] = [
    {
      key: "about",
      content: (
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className={H2}>{service.introTitle}</h2>
            <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/90">
              {service.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {service.topics ? (
              <>
                <h3 className="mt-8 text-lg font-bold">Read more about</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {service.topics.map((t) => (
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
              </>
            ) : null}
          </div>
          <div className="self-start rounded-2xl bg-muted p-6 sm:p-8">
            <dl className="grid gap-5">
              {service.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-bold">{f.label}</dt>
                  <dd className="mt-0.5 text-foreground/80">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-col items-start">
              <Link href="/referrals" className={LINK}>
                Make a referral
              </Link>
              {service.relatedLink ? (
                <Link href={service.relatedLink.href} className={LINK}>
                  {service.relatedLink.label}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      ),
    },
  ];

  if (service.bullets) {
    sections.push({
      key: "help",
      content: (
        <>
          <h2 className={H2}>What we can help with</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-4 text-lg sm:grid-cols-2 lg:grid-cols-3">
            {service.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
        </>
      ),
    });
  }

  sections.push({
    key: "start",
    content: (
      <>
        <h2 className={H2}>How to get started</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {service.steps.map((s, i) => (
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
        <Link href="/first-visit" className={`mt-8 ${LINK}`}>
          See what to bring to your first visit
        </Link>
      </>
    ),
  });

  if (therapists.length > 0) {
    sections.push({
      key: "therapists",
      content: (
        <>
          <h2 className={H2}>Some of our therapists</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
            {therapists.map((c) => (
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
          <Link href="/team" className={`mt-8 ${LINK}`}>
            Meet all our clinicians
          </Link>
        </>
      ),
    });
  }

  if (service.compare) {
    const { title, text, columns, rows, link } = service.compare;
    sections.push({
      key: "compare",
      content: (
        <>
          <h2 className={H2}>{title}</h2>
          <p className="mt-4 max-w-2xl text-lg text-foreground/90">{text}</p>
          {/* Phones: one block per option, because three columns do not fit. */}
          <div className="mt-8 grid gap-4 sm:hidden">
            {columns.map((c, i) => (
              <div key={c} className="rounded-2xl bg-card p-6">
                <h3 className="text-xl font-bold">{c}</h3>
                <dl className="mt-4 grid gap-3">
                  {rows.map((r) => (
                    <div key={r.label}>
                      <dt className="font-bold">{r.label}</dt>
                      <dd className="text-foreground/80">{r.values[i]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8 hidden overflow-hidden rounded-2xl bg-card sm:block">
            <table className="w-full table-fixed text-left">
              <thead>
                <tr className="bg-secondary text-secondary-foreground">
                  <th scope="col" className="w-1/5 px-6 py-4">
                    <span className="sr-only">Compare</span>
                  </th>
                  {columns.map((c) => (
                    <th key={c} scope="col" className="px-6 py-4 font-bold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-border align-top">
                    <th scope="row" className="px-6 py-4 font-bold">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={columns[i]} className="px-6 py-4">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={link.href} className={`mt-6 ${LINK}`}>
            {link.label}
          </Link>
        </>
      ),
    });
  }

  sections.push(
    {
      key: "questions",
      content: (
        <>
          <h2 className={H2}>Common questions</h2>
          <dl className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {service.faq.map((f) => (
              <div key={f.question}>
                <dt className="text-lg font-bold">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-foreground/80">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </>
      ),
    },
    {
      key: "offices",
      content: (
        <>
          <h2 className={H2}>Find the office near you</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {offices.map((o) => (
              <li key={o.id}>
                <h3 className="text-xl font-bold">{o.city}</h3>
                <address className="mt-2 not-italic text-foreground/80">
                  {o.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  {o.city}, {o.state} {o.zip}
                </address>
                <a href={o.phoneHref} aria-label={`Call the ${o.city} office at ${o.phone}`} className={`mt-2 ${LINK}`}>
                  {o.phone}
                </a>
                <br />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to the ${o.city} office (opens in a new tab)`}
                  className={LINK}
                >
                  Get directions
                </a>
              </li>
            ))}
          </ul>
        </>
      ),
    }
  );

  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
          { name: service.title, path },
        ]}
      />
      <ServiceStructuredData
        name={service.title}
        description={serviceDescription(service)}
        path={path}
      />
      <FaqStructuredData
        categories={[{ key: service.slug, title: service.title, items: service.faq }]}
      />

      <PageHero
        title={service.heroTitle ?? service.title}
        description={service.heroText}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            render={<Link href={cta.href} />}
            size="lg"
            className="h-12 bg-accent-yellow px-6 text-base font-bold text-accent-yellow-foreground hover:bg-accent-yellow/90"
          >
            {cta.label}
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
          Maryland Medicaid accepted.{" "}
          <Link
            href="/insurance-check"
            className="font-semibold text-white underline underline-offset-4"
          >
            Check your insurance
          </Link>
        </p>
      </PageHero>

      <Section className="py-8 sm:py-10">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/services" />}>Our Services</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{service.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h2 className="mb-3 text-lg font-bold">Maryland Medicaid plans we accept</h2>
        <PlanMarquee />
      </Section>

      {sections.map((s, i) => (
        <Section key={s.key} className={i % 2 === 1 ? "bg-muted" : undefined}>
          {s.content}
        </Section>
      ))}
    </>
  );
}
