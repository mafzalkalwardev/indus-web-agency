import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/agency/PageHero";
import { LiveProductCard } from "@/components/products/LiveProductCard";
import { ProductsClient } from "./ProductsClient";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { LIVE_PRODUCTS, PRODUCT_FAQS } from "@/lib/products";
import { breadcrumbJsonLd, faqPageJsonLd, softwareItemListJsonLd } from "@/lib/schema";
import { pageSocialMeta } from "@/lib/seo-meta";
import { href } from "@/lib/paths";
import { GvAutoDialerCta } from "@/components/products/GvAutoDialerCta";
import { EngineeringNotes } from "@/components/seo/EngineeringNotes";

const title = "Licensed Google Voice Dialers and Tools | INDUS Web";
const description =
  "Browse INDUS licensed products: Google Voice auto dialers from $29/mo, MailForge email tools, scrapers, and verifiers. Open a product page or subscribe.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...pageSocialMeta({
    title,
    description,
    path: "/products",
    keywords: [
      "INDUS Web Agency products",
      "MailForge",
      "Routelix",
      "Laneora",
      "Article Pulse",
      "Bulk Phone Number Verifier",
      "CarrierSource Free Data Collector",
      "Tapvio",
      "Inkcadence",
      "PakOption",
    ],
  }),
};

export default function ProductsPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
    ]),
    softwareItemListJsonLd({
      name: "INDUS Web Agency products",
      path: "/products",
      items: LIVE_PRODUCTS.map((product) => ({
        name: product.name,
        description: product.siteDescription ?? `${product.summary} ${product.does}`,
        url: product.url,
        anchorId: product.id,
        operatingSystem: product.operatingSystem,
      })),
    }),
    faqPageJsonLd([...PRODUCT_FAQS]),
  ];

  return (
    <div className="bg-paper">
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Products"
        title="Software we publish"
        description="Email, dialing, freight, publishing, verification, and data tools. Each card links to that product's site."
      >
        <p className="mt-4 max-w-2xl text-sm text-slate-300">
          Descriptions follow each site&apos;s title and meta description. PakOption is marked Coming soon.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <GvAutoDialerCta className="mt-0" />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8" aria-labelledby="published-products">
        <h2 id="published-products" className="sr-only">
          Published products
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_PRODUCTS.map((product) => (
            <LiveProductCard key={product.id} product={product} />
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Need a version of one of these built for your team?{" "}
          <Link href={href("/start-project")} className="font-medium text-ink hover:underline">
            Start a project
          </Link>
          .
        </p>
        <FaqSection faqs={[...PRODUCT_FAQS]} />
      </section>

      <EngineeringNotes
        heading="Engineering notes behind the catalog"
        intro="These teardowns explain how the published tools and related assistants were measured or built. Product prices and licenses stay on the catalog pages."
        items={[
          {
            href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
            title: "Voxyrn parallel AI voice lines benchmark",
            body: "Load-test results for parallel local AI voice lines on one Windows PC, useful context before sizing an AI dialer or voice agent.",
          },
          {
            href: "/blog/whatsapp-ai-business-automation-assistant-fazal",
            title: "Fazal WhatsApp AI business assistant",
            body: "Architecture notes for a WhatsApp assistant with verified recall, short replies, and human handoff on sensitive chats.",
          },
          {
            href: "/blog/nested-feed-web-scraping-reliability-teardown",
            title: "Nested-feed web scraping reliability teardown",
            body: "Seven silent parsing failures in nested feeds, and the fail-closed checks that keep structured data from writing plausible wrong rows.",
          },
          {
            href: "/blog/free-self-hosted-rdp-vpn-alternative-isolated-chromium",
            title: "Isolated Chromium desktops as an RDP alternative",
            body: "Persistent browser workspaces over HTTPS/noVNC, with isolated profiles and no public VNC ports.",
          },
        ]}
      />

      <ProductsClient />
    </div>
  );
}
