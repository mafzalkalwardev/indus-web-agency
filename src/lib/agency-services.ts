import {
  Globe,
  Smartphone,
  Code2,
  Bot,
  Palette,
  LineChart,
  AppWindow,
  MessageSquare,
  Brain,
  Server,
  Workflow,
  PhoneCall,
  ListChecks,
  Building2,
  Mail,
  Database,
  Truck,
  Search,
  type LucideIcon,
} from "lucide-react";

export interface AgencyService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
  technologies: string[];
  /** Ids from LIVE_PRODUCTS. */
  relatedProductIds?: string[];
  /** In-site service landing, when this card has a dedicated page. */
  landingPath?: string;
  landingLabel?: string;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    tagline: "Built for your workflow",
    description:
      "Desktop apps, internal tools, automation pipelines, and SaaS products tailored to how your team actually operates — not generic templates.",
    deliverables: ["Requirements & architecture", "MVP to production", "License & deployment", "Ongoing support"],
    icon: Code2,
    technologies: ["Python", "Node.js", "React", "Electron", "Playwright"],
  },
  {
    id: "websites",
    title: "Websites & Web Apps",
    tagline: "Premium, fast, conversion-focused",
    description:
      "Marketing sites, landing pages, client portals, and full-stack web applications with modern UX, SEO, and performance baked in.",
    deliverables: ["UI/UX design", "Next.js development", "CMS integration", "Analytics & SEO"],
    icon: Globe,
    technologies: ["Next.js", "React", "Tailwind", "Vercel", "TypeScript"],
  },
  {
    id: "automation",
    title: "Business Automation",
    tagline: "Dialers, email, scraping",
    description:
      "Outbound dialers, email verification, lead extraction, and dispatch automation — the same production systems we ship as subscription products.",
    deliverables: ["Workflow audit", "Custom automation", "Integrations", "Training & docs"],
    icon: Bot,
    technologies: ["AI voice", "SMTP", "Playwright", "APIs", "CRM hooks"],
    relatedProductIds: ["mailforge", "routelix", "carriersource"],
  },
  {
    id: "mobile",
    title: "Mobile & Cross-Platform",
    tagline: "Reach users everywhere",
    description:
      "Companion apps, field tools, and responsive experiences that sync with your backend and licensing systems.",
    deliverables: ["React Native / PWA", "Offline support", "Push notifications", "App store prep"],
    icon: Smartphone,
    technologies: ["Flutter", "Android Studio", "Kotlin", "REST APIs"],
    landingPath: "/mobile-app-development",
    landingLabel: "Mobile app development",
  },
  {
    id: "design",
    title: "Product Design & Branding",
    tagline: "Polished from first pixel",
    description:
      "Visual identity, design systems, and interaction design with motion — inspired by premium agency craft (Emil Kowalski–level polish).",
    deliverables: ["Brand guidelines", "Figma systems", "Motion prototypes", "Dev handoff"],
    icon: Palette,
    technologies: ["Figma", "Motion", "GSAP", "Design tokens"],
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    tagline: "Strategy before code",
    description:
      "Architecture reviews, stack selection, scaling plans, and automation ROI analysis for teams ready to invest in software.",
    deliverables: ["Discovery workshop", "Technical roadmap", "Cost estimates", "Vendor evaluation"],
    icon: LineChart,
    technologies: ["Architecture", "DevOps", "Security", "Licensing"],
  },
  {
    id: "custom-web",
    title: "Custom web development",
    tagline: "Sites and web apps, built to spec",
    description:
      "Custom web development for websites and web applications shaped around your workflow, from the layout through launch.",
    deliverables: ["Information architecture", "Interface build", "Launch"],
    icon: AppWindow,
    technologies: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "ai-chatbots",
    title: "AI chatbots for support",
    tagline: "Multilingual, on the channels you already use",
    description:
      "Support chatbots that reply in more than one language on Slack, Telegram, and WhatsApp.",
    deliverables: ["Multilingual replies", "Slack", "Telegram", "WhatsApp"],
    icon: MessageSquare,
    technologies: ["Slack", "Telegram", "WhatsApp"],
  },
  {
    id: "rag-assistants",
    title: "RAG knowledge assistants",
    tagline: "Documents, agents, and local models",
    description:
      "RAG knowledge assistants over your own material, plus multi-agent systems and setups that run on a local LLM.",
    deliverables: ["Document retrieval", "Multi-agent workflows", "Local LLM option"],
    icon: Brain,
    technologies: ["RAG", "Multi-agent", "Local LLM"],
  },
  {
    id: "ai-ops-hubs",
    title: "Self-hosted AI ops hubs",
    tagline: "The hub stays on your machines",
    description:
      "Self-hosted AI ops hubs for the workflows your team runs, on infrastructure you control.",
    deliverables: ["Hub you host", "Ops workflows", "Your own infrastructure"],
    icon: Server,
    technologies: ["Self-hosted"],
    relatedProductIds: ["mailforge", "routelix"],
  },
  {
    id: "workflow-automation",
    title: "Workflow automation",
    tagline: "n8n, Make, and Zapier, with a person in the loop",
    description:
      "Workflow automation on n8n, Make, and Zapier, with a human approval gate before a sensitive step goes out.",
    deliverables: ["n8n", "Make", "Zapier", "Human approval gates"],
    icon: Workflow,
    technologies: ["n8n", "Make", "Zapier"],
  },
  {
    id: "ai-calling",
    title: "AI calling and auto dialers",
    tagline: "Outbound calls, with or without an agent on the line",
    description:
      "AI calling and auto dialers for outbound campaigns, including voicemail detection and call recording.",
    deliverables: ["Auto dialer", "AI calling", "Voicemail detection", "Call recording"],
    icon: PhoneCall,
    technologies: ["Google Voice", "Local speech", "Groq"],
    relatedProductIds: ["routelix"],
    landingPath: "/voice-ai-tts",
    landingLabel: "Voice AI and custom TTS",
  },
  {
    id: "calling-sms-gateways",
    title: "Calling and SMS gateways",
    tagline: "Consent-managed calls and automatic messages",
    description:
      "Calling gateways, SMS gateways, automated calling, and bulk messaging for consent-managed, opt-in outreach, with opt-out, DNC suppression, quiet hours, and delivery tracking.",
    deliverables: ["SIP, VoIP, and SMS routing", "Consent and opt-out controls", "Webhooks and delivery tracking"],
    icon: PhoneCall,
    technologies: ["SIP", "VoIP", "SMS", "Webhooks"],
    relatedProductIds: ["routelix"],
    landingPath: "/calling-sms-gateways",
    landingLabel: "Calling and SMS gateways",
  },
  {
    id: "custom-ai-agents",
    title: "Custom AI agents",
    tagline: "Local and online, with operator control",
    description:
      "Custom AI agents for local workstations and online channels, including DWS agents, automation agents, gateways, and online or offline chatbots.",
    deliverables: ["DWS and automation agents", "Agents gateway", "Online and offline chatbots"],
    icon: Bot,
    technologies: ["Local LLM", "Gateways", "Chatbots"],
    landingPath: "/ai-agents",
    landingLabel: "Custom AI agents",
  },
  {
    id: "autonomous-agents",
    title: "Autonomous agents and synchronized systems",
    tagline: "Authorized workflows, with a person on the gate",
    description:
      "Autonomous AI agents for workflow and revenue-ops automation, authorized profile and account automation, and real-time synchronized systems across devices and services.",
    deliverables: ["Agent development and training", "Authorized account workflows", "Event-driven state sync"],
    icon: Workflow,
    technologies: ["Agents", "Sync", "Approval gates"],
    landingPath: "/autonomous-agents-synchronized-systems",
    landingLabel: "Autonomous agents and synchronized systems",
  },
  {
    id: "crm-development",
    title: "CRM development",
    tagline: "Including carrier and dispatch desks",
    description:
      "CRM development for the way a team sells or dispatches, including carrier and dispatch CRMs.",
    deliverables: ["Pipeline and records", "Carrier CRM", "Dispatch CRM"],
    icon: Building2,
    technologies: ["CRM"],
    relatedProductIds: ["routelix"],
  },
  {
    id: "email-infrastructure",
    title: "Email verification and cold-email infrastructure",
    tagline: "Check the list, send, then read the replies",
    description:
      "Email verification and cold-email infrastructure: check a CSV over SMTP, send from your own accounts, and read every reply in one inbox.",
    deliverables: ["SMTP verification", "Campaign sending", "Unified inbox"],
    icon: Mail,
    technologies: ["SMTP", "IMAP"],
    relatedProductIds: ["mailforge"],
  },
  {
    id: "phone-verification",
    title: "Phone number verification",
    tagline: "Clean a list before you text or call",
    description:
      "Bulk phone number verification with libphonenumber format checks, US/UK/DE regulator block assignment, CSV cleanup exports, and a Live HLR slot.",
    deliverables: ["Format checks", "Regulator block assignment", "CSV exports", "Live HLR slot"],
    icon: ListChecks,
    technologies: ["libphonenumber", "HLR"],
    relatedProductIds: ["bulk-phone-number-verifier"],
  },
  {
    id: "data-collection",
    title: "Web data collection and lead generation",
    tagline: "What is already on the page",
    description:
      "Web data collection and lead generation from information that is already visible on the page, saved for research and outreach.",
    deliverables: ["Visible-page collection", "Local storage", "CSV or Excel export"],
    icon: Database,
    technologies: ["Chrome extension", "CSV", "Excel"],
    relatedProductIds: ["carriersource"],
    landingPath: "/web-scraping-data-mining",
    landingLabel: "Web scraping and data mining",
  },
  {
    id: "python-automation-scripts",
    title: "Python automation scripts",
    tagline: "CSV, Excel, ETL, and scheduled jobs",
    description:
      "Python automation scripts that extract and transform CSV or Excel data, run on a schedule, and can call a local Ollama model on Windows.",
    deliverables: ["CSV and Excel processing", "ETL and scheduled scripts", "Offline Windows plus Ollama suites"],
    icon: Code2,
    technologies: ["Python", "CSV", "Excel", "Ollama"],
    landingPath: "/python-automation-scripts",
    landingLabel: "Python automation scripts",
  },
  {
    id: "ai-reporting-dashboards",
    title: "AI reporting dashboards",
    tagline: "Interactive reports on sources you already run",
    description:
      "AI-driven reporting automation and interactive dashboards connected to existing data sources, with visualization and BI refresh jobs.",
    deliverables: ["Source connections", "Interactive dashboards", "Draft AI commentary"],
    icon: LineChart,
    technologies: ["Dashboards", "BI", "APIs"],
    landingPath: "/ai-reporting-dashboards",
    landingLabel: "AI reporting dashboards",
  },
  {
    id: "prompt-engineering",
    title: "Prompt engineering",
    tagline: "Hand-written prompts, tested on named cases",
    description:
      "Expert prompt engineering: hand-written system prompts, evaluation, optimization for accuracy and cost, and prompt libraries for teams.",
    deliverables: ["System prompts", "Evaluation sets", "Team prompt libraries"],
    icon: Brain,
    technologies: ["System prompts", "Evaluation"],
    landingPath: "/prompt-engineering",
    landingLabel: "Prompt engineering",
  },
  {
    id: "ai-app-integration",
    title: "AI app integration",
    tagline: "LLM features in products you already run",
    description:
      "Integrate AI and LLM APIs into existing websites and mobile apps, including field-report analysis and CRM workflow automation.",
    deliverables: ["LLM API integration", "Report analysis drafts", "GoHighLevel, GorillaDesk, HubSpot"],
    icon: AppWindow,
    technologies: ["LLM APIs", "GoHighLevel", "HubSpot"],
    landingPath: "/ai-app-integration",
    landingLabel: "AI app integration",
  },
  {
    id: "ai-agent-operations",
    title: "AI agent operations",
    tagline: "Maintain and harden agents you already run",
    description:
      "Maintain existing AI agents: scheduled routines, prompts, MCP connectors, workflow repair, Notion ops notes, and weekly updates.",
    deliverables: ["Routine and connector repair", "Notion ops wiki", "Weekly updates"],
    icon: Workflow,
    technologies: ["MCP", "n8n", "Notion"],
    landingPath: "/ai-agent-operations",
    landingLabel: "AI agent operations",
  },
  {
    id: "personal-ai-assistant-agents",
    title: "Personal AI assistant agents",
    tagline: "An executive assistant, built incrementally",
    description:
      "A personal AI executive assistant and multi-agent business ecosystem for briefings, email triage, CRM, content, and admin, with a person on every send.",
    deliverables: ["Daily briefings", "Email triage drafts", "Specialist agents"],
    icon: Bot,
    technologies: ["n8n", "OpenAI", "Claude"],
    landingPath: "/personal-ai-assistant-agents",
    landingLabel: "Personal AI assistant agents",
  },
  {
    id: "ai-chatbots-rag-development",
    title: "AI chatbots and RAG development",
    tagline: "Retrieval, memory, and channel bots",
    description:
      "AI chatbot and RAG development with vector databases, multi-agent libraries, WhatsApp and website channels, and Docker deployment.",
    deliverables: ["RAG and vector search", "WhatsApp and website bots", "Docker deployment"],
    icon: MessageSquare,
    technologies: ["RAG", "LangGraph", "WhatsApp"],
    landingPath: "/ai-chatbots-rag-development",
    landingLabel: "AI chatbots and RAG development",
  },
  {
    id: "ecommerce-social-automation",
    title: "E-commerce social automation",
    tagline: "Sold listings to approved social posts",
    description:
      "eBay and e-commerce social automation: API import, approval dashboards, branded images, and scheduled publishing through official APIs on client-owned accounts.",
    deliverables: ["eBay API import", "Approval dashboard", "Official-API scheduling"],
    icon: Globe,
    technologies: ["eBay APIs", "Make", "Buffer"],
    landingPath: "/ecommerce-social-automation",
    landingLabel: "E-commerce social automation",
  },
  {
    id: "ghl-vapi-n8n-ai-calling",
    title: "GHL, Vapi, and n8n AI calling",
    tagline: "Consent-managed calling setups, completed",
    description:
      "Complete GoHighLevel, n8n, and Vapi AI calling setups with niche voice agents, CRM pipelines, and consent, DNC, calling-hour, and opt-out checks.",
    deliverables: ["Niche Vapi agents", "GHL pipelines", "Consent and DNC checks"],
    icon: PhoneCall,
    technologies: ["GoHighLevel", "Vapi", "n8n"],
    landingPath: "/ghl-vapi-n8n-ai-calling",
    landingLabel: "GHL, Vapi, and n8n AI calling",
  },
  {
    id: "encryption-cybersecurity",
    title: "Encryption and cybersecurity",
    tagline: "Defensive work on software you own",
    description:
      "Defensive security: encryption in your own apps and pipelines, key management, Windows hardening, and security reviews of software you operate.",
    deliverables: ["App and pipeline encryption", "Key management", "Windows hardening and reviews"],
    icon: Server,
    technologies: ["Encryption", "Key management", "Windows"],
    landingPath: "/encryption-cybersecurity",
    landingLabel: "Encryption and cybersecurity",
  },
  {
    id: "realtime-voice-ai-infrastructure",
    title: "Real-time voice AI infrastructure",
    tagline: "SIP, streaming speech, and concurrent lines",
    description:
      "Real-time voice AI infrastructure: SIP and VoIP integration, Asterisk and WebRTC, streaming speech, barge-in, VAD, and concurrent-line scaling from logged local tests.",
    deliverables: ["SIP and WebRTC paths", "Streaming speech with barge-in", "Concurrent-line sizing"],
    icon: PhoneCall,
    technologies: ["SIP", "Asterisk", "WebRTC", "Kokoro", "Piper"],
    landingPath: "/realtime-voice-ai-infrastructure",
    landingLabel: "Real-time voice AI infrastructure",
  },
  {
    id: "freight-dispatch",
    title: "Freight and dispatch software",
    tagline: "Shared boards for US dispatchers",
    description:
      "Freight and dispatch software, including a Windows desktop client that gives US freight dispatchers shared load-board access with one sign-in.",
    deliverables: ["Dispatch workflows", "Shared load-board access", "Windows desktop client"],
    icon: Truck,
    technologies: ["Windows", "Load board"],
    relatedProductIds: ["laneora"],
  },
  {
    id: "seo-aeo-geo",
    title: "SEO, AEO, and GEO",
    tagline: "Search, answer engines, and place",
    description:
      "SEO, AEO, and GEO for the pages we ship: structure, metadata, and copy for classic search, answer engines, and geographic queries.",
    deliverables: ["Search structure", "Answer-engine copy", "Geographic pages"],
    icon: Search,
    technologies: ["SEO", "AEO", "GEO"],
  },
];

export const SERVICE_DIRECT_ANSWERS = [
  {
    q: "What services does INDUS Web Agency offer?",
    a: "INDUS Web Agency builds custom software, websites, AI chatbots, RAG assistants, workflow automation, auto dialers, CRMs, email and phone verification, data collection, freight software, and SEO, AEO, and GEO pages. Dedicated pages cover Pakistan business calling, Rust and Python automation, voice AI with custom text-to-speech, custom AI agents, device bridges, offline model training, multilingual calling agents, calling and SMS gateways, mobile app development, web scraping and data mining, autonomous agents with synchronized systems, and specialty pages for Python scripts, dashboards, prompts, AI integration, agent operations, personal assistants, chatbots and RAG, e-commerce social automation, GHL calling, and defensive security.",
  },
  {
    q: "Does INDUS build Google Voice automation and voice AI?",
    a: "Yes. The studio licenses Google Voice dialers and builds voice agents that speak with local Kokoro or Piper, or with Edge TTS when a networked voice is acceptable. Routelix and the Google Voice dispatch agent are the public GitHub reference builds. Voice AI work is described on the voice AI and custom TTS page.",
  },
  {
    q: "Where is INDUS Web Agency based, and how do I start a project?",
    a: "INDUS Web Agency is based in Islamabad, Pakistan, and works with clients remotely worldwide. Muhammad Afzal Kalwar is the founder. Start a custom project from the project inquiry, email the studio, or use WhatsApp. Licensed products are subscribed from the products and pricing pages.",
  },
] as const;

export const SERVICE_FAQS = [
  {
    q: "Do you build custom websites?",
    a: "Yes. Custom web development covers sites and web apps built around a workflow, and the studio also ships marketing sites, landing pages, and client portals.",
  },
  {
    q: "Where can a support chatbot run?",
    a: "On Slack, Telegram, and WhatsApp, with replies in more than one language.",
  },
  {
    q: "Which services line up with a product you already publish?",
    a: "AI calling and carrier CRM work lines up with Routelix. Email verification and cold email lines up with MailForge. Phone number verification lines up with Bulk Phone Number Verifier. Carrier-card collection lines up with CarrierSource Free Data Collector. Freight dispatch software lines up with Laneora. MailForge and Routelix are also the self-hosted products behind the ops-hub work.",
  },
  {
    q: "What do SEO, AEO, and GEO mean here?",
    a: "SEO is classic search visibility, AEO is visibility in answer engines, and GEO is geographic relevance. The work is page structure, metadata, and copy. This page does not quote rankings or traffic.",
  },
  {
    q: "Do you build custom AI agents, device gateways, and offline models?",
    a: "Yes. The custom AI agents hub covers DWS agents, automation agents, and online or offline chatbots. Device bridges, offline model training, and multilingual calling agents each have their own page. Calling and SMS gateways, mobile apps, scraping, autonomous synchronized systems, and the specialty cluster for scripts, dashboards, prompts, RAG, and defensive security also have dedicated pages.",
  },
] as const;

export const PROJECT_TYPES = [
  { value: "custom-software", label: "Custom Software" },
  { value: "website", label: "Website / Landing Page" },
  { value: "web-app", label: "Web Application" },
  { value: "automation", label: "Automation / Integration" },
  { value: "mobile", label: "Mobile App" },
  { value: "redesign", label: "Redesign / Rebuild" },
  { value: "other", label: "Other" },
] as const;

export const BUDGET_RANGES = [
  { value: "under-2k", label: "Under $2,000" },
  { value: "2k-5k", label: "$2,000 – $5,000" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-50k", label: "$15,000 – $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "discuss", label: "Let's discuss" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "asap", label: "ASAP (< 4 weeks)" },
  { value: "1-2-months", label: "1–2 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "flexible", label: "Flexible" },
] as const;

export const TECH_STACK_SUGGESTIONS = [
  "Framer Motion / Motion.dev — React page & micro-interactions",
  "GSAP + ScrollTrigger — cinematic scroll storytelling",
  "React Three Fiber + drei — lightweight 3D heroes & product visuals",
  "Lenis — buttery smooth scroll (pairs with GSAP)",
  "shadcn/ui + Radix — accessible, premium component primitives",
  "Tailwind CSS v4 — design tokens & rapid iteration",
  "Aceternity UI / Magic UI — high-impact marketing sections",
  "React Hook Form + Zod — bulletproof inquiry & checkout forms",
  "Sanity / Contentful — client-editable portfolio & blog",
  "Cal.com — embedded discovery calls for agency leads",
] as const;
