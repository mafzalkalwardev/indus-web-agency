import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { PORTFOLIO } from "@/lib/portfolio";
import { GUIDES } from "@/lib/guides";
import { COMPARISONS } from "@/lib/comparisons";
import { BLOG_POSTS } from "@/lib/blog";
import { TELECOM_CRM_TYPES } from "@/lib/telecom-crm";
import { TELECOM_USE_CASES } from "@/lib/telecom-usecases";
import { TELECOM_MARKETS } from "@/lib/telecom-markets";
import { absoluteCanonical } from "@/lib/seo-meta";
import { SITE_CONTACT } from "@/lib/site-config";

/** Content dates are YYYY-MM-DD. Parse as UTC so lastmod does not shift with the build machine timezone. */
function contentDate(isoDate: string): Date {
  return new Date(`${isoDate.slice(0, 10)}T00:00:00.000Z`);
}

function latestContentDate(isoDates: readonly string[]): Date {
  const latest = isoDates.reduce((max, date) => (date > max ? date : max));
  return contentDate(latest);
}

const guideLastModified = latestContentDate(GUIDES.map((guide) => guide.modifiedAt || guide.publishedAt));
const comparisonLastModified = latestContentDate(COMPARISONS.map((comparison) => comparison.publishedAt));
const blogLastModified = latestContentDate(BLOG_POSTS.map((post) => post.publishedAt));

const staticRoutes: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  lastModified?: Date;
}[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/pakistan-telecom-solutions", priority: 0.92, changeFrequency: "weekly" as const },
  { path: "/python-rust-automation", priority: 0.92, changeFrequency: "weekly" as const },
  { path: "/voice-ai-tts", priority: 0.92, changeFrequency: "weekly" as const },
  { path: "/ai-agents", priority: 0.93, changeFrequency: "weekly" as const },
  { path: "/device-bridges-gateways", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/offline-ai-model-training", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/multilingual-voice-calling-agents", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/calling-sms-gateways", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/mobile-app-development", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/web-scraping-data-mining", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/autonomous-agents-synchronized-systems", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/python-automation-scripts", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ai-reporting-dashboards", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/prompt-engineering", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ai-app-integration", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ai-agent-operations", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/personal-ai-assistant-agents", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ai-chatbots-rag-development", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ecommerce-social-automation", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/ghl-vapi-n8n-ai-calling", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/encryption-cybersecurity", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/realtime-voice-ai-infrastructure", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/work", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/founder", priority: 0.86, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/start-project", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/products", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/telecom", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/telecom/best-auto-dialers", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/telecom/use-cases", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/telecom/auto-dialers", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/telecom/crm-types", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/telecom/markets", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/telecom/usa", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/telecom/canada", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/agency", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/agency/islamabad", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/agency/pakistan", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/process/custom-dialer-crm", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/telecom/verticals/insurance", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/pricing", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/compare", priority: 0.85, changeFrequency: "monthly", lastModified: comparisonLastModified },
  { path: "/demos", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly", lastModified: guideLastModified },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: blogLastModified },
  { path: "/tools/dialer-calculator", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/resources/dialer-guide", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/resources/dialer-crm-checklist", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/resources/dialer-comparison", priority: 0.65, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.65, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.35, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.35, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({
      url: absoluteCanonical(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(route.lastModified ? { lastModified: route.lastModified } : {}),
    })),
    ...TELECOM_USE_CASES.map((uc) => ({
      url: absoluteCanonical(`/telecom/use-cases/${uc.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...TELECOM_MARKETS.map((m) => ({
      url: absoluteCanonical(`/telecom/markets/${m.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...TELECOM_CRM_TYPES.map((crm) => ({
      url: absoluteCanonical(`/telecom/crm/${crm.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...COMPARISONS.map((c) => ({
      url: absoluteCanonical(`/compare/${c.slug}`),
      lastModified: contentDate(c.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
    ...PORTFOLIO.map((project) => ({
      url: absoluteCanonical(`/work/${project.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...GUIDES.map((guide) => ({
      url: absoluteCanonical(`/guides/${guide.slug}`),
      lastModified: contentDate(guide.modifiedAt || guide.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: absoluteCanonical(post.path),
      lastModified: contentDate(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.78,
    })),
    ...PRODUCTS.map((product) => ({
      url: absoluteCanonical(`/products/${product.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: product.screenshots.slice(0, 1).map((src) => `${SITE_CONTACT.siteUrl}${src}`),
    })),
  ];
}
