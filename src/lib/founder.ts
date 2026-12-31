import { CANONICAL_SITE_URL } from "@/lib/site-config";

/** Public inquiry address used on service pages and llms.txt. */
export const PUBLIC_AGENCY_EMAIL = "info@mail.induswebagency.com";

export const ORGANIZATION_ID = `${CANONICAL_SITE_URL}/#organization`;
export const PERSON_ID = `${CANONICAL_SITE_URL}/founder#person`;
export const FOUNDER_PAGE_PATH = "/founder";
export const FOUNDER_PAGE_URL = `${CANONICAL_SITE_URL}${FOUNDER_PAGE_PATH}`;

/**
 * One public title and bio for /founder, llms.txt, and llms-full.txt.
 * Facts here are already stated on the site. No team size, founding date,
 * client names, reviews, awards, or metrics.
 */
export const FOUNDER_PUBLIC = {
  name: "Muhammad Afzal Kalwar",
  shortName: "Muhammad Afzal",
  alternateName: ["Muhammad Afzal", "Tony"] as const,
  title: "Founder & Principal Engineer",
  location: "Islamabad, Pakistan",
  bio: "Muhammad Afzal Kalwar is the Islamabad-based founder of INDUS Web Agency. He builds automation, auto dialers, AI calling and voice agents, web scraping, CRMs, Chrome extensions, mobile apps, and self-hosted AI systems.",
  pageTitle: "Muhammad Afzal Kalwar | Founder of INDUS Web Agency",
  pageDescription:
    "Muhammad Afzal Kalwar is the Islamabad-based founder of INDUS Web Agency. He builds automation, auto dialers, AI voice agents, scrapers, CRMs, and mobile apps.",
  directAnswer:
    "Muhammad Afzal Kalwar is the Islamabad-based founder of INDUS Web Agency. He builds automation, auto dialers, AI calling and voice agents, web scraping, CRMs, Chrome extensions, mobile apps, and self-hosted AI systems. He leads the studio from Islamabad, Pakistan, for local and remote clients.",
} as const;

/** Person sameAs profiles that resolved during the founder-page check. None returned a clear 404. */
export const PERSON_SAME_AS = [
  "https://github.com/mafzalkalwardev",
  "https://www.linkedin.com/in/mafzalkalwardev",
  "https://dev.to/mafzalkalwardev",
  "https://mafzalkalwardev.hashnode.dev",
  "https://medium.com/@mafzalkalwardev",
  "https://www.quora.com/profile/Muhammad-Afzal-Kalwar",
  "https://linktr.ee/mafzalkalwardev",
] as const;

export const FOUNDER_PROFILE_LINKS = [
  { href: "https://github.com/mafzalkalwardev", label: "GitHub" },
  { href: "https://www.linkedin.com/in/mafzalkalwardev", label: "LinkedIn" },
  { href: "https://dev.to/mafzalkalwardev", label: "DEV Community" },
  { href: "https://mafzalkalwardev.hashnode.dev", label: "Hashnode" },
  { href: "https://medium.com/@mafzalkalwardev", label: "Medium" },
  { href: "https://www.quora.com/profile/Muhammad-Afzal-Kalwar", label: "Quora" },
  { href: "https://linktr.ee/mafzalkalwardev", label: "Linktree" },
] as const;

export const FOUNDER_EXPERTISE = [
  {
    title: "Automation",
    href: "/python-rust-automation",
    description:
      "Python and Rust workflow automation, API integrations, and back-office tools for teams that want a production path, not a one-off script.",
  },
  {
    title: "Auto dialers",
    href: "/telecom/auto-dialers",
    description:
      "Google Voice auto dialers and custom outbound consoles for consent-managed outreach on phone lines the business already operates.",
  },
  {
    title: "AI calling and voice agents",
    href: "/voice-ai-tts",
    description:
      "Self-hosted TTS and voice agents for calls a business has a lawful reason to make or receive. Language and live talk-reply live on the multilingual calling page.",
  },
  {
    title: "Web scraping",
    href: "/web-scraping-data-mining",
    description:
      "Public-page collection, structured extraction, and ETL with rate limits and a review step. Collection stays on pages the client is allowed to read.",
  },
  {
    title: "CRMs",
    href: "/process/custom-dialer-crm",
    description:
      "Custom CRMs for outbound, dispatch, and telecom desks, including dialer events, dispositions, and supervisor views.",
  },
  {
    title: "Chrome extensions",
    href: "/compare/gv-auto-dialer-vs-desktop-dialer",
    description:
      "Browser extensions such as GV Auto Dialer, which dials sequentially in voice.google.com from a CSV or Excel list the operator imports.",
  },
  {
    title: "Mobile apps",
    href: "/mobile-app-development",
    description:
      "Flutter and Android Studio apps, including offline-first and real-time synced mobile clients tied to a backend the team controls.",
  },
  {
    title: "Self-hosted AI systems",
    href: "/offline-ai-model-training",
    description:
      "Local model and agent-brain setups so prompts, files, and speech can stay on a machine the operator controls.",
  },
] as const;

export const FOUNDER_SELECTED_WORK = [
  {
    href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
    label: "Voxyrn parallel AI voice lines benchmark",
    kind: "Blog",
  },
  {
    href: "/blog/nested-feed-web-scraping-reliability-teardown",
    label: "Nested-feed web scraping reliability teardown",
    kind: "Blog",
  },
  {
    href: "/blog/free-self-hosted-rdp-vpn-alternative-isolated-chromium",
    label: "Isolated Chromium remote desktops",
    kind: "Blog",
  },
  {
    href: "/blog/ai-social-lead-generation-human-in-the-loop-outreach",
    label: "Human-in-the-loop social lead generation",
    kind: "Blog",
  },
  {
    href: "/blog/whatsapp-ai-business-automation-assistant-fazal",
    label: "Fazal WhatsApp AI business assistant",
    kind: "Blog",
  },
  {
    href: "/work/ai-custom-dialer-crm",
    label: "AI agent custom dialer + CRM stack",
    kind: "Work",
  },
  {
    href: "/work/custom-outbound-crm",
    label: "Custom outbound CRM",
    kind: "Work",
  },
  {
    href: "/work/subscription-marketplace",
    label: "INDUS software marketplace",
    kind: "Work",
  },
] as const;

export const FOUNDER_FAQS: { q: string; a: string }[] = [
  {
    q: "Who is Muhammad Afzal Kalwar?",
    a: FOUNDER_PUBLIC.directAnswer,
  },
  {
    q: "What does Muhammad Afzal Kalwar build?",
    a: "He builds automation, auto dialers, AI calling and voice agents, web scraping, CRMs, Chrome extensions, mobile apps, and self-hosted AI systems for INDUS Web Agency. Calling and SMS work is consent-managed outreach on contacts and lines the business is allowed to use.",
  },
  {
    q: "Where is Muhammad Afzal Kalwar based?",
    a: "He is based in Islamabad, Pakistan, and leads INDUS Web Agency for local and remote clients.",
  },
  {
    q: "How can I contact Muhammad Afzal Kalwar?",
    a: `Email ${PUBLIC_AGENCY_EMAIL} or start a project at https://www.induswebagency.com/start-project. The founder profile is https://www.induswebagency.com/founder.`,
  },
];
