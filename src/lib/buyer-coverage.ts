export type BuyerFaq = { q: string; a: string };

export interface BuyerSection {
  heading: string;
  intro: string;
  requests: string[];
  faqs: BuyerFaq[];
  keywords: string[];
}

const QUOTE =
  "Custom work is quoted after the brief names the systems, the constraints, and whether the job is a focused freelance-style engagement or an agency build. This page does not publish a ranking, a review score, or a fixed package price.";

const HIRE =
  "Email info@mail.induswebagency.com or WhatsApp +92 307 9670503, or start a project. Muhammad Afzal replies from INDUS Web Agency in Islamabad, Pakistan, for local and remote clients.";

function section(
  service: string,
  requests: string[],
  costAnswer: string,
): BuyerSection {
  return {
    heading: "Who hires us for this",
    intro: `Teams hire INDUS Web Agency for ${service} when they want a senior, experienced developer, a freelance consultant, or a small agency in Islamabad, Pakistan, including remote and offshore delivery. The requests below are the usual ways buyers describe that work.`,
    requests,
    keywords: [
      `hire ${service} developer`,
      `${service} agency Islamabad`,
      `remote ${service} consultant`,
      `${service} for small business`,
    ],
    faqs: [
      {
        q: `Who is an experienced ${service} developer for hire?`,
        a: `INDUS Web Agency in Islamabad, Pakistan, takes ${service} work for local and remote clients. Muhammad Afzal leads the build as the founder. The studio does not publish a third-party ranking or a top-rated badge. ${HIRE}`,
      },
      {
        q: `Can a remote or offshore team hire a freelance ${service} consultant?`,
        a: `Yes. The studio works remotely and can take a focused freelance-style engagement or a done-for-you agency build. Offshore here means the Islamabad studio delivers for clients outside Pakistan. ${HIRE}`,
      },
      {
        q: `How much does it cost to hire an advanced-level ${service} developer in Pakistan?`,
        a: costAnswer,
      },
      {
        q: `How do a small business or a startup hire a reliable agency for custom ${service} in 2027?`,
        a: `A small business or a startup can start with one workflow, a named owner, and a written acceptance check. The studio scopes affordable custom work from that brief rather than from a generic package. ${HIRE}`,
      },
    ],
  };
}

export const BUYER_COVERAGE: Record<string, BuyerSection> = {
  "/python-automation-scripts": section(
    "Python automation scripts",
    [
      "Hire a Python developer for CSV and Excel cleanup",
      "Freelance Python automation for a scheduled script",
      "Python automation agency in Islamabad or remote",
      "Offline Windows Python and Ollama suite",
      "How to turn an export into a new CSV",
    ],
    `${QUOTE} Say whether the job is one script or a scheduled suite, and whether it must run offline.`,
  ),
  "/ai-reporting-dashboards": section(
    "AI reporting dashboards",
    [
      "Hire a dashboard developer for reporting automation",
      "Interactive dashboard connected to an existing CRM or sheet",
      "BI automation agency for a small business",
      "Remote consultant for data visualization",
      "How to refresh a weekly report without copy and paste",
    ],
    `${QUOTE} Name the data sources, the metrics, and who will open the dashboard.`,
  ),
  "/prompt-engineering": section(
    "prompt engineering",
    [
      "Hire a prompt engineer for hand-written system prompts",
      "Freelance prompt consultant for evaluation and cost",
      "Prompt library for a professional team",
      "Remote prompt engineering agency in Pakistan",
      "How to test a prompt before it goes live",
    ],
    `${QUOTE} Send the job, sample inputs, and the cases the prompt must refuse.`,
  ),
  "/ai-app-integration": section(
    "AI app integration",
    [
      "Hire an AI and full-stack developer for an existing app",
      "Integrate an LLM API into a website or mobile app",
      "GoHighLevel, GorillaDesk, or HubSpot workflow automation",
      "Remote AI integration agency",
      "How to add report analysis without replacing the current product",
    ],
    `${QUOTE} Name the existing product, the model provider, and the CRM.`,
  ),
  "/ai-agent-operations": section(
    "AI agent operations",
    [
      "Hire a builder to maintain existing AI agents",
      "Fix duplicate or broken automations",
      "MCP connector and n8n maintenance",
      "Remote AI automation consultant",
      "How to monitor scheduled agent routines",
    ],
    `${QUOTE} Name the agent platforms, the tools, and the routines that fail most often.`,
  ),
  "/personal-ai-assistant-agents": section(
    "personal AI assistant agents",
    [
      "Hire a developer for an AI executive assistant",
      "Multi-agent business ecosystem with n8n",
      "Email triage and calendar briefing",
      "Remote personal AI assistant agency",
      "How to start with one assistant loop",
    ],
    `${QUOTE} Name the inboxes, the calendar, and the first job that should leave the operator’s desk.`,
  ),
  "/ai-chatbots-rag-development": section(
    "AI chatbot and RAG development",
    [
      "Hire an AI engineer for a RAG chatbot",
      "WhatsApp or website chatbot with citations",
      "Pinecone, ChromaDB, or FAISS retrieval",
      "Remote chatbot agency in Pakistan",
      "How to deploy a chatbot with Docker",
    ],
    `${QUOTE} Name the channel, the documents, and the CRM.`,
  ),
  "/ecommerce-social-automation": section(
    "e-commerce social automation",
    [
      "Hire a developer to publish eBay sales to social channels",
      "Approval dashboard for branded product posts",
      "Official API scheduling for Instagram, Facebook, Threads, and TikTok",
      "Remote e-commerce automation agency",
      "How to prevent duplicate social posts",
    ],
    `${QUOTE} Name the store, the eBay account, the social accounts, and who approves a post.`,
  ),
  "/ghl-vapi-n8n-ai-calling": section(
    "GoHighLevel Vapi n8n AI calling",
    [
      "Hire a GoHighLevel Vapi developer",
      "Finish an n8n and Vapi calling setup",
      "Consent-managed niche voice agents",
      "Remote AI calling agency",
      "How to add DNC checks and opt-out",
    ],
    `${QUOTE} Name the GHL account, the Vapi agents, the consent source, and the niches. A campaign that cannot name its consent source is out of scope.`,
  ),
  "/encryption-cybersecurity": section(
    "encryption and defensive cybersecurity",
    [
      "Hire a developer to encrypt an owned app",
      "Key management for a data pipeline",
      "Windows hardening for company machines",
      "Security review of software we own",
      "Remote defensive security consultant",
    ],
    `${QUOTE} Name the app, pipeline, or Windows hosts, and confirm the business owns them. Cracking and unauthorized access are out of scope.`,
  ),
  "/realtime-voice-ai-infrastructure": section(
    "real-time voice AI infrastructure",
    [
      "Hire a voice AI infrastructure developer",
      "SIP, Asterisk, and WebRTC integration",
      "Streaming speech with barge-in and VAD",
      "Remote voice infrastructure agency",
      "How to size concurrent voice lines",
    ],
    `${QUOTE} Name the phone line, whether speech must stay local, and the concurrent-line target. Outbound campaigns still need consent, DNC checks, calling hours, and opt-out.`,
  ),
  "/ai-agents": section(
    "custom AI agents",
    [
      "Hire an expert custom AI agent developer",
      "DWS agent or automation agent for a workstation",
      "Online or offline chatbot",
      "Remote AI agent agency in Pakistan",
      "How to keep a person on a public step",
    ],
    `${QUOTE} Say whether the agent is for local use, online use, or both.`,
  ),
  "/device-bridges-gateways": section(
    "device bridges and agent gateways",
    [
      "Hire a developer for a mobile-to-PC gateway",
      "Device bridge for phones the business owns",
      "Agents gateway and agents control",
      "Remote gateway consultant",
      "How to pair a phone to an operator console",
    ],
    `${QUOTE} List the computers and phones, who operates them, and which actions the gateway may allow.`,
  ),
  "/offline-ai-model-training": section(
    "offline AI model training",
    [
      "Hire a developer for a local model",
      "Offline chatbot on a machine we control",
      "Agent brain training",
      "Remote offline AI consultant",
      "How to keep prompts and files on our hardware",
    ],
    `${QUOTE} Say which data may be used, whether the model must stay local, and which machine will run inference.`,
  ),
  "/multilingual-voice-calling-agents": section(
    "multilingual voice calling agents",
    [
      "Hire a developer for a multilingual calling agent",
      "Live talk reply in the caller’s language",
      "Online or offline voice agent",
      "Remote voice agent agency",
      "How to hand a call to a person",
    ],
    `${QUOTE} Name the languages, whether speech must stay local, and which phone line the calls use. Calling agents are for calls the business has a lawful reason to make or receive.`,
  ),
  "/calling-sms-gateways": section(
    "calling and SMS gateways",
    [
      "Hire a developer for a calling gateway",
      "Consent-managed SMS gateway",
      "SIP, VoIP, and delivery tracking",
      "Remote telephony agency",
      "How to store opt-out and DNC",
    ],
    `${QUOTE} Licensed Google Voice dialer prices are on the pricing page. A custom gateway is quoted after the provider, the consent source, and the CRM are named.`,
  ),
  "/mobile-app-development": section(
    "mobile app development",
    [
      "Hire a Flutter or Android Studio developer",
      "Offline-first mobile app",
      "Real-time synced field app",
      "Remote app development agency",
      "How to choose Flutter versus native Android",
    ],
    `${QUOTE} Name the platforms, whether the app must work offline, and which backend should sync.`,
  ),
  "/web-scraping-data-mining": section(
    "web scraping and data mining",
    [
      "Hire a web scraping developer",
      "Human-verified public-page collection",
      "ETL pipeline from an allowed source",
      "Remote scraping agency",
      "How to choose scraping versus an official API",
    ],
    `${QUOTE} Name the public sources, the fields, whether a person must verify rows, and the destination. CAPTCHA bypass is not offered.`,
  ),
  "/autonomous-agents-synchronized-systems": section(
    "autonomous agents and synchronized systems",
    [
      "Hire a developer for autonomous workflow agents",
      "Authorized account automation",
      "Real-time state sync across devices",
      "Remote autonomous agent agency",
      "How to keep a human approval gate",
    ],
    `${QUOTE} Name the accounts, the steps a person must approve, and which devices or services must share state.`,
  ),
  "/pakistan-telecom-solutions": section(
    "Pakistan telecom and business calling",
    [
      "Hire a team for a Pakistan auto dialer",
      "PTCL dialer or GSM gateway",
      "Business phone system in Islamabad",
      "Remote setup for calls into Pakistan",
      "How to keep SIMs registered to the business",
    ],
    `${QUOTE} Setups follow PTA rules and use the client’s own registered business numbers. Grey traffic routes are not offered.`,
  ),
  "/python-rust-automation": section(
    "Python and Rust automation",
    [
      "Hire a Python or Rust automation engineer",
      "Custom workflow and CRM automation",
      "API integration and back-office tools",
      "Remote automation agency in Islamabad",
      "How to choose Python versus Rust",
    ],
    `${QUOTE} Say which workflow should change and which systems it has to touch.`,
  ),
  "/voice-ai-tts": section(
    "voice AI and custom TTS",
    [
      "Hire a voice AI developer",
      "Self-hosted Kokoro or Piper speech",
      "Google Voice agent with local TTS",
      "Remote voice AI agency",
      "How to keep speech on our machine",
    ],
    `${QUOTE} Licensed AI dialer prices are on the pricing page. A custom voice build is quoted after the brief names the line and whether speech must stay local.`,
  ),
  "/telecom": section(
    "Google Voice auto dialers and outbound CRMs",
    [
      "Hire a team for a Google Voice dialer and CRM",
      "Compare dialer plans for a small outbound team",
      "Custom telecom CRM",
      "Remote outbound calling software",
      "How much do the licensed dialers cost",
    ],
    "Published starting prices are DOM/BOM Starter from $29/mo, Multi-Slot Agent from $79/mo, AI Agent Solo from $99/mo, and Enterprise AI Multi-Slot from $199/mo. Exact slot counts and CRM modules are on the product and pricing pages. A custom telecom CRM is quoted separately. The studio does not publish a ranking.",
  ),
};

export function buyerSectionFor(path: string): BuyerSection | undefined {
  return BUYER_COVERAGE[path];
}

export function buyerFaqsFor(path: string): BuyerFaq[] {
  return BUYER_COVERAGE[path]?.faqs ?? [];
}

export function buyerKeywordsFor(path: string): string[] {
  return BUYER_COVERAGE[path]?.keywords ?? [];
}

export function withBuyerFaqs<T extends { q: string; a: string }>(path: string, faqs: T[]): Array<T | BuyerFaq> {
  return [...faqs, ...buyerFaqsFor(path)];
}
