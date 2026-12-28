/** Public site contact & support configuration */

import { ALL_TELECOM_KEYWORDS, PRIMARY_FOCUS_KEYWORDS } from "@/lib/telecom-keywords";

export const CANONICAL_SITE_URL = "https://www.induswebagency.com";

export const SITE_CONTACT = {
  email: "induswebagency@gmail.com",
  whatsapp: "+923079670503",
  whatsappUrl: "https://wa.me/923079670503",
  adminNotificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL || "induswebagency@gmail.com",
  siteUrl: CANONICAL_SITE_URL,
} as const;

/** GV Auto Dialer Chrome extension. Verified Chrome Web Store listing. */
export const GV_AUTO_DIALER = {
  name: "GV Auto Dialer",
  url: "https://chromewebstore.google.com/detail/gv-auto-dialer-by-indus-w/mhmfioegohbhejocblgpacabecelbkoi",
  summary:
    "Free 1-hour trial. Import CSV or Excel, dial sequentially in voice.google.com, tag outcomes, and set a 0–60 second delay between calls.",
} as const;

/**
 * Verified profiles for Organization sameAs.
 * Kept separate from SITE_SEO.keywords so meta keywords stay unchanged.
 */
export const ORGANIZATION_SAME_AS = [
  "https://www.linkedin.com/company/induswebagency",
  "https://www.linkedin.com/in/mafzalkalwardev",
  "https://github.com/mafzalkalwardev",
  "https://x.com/mafzalkalwardev",
  "https://linktr.ee/mafzalkalwardev",
  SITE_CONTACT.whatsappUrl,
  GV_AUTO_DIALER.url,
  "https://clutch.co/profile/indus-web-agency",
  "https://www.goodfirms.co/company/indus-web-agency",
  "https://techbehemoths.com/company/indus-web-agency",
  "https://www.sortlist.com/agency/indus-web-agency",
  "https://themanifest.com/company/indus-web-agency",
] as const;

/** Core capabilities for Organization knowsAbout. Not the keyword dump. */
export const ORGANIZATION_KNOWS_ABOUT = [
  "Outbound auto dialers",
  "Google Voice automation",
  "AI voice agents and text-to-speech",
  "Custom CRM software",
  "Lead generation and web scraping",
  "Email verification and outreach",
  "Next.js web development",
  "Python and Rust automation",
  "Multi-slot and parallel dialing",
  "Call center software",
  "Cold calling CRM integrations",
  "Business process automation",
  "DWS agents",
  "Remote session agents",
  "Device bridges and mobile-to-PC gateways",
  "Offline AI model and agent brain training",
  "Image and speech recognition",
  "Synthetic speech training",
  "Multilingual live calling agents",
  "Online and offline chatbots",
  "Calling and SMS gateways",
  "Flutter and Android Studio app development",
  "Web scraping and data mining",
  "Autonomous AI agents and synchronized systems",
] as const;

export const SITE_SEO = {
  name: "INDUS Web Agency",
  legalName: "INDUS Web Agency",
  url: SITE_CONTACT.siteUrl,
  title: "INDUS Web Agency | Google Voice Dialers, CRMs & Apps",
  description:
    "INDUS licenses Google Voice auto dialers from $29/mo and builds custom CRMs and websites. Browse products, live demos, or start a project with the studio.",
  keywords: [
    "INDUS Web Agency",
    ...PRIMARY_FOCUS_KEYWORDS,
    ...ALL_TELECOM_KEYWORDS.slice(0, 80),
    "custom software development agency",
    "Mailforge",
    "email marketing automation",
    "web scraping tools",
  ],
} as const;
