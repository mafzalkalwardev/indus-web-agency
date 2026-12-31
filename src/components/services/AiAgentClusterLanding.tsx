import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/agency/PageHero";
import { BuyerRequests } from "@/components/services/BuyerRequests";
import { FaqSection } from "@/components/seo/FaqSection";
import { withBuyerFaqs } from "@/lib/buyer-coverage";
import { basePath, href } from "@/lib/paths";
import { SITE_CONTACT } from "@/lib/site-config";
import {
  SERVICE_INQUIRY_EMAIL,
  SERVICE_INQUIRY_WHATSAPP,
} from "@/lib/service-landings";
import {
  AI_AGENT_CLUSTER_PAGES,
  type ClusterPage,
  type ClusterTable,
} from "@/lib/ai-agent-cluster";
import { SERVICE_CLUSTER_PAGES } from "@/lib/service-cluster";
import { SPECIALTY_CLUSTER_PAGES } from "@/lib/specialty-cluster";

function InquiryActions({ tone }: { tone: "dark" | "light" }) {
  const primary =
    "inline-flex items-center gap-2 rounded-lg bg-accent-strong px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6278]";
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

function ClusterTableBlock({ table }: { table: ClusterTable }) {
  return (
    <section className="mt-12 scroll-mt-40" id={table.id}>
      <h2 className="text-2xl font-bold text-[#0c2340]">{table.heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{table.caption}</p>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-paper-sunk/50 text-left">
              {table.columns.map((column) => (
                <th
                  key={column}
                  className="px-4 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")} className="border-b border-line last:border-0">
                {row.map((cell, index) => (
                  <td
                    key={`${row[0]}-${index}`}
                    className={`px-4 py-3 align-top leading-relaxed ${
                      index === 0 ? "font-medium text-[#0c2340]" : "text-muted"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AiAgentClusterLanding({
  page,
  clusterPages = AI_AGENT_CLUSTER_PAGES,
  clusterNavLabel = "AI agent cluster",
}: {
  page: ClusterPage;
  clusterPages?: readonly ClusterPage[];
  clusterNavLabel?: string;
}) {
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

        <nav className="mt-8 flex flex-wrap gap-2" aria-label={clusterNavLabel}>
          {clusterPages.map((item) => {
            const current = item.path === page.path;
            return (
              <Link
                key={item.path}
                href={href(item.path)}
                aria-current={current ? "page" : undefined}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  current
                    ? "border-cyan-700 bg-cyan-50 text-cyan-800"
                    : "border-line bg-white text-[#0c2340] hover:border-cyan-200"
                }`}
              >
                {item.cardTitle}
              </Link>
            );
          })}
        </nav>

        <p id="summary" className="mt-8 text-lg leading-relaxed text-[#0c2340]">
          {page.summary}
        </p>

        {page.aeo.map((block) => (
          <section key={block.id} id={block.id} className="mt-12 scroll-mt-40">
            <h2 className="text-2xl font-bold text-[#0c2340]">{block.question}</h2>
            <p className="mt-4 rounded-xl border border-cyan-200 bg-cyan-50/70 p-4 text-base leading-relaxed text-[#0c2340]">
              {block.answer}
            </p>
            {block.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <ClusterTableBlock table={page.matrix} />
        {page.extraTables?.map((table) => (
          <ClusterTableBlock key={table.id} table={table} />
        ))}

        <section className="mt-12 scroll-mt-40" id="use-cases">
          <h2 className="text-2xl font-bold text-[#0c2340]">Use cases and project shapes</h2>
          <div className="mt-6 grid gap-4">
            {page.useCases.map((item) => (
              <article key={item.title} className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-lg font-bold text-[#0c2340]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {page.compliance && (
          <aside
            className="mt-12 scroll-mt-40 rounded-2xl border border-cyan-200 bg-cyan-50/70 p-6"
            aria-label={page.compliance.title}
          >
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
          <h2 className="text-2xl font-bold text-[#0c2340]">Related pages</h2>
          {page.related.map((item) => (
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

function ClusterBand({
  eyebrow,
  heading,
  intro,
  pages,
}: {
  eyebrow: string;
  heading: string;
  intro: string;
  pages: readonly ClusterPage[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
        {heading}
      </h2>
      <p className="mt-3 max-w-2xl text-muted">{intro}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {pages.map((page) => (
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

export function AiAgentClusterBand() {
  return (
    <ClusterBand
      eyebrow="AI agent cluster"
      heading="Custom agents, device gateways, offline training, and voice"
      intro="Four pages from the Islamabad studio: the custom AI agents hub, device bridges and gateways, offline model and agent brain training, and multilingual calling agents."
      pages={AI_AGENT_CLUSTER_PAGES}
    />
  );
}

export function ServiceClusterBand() {
  return (
    <ClusterBand
      eyebrow="Operations and build cluster"
      heading="Calling and SMS gateways, mobile apps, scraping, and autonomous systems"
      intro="Four pages from the Islamabad studio: consent-managed calling and SMS gateways, Flutter and Android Studio app development, public-web scraping and data mining, and autonomous agents with synchronized systems."
      pages={SERVICE_CLUSTER_PAGES}
    />
  );
}

export function SpecialtyClusterBand() {
  return (
    <ClusterBand
      eyebrow="Specialty services cluster"
      heading="Python scripts, dashboards, prompts, agents, chatbots, voice infrastructure, and defensive security"
      intro="Eleven specialty pages from the Islamabad studio: Python automation scripts, AI reporting dashboards, prompt engineering, AI app integration, agent operations, personal assistant agents, chatbots and RAG, e-commerce social automation, GHL Vapi n8n calling, encryption with defensive security, and real-time voice AI infrastructure."
      pages={SPECIALTY_CLUSTER_PAGES}
    />
  );
}
