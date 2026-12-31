import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/agency/PageHero";
import { DirectAnswers } from "@/components/seo/DirectAnswers";
import { EngineeringNotes } from "@/components/seo/EngineeringNotes";
import { FaqSection } from "@/components/seo/FaqSection";
import { BuyerRequests } from "@/components/services/BuyerRequests";
import { withBuyerFaqs } from "@/lib/buyer-coverage";
import { JsonLd } from "@/components/seo/JsonLd";
import { TelecomCta } from "@/components/telecom/TelecomCta";
import { TELECOM_CRM_TYPES } from "@/lib/telecom-crm";
import { TELECOM_PILLAR, DIALER_PRODUCT_CARDS } from "@/lib/telecom-seo";
import { clusterPageJsonLd } from "@/lib/schema";
import { href } from "@/lib/paths";
import { ArrowRight, Phone, Database, MapPin, Mic } from "lucide-react";
import { pageSocialMeta } from "@/lib/seo-meta";

export const metadata: Metadata = {
  title: { absolute: TELECOM_PILLAR.metaTitle },
  description: TELECOM_PILLAR.description,
  keywords: [...TELECOM_PILLAR.keywords],
  ...pageSocialMeta({
    title: TELECOM_PILLAR.metaTitle,
    description: TELECOM_PILLAR.description,
    path: "/telecom",
    keywords: [...TELECOM_PILLAR.keywords],
  }),
};

export default function TelecomPillarPage() {
  const jsonLd = clusterPageJsonLd({
    serviceName: "Outbound telecommunications software",
    description: TELECOM_PILLAR.description,
    path: "/telecom",
    serviceType: "Google Voice auto dialer and telecom CRM software",
    knowsAbout: [
      "Google Voice auto dialers",
      "Multi-slot parallel dialing",
      "AI voice agents",
      "Outbound telecom CRM",
      "Dispatch calling workflows",
    ],
    services: [
      ...DIALER_PRODUCT_CARDS.map((card) => ({
        name: card.name,
        description: `${card.blurb} ${card.price}.`,
      })),
      {
        name: "Custom telecom CRM development",
        description:
          "Studio builds for outbound, dispatch, and call-center CRMs when licensed dialer modules do not match the workflow.",
      },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Telecom", path: "/telecom" },
    ],
    faqs: TELECOM_PILLAR.faqs,
    software: {
      name: "INDUS Google Voice auto dialers",
      description:
        "Licensed Google Voice dialers from DOM/BOM Starter through Enterprise AI Multi-Slot, with CRM modules on higher plans.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Chrome",
    },
  });

  return (
    <div className="bg-paper">
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Telecom niche" title={TELECOM_PILLAR.title} description={TELECOM_PILLAR.description}>
        <TelecomCta source="telecom_pillar_hero" />
      </PageHero>

      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <DirectAnswers
          className="mt-0"
          items={[
            {
              q: "What outbound telecom software does INDUS license?",
              a: TELECOM_PILLAR.answer,
            },
          ]}
        />
      </section>

      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-2xl font-bold text-[#0c2340]">Explore the outbound stack</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Pillar content for SEO, AEO, and geo search—linked to live dialer products and custom CRM builds.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <HubCard
              href="/telecom/best-auto-dialers"
              icon={<Phone className="h-5 w-5 text-cyan-600" />}
              title="Auto dialers"
              body="Cold calling, telecom & AI sales — shortlist for top searches."
            />
            <HubCard
              href="/telecom/use-cases"
              icon={<Database className="h-5 w-5 text-cyan-600" />}
              title="Use cases"
              body="15 intents: SDR, insurance, solar, dispatch, BPO, and more."
            />
            <HubCard
              href="/telecom/auto-dialers"
              icon={<Phone className="h-5 w-5 text-cyan-600" />}
              title="Auto dialers"
              body="Google Voice tiers from $29/mo — multi-slot, AI, CRM modules."
            />
            <HubCard
              href="/telecom/crm-types"
              icon={<Database className="h-5 w-5 text-cyan-600" />}
              title="Telecom CRM types"
              body="14 CRM categories for outbound, dispatch, AI voice, compliance."
            />
            <HubCard
              href="/telecom/markets"
              icon={<MapPin className="h-5 w-5 text-cyan-600" />}
              title="Global markets"
              body="Worldwide + UK, AU, UAE, India — plus USA & Canada hubs."
            />
            <HubCard
              href="/tools/dialer-calculator"
              icon={<Phone className="h-5 w-5 text-cyan-600" />}
              title="Dialer calculator"
              body="Answer two questions; get a recommended plan."
            />
            <HubCard
              href="/pakistan-telecom-solutions"
              icon={<MapPin className="h-5 w-5 text-cyan-600" />}
              title="Pakistan business calling"
              body="Auto dialers, PTCL, GSM gateways, and SMS on the company’s own lines."
            />
            <HubCard
              href="/voice-ai-tts"
              icon={<Mic className="h-5 w-5 text-cyan-600" />}
              title="Voice AI and custom TTS"
              body="Self-hosted Kokoro and Piper speech, voice agents, and the audio path into a dialer or CRM."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0c2340]">Flagship Google Voice dialers</h2>
            <p className="mt-2 text-muted">Licensed products with CRM on higher tiers.</p>
          </div>
          <Link href={href("/telecom/auto-dialers")} className="text-sm font-semibold text-cyan-600 hover:underline">
            All dialers →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIALER_PRODUCT_CARDS.map((card) => (
            <Link
              key={card.slug}
              href={href(`/products/${card.slug}`)}
              className="rounded-xl border border-line bg-white p-5 shadow-sm transition hover:border-cyan-200 hover:shadow-md"
            >
              <p className="font-semibold text-[#0c2340]">{card.name}</p>
              <p className="mt-1 text-sm font-medium text-cyan-600">{card.price}</p>
              <p className="mt-2 text-sm text-muted">{card.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0c2340]">Telecom CRM taxonomy</h2>
              <p className="mt-2 max-w-2xl text-muted">
                Every major outbound CRM type—from dialer CRM to TCPA compliance—explained with INDUS next steps.
              </p>
            </div>
            <Link href={href("/telecom/crm-types")} className="text-sm font-semibold text-cyan-600 hover:underline">
              View all types →
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TELECOM_CRM_TYPES.slice(0, 6).map((crm) => (
              <Link
                key={crm.slug}
                href={href(`/telecom/crm/${crm.slug}`)}
                className="flex items-center justify-between rounded-lg border border-line bg-white px-4 py-3 text-sm font-medium text-[#0c2340] transition hover:border-cyan-200"
              >
                {crm.shortName}
                <ArrowRight className="h-4 w-4 text-cyan-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EngineeringNotes
        heading="Engineering notes for outbound calling"
        intro="Measured write-ups behind the dialer, voice, and assistant work. These articles keep the same product facts as the catalog pages."
        items={[
          {
            href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
            title: "Voxyrn parallel AI voice lines benchmark",
            body: "Local WebRTC load-test numbers for 1 to 10 AI voice lines on one Windows PC, including where model contention—not CPU%—became the limit.",
          },
          {
            href: "/realtime-voice-ai-infrastructure",
            title: "Real-time voice AI infrastructure",
            body: "SIP, WebRTC, streaming speech, barge-in, and concurrent-line scaling. Licensed Google Voice dialers stay on this telecom hub.",
          },
          {
            href: "/blog/whatsapp-ai-business-automation-assistant-fazal",
            title: "Fazal WhatsApp AI business assistant",
            body: "How the WhatsApp assistant keeps replies short, recalls verified history, and hands grief, disputes, and sensitive logistics to a human.",
          },
          {
            href: "/blog/ai-social-lead-generation-human-in-the-loop-outreach",
            title: "Human-in-the-loop AI lead generation",
            body: "A permissioned community-feed workflow that drafts replies for owner approval. Automated DMs are not sent.",
          },
          {
            href: "/compare/gv-auto-dialer-vs-desktop-dialer",
            title: "GV Auto Dialer vs desktop dialers",
            body: "Chrome extension trial versus licensed Windows DOM/BOM Starter and Multi-Slot Agent plans.",
          },
        ]}
      />

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <BuyerRequests path="/telecom" />
        <FaqSection faqs={withBuyerFaqs("/telecom", TELECOM_PILLAR.faqs)} />
        <TelecomCta source="telecom_pillar_footer" />
      </section>
    </div>
  );
}

function HubCard({
  href: path,
  icon,
  title,
  body,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href(path)}
      className="rounded-2xl border border-line bg-paper p-6 transition hover:border-cyan-200 hover:shadow-md"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50">{icon}</div>
      <h3 className="mt-4 text-lg font-bold text-[#0c2340]">{title}</h3>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </Link>
  );
}
