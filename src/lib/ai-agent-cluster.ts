import type { FaqItem } from "@/lib/schema";

export interface ClusterAeoBlock {
  id: string;
  question: string;
  answer: string;
  paragraphs: string[];
}

export interface ClusterTable {
  id: string;
  heading: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface ClusterLink {
  href: string;
  title: string;
  body: string;
}

export interface ClusterProject {
  id: string;
  heading: string;
  paragraphs: string[];
  repoUrl: string;
  repoName: string;
}

export interface ClusterPage {
  path: string;
  title: string;
  description: string;
  imageAlt: string;
  logoAlt: string;
  eyebrow: string;
  h1: string;
  hero: string;
  summary: string;
  cardTitle: string;
  cardBlurb: string;
  keywords: string[];
  serviceType: string;
  knowsAbout: string[];
  software?: {
    name: string;
    description: string;
    applicationCategory: string;
    operatingSystem: string;
  };
  aeo: ClusterAeoBlock[];
  matrix: ClusterTable;
  extraTables?: ClusterTable[];
  useCases: { title: string; body: string }[];
  compliance?: { title: string; body: string };
  projectsIntro: string;
  projects: ClusterProject[];
  related: ClusterLink[];
  faqs: FaqItem[];
  breadcrumbName: string;
}

export const AI_AGENTS_PAGE: ClusterPage = {
  path: "/ai-agents",
  title: "Best Custom AI Agents from an Expert Developer",
  description:
    "Best custom AI agents from an expert, advanced-level developer: DWS agents, remote session agents, automation agents, gateways, and online or offline chatbots. Hire a remote or Islamabad team.",
  imageAlt:
    "Open Graph card for INDUS Web Agency custom AI agents, covering DWS agents, remote session agents, automation agents, and agent gateways.",
  logoAlt: "INDUS Web Agency logo on the custom AI agents page.",
  eyebrow: "Islamabad · Custom AI agents",
  h1: "Custom AI agents for local and online work",
  hero:
    "DWS agents, remote session agents, automation agents, and chatbots, built by an expert studio for machines and channels a business already owns.",
  summary:
    "INDUS Web Agency, founded by Muhammad Afzal in Islamabad, is an expert, advanced-level developer of custom AI agents for local use and for online use. The work covers DWS agents on a workstation, remote session agents inside an authorized desktop session, automation agents that move a job from one system to the next, agents that work with gateways, agents control, online and offline chatbots, and the production path from a scoped brief to a system a team can run. Device bridges, offline model training, and multilingual calling agents each have their own page so this hub stays the architecture and hiring page.",
  cardTitle: "Custom AI agents",
  cardBlurb:
    "DWS agents, remote session agents, automation agents, gateways, and online or offline chatbots from the Islamabad studio.",
  keywords: [
    "custom AI agents",
    "DWS agents",
    "remote session agents",
    "automation agents",
    "agents gateway",
    "agents control",
    "online and offline chatbots",
    "custom agents for local use",
    "custom agents for online use",
    "expert AI agent developer",
  ],
  serviceType: "Custom AI agent development",
  knowsAbout: [
    "DWS agents",
    "Remote session agents",
    "Automation agents",
    "Agents gateway",
    "Online and offline chatbots",
  ],
  software: {
    name: "INDUS custom AI agents",
    description:
      "Custom AI agents for local workstations and online channels, including DWS agents, automation agents, and chatbots with operator control.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux, Android",
  },
  aeo: [
    {
      id: "what-is-a-custom-ai-agent",
      question: "What is a custom AI agent?",
      answer:
        "A custom AI agent is software that reads a task, uses only the tools a business allows, and stops for a person when a step needs a decision. INDUS Web Agency builds these as production systems for local workstations and for online channels, with a written record of what ran and which tools were used.",
      paragraphs: [
        "The best custom agent is the one that matches the job, the machine, and the approval rule. A great agent is not a chat window pasted onto a website. It is a loop: read the task, call a tool, write the result, and wait when the next step is public, paid, or irreversible.",
        "Muhammad Afzal leads this work as an advanced-level developer. Public reference builds include Rustforge, Omni Harness, the LangGraph workflow demo, and INDUS Ops, where each bot drafts on its own and a person still approves mail, posts, and deploys.",
      ],
    },
    {
      id: "what-are-dws-agents",
      question: "What are DWS agents?",
      answer:
        "DWS agents are desktop workstation service agents. A DWS agent runs on a Windows or Linux workstation the business owns, watches an assigned queue, opens only the local tools that job is allowed to use, and reports the outcome to an operator. It is built for local use, including sites that keep the model on that same machine.",
      paragraphs: [
        "A DWS agent is useful when the work already lives on a desk: a folder of files, a local CRM, a browser profile, or a model that should not leave the office. The agent is a service on that workstation, with a log, a pause control, and a person who can stop it.",
        "INDUS Ops is the public fleet of that shape. Each bot binds to the local machine, shares one local model lock, and waits in an approval inbox before anything public leaves the building.",
      ],
    },
    {
      id: "what-are-remote-session-agents",
      question: "What are remote session agents?",
      answer:
        "A remote session agent works inside a desktop session a person already opened on a computer the business owns. It reads the screen or the session state it is allowed to see, takes the next assigned step, and writes a log. It does not open a hidden session on a device the operator does not control.",
      paragraphs: [
        "Remote session agents sit next to dispatch desks, support consoles, and shared workstations. The session stays visible. The operator can watch, take over, or end it. Device pairing, session routing, and gateway control are covered on the device bridges page.",
        "Laneora Rust is a public desktop session server and Windows launcher: a signed-in dispatcher opens a shared search, and a newer login for the same username closes the older window. That is session control for a business tool, not covert remote access.",
      ],
    },
    {
      id: "what-are-automation-agents",
      question: "What are automation agents?",
      answer:
        "An automation agent carries a repeated business job: collect a row, check it, update a CRM, draft a reply, or hand the work to the next person. INDUS Web Agency writes the agent around the workflow the team already follows, and keeps a human approval gate on any step that sends, posts, pays, or deletes.",
      paragraphs: [
        "Automation agents are the production layer between a model and the systems a company already runs. Python is the usual language for the workflow. Rust is used when the job needs a small, long-running service. The Python and Rust automation page covers scrapers, pipelines, and API work around those agents.",
        "INDUS Ops is the public example of a bot per job: inquiries, leads, invoices, monitoring, and support, each with its own port, and a shared rule that public actions wait for approval.",
      ],
    },
    {
      id: "how-do-agents-work-with-gateways",
      question: "How do agents work with gateways?",
      answer:
        "An agents gateway is the controlled door between an agent and the devices or channels it may use. Agents control is the operator screen that starts, pauses, and audits those agents. Agents that work with gateways send a request through that door, and the gateway decides whether the session, the phone, or the channel is allowed.",
      paragraphs: [
        "A gateway keeps the agent from talking to every machine on the network. The agent asks. The gateway checks the pairing, the role, and the current session, then either routes the request or refuses it. That is how a calling desk, a phone fleet, or a workstation pool stays accountable.",
        "Computer-to-computer bridges, mobile-to-mobile bridges, mobile-to-PC gateways, and a control mobile phone gateway are specified on the device bridges page. This hub only names the control plane.",
      ],
    },
    {
      id: "local-versus-online-agents",
      question: "What is the difference between custom agents for local use and custom agents for online use?",
      answer:
        "Custom agents for local use run on a workstation, a phone, or an office server the business controls, and they can keep prompts and files on that machine. Custom agents for online use sit on a hosted channel such as a website, WhatsApp, Slack, or a CRM, and they call the network services that channel already needs.",
      paragraphs: [
        "Local use is the right fit when the data should stay in the office, when the uplink is unreliable, or when the model is a local GGUF or Ollama file. Online use is the right fit when the customer already writes on a public channel and expects a reply there.",
        "Many production builds mix the two: a local DWS agent does the private work, and an online agent answers the customer. Offline chatting apps and local model training are on the offline AI page.",
      ],
    },
    {
      id: "online-and-offline-chatbots",
      question: "Do you build online and offline chatbots?",
      answer:
        "Yes. An online chatbot answers on a channel that has a network, such as a site widget, Slack, Telegram, or WhatsApp. An offline chatbot answers from a model and documents stored on the device, so a desk can keep working when the uplink is down. INDUS Web Agency scopes the channel, the language, and whether speech stays local.",
      paragraphs: [
        "The support bot in INDUS Ops answers from the docs the operator configures and escalates to a person. Hopline is a public offline chatting app: Android phones hop encrypted notes over Bluetooth and Wi-Fi Direct with no internet, no SIM, and no server.",
        "A chatbot that must speak, take a call, or reply in the customer’s own language is scoped with the multilingual voice page and the voice AI TTS page, which own the speech stack.",
      ],
    },
  ],
  matrix: {
    id: "capability-matrix",
    heading: "Capability matrix for custom AI agents",
    caption:
      "Where each agent type runs, what it is allowed to touch, and which page owns the deeper specification.",
    columns: ["Capability", "Where it runs", "Operator control", "Deeper page"],
    rows: [
      ["DWS agents", "Business workstation", "Queue, pause, and local log", "This hub"],
      ["Remote session agents", "Authorized desktop session", "Visible session and takeover", "Device bridges"],
      ["Automation agents", "Office server or workstation", "Approval gate on public steps", "This hub"],
      ["Agents gateway and agents control", "Gateway host plus operator console", "Pairing, role, and audit", "Device bridges"],
      ["Custom agents for local use", "PC, phone, or office server", "Local files and local model", "Offline AI training"],
      ["Custom agents for online use", "Site, chat channel, or CRM", "Channel identity and handoff", "This hub"],
      ["Online and offline chatbots", "Network channel or on-device model", "Escalation to a person", "Offline AI training"],
      ["Multilingual calling agents", "Phone line plus speech stack", "Call log and lawful-use rules", "Voice calling agents"],
    ],
  },
  useCases: [
    {
      title: "Operations desk with a local model",
      body: "A DWS agent reads the morning queue, drafts the next actions, and waits in an inbox before mail or a deploy leaves the machine.",
    },
    {
      title: "Shared workstation session",
      body: "A remote session agent follows a dispatcher through an authorized desktop session, records the step, and yields when the operator takes over.",
    },
    {
      title: "Support chatbot with a human handoff",
      body: "An online chatbot answers from approved docs. An offline chatbot on a local machine covers the same answers when the uplink is down.",
    },
    {
      title: "Agent behind a device gateway",
      body: "An automation agent asks the agents gateway to reach a paired phone or PC. Agents control shows who started the job and how it ended.",
    },
  ],
  compliance: {
    title: "Authorized devices, visible sessions, and what these agents are not",
    body: "Custom AI agents from INDUS Web Agency run on machines, accounts, and phone lines the client owns or is authorized to operate. Remote session agents and device gateways are for visible, logged operator work. The studio does not build covert surveillance, hidden remote access, credential theft, or agents that watch a person who has not agreed to the session.",
  },
  projectsIntro:
    "Proof is the public repository. These cards do not add a client count, a ranking, or a live product claim beyond what the repository itself states.",
  projects: [
    {
      id: "indus-ops",
      heading: "INDUS Ops",
      paragraphs: [
        "INDUS Ops is the self-hosted operations fleet for the studio: one hub, a local Ollama model, and a bot per job. Public actions wait in an approval inbox. It is the reference build for automation agents and agents control on machines the operator runs.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/indus-ops",
      repoName: "mafzalkalwardev/indus-ops",
    },
    {
      id: "rustforge-ai",
      heading: "Rustforge",
      paragraphs: [
        "A self-hosted Rust AI engine, a coding CLI, and an MCP agent server. It is the Rust reference for agent-shaped tools that stay on infrastructure the operator controls.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/rustforge-ai",
      repoName: "mafzalkalwardev/rustforge-ai",
    },
    {
      id: "omni-harness",
      heading: "Omni Harness",
      paragraphs: [
        "A Python agent harness that can call a coding sub-agent and a browser, and that stores the run locally. It shows a custom agent with a record of what it did.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/omni-harness",
      repoName: "mafzalkalwardev/omni-harness",
    },
    {
      id: "langgraph-demo",
      heading: "LangGraph agent workflow",
      paragraphs: [
        "A Python multi-agent workflow: a supervisor, retrieval, a tool-calling agent, a critic, and a stop for a person, with the run saved so it can resume.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/langgraph-agentic-workflow-demo",
      repoName: "mafzalkalwardev/langgraph-agentic-workflow-demo",
    },
  ],
  related: [
    {
      href: "/device-bridges-gateways",
      title: "Device bridges, remote sessions, and agent gateways",
      body: "Computer-to-computer and mobile-to-mobile bridges, mobile-to-PC gateways, and a control mobile phone gateway.",
    },
    {
      href: "/offline-ai-model-training",
      title: "Offline AI model training and agent brain training",
      body: "Offline chatting apps, local inference, big model training, image recognition, and speech pipelines.",
    },
    {
      href: "/multilingual-voice-calling-agents",
      title: "Multilingual voice calling agents",
      body: "Agents that speak in your own language, live agent talk reply, and calling intelligent agents.",
    },
    {
      href: "/services",
      title: "Agency services",
      body: "The full service list, including chatbots, RAG assistants, automation, and SEO, AEO, and GEO.",
    },
    {
      href: "/voice-ai-tts",
      title: "Voice AI and custom TTS",
      body: "Self-hosted Kokoro and Piper speech, SIP and Google Voice audio paths, and the TTS infrastructure page.",
    },
    {
      href: "/autonomous-agents-synchronized-systems",
      title: "Autonomous agents and synchronized systems",
      body: "Autonomous runs, agent development and training, authorized account workflows, and real-time state sync.",
    },
    {
      href: "/calling-sms-gateways",
      title: "Calling and SMS gateways",
      body: "Consent-managed calling gateways, SMS gateways, automated calling, and bulk messaging.",
    },
    {
      href: "/pricing",
      title: "Pricing",
      body: "Licensed dialer, email, and scraper plans. Custom agent builds are quoted from a project inquiry.",
    },
    {
      href: "/blog/nested-feed-web-scraping-reliability-teardown",
      title: "Nested-feed scraping reliability teardown",
      body: "How agents over semi-structured feeds fail closed on ambiguous parent cards, unknown timestamps, and partial LLM scans.",
    },
    {
      href: "/blog/ai-social-lead-generation-human-in-the-loop-outreach",
      title: "Human-in-the-loop social lead generation",
      body: "A local bilingual triage dashboard that drafts replies into an approval queue. Automated DMs are never sent.",
    },
    {
      href: "/blog/whatsapp-ai-business-automation-assistant-fazal",
      title: "Fazal WhatsApp AI business assistant",
      body: "A Brain-and-adapter WhatsApp assistant with SQLite FTS5 memory, factuality-gated search, and red-light human handoff.",
    },
    {
      href: "/ai-chatbots-rag-development",
      title: "AI chatbots and RAG development",
      body: "Chatbots, RAG, vector databases, and Docker deployment. This hub stays the agent architecture page.",
    },
    {
      href: "/blog/free-self-hosted-rdp-vpn-alternative-isolated-chromium",
      title: "Isolated Chromium remote desktops",
      body: "Persistent Chromium workspaces behind noVNC over HTTPS, with CDP bound to loopback so local agents can assist QA.",
    },
  ],
  faqs: [
    {
      q: "Who builds custom AI agents at INDUS Web Agency?",
      a: "Muhammad Afzal, founder of INDUS Web Agency in Islamabad, leads custom AI agent work as an expert, advanced-level developer. The studio builds agents for local use and for online use, for teams in Pakistan and abroad.",
    },
    {
      q: "What should I send before a custom agent project starts?",
      a: "Name the job, the machine or channel it must run on, the tools it may open, and which steps a person must approve. Say whether the model must stay local. Email info@mail.induswebagency.com or use the project inquiry.",
    },
    {
      q: "Can one agent cover chat, calling, and device control?",
      a: "A production system can include those parts, but each part is scoped on its own page: this hub for the agent and the control plane, device bridges for gateways, offline training for local models, and the voice pages for speech and calling.",
    },
    {
      q: "Do you publish rankings or client counts for agent work?",
      a: "No. This page describes architecture, public repositories, and how a project is scoped. It does not invent testimonials, client counts, or benchmark scores.",
    },
    {
      q: "How do I hire the studio for a production agent?",
      a: "Email info@mail.induswebagency.com, WhatsApp +92 307 9670503, or start a project. Say whether the agent is for local use, online use, or both, and which gateway or channel it must sit behind.",
    },
  ],
  breadcrumbName: "Custom AI agents",
};

export const DEVICE_BRIDGES_PAGE: ClusterPage = {
  path: "/device-bridges-gateways",
  title: "Device Bridges and Agent Gateways from an Expert Developer",
  description:
    "Best device bridges from an expert, advanced-level developer: computer-to-computer bridge, mobile-to-mobile bridge, mobile-to-PC gateway, and agents control. Remote and Islamabad delivery.",
  imageAlt:
    "Open Graph card for INDUS Web Agency device bridges and agent gateways, covering computer, mobile, and remote session routing.",
  logoAlt: "INDUS Web Agency logo on the device bridges and agent gateways page.",
  eyebrow: "Islamabad · Device bridges and gateways",
  h1: "Device bridges, remote sessions, and agent gateways",
  hero:
    "Cross-device control, session routing, and secure gateway orchestration for computers and phones a business already owns.",
  summary:
    "INDUS Web Agency is an expert, advanced-level developer of device bridges and agent gateways for teams that need one operator screen across computers and phones. The work covers a computer-to-computer bridge, a mobile-to-mobile bridge, a mobile-to-PC gateway, a control mobile phone gateway, remote session agents, an agents gateway, and agents control. Every path is for devices the client owns or is authorized to operate, with pairing, a visible session, and a log. A great gateway is the one a manager can audit. This page explains how routing works in practice. The custom AI agents hub covers the agent itself.",
  cardTitle: "Device bridges and gateways",
  cardBlurb:
    "Computer and mobile bridges, mobile-to-PC gateways, remote session agents, and agents control.",
  keywords: [
    "computer-to-computer bridge",
    "mobile-to-mobile bridge",
    "mobile-to-PC gateway",
    "control mobile phone gateway",
    "remote session agents",
    "agents gateway",
    "agents control",
    "agents that work with gateways",
  ],
  serviceType: "Device bridge and agent gateway development",
  knowsAbout: [
    "Computer-to-computer bridge",
    "Mobile-to-mobile bridge",
    "Mobile-to-PC gateway",
    "Control mobile phone gateway",
    "Remote session agents",
  ],
  software: {
    name: "INDUS device bridges and agent gateways",
    description:
      "Authorized computer and mobile bridges, session routing, and agent gateways with operator control and audit logs.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux, Android, iOS",
  },
  aeo: [
    {
      id: "what-is-a-computer-to-computer-bridge",
      question: "What is a computer-to-computer bridge?",
      answer:
        "A computer-to-computer bridge is an authorized link between two computers a business operates. One machine can hand a file, a session event, or an agent job to the other through a gateway that checks pairing and role. The operator sees which machine started the job and how it ended.",
      paragraphs: [
        "The bridge is a service, not a hidden remote desktop. Each computer is enrolled. The gateway routes only the message types that enrollment allows. A person can pause the bridge without wiping the machines.",
        "Remote session agents use this path when the work lives on a second workstation: the agent asks the gateway, the gateway opens or joins the authorized session, and the log stores both ends.",
      ],
    },
    {
      id: "what-is-a-mobile-to-mobile-bridge",
      question: "What is a mobile-to-mobile bridge?",
      answer:
        "A mobile-to-mobile bridge carries a message or a job from one phone to another phone the same team operates. The phones pair, the payload is limited to what that pairing allows, and a relay phone may forward a hop when the two ends cannot see each other. The operator still owns both devices.",
      paragraphs: [
        "Hopline is the public reference for this shape. Android phones discover each other with Nearby Connections and hop encrypted notes over Bluetooth and Wi-Fi Direct, with no internet, no SIM, and no server. iOS can open the Hopline interface and does not join that Android mesh.",
        "A business mobile-to-mobile bridge follows the same idea with a roster of company phones, a hop limit, and a delivery record. It is not a tool for reading a phone the company does not own.",
      ],
    },
    {
      id: "what-is-a-mobile-to-pc-gateway",
      question: "What is a mobile-to-PC gateway?",
      answer:
        "A mobile-to-PC gateway is the controlled door between a phone and a computer. The phone sends a request, the gateway checks that the phone and the PC are paired to the same operator, and the PC session carries out only the allowed action. Agents that work with gateways use this door instead of talking to the phone directly.",
      paragraphs: [
        "Typical jobs are a photo or a form from the field phone landing on the office PC, a PC agent asking a paired phone to show a task, or a call log moving from the phone line into the desktop CRM. The gateway stores the pairing and the result.",
        "Pakistan calling desks already use a related pattern: a GSM gateway on the office network carries the business’s own SIMs, and the PC portal shows the agent. That calling work is on the Pakistan telecom page. This page is the general device gateway.",
      ],
    },
    {
      id: "what-is-a-control-mobile-phone-gateway",
      question: "What is a control mobile phone gateway?",
      answer:
        "A control mobile phone gateway is an operator console for phones the business owns. Each phone is paired, each command is logged, and the person holding the phone can see that a session is active. Agents control starts or pauses the job. The gateway refuses a phone that is not on the roster.",
      paragraphs: [
        "Control here means assigned business actions: show the next task, collect a field photo, send a status, or place a call on a company line. It does not mean silent capture of a personal phone, hidden location tracking, or reading messages the owner did not put in the business app.",
        "The console lists each phone as online, busy, or lost. A lost phone drops off the roster until it is paired again. That is the same operational idea as Hopline listing peers as direct, relayed, or lost.",
      ],
    },
    {
      id: "how-session-routing-works",
      question: "How do remote session agents and session routing work?",
      answer:
        "Session routing picks which authorized desktop or phone session should take the next job. A remote session agent joins that session, does the assigned step, and writes the outcome. Agents control can move the job to another session if the first one drops. The person in the session can watch or take over.",
      paragraphs: [
        "The gateway holds the roster: which operator owns which PC, which phone is paired, and which agent is allowed to ask. A request with the wrong role is refused. A request for a machine that is offline waits or returns to the queue.",
        "Laneora Rust is a public session server: a dispatcher signs in, the server marks the primary window, and a newer login for the same username closes the older window. That is session routing for a business desktop, with one active screen.",
      ],
    },
    {
      id: "how-secure-gateway-orchestration-works",
      question: "How does secure gateway orchestration work in practice?",
      answer:
        "Secure gateway orchestration keeps a cross-device job accountable: enroll the device, pair it to an operator, accept an agent request, check the role, run the action, and write the log. A failed check stops the job. This page does not describe bypassing a lock screen or a device the operator does not own.",
      paragraphs: [
        "In practice the operator opens agents control, sees the roster, and starts a job. The agents gateway signs the request, the far device shows that work is running, and the result returns to the console. Encryption protects the hop. The log is what a manager reads later.",
        "Hopline encrypts 1:1 payloads with X25519 and AES-GCM so a relay can read the envelope and not the text. A business gateway uses the same habit: the hop can route, and the payload stays limited to the paired ends.",
      ],
    },
  ],
  matrix: {
    id: "bridge-matrix",
    heading: "Bridge and gateway matrix",
    caption: "Each path, the devices it joins, and the control the operator keeps.",
    columns: ["Path", "Joins", "Typical job", "Operator sees"],
    rows: [
      ["Computer-to-computer bridge", "Two enrolled PCs", "Hand off a file or an agent job", "Both machine names and the result"],
      ["Mobile-to-mobile bridge", "Paired company phones", "Hop a note or a field update", "Direct, relayed, or lost peers"],
      ["Mobile-to-PC gateway", "A paired phone and a PC", "Move a form, photo, or call log", "Pairing, request, and outcome"],
      ["Control mobile phone gateway", "A roster of company phones", "Assign a visible business task", "Online, busy, or lost, plus the log"],
      ["Remote session agent", "An authorized desktop session", "Take the next step in that session", "Live session and takeover"],
      ["Agents gateway and agents control", "Agents plus the device roster", "Start, pause, and audit agents", "Who asked, which device, what ran"],
    ],
  },
  extraTables: [
    {
      id: "routing-table",
      heading: "Session routing checks",
      caption: "The gateway applies these checks before a remote session agent or a phone command runs.",
      columns: ["Check", "Pass", "Fail"],
      rows: [
        ["Device enrolled", "The PC or phone is on the business roster", "The request is refused"],
        ["Operator pairing", "The device is paired to the signed-in operator", "The request waits or is refused"],
        ["Agent role", "The agent is allowed to ask for that action", "The gateway returns a denial"],
        ["Session visible", "The far device can show that work is running", "The job does not start"],
        ["Log written", "Start, result, and operator are stored", "The job is marked incomplete"],
      ],
    },
  ],
  useCases: [
    {
      title: "Field phone to office PC",
      body: "A technician’s paired phone sends a photo and a form through the mobile-to-PC gateway. The office agent files the row and the log shows both devices.",
    },
    {
      title: "Two workstations, one queue",
      body: "A computer-to-computer bridge moves the next job to the PC that is free. Agents control shows which machine took it.",
    },
    {
      title: "Phones with no uplink",
      body: "A mobile-to-mobile bridge hops a short status between company phones when the site has no working internet, following the Hopline mesh pattern.",
    },
    {
      title: "Calling desk with company SIMs",
      body: "A GSM gateway and a PC portal carry calls on SIMs registered to the business. That Pakistan calling setup is specified on the telecom page.",
    },
  ],
  compliance: {
    title: "Owned devices, visible control, and refused uses",
    body: "Device bridges and agent gateways from INDUS Web Agency are for computers and phones the client owns or is authorized to operate. Sessions are visible. Commands are logged. The studio does not build covert phone monitoring, hidden remote access, lock-screen bypass, or a gateway that watches a person who has not agreed to the pairing.",
  },
  projectsIntro:
    "Proof is the public repository. Hopline is the offline phone mesh. Agent Line is the calling portal with a GSM gateway. Laneora Rust is the desktop session server.",
  projects: [
    {
      id: "hopline",
      heading: "Hopline",
      paragraphs: [
        "Hopline is an offline mesh chat app. Android phones pass short encrypted notes over Bluetooth and Wi-Fi Direct, with no internet, no SIM, and no server. Peers are listed as direct, relayed, or lost. iOS opens the interface and does not join the Android mesh.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/hopline",
      repoName: "mafzalkalwardev/hopline",
    },
    {
      id: "agent-line",
      heading: "Agent Line",
      paragraphs: [
        "Agent Line is a multi-agent calling portal. Agents answer in a browser phone. Asterisk runs the phone system. A 10-SIM GSM gateway on the office network carries the voice on SIMs registered to the business.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/agent-line",
      repoName: "mafzalkalwardev/agent-line",
    },
    {
      id: "laneora-rust",
      heading: "Laneora in Rust",
      paragraphs: [
        "Laneora Rust is an Axum session server and a Windows launcher. A dispatcher signs in, the server marks the primary window, and a newer login for the same username closes the older window.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/laneora-rust",
      repoName: "mafzalkalwardev/laneora-rust",
    },
  ],
  related: [
    {
      href: "/ai-agents",
      title: "Custom AI agents",
      body: "The pillar hub for DWS agents, automation agents, agents control, and online or offline chatbots.",
    },
    {
      href: "/offline-ai-model-training",
      title: "Offline AI model training",
      body: "Offline chatting apps, local inference, and agent brain training for devices that cannot rely on the uplink.",
    },
    {
      href: "/pakistan-telecom-solutions",
      title: "Pakistan telecom and business calling",
      body: "GSM gateways, PTCL lines, and calling portals on the business’s own numbers.",
    },
    {
      href: "/mobile-app-development",
      title: "Mobile app development",
      body: "Flutter and Android Studio apps that can sit on phones the business already pairs.",
    },
    {
      href: "/autonomous-agents-synchronized-systems",
      title: "Autonomous agents and synchronized systems",
      body: "Shared state across devices and services once pairing and routing are in place.",
    },
    {
      href: "/services",
      title: "Agency services",
      body: "The full studio service list, including custom software and automation.",
    },
    {
      href: "/pricing",
      title: "Pricing",
      body: "Licensed product plans. Custom bridge and gateway builds are quoted from a project inquiry.",
    },
    {
      href: "/blog/free-self-hosted-rdp-vpn-alternative-isolated-chromium",
      title: "Isolated Chromium remote desktops",
      body: "Self-hosted multi-region Chromium workspaces over password-protected HTTPS, with loopback or Unix-socket internals and per-workspace WireGuard routing.",
    },
  ],
  faqs: [
    {
      q: "Can a bridge control a phone the company does not own?",
      a: "No. A control mobile phone gateway and a mobile-to-mobile bridge are for phones on the business roster, paired to an operator, with a visible session. INDUS Web Agency does not build covert monitoring of someone else’s device.",
    },
    {
      q: "Does Hopline work as a finished business gateway?",
      a: "Hopline is a public offline mesh chat for Android phones. It is the reference for phone-to-phone hops, encryption, and peer state. A business gateway adds a roster, operator roles, and the jobs that company actually runs.",
    },
    {
      q: "How do remote session agents stay accountable?",
      a: "The session is one a person already opened on a computer the business owns. The agent joins that visible session, the log stores the step, and the operator can take over or end it.",
    },
    {
      q: "Where do calling gateways fit?",
      a: "A GSM or SIP gateway for business calls is specified on the Pakistan telecom page and the voice AI TTS page. This page covers device bridges and agent gateways, including how an agent asks that calling path for a session.",
    },
    {
      q: "How do I start a bridge or gateway project?",
      a: "Email info@mail.induswebagency.com or start a project. List the computers and phones, who operates them, and which actions the gateway may allow. Muhammad Afzal scopes that work as an expert, advanced-level developer.",
    },
  ],
  breadcrumbName: "Device bridges and gateways",
};

export const OFFLINE_AI_PAGE: ClusterPage = {
  path: "/offline-ai-model-training",
  title: "Offline AI Model Training from an Expert Developer",
  description:
    "Best offline model training from an expert, advanced-level developer: offline chatting apps, agent brains training, image recognition, and speech recognition. Hire a remote or Islamabad team.",
  imageAlt:
    "Open Graph card for INDUS Web Agency offline AI model training, covering local inference, agent brain training, vision, and speech.",
  logoAlt: "INDUS Web Agency logo on the offline AI model training page.",
  eyebrow: "Islamabad · Offline AI and local models",
  h1: "Offline chatting apps, model training, and agent brains",
  hero:
    "Private local inference, custom fine-tuning, agent brain training, image recognition, and speech pipelines that can run without a per-request cloud bill.",
  summary:
    "INDUS Web Agency is an expert, advanced-level developer of offline chatting apps and local AI systems for teams that need the model, the documents, or the speech stack on a machine they control. The work covers offline model training, big model training, agent brains training, image recognition, speech recognition, synthetic speech training, custom agents for local use, and offline chatbots. A great local build is the one that fits the RAM and the dataset the business may use. Trade-offs are stated as engineering choices: RAM, context length, dataset rights, and whether a step may leave the machine. This page does not invent accuracy percentages or client counts.",
  cardTitle: "Offline AI model training",
  cardBlurb:
    "Offline chatting apps, local inference, agent brain training, image recognition, and speech pipelines.",
  keywords: [
    "offline chatting apps",
    "offline model training",
    "big model training",
    "agent brains training",
    "image recognition",
    "speech recognition",
    "synthetic speech training",
    "custom agents for local use",
    "offline chatbots",
  ],
  serviceType: "Offline AI model and agent brain training",
  knowsAbout: [
    "Offline chatting apps",
    "Offline model training",
    "Agent brains training",
    "Image recognition",
    "Speech recognition",
    "Synthetic speech training",
  ],
  software: {
    name: "INDUS offline AI and local model systems",
    description:
      "Offline chatting apps, local inference, custom model fine-tuning, and agent brain training for machines the operator controls.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux, Android",
  },
  aeo: [
    {
      id: "what-is-an-offline-chatting-app",
      question: "What is an offline chatting app?",
      answer:
        "An offline chatting app lets people exchange messages when the internet, a SIM, or a central server is unavailable. The phones or the local machine store the thread. Hopline is the public INDUS example: Android phones hop encrypted notes over Bluetooth and Wi-Fi Direct, with no internet and no account server.",
      paragraphs: [
        "An offline chatbot is the related idea for a model: the weights and the documents sit on the device, so a desk can ask a question when the uplink is down. An online chatbot still needs the channel network.",
        "Hopline’s Android mesh is the chat transport. iOS can open the interface and keep local chats, and it does not join that Android radio mesh. A business offline chatting app adds the roster and the retention rule that company needs.",
      ],
    },
    {
      id: "what-is-offline-model-training",
      question: "What is offline model training?",
      answer:
        "Offline model training fits or fine-tunes a model on a machine or a private server the operator controls, using data the business has the right to use. The trained file stays on that infrastructure. INDUS Web Agency scopes the dataset, the base model, the hardware, and the evaluation set before any training run starts.",
      paragraphs: [
        "Training is not the same as inference. Inference loads a finished model and answers. Training changes the weights. A small fine-tune can run on a workstation with enough RAM and disk. A larger run needs a GPU plan, a data split, and a written stop rule.",
        "Routelix is the public local inference example for a calling PC: a local GGUF model can answer, and faster-whisper can transcribe, so a campaign can run without a per-minute voice API. INDUS Ops runs a local Ollama model on CPU. That is local inference. Training is a separate job with its own data and hardware.",
      ],
    },
    {
      id: "what-is-big-model-training",
      question: "What does big model training involve?",
      answer:
        "Big model training is a planned run on a large base model or a large private dataset. The studio sizes GPU memory, storage, checkpointing, and evaluation before the job starts. Many business problems do not need a full pretrain. They need a smaller fine-tune, a retrieval index, or a local GGUF that already fits the machine.",
      paragraphs: [
        "The honest trade-off is cost and control. A bigger model can follow a longer instruction and still fail on a private fact that was never in the data. Retrieval over the company’s own files is often the better first build. Training is scoped when the answers must change in the weights themselves.",
        "This page does not quote a training loss, a GPU-hour price, or an accuracy number. Those figures belong to a named run on named hardware, after the dataset is agreed.",
      ],
    },
    {
      id: "what-is-agent-brains-training",
      question: "What is agent brains training?",
      answer:
        "Agent brains training prepares the decision layer of a custom agent: the instructions, the tool list, the memory, and, when needed, a fine-tuned model that follows that job. The brain is tested on the tasks the agent will actually see, including the cases where it must stop and ask a person.",
      paragraphs: [
        "A brain is more than a prompt. It includes which tools exist, which files it may read, how it recalls an earlier turn, and when it must refuse. INDUS Ops keeps one local model lock so bots do not overlap inference. Omni Harness stores the run locally so a later review can see what the agent did.",
        "Custom agents for local use keep that brain on the workstation. Custom agents for online use may call a hosted model. The agents hub covers the control plane. This page covers how the local brain is trained and stored.",
      ],
    },
    {
      id: "how-local-image-recognition-works",
      question: "How does local image recognition work?",
      answer:
        "Local image recognition runs a vision model on the computer or the phone that holds the picture. The image does not have to leave that device. Typical jobs are reading a label, sorting a field photo, or describing a screenshot the operator chose to capture. The studio scopes the classes, the lighting, and the review step a person still owns.",
      paragraphs: [
        "A vision model can miss a class it was never shown, and a phone photo in poor light is a different input from a clean scan. Evaluation uses pictures from the same job, not a public leaderboard. Screen capture with OCR is a related local tool when the source is a document on the operator’s own screen.",
        "Image recognition here is for files and scenes the business is allowed to process. It is not a hidden camera pipeline and not a watch on a person who has not agreed.",
      ],
    },
    {
      id: "speech-recognition-and-synthetic-speech-training",
      question: "How do speech recognition and synthetic speech training fit offline work?",
      answer:
        "Speech recognition turns audio into text on the machine that holds the recording or the live capture. Synthetic speech training prepares a voice file or a TTS model the same machine can play. Routelix already runs local faster-whisper for recognition and Kokoro or Piper for speech, so a local campaign does not add a per-minute voice API bill.",
      paragraphs: [
        "Offline speech still has limits. A noisy room, a new accent, or a missing model file changes the result. The first check is a recording the team already owns, played through the same microphone path the deployment will use.",
        "Live multilingual calling, talk-reply, and intelligent calling agents are specified on the multilingual voice page. The TTS engines, SIP path, and Google Voice audio route stay on the voice AI TTS page so those two URLs do not compete.",
      ],
    },
  ],
  matrix: {
    id: "offline-matrix",
    heading: "Offline AI capability matrix",
    caption: "What stays on the machine, what the operator must supply, and the public reference.",
    columns: ["Capability", "Stays local when", "Operator supplies", "Public reference"],
    rows: [
      ["Offline chatting apps", "Phones or the PC store the thread", "Paired devices and a retention rule", "Hopline"],
      ["Offline model training", "Weights and data stay on private hardware", "A dataset the business may use", "Scoped per project"],
      ["Big model training", "Checkpoints stay on the training host", "GPU, storage, and an evaluation set", "Scoped per project"],
      ["Agent brains training", "Instructions, tools, and memory stay local", "The job, the tools, and stop rules", "INDUS Ops, Omni Harness"],
      ["Image recognition", "The vision model runs on the device", "Pictures from the real job", "Scoped per project"],
      ["Speech recognition", "Local faster-whisper or an equivalent", "Audio from the real microphone path", "Routelix"],
      ["Synthetic speech training", "Kokoro or Piper files stay on disk", "The voice id, pace, and script", "Routelix"],
      ["Offline chatbots", "The model and documents sit on the device", "Approved source files", "Routelix local GGUF, INDUS Ops"],
    ],
  },
  extraTables: [
    {
      id: "training-tradeoffs",
      heading: "Engineering trade-offs",
      caption: "Choices the studio writes down before a local model or training run.",
      columns: ["Choice", "When it fits", "Cost of getting it wrong"],
      rows: [
        ["Retrieval over local files", "Answers live in documents the team already trusts", "The model invents a private fact"],
        ["Small fine-tune", "The job has a stable style or label set", "A tiny dataset overfits and fails on the next week’s work"],
        ["Big model training", "The weights themselves must change, and hardware exists", "A long run with no evaluation set"],
        ["Local GGUF inference", "The desk must work without a per-token API", "A model that does not fit RAM"],
        ["Cloud speech or vision", "A networked model is acceptable for that step", "Audio or images leave the machine"],
      ],
    },
  ],
  useCases: [
    {
      title: "Campus or site with no uplink",
      body: "An offline chatting app hops short notes between phones. An offline chatbot on a local PC answers from documents stored on that PC.",
    },
    {
      title: "Private documents, local brain",
      body: "Agent brains training sets the tools and the stop rules. Retrieval reads the company’s files. The model stays on the office machine.",
    },
    {
      title: "Field photos on a laptop",
      body: "Local image recognition sorts pictures the technician already captured. A person still reviews the uncertain rows.",
    },
    {
      title: "Local speech on a calling PC",
      body: "Speech recognition and synthetic speech run on the machine that owns the call. The voice AI TTS page owns the engine and audio-route detail.",
    },
  ],
  compliance: {
    title: "Data rights, local files, and what training is not",
    body: "Offline model training and agent brains training use data the client has the right to use. Local image recognition and speech recognition run on files and devices the operator is allowed to process. INDUS Web Agency does not train on scraped private messages, hidden recordings, or images taken without permission. This page does not claim a certificate or a published accuracy score.",
  },
  projectsIntro:
    "Proof is the public repository. Hopline is the offline chat transport. Routelix is the local speech and GGUF stack. INDUS Ops is the local model lock for a bot fleet.",
  projects: [
    {
      id: "hopline",
      heading: "Hopline",
      paragraphs: [
        "Hopline is an offline chatting app for Android phones. Messages hop over Bluetooth and Wi-Fi Direct with no internet, no SIM, and no server. Chats stay in SQLite on the phone.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/hopline",
      repoName: "mafzalkalwardev/hopline",
    },
    {
      id: "routelix",
      heading: "Routelix",
      paragraphs: [
        "Routelix can transcribe with local faster-whisper, answer with a local GGUF model, and speak with Kokoro or Piper on the Windows PC that owns the call.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/Routelix",
      repoName: "mafzalkalwardev/Routelix",
    },
    {
      id: "indus-ops",
      heading: "INDUS Ops",
      paragraphs: [
        "INDUS Ops runs a local Ollama model, defaulting to a small Qwen file on CPU, with one lock so inference does not overlap other heavy jobs.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/indus-ops",
      repoName: "mafzalkalwardev/indus-ops",
    },
  ],
  related: [
    {
      href: "/ai-agents",
      title: "Custom AI agents",
      body: "The pillar hub for DWS agents, automation agents, and online or offline chatbots.",
    },
    {
      href: "/device-bridges-gateways",
      title: "Device bridges and agent gateways",
      body: "How phones and computers hand work to each other when a local agent needs a paired device.",
    },
    {
      href: "/multilingual-voice-calling-agents",
      title: "Multilingual voice calling agents",
      body: "Live talk reply and calling agents. Speech training on this page feeds that conversational layer.",
    },
    {
      href: "/voice-ai-tts",
      title: "Voice AI and custom TTS",
      body: "Kokoro, Piper, SIP, and the audio path. This offline page owns training and local inference trade-offs.",
    },
    {
      href: "/autonomous-agents-synchronized-systems",
      title: "Autonomous agents and synchronized systems",
      body: "Agent development and training for autonomous runs. Hardware and dataset trade-offs stay on this page.",
    },
    {
      href: "/services",
      title: "Agency services",
      body: "RAG assistants, local LLM setups, and the rest of the studio catalog.",
    },
    {
      href: "/pricing",
      title: "Pricing",
      body: "Licensed product plans. Custom training and local model builds are quoted from a project inquiry.",
    },
    {
      href: "/blog/whatsapp-ai-business-automation-assistant-fazal",
      title: "Fazal WhatsApp AI business assistant",
      body: "The same Brain can run on cloud APIs or private local models. Offline chatbots stay on this training page.",
    },
  ],
  faqs: [
    {
      q: "Can an offline chatbot work with no internet at all?",
      a: "Yes, when the model, the documents, and the chat store sit on the device. Hopline shows offline phone-to-phone chat. A local GGUF or Ollama model shows offline answers. The first start still needs the files copied onto that machine.",
    },
    {
      q: "Do you always train a big model from scratch?",
      a: "No. Many jobs need retrieval, a small fine-tune, or a local model that already fits the hardware. Big model training is scoped when the weights must change and the dataset and GPU plan are real.",
    },
    {
      q: "Where does speech training live versus calling agents?",
      a: "This page covers speech recognition, synthetic speech training, and local inference. The multilingual voice page covers live talk reply and calling agents. The voice AI TTS page covers Kokoro, Piper, SIP, and the audio route.",
    },
    {
      q: "Do you publish accuracy numbers?",
      a: "No. Accuracy depends on the dataset, the microphone, the camera, and the hardware. A project measures those on the client’s own samples. This page does not invent a benchmark.",
    },
    {
      q: "How do I start an offline AI project?",
      a: "Email info@mail.induswebagency.com or start a project. Say which data may be used, whether the model must stay local, and which machine will run inference. The studio scopes production local training from that brief.",
    },
  ],
  breadcrumbName: "Offline AI model training",
};

export const MULTILINGUAL_VOICE_PAGE: ClusterPage = {
  path: "/multilingual-voice-calling-agents",
  title: "Multilingual Voice Calling Agents from an Expert Developer",
  description:
    "Best multilingual calling agents from an expert, advanced-level developer: speak in your own language, live agent talk reply, and intelligent calling agents. Remote and Islamabad delivery.",
  imageAlt:
    "Open Graph card for INDUS Web Agency multilingual voice calling agents, covering live talk reply and intelligent calling.",
  logoAlt: "INDUS Web Agency logo on the multilingual voice calling agents page.",
  eyebrow: "Islamabad · Multilingual voice agents",
  h1: "Multilingual voice, live talk reply, and calling agents",
  hero:
    "Agents that speak in your own language, answer on a live call, and hand the speech stack to the voice AI TTS page.",
  summary:
    "INDUS Web Agency is an expert, advanced-level developer of multilingual conversational agents for teams that need a live agent talk reply, calling intelligent agents, and voice agents that can run online or offline. A great calling agent is the one that speaks the languages the desk actually supports and hands the call to a person when it should. This page is the solution layer: language choice, turn-taking, call flow, and the handoff to a person. The voice AI and custom TTS page remains the infrastructure page for Kokoro, Piper, SIP, Google Voice, and the audio route. Speech recognition and synthetic speech training are described here only as they serve a live conversation.",
  cardTitle: "Multilingual voice calling agents",
  cardBlurb:
    "Agents that speak in your own language, live talk reply, and intelligent calling agents.",
  keywords: [
    "agents that speak in your own language",
    "live agent talk reply",
    "calling intelligent agents",
    "multilingual voice agents",
    "online and offline voice agents",
    "speech recognition",
    "synthetic speech training",
  ],
  serviceType: "Multilingual voice and calling agent development",
  knowsAbout: [
    "Multilingual live calling agents",
    "Live agent talk reply",
    "Calling intelligent agents",
    "Online and offline voice agents",
  ],
  software: {
    name: "INDUS multilingual voice calling agents",
    description:
      "Conversational voice agents that reply in the caller’s language, with live talk reply on a connected call.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux",
  },
  aeo: [
    {
      id: "agents-that-speak-in-your-own-language",
      question: "Can you build agents that speak in your own language?",
      answer:
        "Yes. An agent that speaks in your own language listens in that language, replies in that language, and keeps the script, the voice, and the fallback language written down before launch. INDUS Web Agency scopes the languages the team actually supports, rather than promising every language a model has seen.",
      paragraphs: [
        "Language support is a stack: speech recognition that can hear that language, a reply model that can write it, and a voice that can speak it. A missing piece forces a fallback, such as answering in English or handing the call to a person.",
        "INDUS content and translator bots already draft in the agency languages, including English, Spanish, French, Urdu, Punjabi, Sindhi, and Haitian Creole. A calling agent uses the same discipline: name the languages, then test a real call in each one.",
      ],
    },
    {
      id: "what-is-live-agent-talk-reply",
      question: "What is live agent talk reply?",
      answer:
        "Live agent talk reply is the turn on a connected call: the agent hears the other person, writes or selects a reply, and speaks it back while the line is still open. The agent does not talk over ringing. A person can take the call. The transcript and the outcome stay on the call record.",
      paragraphs: [
        "Routelix is the public calling console for this loop. It waits until the call is connected, captures speech in frames, can stop playback when the caller talks, and treats a short live hello as a person. Voicemail needs a beep, a mailbox phrase, or other hard evidence.",
        "The audio devices, Kokoro or Piper voice files, and SIP or Google Voice path are infrastructure. Those details stay on the voice AI TTS page so this page can stay on the conversation.",
      ],
    },
    {
      id: "what-are-calling-intelligent-agents",
      question: "What are calling intelligent agents?",
      answer:
        "Calling intelligent agents place or answer a business call, follow a script the company approved, listen to the reply, and write the outcome. They are for calls the business has a lawful reason to make or receive. INDUS Web Agency does not build bulk unsolicited calling or grey traffic routes.",
      paragraphs: [
        "An intelligent calling agent is useful for order confirmation, appointment reminders, inbound questions on a published number, and outbound calls to people the business already has a reason to reach. The operator still owns consent, caller ID, and recording disclosure where the law requires it.",
        "AI Agent Solo and Enterprise AI Multi-Slot are the licensed Google Voice products. A custom calling agent is quoted when the language, the phone system, or the CRM is outside those products.",
      ],
    },
    {
      id: "online-and-offline-voice-agents",
      question: "What is the difference between online and offline voice agents?",
      answer:
        "An online voice agent uses a network speech or reply service for at least one step, which can help with a language the local files do not cover. An offline voice agent keeps recognition, the reply model, and synthetic speech on the machine that owns the call. The deployment note should say which switches are on.",
      paragraphs: [
        "Routelix can keep speech, answers, and transcripts on the PC when the local engines are selected. Edge TTS and Groq send that step off the machine. Offline is a privacy and cost choice, not a promise that every language has a local voice file.",
        "Offline chatting apps and local model training are on the offline AI page. This page only asks whether the live call itself must stay on the machine.",
      ],
    },
    {
      id: "how-this-page-differs-from-voice-ai-tts",
      question: "How is this page different from Voice AI and custom TTS?",
      answer:
        "This page is the multilingual conversational solution: language choice, live talk reply, and calling intelligent agents. The voice AI and custom TTS page is the infrastructure page for Kokoro, Piper, brand voice files, SIP, Google Voice, VAD, and the audio route. The two pages link to each other and keep those jobs separate.",
      paragraphs: [
        "If the question is which engine speaks, where the audio cable sits, or how voicemail detection is gated, open the TTS page. If the question is which language the caller hears, how the agent takes turns, or how a calling agent fits a support or sales desk, stay on this page.",
        "Both pages refuse fake latency guarantees. The first check is a call to a number the business owns, in the language the deployment claims to support.",
      ],
    },
  ],
  matrix: {
    id: "voice-matrix",
    heading: "Conversational voice matrix",
    caption: "What this page owns, and what stays on the TTS infrastructure page.",
    columns: ["Need", "This page", "Voice AI TTS page"],
    rows: [
      ["Speak in the caller’s language", "Language list, fallback, and live test", "Which voice file can speak that language"],
      ["Live agent talk reply", "Turn-taking, handoff, and call outcome", "VAD, barge-in, and playback stop"],
      ["Calling intelligent agents", "Lawful call flow and CRM outcome", "Dialer, Google Voice, SIP, and audio route"],
      ["Online voice agent", "When a network step is acceptable", "Edge TTS or Groq as named network engines"],
      ["Offline voice agent", "When the call must stay on the machine", "Kokoro, Piper, and local whisper"],
      ["Speech recognition", "Hearing the caller in the chosen language", "Local or Groq speech-to-text wiring"],
      ["Synthetic speech training", "Choosing the spoken voice for that language", "Kokoro voice ids and Piper ONNX files"],
    ],
  },
  useCases: [
    {
      title: "Inbound support in the caller’s language",
      body: "A published business number answers, the agent replies in the language the desk supports, and a person takes the call when the agent stops.",
    },
    {
      title: "Order confirmation talk reply",
      body: "The agent calls a customer who already placed an order, confirms the details, and writes confirmed, rescheduled, or cancelled.",
    },
    {
      title: "Bilingual dispatch desk",
      body: "The agent handles the first turn in Urdu or English, stores the transcript, and leaves the exception with a dispatcher.",
    },
    {
      title: "Offline voice on a local PC",
      body: "Recognition, reply, and speech stay on the calling machine. The TTS page names the local engines and the audio route.",
    },
  ],
  compliance: {
    title: "Lawful calling, language claims, and recording",
    body: "Calling intelligent agents place or answer real phone calls. They are for calls the business has a lawful reason to make or receive. The operator handles consent, do-not-call lists, accurate caller ID, and a recording disclosure where the law requires one. INDUS Web Agency does not build grey traffic routes, call termination, or bulk unsolicited calling. A language is listed only when the recognition, reply, and voice path for that language are actually in the build.",
  },
  projectsIntro:
    "Proof is the public repository. Routelix is the self-hosted calling console. The Google Voice dispatch agent is the outbound console. Agent Line is the multi-agent inbound portal.",
  projects: [
    {
      id: "routelix",
      heading: "Routelix",
      paragraphs: [
        "Routelix dials from a Windows PC, waits until the call is connected, listens, replies, and files the lead. Local Kokoro or Piper, faster-whisper, and a local GGUF model can keep the speech loop on that machine.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/Routelix",
      repoName: "mafzalkalwardev/Routelix",
    },
    {
      id: "google-voice-dispatch-agent",
      heading: "Google Voice dispatch agent",
      paragraphs: [
        "The dispatch agent is the outbound Google Voice console: call-state detection, frame voice activity detection, and a spoken reply after the call connects. Edge TTS needs the network. The offline Kokoro and Piper path is Routelix.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/google-voice-dispatch-agent",
      repoName: "mafzalkalwardev/google-voice-dispatch-agent",
    },
    {
      id: "agent-line",
      heading: "Agent Line",
      paragraphs: [
        "Agent Line is a multi-agent calling portal with a browser phone, Asterisk, and a GSM gateway on the office network. It is the inbound desk a voice agent can sit beside when a person still answers.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/agent-line",
      repoName: "mafzalkalwardev/agent-line",
    },
  ],
  related: [
    {
      href: "/voice-ai-tts",
      title: "Voice AI and custom TTS",
      body: "Kokoro, Piper, SIP, Google Voice, VAD, and the audio route. This calling page stays on language, talk reply, and the conversation.",
    },
    {
      href: "/calling-sms-gateways",
      title: "Calling and SMS gateways",
      body: "Consent-managed calling gateways, SMS gateways, bulk messaging, and delivery tracking. This page stays on the conversation.",
    },
    {
      href: "/ai-agents",
      title: "Custom AI agents",
      body: "The pillar hub for DWS agents, automation agents, gateways, and online or offline chatbots.",
    },
    {
      href: "/offline-ai-model-training",
      title: "Offline AI model training",
      body: "Speech recognition, synthetic speech training, and local inference trade-offs.",
    },
    {
      href: "/pakistan-telecom-solutions",
      title: "Pakistan telecom and business calling",
      body: "Inbound queues, PTCL, GSM, and business numbers on the company’s own lines.",
    },
    {
      href: "/services",
      title: "Agency services",
      body: "AI calling, chatbots, and the rest of the studio catalog.",
    },
    {
      href: "/pricing",
      title: "Pricing",
      body: "Licensed AI dialer plans. Custom multilingual calling agents are quoted from a project inquiry.",
    },
    {
      href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
      title: "Voxyrn parallel AI voice lines benchmark",
      body: "Series 2 ran local Qwen 2.5 1.5B with Zipformer and Piper. Model contention, not host CPU%, limited verified turns under 2 seconds.",
    },
    {
      href: "/realtime-voice-ai-infrastructure",
      title: "Real-time voice AI infrastructure",
      body: "SIP, WebRTC, streaming speech, barge-in, and concurrent-line scaling. This page stays on language choice and live talk reply.",
    },
  ],
  faqs: [
    {
      q: "Which languages can a calling agent speak?",
      a: "The languages named in the project, after recognition, reply, and voice are tested on a real call. The studio does not list a language the build cannot hear and speak. A fallback language or a person takes the call when a requested language is not ready.",
    },
    {
      q: "Does live agent talk reply work on inbound calls?",
      a: "The shipped Routelix agent listens and answers on a connected call, including after someone picks up an outbound dial. Inbound to a published number is a queue and a phone system. The same talk-reply loop can sit on that answer path when the phone system is in the project.",
    },
    {
      q: "Where do I read about Kokoro, Piper, and SIP?",
      a: "On the Voice AI and custom TTS page. That page owns the engines, the audio route, and the phone-system path. This page owns multilingual conversation, live talk reply, and calling intelligent agents.",
    },
    {
      q: "Can a voice agent run offline?",
      a: "Yes, when speech recognition, the reply model, and synthetic speech are the local engines on the machine that owns the call. A network voice or a network model sends that step off the machine. The deployment note should say which switches are on.",
    },
    {
      q: "How do I hire the studio for a multilingual calling agent?",
      a: "Email info@mail.induswebagency.com or start a project. Name the languages, whether speech must stay local, which phone line the calls use, and which CRM should receive the outcome. Muhammad Afzal leads that production build.",
    },
  ],
  breadcrumbName: "Multilingual voice calling agents",
};

export const AI_AGENT_CLUSTER_PAGES = [
  AI_AGENTS_PAGE,
  DEVICE_BRIDGES_PAGE,
  OFFLINE_AI_PAGE,
  MULTILINGUAL_VOICE_PAGE,
] as const;
