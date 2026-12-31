import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/agency/PageHero";
import { DirectAnswers } from "@/components/seo/DirectAnswers";
import { BuyerRequests } from "@/components/services/BuyerRequests";
import { FaqSection } from "@/components/seo/FaqSection";
import { withBuyerFaqs } from "@/lib/buyer-coverage";
import { basePath, href } from "@/lib/paths";
import { SITE_CONTACT } from "@/lib/site-config";
import {
  SERVICE_INQUIRY_EMAIL,
  SERVICE_INQUIRY_WHATSAPP,
  SERVICE_LANDINGS,
  type ServiceLanding as ServiceLandingContent,
} from "@/lib/service-landings";

function InquiryActions({ tone }: { tone: "dark" | "light" }) {
  const primary =
    tone === "dark"
      ? "inline-flex items-center gap-2 rounded-lg bg-accent-strong px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6278]"
      : "inline-flex items-center gap-2 rounded-lg bg-accent-strong px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6278]";
  const secondary =
    tone === "dark"
      ? "inline-flex items-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
      : "inline-flex items-center rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium text-[#0c2340] hover:border-cyan-200";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`mailto:${SERVICE_INQUIRY_EMAIL}`} className={primary}>
        {SERVICE_INQUIRY_EMAIL}
      </a>
      <Link href={href("/start-project")} className={secondary}>
        Start a project
      </Link>
      <Link href={href("/contact")} className={secondary}>
        Contact
      </Link>
      <a
        href={SITE_CONTACT.whatsappUrl}
        className={secondary}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp {SERVICE_INQUIRY_WHATSAPP}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

export function ServiceLanding({ page }: { page: ServiceLandingContent }) {
  const bp = basePath();

  return (
    <div className="bg-paper">
      <PageHero eyebrow={page.eyebrow} title={page.h1} description={page.hero}>
        <div className="mt-8">
          <InquiryActions tone="dark" />
        </div>
      </PageHero>

      <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <div className="flex items-center gap-4">
          <Image
            src={`${bp}/images/logo-icon.png`}
            alt={page.logoAlt}
            width={64}
            height={64}
            className="h-14 w-14 object-contain"
          />
          <p className="text-sm font-medium text-[#0c2340]">INDUS Web Agency · Islamabad</p>
        </div>

        <p id="summary" className="mt-8 text-lg leading-relaxed text-[#0c2340]">
          {page.summary}
        </p>

        {page.directAnswers?.length ? <DirectAnswers items={page.directAnswers} className="mt-12" /> : null}

        {page.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-12 scroll-mt-40">
            <h2 className="text-2xl font-bold text-[#0c2340]">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {page.compliance && (
          <aside className="mt-12 scroll-mt-40 rounded-2xl border border-cyan-200 bg-cyan-50/70 p-6" aria-label={page.compliance.title}>
            <h2 className="text-xl font-bold text-[#0c2340]">{page.compliance.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0c2340]">{page.compliance.body}</p>
          </aside>
        )}

        <section className="mt-12 scroll-mt-40" id="projects">
          <h2 className="text-2xl font-bold text-[#0c2340]">Projects</h2>
          <p className="mt-3 leading-relaxed text-muted">{page.projectsIntro}</p>
          <div className="mt-6 space-y-4">
            {page.projects.map((project) => (
              <article key={project.id} id={project.id} className="scroll-mt-40 rounded-xl border border-line bg-white p-5">
                <h3 className="text-lg font-bold text-[#0c2340]">{project.heading}</h3>
                {project.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-2 text-sm leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-700 hover:underline"
                >
                  {project.repoName} on GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 scroll-mt-40">
          <h2 className="text-2xl font-bold text-[#0c2340]">
            {page.also?.length ? "Related pages" : "Related service"}
          </h2>
          {[page.cross, ...(page.also ?? [])].map((item) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="mt-4 block rounded-xl border border-line bg-white p-5 transition hover:border-cyan-200"
            >
              <h3 className="font-bold text-[#0c2340]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-700">
                Open page <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </section>

        <BuyerRequests path={page.path} />

        <FaqSection faqs={withBuyerFaqs(page.path, page.faqs)} />

        <div className="mt-10 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-6">
          <h2 className="text-xl font-bold text-[#0c2340]">Talk to the studio</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Email {SERVICE_INQUIRY_EMAIL} or WhatsApp {SERVICE_INQUIRY_WHATSAPP}, or use the project
            inquiry and the contact form. Muhammad Afzal replies from INDUS Web Agency in Islamabad.
          </p>
          <div className="mt-4">
            <InquiryActions tone="light" />
          </div>
        </div>
      </article>
    </div>
  );
}

export function FeaturedServiceBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <p className="eyebrow text-accent">Service pages</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
        Pakistan calling, voice, and custom automation
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        Service pages from the Islamabad studio: business calling for Pakistan, self-hosted voice and
        text-to-speech, and Rust and Python systems.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {SERVICE_LANDINGS.map((page) => (
          <Link
            key={page.path}
            href={href(page.path)}
            className="group rounded-2xl border border-line bg-white p-6 transition hover:border-cyan-200 hover:shadow-md"
          >
            <h3 className="text-lg font-bold text-[#0c2340] group-hover:text-cyan-700">{page.cardTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{page.cardBlurb}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-700">
              Read the page <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
