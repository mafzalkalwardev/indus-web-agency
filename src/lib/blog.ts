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

export const ISOLATED_CHROMIUM_FAQS: FaqItem[] = [
  {
    q: "Can a persistent Chromium desktop really replace paid RDP and VPNs for free?",
    a: "Yes—for browser-based QA, geo-testing, and remote web operations. Running lightweight Linux Chromium workspaces on a free-tier ARM64 VPS behind noVNC over HTTPS eliminates recurring Windows RDP licensing and per-seat VPN bills while keeping sessions online 24/7.",
  },
  {
    q: "How do multiple regional browser workspaces coexist on one VPS without conflicts?",
    a: "Each workspace is isolated across four boundaries: a dedicated container or OS user, its own isolated browser profile volume/directory, its own X display (:88, :97, :96) and loopback/Unix socket, and its own Linux network namespace owning a separate WireGuard interface (ilon0, wg1, wg2) with Table=off.",
  },
  {
    q: "Is noVNC over HTTPS secure without exposing VNC ports?",
    a: "Yes. In thamesdesk, ports 5900 and 6080 never leave the --network none container. socat bridges noVNC over a restricted Unix socket to NGINX, which enforces Let's Encrypt TLS, HTTP Basic Auth, Host/Origin checks, X-Frame-Options: DENY, and X-Robots-Tag: noindex, nofollow.",
  },
  {
    q: "What happens to bookmarks and sessions if the server reboots?",
    a: "State persists in a dedicated Docker volume (thamesdesk-profile) or /opt/<app>/profile. On boot, systemd restarts the workspace, verifies single ownership, archives stale Chromium SingletonLock symlinks, re-verifies the tunnel, and restores the desktop.",
  },
  {
    q: "Can I open my persistent Chromium desktop from a phone?",
    a: "Yes. Because access runs over standard noVNC over HTTPS, you can sign in from Safari or Chrome on any phone, tap Connect, and resume the exact same browser session even when your laptop is powered off.",
  },
];

export const SOCIAL_LEAD_FAQS: FaqItem[] = [
  {
    q: "What is a human-in-the-loop AI client acquisition agent?",
    a: "It is an automation assistant that monitors permissioned community feeds, qualifies buyer intent, and drafts contextual replies into a local review queue so a human owner approves, edits, or skips every message before anything is sent.",
  },
  {
    q: "How does bilingual lead qualification handle English and Spanish posts?",
    a: "The classifier detects each post's dominant language (en or es), extracts key request details, and matches the drafted reply and call-to-action to the buyer's language. Precision is validated separately for English and Spanish against hand-labeled datasets before live outreach opens.",
  },
  {
    q: "Does this AI agent send unsolicited automated DMs or spam comments?",
    a: "No. Automated DMs are strictly prohibited. The governor enforces hard daily caps, per-group spacing, group-rule verification, English/Spanish opt-out suppression, and 14-day author cooldowns, keeping every action under human approval and platform-compliant limits.",
  },
  {
    q: "Can this AI business automation agent work outside logistics?",
    a: "Yes. Because company facts, forbidden claims, active hours, and qualification rules are configuration-driven, the same modular system adapts cleanly to home services, B2B agencies, real estate, recruiting, and other service industries.",
  },
  {
    q: "Why hire an expert developer for a custom AI agent instead of using a generic bot?",
    a: "Generic bots break when feeds change, lack bilingual precision gates, and expose brands to compliance risk. Working with an expert, advanced-level developer at INDUS Web Agency gives you the best local, auditable, policy-governed system tailored to your exact business rules.",
  },
];

export const FAZAL_FAQS: FaqItem[] = [
  {
    q: "How does a WhatsApp AI business assistant reply within seconds without sounding robotic?",
    a: "It pairs a zero-latency local pre-filter with fast LLM inference (such as Groq), phone-length token budgets, and automatic key/model failover. Because the persona enforces short, natural texting beats and blocks robotic filler, replies land in seconds and read like a sharp human teammate.",
  },
  {
    q: "How do you stop a WhatsApp AI chatbot from hallucinating business facts or pricing?",
    a: "Consistency relies on three layers: local SQLite storage with FTS5 keyword recall for verified history, a factuality gate that queries live search or approved knowledge sources when needed, and prompt guardrails requiring honest uncertainty whenever evidence is missing.",
  },
  {
    q: "Can a custom WhatsApp AI automation bot handle voice notes, images, and multiple languages?",
    a: "Yes. Fazal transcribes voice notes automatically with Whisper, interprets images and stickers using hash-cached vision models under strict rate caps, and adapts per speaker across English, Roman Urdu, and formal or casual registers.",
  },
  {
    q: "How does human handoff work when a customer is upset or shares sensitive details?",
    a: "Before any LLM call runs, local red-light rules detect grief, heated disputes, sensitive logistics (account numbers, IBANs, addresses), and requests for space. The bot steps back silently so a human operator can take over smoothly, backed by owner-only mute controls.",
  },
  {
    q: "Can this architecture power both online and offline chatbots?",
    a: "Yes. Because the core Brain is decoupled from the messaging adapter, storage engine, and model provider, the exact same system can run on fast cloud APIs today or connect to private, locally hosted models for full data sovereignty.",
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
  {
    slug: "free-self-hosted-rdp-vpn-alternative-isolated-chromium",
    path: "/blog/free-self-hosted-rdp-vpn-alternative-isolated-chromium",
    title:
      "How We Built a Free Self-Hosted Alternative to Paid RDPs and VPNs Using Isolated, Persistent Chromium Desktops",
    description:
      "An engineering success story from INDUS Web Agency: replacing recurring monthly RDP and commercial cloud-browser bills with zero-cost, multi-region, persistent Chromium desktops over HTTPS/noVNC, Docker, WireGuard network namespaces, and systemd recovery.",
    summary:
      "Isolated Chromium workspaces on a free-tier ARM64 VPS: Docker or Linux network namespaces, WireGuard with Table=off, noVNC over password-protected HTTPS, and systemd reboot recovery—without public VNC ports.",
    tags: ["docker", "devops", "selfhosted", "security"],
    publishedAt: BLOG_PUBLISHED_AT,
    readMinutes: 11,
    faqs: ISOLATED_CHROMIUM_FAQS,
  },
  {
    slug: "ai-social-lead-generation-human-in-the-loop-outreach",
    path: "/blog/ai-social-lead-generation-human-in-the-loop-outreach",
    title: "How a Human-in-the-Loop AI Agent Turns Community Boards into a Bilingual Client Acquisition Pipeline",
    description:
      "See how INDUS Web Agency built a local, human-approved AI lead-generation and bilingual triage dashboard that qualifies community demand, drafts contextual replies, and keeps business owners in full control.",
    summary:
      "A local human-in-the-loop dashboard that triages English and Spanish community posts, drafts policy-checked replies, and keeps every outbound message behind owner approval. Automated DMs are never sent.",
    tags: ["aiagents", "leadgeneration", "businessautomation", "saas"],
    publishedAt: BLOG_PUBLISHED_AT,
    readMinutes: 10,
    faqs: SOCIAL_LEAD_FAQS,
  },
  {
    slug: "whatsapp-ai-business-automation-assistant-fazal",
    path: "/blog/whatsapp-ai-business-automation-assistant-fazal",
    title:
      "How We Built Fazal: A Fast, Human-Like WhatsApp AI Business Assistant With Consistent Knowledge and Dry Humor",
    description:
      "An engineering and business story from INDUS Web Agency on building Fazal—a WhatsApp AI automation bot that delivers fast, consistent-knowledge replies with natural warmth, humor, and clean human handoff.",
    summary:
      "Fazal separates the conversation Brain from the WhatsApp adapter, recalls SQLite FTS5 history, gates live search, and hands grief, disputes, and sensitive logistics to a human before any LLM call.",
    tags: ["whatsapp", "aiagents", "chatbots", "businessautomation"],
    publishedAt: BLOG_PUBLISHED_AT,
    readMinutes: 10,
    faqs: FAZAL_FAQS,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
