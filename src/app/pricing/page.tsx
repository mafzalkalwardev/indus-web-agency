import Link from "next/link";
import type { Metadata } from "next";
import { PRODUCTS, getProductsByCategory } from "@/lib/products";
import { GvAutoDialerCta } from "@/components/products/GvAutoDialerCta";
import { DirectAnswers } from "@/components/seo/DirectAnswers";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/schema";
import { href } from "@/lib/paths";
import { pageSocialMeta } from "@/lib/seo-meta";

const title = "Automation Software Pricing";
const description =
  "Compare INDUS Web Agency pricing for AI auto dialers, email marketing automation, bulk email verifier software, web scraping tools, and Mailforge subscriptions.";

const PRICING_DIRECT_ANSWERS = [
  {
    q: "How much does INDUS auto dialer software cost?",
    a: "INDUS desktop dialers start at $29 a month for Auto Dialer — DOM/BOM Starter, $79 for Multi-Slot Agent with 3 slots, $99 for AI Agent Solo, and $199 for Enterprise AI Multi-Slot. Higher seat and slot plans are listed on each product page. GV Auto Dialer is a Chrome extension with a free 1-hour trial.",
  },
  {
    q: "Should I use GV Auto Dialer or a desktop dialer?",
    a: "Use GV Auto Dialer when you want a Chrome extension that dials sequentially in voice.google.com, with CSV or Excel import, outcome tags, and a 0–60 second delay. Use a desktop dialer when you need a Windows app: DOM/BOM Starter for one line, or Multi-Slot Agent for parallel Google Voice slots. The comparison page walks through that choice.",
  },
  {
    q: "What does email and scraper software cost?",
    a: "Email tools start at $19 a month for Email Verifier Pro. Mailforge, the email operations bundle, starts at $79 a month. Scraper plans start at $29 a month for the FMCSA SAFER Scraper. Each product page lists the plan names, monthly prices, and what each tier includes. Subscriptions are licensed downloads after admin approval.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMeta({
    title,
    description,
    path: "/pricing",
    keywords: [
      "INDUS Web Agency pricing",
      "auto dialer pricing",
      "GV Auto Dialer",
      "DOM BOM Starter",
      "Multi-Slot Agent",
    ],
  }),
};

function PricingSection({ title, products }: { title: string; products: typeof PRODUCTS }) {
  return (
    <section className="mt-14">
      <h2 className="font-bold text-2xl font-medium tracking-tight">{title}</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-paper-raised">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-paper-sunk/50 text-left">
              <th className="px-5 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">Product</th>
              <th className="px-5 py-3.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">Plans</th>
              <th className="px-5 py-3.5 text-right font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">Starting at</th>
              <th className="px-5 py-3.5 text-right font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug} className="border-b border-line last:border-0 transition-colors hover:bg-paper-sunk/40">
                <td className="px-5 py-3.5 font-medium text-ink">{p.name}</td>
                <td className="px-5 py-3.5 text-muted">
                  {p.plans.map((pl) => pl.name).join(", ")}
                </td>
                <td className="px-5 py-3.5 text-right font-semibold text-ink">
                  ${Math.min(...p.plans.map((pl) => pl.price))}/mo
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link href={`/products/${p.slug}`} className="font-medium text-accent hover:text-accent-strong">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function PricingPage() {
  const dialers = getProductsByCategory("dialer");
  const email = getProductsByCategory("email");
  const scrapers = getProductsByCategory("scraper");
  const bundles = getProductsByCategory("bundle");
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]),
    faqPageJsonLd([...PRICING_DIRECT_ANSWERS]),
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <JsonLd data={jsonLd} />
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-accent" />
        <p className="eyebrow text-accent">Subscription pricing</p>
      </div>
      <h1 className="mt-6 font-bold text-4xl font-medium tracking-tight sm:text-5xl">Software pricing overview</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
        Compare subscription pricing for AI auto dialer software, email marketing automation,
        bulk email verification, web scraping tools, and Mailforge. Subscribe individually,
        with Mailforge available as the full email operations bundle.
      </p>

      <DirectAnswers items={PRICING_DIRECT_ANSWERS} className="mt-10 max-w-3xl" />
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
        For a buyer comparison of the Chrome extension and the Windows dialers, read{" "}
        <Link href={href("/compare/gv-auto-dialer-vs-desktop-dialer")} className="font-semibold text-cyan-700 hover:underline">
          GV Auto Dialer vs desktop dialer
        </Link>
        .
      </p>

      <GvAutoDialerCta />
      <PricingSection title="Auto Dialers" products={dialers} />
      <PricingSection title="Email Tools" products={email} />
      <PricingSection title="Web Scrapers" products={scrapers} />
      <PricingSection title="Bundles" products={bundles} />

      <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#0c2340] p-10 text-center text-white sm:p-12">
        <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[100px]" />
        <div className="relative z-10">
          <h3 className="text-2xl font-bold tracking-tight">Not sure which dialer plan fits?</h3>
          <p className="mt-2 text-slate-300">Compare all four auto dialer tiers side by side.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={href("/compare")} className="inline-block rounded-lg bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#007492]">
              Compare Dialer Plans
            </Link>
            <Link href={href("/compare/gv-auto-dialer-vs-desktop-dialer")} className="inline-block rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Chrome vs desktop dialer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
