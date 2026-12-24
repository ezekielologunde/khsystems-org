import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/sections/fade-in";
import { ResourceGrid } from "@/components/sections/resource-grid";
import { resourceCategories } from "@/lib/content/resources";

export const metadata: Metadata = {
  alternates: { canonical: "/resources" },
  title: "Community Resources",
  description:
    "Find crisis support, mental health information, recovery resources, and community services in Maryland.",
};

const LINK = "font-semibold text-primary underline underline-offset-4";

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        image="/images/stock/stock-walk.jpg"
        imageAlt="A mother and son walking together on a sunny tree-lined path"
        title="Community Resources"
        description="Find crisis support, mental health information, recovery resources, and community services in Maryland. Choose a category below to get started."
      />
      <Section>
        <div className="rounded-2xl bg-muted p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Need help right now?</h2>
          <p className="mt-3 max-w-3xl">
            For a mental health, suicide, or substance use crisis,{" "}
            <a href="tel:988" className={LINK}>
              call
            </a>{" "}
            or{" "}
            <a href="sms:988" className={LINK}>
              text 988
            </a>
            . The{" "}
            <a
              href="https://988lifeline.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="988 Suicide & Crisis Lifeline (opens in a new tab)"
              className={LINK}
            >
              988 Suicide &amp; Crisis Lifeline
            </a>{" "}
            offers free, confidential support 24 hours a day.
          </p>
          <p className="mt-3 max-w-3xl">
            If someone is in immediate danger or has a medical emergency,{" "}
            <a href="tel:911" className={LINK}>
              call 911
            </a>
            .
          </p>
        </div>

        <nav aria-label="Resource categories" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {resourceCategories.map((category) => (
              <li key={category.key}>
                <a
                  href={`#${category.key}`}
                  className="inline-flex min-h-11 items-center rounded-lg bg-muted px-4 font-medium text-primary hover:underline"
                >
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 space-y-14">
          {resourceCategories.map((category, i) => (
            <section key={category.key} id={category.key} className="scroll-mt-28">
              <FadeIn delay={i * 0.05}>
                <h2 className="text-2xl font-extrabold">{category.title}</h2>
                {category.subtitle ? (
                  <h3 className="mt-2 font-bold">{category.subtitle}</h3>
                ) : null}
                <p className="mb-5 mt-1 text-foreground/80">{category.description}</p>
                <ResourceGrid items={category.items} />
              </FadeIn>
            </section>
          ))}
        </div>

        <p className="mt-14">
          For questions about King Health Systems services or referrals,{" "}
          <Link href="/contact" className={LINK}>
            contact our team
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
