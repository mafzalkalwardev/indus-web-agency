import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/agency/PageHero";
import { FadeIn } from "@/components/agency/FadeIn";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import {
  FOUNDER_EXPERTISE,
  FOUNDER_FAQS,
  FOUNDER_PAGE_PATH,
  FOUNDER_PROFILE_LINKS,
  FOUNDER_PUBLIC,
  FOUNDER_SELECTED_WORK,
  PUBLIC_AGENCY_EMAIL,
} from "@/lib/founder";
import { href } from "@/lib/paths";
import { founderProfileJsonLd } from "@/lib/schema";
import { pageSocialMeta } from "@/lib/seo-meta";

export const metadata: Metadata = {
  title: { absolute: FOUNDER_PUBLIC.pageTitle },
  description: FOUNDER_PUBLIC.pageDescription,
  ...pageSocialMeta({
    title: FOUNDER_PUBLIC.pageTitle,
    description: FOUNDER_PUBLIC.pageDescription,
    path: FOUNDER_PAGE_PATH,
    keywords: [
      "Muhammad Afzal Kalwar",
      "INDUS Web Agency founder",
      "Islamabad software founder",
      "automation engineer Islamabad",
    ],
    imageAlt: FOUNDER_PUBLIC.pageTitle,
  }),
};

export default function FounderPage() {
  return (
    <div className="bg-paper">
      <JsonLd data={founderProfileJsonLd()} />
      <PageHero
        eyebrow="Founder"
        title={FOUNDER_PUBLIC.name}
        description={`${FOUNDER_PUBLIC.title} · ${FOUNDER_PUBLIC.location}`}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={href("/start-project")}>
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={href("/about")}>About the studio</Link>
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <FadeIn className="max-w-3xl">
          <aside
            className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-5 text-[#0c2340]"
            aria-label="Direct answer"
          >
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cyan-700">
              Who is Muhammad Afzal Kalwar?
            </p>
            <p className="mt-2 text-lg leading-relaxed">{FOUNDER_PUBLIC.directAnswer}</p>
          </aside>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            He works as {FOUNDER_PUBLIC.title} from {FOUNDER_PUBLIC.location}. INDUS Web Agency is a
            two-person engineering team: {FOUNDER_PUBLIC.shortName} as founder and principal engineer,
            and Muhammad Ahmed as full-stack developer. The studio ships custom builds and the licensed
            products on this site. Calling and SMS work is consent-managed outreach for businesses that
            already hold opt-in contacts.
          </p>
        </FadeIn>
      </section>

      <section className="border-y border-line bg-paper-sunk/40 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn>
            <p className="eyebrow text-accent">Areas of expertise</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">What he builds</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Each area links to the matching service page already published on this site.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FOUNDER_EXPERTISE.map((item) => (
              <Link
                key={item.href}
                href={href(item.href)}
                className="group rounded-2xl border border-line bg-paper-raised p-7 transition hover:border-cyan-300"
              >
                <h3 className="text-xl font-bold text-ink group-hover:text-cyan-700">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-700">
                  Open page <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <FadeIn>
          <p className="eyebrow text-accent">Selected work</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Public projects and articles
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            These write-ups and case studies are already on induswebagency.com.
          </p>
        </FadeIn>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {FOUNDER_SELECTED_WORK.map((item) => (
            <li key={item.href}>
              <Link
                href={href(item.href)}
                className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-cyan-300"
              >
                <span>
                  <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cyan-700">
                    {item.kind}
                  </span>
                  <span className="mt-1 block font-semibold text-[#0c2340]">{item.label}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-cyan-700" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-paper-sunk/40 py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <FaqSection faqs={FOUNDER_FAQS} title="Founder FAQ" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <FadeIn>
          <p className="eyebrow text-accent">Profiles</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Public profiles</h2>
          <p className="mt-4 max-w-2xl text-muted">
            These are the public profiles listed for {FOUNDER_PUBLIC.name}. Studio inquiries go to{" "}
            <a href={`mailto:${PUBLIC_AGENCY_EMAIL}`} className="font-medium text-cyan-700 hover:underline">
              {PUBLIC_AGENCY_EMAIL}
            </a>
            .
          </p>
        </FadeIn>
        <ul className="mt-8 flex flex-wrap gap-3">
          {FOUNDER_PROFILE_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-cyan-300"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-accent" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
