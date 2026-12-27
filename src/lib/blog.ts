import type { FaqItem } from "@/lib/schema";

export const BLOG_PUBLISHED_AT = "2026-12-27";
export const BLOG_AUTHOR = "Muhammad Afzal Kalwar";

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  description: string;
  summary: string;
  tags: string[];
  publishedAt: string;
  readMinutes: number;
  faqs?: FaqItem[];
}

export const NESTED_FEED_FAQS: FaqItem[] = [
  {
    q: "Why do nested web feeds break standard CSS-selector scrapers?",
    a: "Nested feeds place previewed replies, shared cards, and system banners inside the same parent container. First-match selectors routinely grab a reply's link or timestamp instead of the parent post's, creating silent data corruption instead of visible errors.",
  },
  {
    q: "Should scrapers default missing timestamps or comment counts to current time and zero?",
    a: "No. Fabricating now() or 0 corrupts freshness and priority filters. Resilient pipelines store null for unverified fields, log the reason, and block incomplete records from qualifying for automated downstream steps.",
  },
  {
    q: "How should teams verify AI-assisted extraction accuracy?",
    a: "Maintain a hand-labeled evaluation set (CSV or JSONL) per language, measure precision and recall separately, and require a fresh evaluation pass whenever prompts, models, or parsers change.",
  },
  {
    q: "What governance model belongs around third-party feed collection?",
    a: "Operate strictly within lawful, permissioned access boundaries—honoring platform terms, community rules, rate ceilings, and data-sharing agreements—and pair automated parsing with human-in-the-loop review queues before any external action.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "voxyrn-parallel-ai-voice-lines-benchmark",
    path: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
    title:
      "How Many Parallel AI Voice Lines Can One Windows PC Run? (Local WebRTC & Qwen 2.5 Load-Test Results)",
    description:
      "Measured local WebRTC load-test numbers for 1 to 10 parallel AI voice lines on an 8-thread, 16 GiB Windows PC running Zipformer, Piper, and Qwen 2.5 1.5B—plus why model contention beat CPU%.",
    summary:
      "Local WebRTC load tests on an 8-logical-processor, 16 GiB Windows PC: 1–2 lines held under 2.00 s, five simultaneous deterministic prompts hit 100.0% mean CPU, and Qwen 2.5 1.5B contention—not CPU%—was the Series 2 bottleneck.",
    tags: ["voiceai", "webrtc", "benchmark", "llm"],
    publishedAt: BLOG_PUBLISHED_AT,
    readMinutes: 8,
  },
  {
    slug: "nested-feed-web-scraping-reliability-teardown",
    path: "/blog/nested-feed-web-scraping-reliability-teardown",
    title: "Why Web Scrapers Silently Misread Nested Feeds—and the Seven Engineering Checks That Catch It",
    description:
      "Seven silent parsing failure modes in nested web feeds—from parent/reply timestamp collisions to malformed LLM dates—and the exact verification checks that keep structured data pipelines reliable.",
    summary:
      "Seven silent nested-feed failures—from parent/reply timestamp collisions to malformed LLM dates—and the fail-closed checks that keep structured data pipelines from writing plausible wrong rows.",
    tags: ["webscraping", "dataengineering", "aiagents", "automation"],
    publishedAt: BLOG_PUBLISHED_AT,
    readMinutes: 9,
    faqs: NESTED_FEED_FAQS,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
