import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/agency/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_POSTS } from "@/lib/blog";
import { href } from "@/lib/paths";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageSocialMeta } from "@/lib/seo-meta";

const title = "Engineering Blog — Benchmarks, Reliability Checks, and Build Stories";
const description =
  "Proof-of-work engineering articles from INDUS Web Agency: voice-line load tests, nested-feed scraping checks, isolated Chromium desktops, human-in-the-loop lead triage, the Fazal WhatsApp assistant, CSV and Ollama pipelines, AI agent operations, executive-assistant architecture, consent-managed GHL calling, and eBay social publishing.";

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMeta({
    title,
    description,
    path: "/blog",
    keywords: [
      "INDUS Web Agency blog",
      "voice AI benchmark",
      "web scraping reliability",
      "self-hosted Chromium desktop",
      "human-in-the-loop AI agents",
      "WhatsApp AI assistant",
      "Python CSV automation",
      "AI agent operations",
      "AI executive assistant",
      "GoHighLevel Vapi n8n calling",
      "eBay social publishing",
    ],
  }),
};

export default function BlogIndexPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div className="bg-paper">
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Engineering blog"
        title="Measured builds, logged limits"
        description="Canonical write-ups of load tests, reliability checks, and production build stories from INDUS Web Agency. Numbers and stated limits are taken from the cited repositories."
      />
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={href(post.path)}
              className="group block rounded-2xl border border-line bg-white p-6 transition hover:border-cyan-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-cyan-700">
                    {tag}
                  </span>
                ))}
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Clock className="h-3 w-3" /> {post.readMinutes} min read
                </span>
                <span className="text-xs text-muted">{post.publishedAt}</span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-[#0c2340] group-hover:text-cyan-700">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{post.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600">
                Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
