import type { FaqItem } from "@/lib/schema";

export interface ComparisonRow {
  feature: string;
  left: string;
  right: string;
  extra?: string;
}

export interface ComparisonPage {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  eyebrow: string;
  leftLabel: string;
  rightLabel: string;
  extraLabel?: string;
  answer: string;
  who: string;
  verdict: string;
  rows: ComparisonRow[];
  relatedLinks: { href: string; label: string; external?: boolean }[];
  faqs: FaqItem[];
  publishedAt: string;
  /** 40–60 word answers under question H2s. */
  directAnswers?: FaqItem[];
  pickGuidance?: { title: string; body: string }[];
}

export const COMPARISONS: ComparisonPage[] = [
  {
    slug: "ai-dialer-crm-vs-saas",
    title: "AI Agent Custom Dialer + CRM vs Generic SaaS Dialers",
    metaTitle: "AI Custom Dialer CRM vs SaaS Dialers — Comparison",
    description:
      "Compare AI agent custom auto dialers with CRMs against generic SaaS dialers: AI voice, custom CRM fit, Google Voice workflows, and when to license vs build with INDUS.",
    primaryKeyword: "best AI agent custom auto dialers with CRM",
    secondaryKeywords: [
      "AI dialer with custom CRM vs SaaS",
      "custom auto dialer software comparison",
      "AI voice dialer CRM vs Mojo Orum",
      "bespoke dialer CRM vs subscription dialer",
    ],
    eyebrow: "Dialer + CRM comparison",
    leftLabel: "INDUS AI dialer + custom CRM",
    rightLabel: "Typical SaaS dialer",
    answer:
      "Generic SaaS dialers ship fast for standard cold calling. AI agent custom auto dialers with CRMs win when you need conversational AI plus a CRM that matches your stages, clients, or industry—INDUS licenses AI dialers and builds the CRM layer when off-the-shelf fields break.",
    who: "Outbound agencies, SDRs, BPOs, and dispatch teams comparing “buy a dialer” vs “buy dialer + customize CRM.”",
    verdict:
      "Choose SaaS alone for simple one-pipeline teams. Choose INDUS hybrid (licensed AI dialer + optional custom CRM) when AI conversations and CRM truth must match your operations—not a vendor’s default objects.",
    rows: [
      {
        feature: "AI agent on live calls",
        left: "AI Agent Solo / Enterprise AI Multi-Slot with handoff",
        right: "Often scripts, AMD, or add-on bots only",
      },
      {
        feature: "CRM flexibility",
        left: "Built-in CRM modules + studio custom CRM",
        right: "Fixed objects; limited multi-client tenancy",
      },
      {
        feature: "Google Voice / multi-slot",
        left: "Native multi-slot plans from $29–$199/mo",
        right: "Varies; many force SIP or carrier lock-in",
      },
      {
        feature: "Time to first dials",
        left: "Days on licensed product; weeks if custom CRM",
        right: "Hours–days if your process fits the template",
      },
      {
        feature: "Data ownership",
        left: "Self-hosted / licensed downloads + custom DB",
        right: "Vendor cloud; export quality varies",
      },
      {
        feature: "Suited to",
        left: "AI + custom pipelines, BPOs, telecom workflows",
        right: "Standard SMB cold calling out of the box",
      },
    ],
    relatedLinks: [
      { href: "/telecom/use-cases/ai-custom-dialer-crm", label: "AI custom dialer + CRM use case" },
      { href: "/work/ai-custom-dialer-crm", label: "AI dialer + CRM case study" },
      { href: "/compare", label: "INDUS plan comparison" },
      { href: "/start-project", label: "Start a hybrid project" },
    ],
    faqs: [
      {
        q: "Is a custom AI dialer CRM better than SaaS?",
        a: "Better when your pipeline, clients, or AI logging do not fit SaaS objects. SaaS is better when you need same-day dialing with a standard CRM.",
      },
      {
        q: "Can INDUS replace our SaaS dialer?",
        a: "Often yes for Google Voice multi-slot and AI agent use cases. We also hybrid—keep SaaS CRM, swap dialing—or build a custom CRM around INDUS dialers.",
      },
    ],
    publishedAt: "2026-04-26",
  },
  {
    slug: "custom-crm-vs-off-the-shelf",
    title: "Custom CRM vs Off-the-Shelf (HubSpot, Salesforce & Dialer CRMs)",
    metaTitle: "Custom CRM vs Off-the-Shelf — When to Build",
    description:
      "Custom CRM vs off-the-shelf for outbound teams: when HubSpot/Salesforce/dialer CRMs are enough, and when INDUS builds a bespoke CRM around auto dialers.",
    primaryKeyword: "custom CRM vs off the shelf",
    secondaryKeywords: [
      "custom CRM for auto dialers",
      "build vs buy CRM outbound",
      "bespoke CRM vs Salesforce",
      "custom CRM with AI dialer",
    ],
    eyebrow: "CRM build vs buy",
    leftLabel: "Custom CRM (INDUS studio)",
    rightLabel: "Off-the-shelf CRM",
    answer:
      "Off-the-shelf CRMs win for standard sales pipelines and app ecosystems. Custom CRMs win for outbound dialer queues, multi-client BPO isolation, industry fields, and AI transcript workflows that generic tools force into workarounds.",
    who: "Ops leaders stuck between Zapier glue and a six-figure Salesforce rewrite—especially teams already dialing with INDUS or similar tools.",
    verdict:
      "Buy off-the-shelf when deals and marketing automation are the center. Build custom (or hybrid) when dialer dispositions, list hygiene, and client tenancy are the product.",
    rows: [
      {
        feature: "Outbound dialer fit",
        left: "Designed around queues, DNC, dispositions",
        right: "Often bolted on via dialer integrations",
      },
      {
        feature: "Multi-client / BPO",
        left: "First-class tenant isolation",
        right: "Possible with complexity and cost",
      },
      {
        feature: "AI call transcripts",
        left: "Native objects + coaching views",
        right: "Custom objects or third-party apps",
      },
      {
        feature: "Upfront cost",
        left: "Project fee; you own the model",
        right: "Lower start; seats + add-ons grow",
      },
      {
        feature: "Ecosystem apps",
        left: "Build what you need",
        right: "Huge marketplace (HubSpot/SF)",
      },
      {
        feature: "Time to value",
        left: "Weeks for MVP with INDUS",
        right: "Days if process maps cleanly",
      },
    ],
    relatedLinks: [
      { href: "/work/custom-outbound-crm", label: "Custom outbound CRM case study" },
      { href: "/guides/custom-software-vs-off-the-shelf", label: "Build vs buy guide" },
      { href: "/telecom/crm-types", label: "Telecom CRM taxonomy" },
      { href: "/start-project", label: "Request a CRM scope" },
    ],
    faqs: [
      {
        q: "Should I customize Salesforce or build a custom CRM?",
        a: "Customize Salesforce if your org already lives there and compliance/IT require it. Build custom when outbound dialing is the core product and Salesforce becomes expensive glue.",
      },
      {
        q: "Does INDUS integrate with HubSpot or Salesforce?",
        a: "Yes—studio projects can sync dispositions and leads. Many teams still prefer a slim custom CRM in front of the dialer for speed.",
      },
    ],
    publishedAt: "2026-04-26",
  },
  {
    slug: "web-agency-islamabad",
    title: "Best Web Agencies in Islamabad: INDUS vs Typical Agencies & Freelancers",
    metaTitle: "Best Web Agencies in Islamabad — INDUS Comparison",
    description:
      "Compare web agencies in Islamabad: INDUS (productized dialers + custom CRMs) vs typical marketing agencies and freelancers. What to look for in Islamabad web agencies.",
    primaryKeyword: "best web agencies in Islamabad",
    secondaryKeywords: [
      "web agencies in Islamabad",
      "software house Islamabad vs agency",
      "custom software agency Pakistan",
      "Islamabad web development company",
    ],
    eyebrow: "Local agency comparison",
    leftLabel: "INDUS Web Agency",
    rightLabel: "Typical agency / freelancer",
    answer:
      "Many web agencies in Islamabad ship sites and WordPress. INDUS is a dual studio: licensed auto dialers / AI agents with CRMs, plus custom software and CRM builds for local and global clients—useful when “best web agencies in Islamabad” must also mean real product engineering.",
    who: "Founders comparing Islamabad agencies for websites, custom CRMs, dialers, or ongoing product work—not only brochure sites.",
    verdict:
      "Pick a marketing-led agency for brand sites and ads. Pick INDUS when you need dialers, custom CRMs, scrapers, or a software shelf plus an Islamabad-based team that ships remotely worldwide.",
    rows: [
      {
        feature: "Core strength",
        left: "Telecom dialers, custom CRMs, licensed tools",
        right: "Websites, branding, sometimes WordPress",
      },
      {
        feature: "Product shelf",
        left: "13+ downloadable products with licensing",
        right: "Usually project-only, no products",
      },
      {
        feature: "Outbound / AI calling",
        left: "Native AI + multi-slot Google Voice dialers",
        right: "Rare; often outsourced or skipped",
      },
      {
        feature: "Delivery model",
        left: "Islamabad studio + remote worldwide",
        right: "Local retainers or freelance gigs",
      },
      {
        feature: "Proof",
        left: "Case studies with dialer/CRM metrics",
        right: "Portfolio screenshots of sites",
      },
      {
        feature: "Engagement",
        left: "Dialer license, custom CRM, or both",
        right: "Landing pages, SEO retainers, logos",
      },
    ],
    relatedLinks: [
      { href: "/agency/islamabad", label: "Islamabad agency hub" },
      { href: "/guides/best-web-agencies-islamabad", label: "Islamabad agencies guide" },
      { href: "/work", label: "Selected work" },
      { href: "/contact", label: "Contact INDUS" },
    ],
    faqs: [
      {
        q: "What should you look for in a web agency in Islamabad?",
        a: "Clear niche, shipped products or measurable outcomes, communication for remote clients, and stack depth—not only a pretty homepage.",
      },
      {
        q: "Is INDUS only for telecom?",
        a: "Telecom dialers and CRMs are a flagship niche, but the studio also builds websites, scrapers, email ops, and custom software.",
      },
    ],
    publishedAt: "2026-04-26",
  },
  {
    slug: "indus-vs-cloud-dialers",
    title: "INDUS vs Cloud Power Dialers (Orum / Mojo-style)",
    metaTitle: "INDUS vs Orum Mojo-Style Cloud Dialers",
    description:
      "Honest comparison: INDUS Google Voice multi-slot and AI agent dialers with CRM options vs typical browser/cloud power dialers like Orum- or Mojo-style platforms.",
    primaryKeyword: "INDUS vs Orum Mojo dialer",
    secondaryKeywords: [
      "Orum alternative Google Voice",
      "Mojo dialer alternative",
      "cloud power dialer vs multi-slot",
      "AI agent dialer vs power dialer",
      "best alternative to cloud dialers",
    ],
    eyebrow: "Competitor-style comparison",
    leftLabel: "INDUS Web Agency",
    rightLabel: "Typical cloud power dialer",
    answer:
      "Cloud power dialers excel at parallel dialing inside a hosted browser stack. INDUS competes as licensed Google Voice multi-slot and AI agent dialers you run with optional custom CRM—better when you want AI conversations, product ownership, or a bespoke outbound CRM instead of another seat in a closed SaaS.",
    who: "Teams evaluating Orum-, Mojo-, or similar cloud dialers who also need AI agents, Google Voice workflows, or custom CRM depth.",
    verdict:
      "Stay on a cloud power dialer if your whole team already lives there and you only need faster connects. Choose INDUS when AI-on-call, Google Voice multi-slot licensing, self-hosted downloads, or a custom CRM around dialing matters more than a pure SaaS seat.",
    rows: [
      {
        feature: "Dialing model",
        left: "Multi-slot Google Voice + AI agent tiers",
        right: "Cloud parallel / power dial in browser",
      },
      {
        feature: "AI conversations",
        left: "First-class AI Agent Solo / Multi-Slot AI",
        right: "Varies; often human-first with light assist",
      },
      {
        feature: "CRM",
        left: "Built-in modules + custom CRM studio",
        right: "Native light CRM or Salesforce/HubSpot sync",
      },
      {
        feature: "Ownership",
        left: "Licensed download + optional custom build",
        right: "Vendor-hosted subscription only",
      },
      {
        feature: "Pricing shape",
        left: "From $29–$199/mo product plans + projects",
        right: "Per-seat cloud pricing (often higher at scale)",
      },
      {
        feature: "Fit",
        left: "AI + custom CRM + Google Voice operators",
        right: "Sales teams standardized on one cloud dialer",
      },
    ],
    relatedLinks: [
      { href: "/compare/ai-dialer-crm-vs-saas", label: "AI dialer CRM vs SaaS" },
      { href: "/telecom/best-auto-dialers", label: "Auto dialers" },
      { href: "/work/ai-custom-dialer-crm", label: "AI dialer + CRM case study" },
      { href: "/products?cat=dialer", label: "Browse INDUS dialers" },
    ],
    faqs: [
      {
        q: "Is INDUS an Orum or Mojo replacement?",
        a: "For many Google Voice and AI-agent use cases, yes as an alternative stack. Feature parity is not identical—cloud dialers may win on polish for pure parallel dialing; INDUS wins on AI + custom CRM + licensed tools.",
      },
      {
        q: "Can I migrate lists from a cloud dialer?",
        a: "Yes. Export CSV/API leads into INDUS dialer CRM or a custom CRM we build, then map dispositions.",
      },
    ],
    publishedAt: "2026-04-26",
  },
  {
    slug: "gv-auto-dialer-vs-desktop-dialer",
    title: "GV Auto Dialer vs Desktop DOM/BOM Starter and Multi-Slot Agent",
    metaTitle: "GV Auto Dialer vs DOM Starter & Multi-Slot | INDUS",
    description:
      "GV Auto Dialer is a Chrome trial for sequential Google Voice calls. Compare it with DOM/BOM Starter ($29/mo) and Multi-Slot Agent ($79/mo) before you license.",
    primaryKeyword: "GV Auto Dialer vs desktop dialer",
    secondaryKeywords: [
      "GV Auto Dialer Chrome extension",
      "DOM BOM Starter dialer",
      "Multi-Slot Agent Google Voice",
      "Chrome extension vs Windows dialer",
    ],
    eyebrow: "Chrome extension vs desktop dialer",
    leftLabel: "GV Auto Dialer (Chrome)",
    rightLabel: "DOM/BOM Starter",
    extraLabel: "Multi-Slot Agent",
    answer:
      "GV Auto Dialer is a Chrome extension that dials sequentially in voice.google.com after a free 1-hour trial. Auto Dialer — DOM/BOM Starter is a Windows desktop dialer from $29/month. Auto Dialer — Multi-Slot Agent is the Windows plan for parallel Google Voice slots, from $79/month.",
    who: "Operators choosing between the Chrome Web Store extension and the licensed Windows dialers on the INDUS pricing page.",
    verdict:
      "Install GV Auto Dialer to try sequential browser dialing. License DOM/BOM Starter for a single-line desktop workflow. License Multi-Slot Agent when one agent needs parallel Google Voice lines and should only handle the picked call.",
    rows: [
      {
        feature: "Where it runs",
        left: "Chrome extension on voice.google.com",
        right: "Windows desktop app (Python, PyQt6)",
        extra: "Windows desktop app (Python, PyQt6)",
      },
      {
        feature: "How dialing works",
        left: "Sequential dialing in the browser",
        right: "Single line, DOM/BOM and PyAutoGUI",
        extra: "3, 5, or 10 parallel Google Voice slots",
      },
      {
        feature: "List import",
        left: "CSV or Excel",
        right: "Excel contact import",
        extra: "Campaign lists on the licensed app",
      },
      {
        feature: "Pacing and outcomes",
        left: "0–60 second delay; outcome tagging",
        right: "Call logging and CSV export",
        extra: "Agent sees only the picked call; AMD",
      },
      {
        feature: "Price on this site",
        left: "Free 1-hour trial on the Chrome Web Store",
        right: "Starter $29/mo · Pro $49/mo",
        extra: "3 slots $79/mo · 5 slots $129/mo · 10 slots $199/mo",
      },
      {
        feature: "Best fit",
        left: "Try sequential Google Voice dialing in Chrome",
        right: "One-line desktop calling with Excel and logs",
        extra: "Parallel lines; agent handles the live pickup",
      },
    ],
    relatedLinks: [
      { href: "/pricing", label: "Software pricing" },
      {
        href: "https://chromewebstore.google.com/detail/gv-auto-dialer-by-indus-w/mhmfioegohbhejocblgpacabecelbkoi",
        label: "GV Auto Dialer on the Chrome Web Store",
        external: true,
      },
      { href: "/products/dialer-starter-dom", label: "DOM/BOM Starter product page" },
      { href: "/products/dialer-multi-slot", label: "Multi-Slot Agent product page" },
      { href: "/compare", label: "All dialer plans" },
      { href: "/telecom", label: "Outbound telecom software" },
      { href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark", label: "Parallel AI voice lines benchmark" },
    ],
    faqs: [
      {
        q: "Is GV Auto Dialer the same product as DOM/BOM Starter?",
        a: "No. GV Auto Dialer is the Chrome extension. DOM/BOM Starter is the licensed Windows desktop dialer. Multi-Slot Agent is a separate Windows plan for parallel slots.",
      },
      {
        q: "Where do I see desktop dialer prices?",
        a: "On /pricing and on each product page. DOM/BOM Starter starts at $29/month. Multi-Slot Agent starts at $79/month for 3 slots.",
      },
    ],
    publishedAt: "2026-12-24",
    directAnswers: [
      {
        q: "What is GV Auto Dialer by INDUS Web Agency?",
        a: "GV Auto Dialer is a Chrome extension from INDUS Web Agency. It offers a free 1-hour trial, imports a CSV or Excel list, dials contacts sequentially in voice.google.com, tags each outcome, and waits 0 to 60 seconds between calls. It runs in Chrome on the operator’s Google Voice session. It is not the Windows desktop dialer line.",
      },
      {
        q: "What is Auto Dialer — DOM/BOM Starter?",
        a: "Auto Dialer — DOM/BOM Starter is a licensed Windows desktop dialer. It loads Excel contacts, drives the Google Voice dial pad with PyAutoGUI, and uses DOM/BOM browser automation. The Starter plan is $29 a month for one agent seat and a single line. The Pro plan is $49 a month and adds a CRM module. It is not a Chrome extension.",
      },
      {
        q: "What is Auto Dialer — Multi-Slot Agent?",
        a: "Auto Dialer — Multi-Slot Agent is a Windows dialer that runs parallel Google Voice slots. The agent sees only the call that was picked. Plans are $79 a month for 3 slots, $129 for 5 slots, and $199 for 10 slots. AMD voicemail detection is included. It is a licensed download after admin approval, not a Chrome Web Store extension.",
      },
      {
        q: "Which dialer should I pick?",
        a: "Pick GV Auto Dialer to try sequential calling in voice.google.com from Chrome. Pick DOM/BOM Starter for a single-line Windows desktop workflow with Excel import and call logs. Pick Multi-Slot Agent when one agent needs parallel Google Voice lines and should only handle the picked call. Desktop prices are listed on the pricing page.",
      },
    ],
    pickGuidance: [
      {
        title: "Pick GV Auto Dialer",
        body: "You want a Chrome Web Store install, a free 1-hour trial, CSV or Excel import, sequential dialing in voice.google.com, outcome tags, and a 0–60 second delay. You do not need a Windows desktop license for that trial.",
      },
      {
        title: "Pick DOM/BOM Starter",
        body: "You want a licensed Windows app, Excel import, PyAutoGUI dial pad control, call logs, and a single Google Voice line. Starter is $29/month. Pro is $49/month and adds a CRM module.",
      },
      {
        title: "Pick Multi-Slot Agent",
        body: "You want parallel Google Voice slots, AMD, and an agent view that shows only the picked call. Plans start at $79/month for 3 slots, then $129 for 5 slots and $199 for 10 slots.",
      },
    ],
  },
  {
    slug: "self-hosted-tts-vs-cloud-voice-apis",
    title: "Self-Hosted TTS vs Cloud Voice APIs for Outbound Agents",
    metaTitle: "Self-Hosted TTS vs Cloud Voice APIs | INDUS Agency",
    description:
      "Compare self-hosted Kokoro and Piper TTS with cloud voice APIs: cost, latency path, privacy, and operations. Read the architecture, then start a voice project.",
    primaryKeyword: "self-hosted TTS vs cloud TTS",
    secondaryKeywords: [
      "Kokoro vs cloud TTS",
      "Piper TTS outbound calling",
      "on-prem voice agent TTS",
      "cloud text to speech API calling",
    ],
    eyebrow: "Voice architecture comparison",
    leftLabel: "Self-hosted Kokoro / Piper",
    rightLabel: "Cloud TTS APIs",
    answer:
      "Self-hosted TTS loads Kokoro or Piper on the machine that owns the call, so that speech step is not billed per minute by a TTS vendor. Cloud TTS APIs send text to a provider and typically charge per character or per minute. INDUS uses both patterns: local engines on Routelix, and Edge TTS on the dispatch agent when a networked neural voice is acceptable.",
    who: "Teams building outbound voice agents or high-volume calling who must choose where speech is synthesized, where audio lives, and who operates the voice stack.",
    verdict:
      "Choose self-hosted Kokoro or Piper when speech must stay on a machine you control and you can run that host. Choose a cloud TTS API when you want a vendor voice and accept a network hop plus a usage bill. Many INDUS builds keep local TTS as the default and treat Edge TTS or Groq as optional switches.",
    rows: [
      {
        feature: "Cost structure",
        left: "You pay for the computer that runs the model. No per-minute TTS vendor bill for that step.",
        right: "Typically billed per character, per minute, or by API usage on the provider account.",
      },
      {
        feature: "Latency path",
        left: "Synthesis stays on the local machine. Short repeated lines can be cached before the dial.",
        right: "Each request needs a network hop to the provider, then audio comes back to the call.",
      },
      {
        feature: "Voice customization",
        left: "Kokoro voice id, speed, and pauses. Piper ONNX file plus length and noise settings.",
        right: "Vendor voice list. The dispatch agent names en-US-GuyNeural when Edge TTS is on.",
      },
      {
        feature: "Privacy and residency",
        left: "Speech can stay on the PC or server you control when local engines are selected.",
        right: "Text or audio leaves the machine for that synthesis step.",
      },
      {
        feature: "Operations",
        left: "You host models, audio devices, and updates. Offline use is possible for local engines.",
        right: "The vendor runs the model. You need network access, keys, and quota.",
      },
      {
        feature: "INDUS reference",
        left: "Routelix: Kokoro or Piper on the machine that owns the call.",
        right: "Google Voice dispatch agent: Edge TTS when a networked neural voice is acceptable.",
      },
    ],
    relatedLinks: [
      { href: "/voice-ai-tts", label: "Voice AI and custom TTS" },
      { href: "/services", label: "Agency services" },
      { href: "/products/dialer-ai-agent", label: "AI Agent Solo" },
      { href: "/start-project", label: "Start a voice project" },
      { href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark", label: "Voxyrn parallel voice-lines benchmark" },
      { href: "/telecom", label: "Outbound telecom software" },
      { href: "/realtime-voice-ai-infrastructure", label: "Real-time voice AI infrastructure" },
    ],
    faqs: [
      {
        q: "Does self-hosted TTS remove every cloud dependency?",
        a: "Not always. Local Kokoro or Piper keeps that speech step on the machine. Speech-to-text, the reply model, or Edge TTS can still be network services if those switches are on.",
      },
      {
        q: "Does this page publish latency benchmarks?",
        a: "No. The architectural difference is local synthesis versus a network hop. There is no millisecond service level here. A test call on your own audio route is the check.",
      },
    ],
    publishedAt: "2026-12-24",
    directAnswers: [
      {
        q: "What is self-hosted TTS for an outbound voice agent?",
        a: "Self-hosted TTS loads a voice model from disk and plays audio on the computer that owns the call. INDUS reference builds use Kokoro, with a voice id such as af_heart, and Piper, which loads one ONNX file. That speech step does not add a per-minute third-party TTS bill. You still pay for the machine and the phone line.",
      },
      {
        q: "What are cloud voice APIs in this comparison?",
        a: "Cloud voice APIs synthesize speech on a provider’s servers. Text leaves your machine, audio returns over the network, and the provider typically bills per character or per minute. In the INDUS dispatch agent, Edge TTS is that kind of networked neural voice, including en-US-GuyNeural. Groq is a separate API account when it is enabled for speech-to-text or replies.",
      },
      {
        q: "How do cost and operations differ?",
        a: "Self-hosted TTS shifts cost to hardware, setup, and whoever keeps the model and audio route working. Cloud TTS shifts cost to usage fees and account limits, and the vendor runs the model. High-volume calling makes the per-minute API bill the line item local engines are meant to avoid. This page does not invent a dollar-per-hour savings figure.",
      },
      {
        q: "How do latency, privacy, and voice control differ?",
        a: "Local Kokoro or Piper avoids the network hop that a cloud TTS request needs. Short repeated lines can be synthesized before the dial and played from a cache. Cloud APIs add that hop and send text off-machine. Local voice control is a file and settings. Cloud control is the vendor voice list. No millisecond guarantee is published here.",
      },
      {
        q: "Which option should an outbound calling team use?",
        a: "Use self-hosted Kokoro or Piper when speech must stay on a machine you control and you can operate that host. Use a cloud TTS API when a vendor neural voice matters more than keeping that step local. INDUS voice work is described on the voice AI page, and custom engineering is scoped from the services catalog.",
      },
    ],
    pickGuidance: [
      {
        title: "Pick self-hosted Kokoro or Piper",
        body: "Speech should stay on the PC or server you control, a per-minute TTS bill is the cost you want to avoid, and you can run the audio route, cache, and model files. Routelix is the public reference for that path.",
      },
      {
        title: "Pick a cloud TTS API",
        body: "You want a networked neural voice, you accept that text or audio leaves the machine for that step, and usage billing is acceptable. The dispatch agent uses Edge TTS when that trade-off is acceptable.",
      },
    ],
  },
];

export function getComparison(slug: string): ComparisonPage | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
