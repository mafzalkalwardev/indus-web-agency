import type { FaqItem } from "@/lib/schema";

/** Inquiry address for the service landing pages. Do not substitute the studio Gmail. */
export const SERVICE_INQUIRY_EMAIL = "info@mail.induswebagency.com";

/** Display form of the studio WhatsApp number. The wa.me link lives in site config. */
export const SERVICE_INQUIRY_WHATSAPP = "+92 307 9670503";

export interface LandingSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface LandingProject {
  id: string;
  heading: string;
  paragraphs: string[];
  repoUrl: string;
  repoName: string;
}

export interface ServiceLanding {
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
  sections: LandingSection[];
  projectsIntro: string;
  projects: LandingProject[];
  compliance?: { title: string; body: string };
  cross: { href: string; title: string; body: string };
  /** Extra in-site links after the primary related card. */
  also?: { href: string; title: string; body: string }[];
  faqs: FaqItem[];
  /** 40–60 word answers under question H2s. */
  directAnswers?: FaqItem[];
}

export const PAKISTAN_TELECOM_PAGE: ServiceLanding = {
  path: "/pakistan-telecom-solutions",
  title: "Pakistan Telecom and Business Calling",
  description:
    "Auto dialer, call center software, PTCL dialer, and GSM gateway setups for businesses calling in Pakistan. Built by INDUS Web Agency in Islamabad. Remote setup is available.",
  imageAlt:
    "Open Graph card for INDUS Web Agency Pakistan telecom solutions, covering auto dialers, PTCL dialers, GSM gateways, and business phone systems.",
  logoAlt:
    "INDUS Web Agency logo on the Pakistan telecom and business calling page.",
  eyebrow: "Pakistan · Business calling",
  h1: "Pakistan telecom and business calling solutions",
  hero:
    "Calling portals, landline and SIM dialers, and a business phone system for teams that sell or support customers in Pakistan.",
  summary:
    "INDUS Web Agency, founded by Muhammad Afzal in Islamabad, builds business calling systems for Pakistani companies and for foreign teams that run sales or support into Pakistan. The work covers auto dialers for businesses in Pakistan, call center software, a PTCL dialer, a GSM gateway for the company’s own Jazz, Zong, Ufone, and Telenor SIMs, a business phone number, and SMS from those same lines. Every setup is for registered business numbers and ordinary inbound and outbound business calls, under Pakistan Telecommunication Authority (PTA) rules.",
  cardTitle: "Pakistan telecom solutions",
  cardBlurb:
    "Auto dialers, PTCL and GSM calling, business phone systems, and SMS for companies operating in Pakistan.",
  keywords: [
    "auto dialer Pakistan",
    "call center software Pakistan",
    "PTCL dialer",
    "GSM gateway Pakistan",
    "Jazz business SIM dialer",
    "Zong business SIM dialer",
    "Ufone business SIM dialer",
    "Telenor business SIM dialer",
    "business phone number Pakistan",
    "COD verification calls",
    "multi agent dialer",
    "VoIP Pakistan business",
    "Pakistan telecom solutions",
    "SMS gateway Pakistan",
    "call center Islamabad",
  ],
  serviceType: "Pakistan business telecommunications",
  sections: [
    {
      id: "multi-agent-dialers",
      heading: "Multi-agent dialers and calling portals for Pakistan",
      paragraphs: [
        "A multi-agent dialer is a shared screen where several people work the same queue. One agent finishes a call, and the next number the business already has a reason to dial is waiting. The portal shows who is on the line, which agent took it, and how the conversation ended.",
        "Teams that want call center software in Pakistan usually need this portal plus a phone system: a queue, a login for each person, and a record of the call. Clinics, real-estate desks, logistics offices, sales teams, and e-commerce brands use it so the work is not stuck on one personal mobile.",
      ],
    },
    {
      id: "cod-verification",
      heading: "E-commerce order confirmation and COD verification calls",
      paragraphs: [
        "Cash-on-delivery orders fail when the address is wrong or the customer has changed their mind. A COD verification call is a short call after checkout to confirm the address and that the customer still wants the parcel before it leaves the warehouse.",
        "The dialer holds the order list, the agent sees the order while they talk, and the result goes back on that order: confirmed, rescheduled, or cancelled. That is order confirmation for a store’s own customers, not a call to people who never bought anything.",
      ],
    },
    {
      id: "mobile-sim-dialers",
      heading: "Dialers for Jazz, Zong, Ufone, and Telenor business SIMs",
      paragraphs: [
        "Many Pakistani businesses already pay for Jazz, Zong, Ufone, or Telenor SIMs in the company name. A SIM dialer places and receives calls on those SIMs, so the customer sees a local mobile number the business owns.",
        "The agent does not swap plastic cards between handsets. The dialer and the gateway use the SIMs that are registered to the business, and the call log stores which line carried each conversation.",
      ],
    },
    {
      id: "ptcl-dialer",
      heading: "PTCL dialer for landline calling",
      paragraphs: [
        "A PTCL dialer places calls through a PTCL landline instead of a mobile SIM. Shops, clinics, and offices that already have a landline can keep that number and let an agent move through a list from the computer.",
        "PTCL Dialer, linked below, is a Windows program that uses the landline on the computer’s modem phone jack to call Pakistani numbers. The line stays the business landline. The software does not replace it with another carrier’s traffic.",
      ],
    },
    {
      id: "gsm-gateway",
      heading: "GSM gateway setups for the business’s own calling",
      paragraphs: [
        "A GSM gateway is a box with several SIM slots on the office network. Each slot holds a SIM the business has registered. Outbound calls leave through those SIMs, and inbound calls to those numbers ring the team.",
        "A GSM gateway in Pakistan is for that company’s own outbound and inbound business calls. It is not a route for someone else’s traffic. INDUS Web Agency sizes the slot count to the team that will actually answer and dial.",
      ],
    },
    {
      id: "business-phone-system",
      heading: "Business phone numbers and a phone system in Pakistan",
      paragraphs: [
        "A business phone number in Pakistan is a number the company publishes, with more than one person able to answer it. The phone system adds extensions, a queue, and hours, so a clinic or a logistics desk is not handing out personal mobiles.",
        "For a business that wants VoIP in Pakistan, the phones can be desk sets or browser softphones on the same system. The number customers dial stays the business number. A company outside Pakistan can run the same desk for Pakistani customers, with the phone system on the office network and the SIMs or the PTCL line in the business’s name.",
      ],
    },
    {
      id: "ivr-crm",
      heading: "IVR, call logging, call recording, and CRM integration",
      paragraphs: [
        "An IVR is the menu callers hear first: sales, support, or a specific branch. Call logging writes who called, which agent answered, when, and the outcome. Call recording keeps the audio with that row when the business tells the caller the call is recorded.",
        "CRM integration puts the customer on the agent’s screen when the call connects, and writes the note back to the customer record. The agent is not searching a spreadsheet while the customer waits.",
      ],
    },
    {
      id: "sms-gateways",
      heading: "SMS gateways on the company’s own SIM",
      paragraphs: [
        "An SMS gateway here is a queue on a computer and a phone that sends each text through a SIM the business holds. Order updates, delivery windows, and appointment reminders go out from that number, to people who already have a relationship with the company.",
        "SIM Desk, linked below, is that pattern: a local desk queues the messages, and the paired Android phone sends each one through its own SIM. It is not a service for bulk unsolicited texting.",
      ],
    },
    {
      id: "chrome-extension-dialers",
      heading: "Chrome extension auto dialers",
      paragraphs: [
        "A Chrome extension auto dialer sits in the browser the agent already has open. It takes the next number from a list the business owns, such as today’s orders or booked appointments, and places the call through the phone system set up for that company.",
        "The extension is a convenience for the agent. The calls are still the business’s own calls, on the business’s own lines, to people the business already has a reason to reach.",
      ],
    },
    {
      id: "browser-softphones",
      heading: "Browser softphones with WebRTC, SIP, and Asterisk",
      paragraphs: [
        "A browser softphone is a phone inside the web page. The agent wears a headset, clicks answer or call, and talks. WebRTC carries the audio in the browser. SIP is the language the phone system uses to set the call up. Asterisk is the phone system that connects the browser to the SIM gateway or the landline.",
        "Agents do not each need a desk phone. They sign in, and the queue rings the browser. The PBX stays on the office machine, which is how Agent Line is built.",
      ],
    },
  ],
  projectsIntro:
    "The builds below are source you can read. Agent Line is the calling-portal case study. None of these blocks add a live site, an address, or a phone number.",
  projects: [
    {
      id: "agent-line",
      heading: "Case study: Agent Line",
      paragraphs: [
        "Agent Line is a multi-agent calling portal built for a Pakistani e-commerce brand. Agents answer in a browser phone. Asterisk runs the phone system. A 10-SIM GSM gateway on the office network carries the voice, and each call record shows the SIM that was used.",
        "The portal is for that brand’s own customers and its own SIM lines. The only link published here is the GitHub repository.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/agent-line",
      repoName: "mafzalkalwardev/agent-line",
    },
    {
      id: "ptcl-dialer-project",
      heading: "PTCL Dialer",
      paragraphs: [
        "PTCL Dialer is a Windows dialer that calls Pakistani numbers through the PTCL landline on the modem phone jack. It is the reference build for the landline section above.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/ptcl-dialer",
      repoName: "mafzalkalwardev/ptcl-dialer",
    },
    {
      id: "sim-desk",
      heading: "SIM Desk SMS gateway",
      paragraphs: [
        "SIM Desk keeps a local queue of text messages. The paired Android phone sends each message through its own SIM, so the text comes from a number the operator holds.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/sim-desk",
      repoName: "mafzalkalwardev/sim-desk",
    },
    {
      id: "rabtelo",
      heading: "Rabtelo",
      paragraphs: [
        "Rabtelo is a calling desk and customer workspace for Pakistani e-commerce teams. Staff work from assigned GSM lines, with customer and order records, call history, and follow-up notes in one Next.js portal. Asterisk handles call setup. The name is a working title from rabta, the word for connection, and telephone.",
        "The repository is public at https://github.com/mafzalkalwardev/rabtelo. There is no public Rabtelo demo URL. The description is taken from that repository.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/rabtelo",
      repoName: "mafzalkalwardev/rabtelo",
    },
  ],
  compliance: {
    title: "PTA rules and what these systems are for",
    body: "Setups follow Pakistan Telecommunication Authority (PTA) rules. GSM gateways and SIMs are for the client’s own registered business numbers and for outbound and inbound business calls. INDUS Web Agency does not build grey traffic routes, call termination, or systems for bulk unsolicited calling.",
  },
  cross: {
    href: "/python-rust-automation",
    title: "Custom Rust and Python automation",
    body: "Need the data pipeline, the CRM steps, or the email checks around the calling desk? That work is on the automation page.",
  },
  faqs: [
    {
      q: "What is an auto dialer in Pakistan?",
      a: "An auto dialer in Pakistan places the next business call for an agent from a list the company already has, such as orders, patients, or existing leads, instead of dialing each number by hand. INDUS Web Agency builds that screen together with the phone system the calls actually use.",
    },
    {
      q: "Can you build call center software for a team in Pakistan?",
      a: "Yes. Call center software from INDUS Web Agency is a shared queue, a login for each agent, call logging, and a screen that shows the customer while the agent talks. It fits sales teams, clinics, real estate, logistics, and e-commerce support desks.",
    },
    {
      q: "What is a PTCL dialer?",
      a: "A PTCL dialer places calls through a PTCL landline. PTCL Dialer is a Windows program that uses the landline plugged into the computer’s modem phone jack, and the public source is on GitHub.",
    },
    {
      q: "Do you set up GSM gateways for Jazz, Zong, Ufone, and Telenor?",
      a: "Yes. A GSM gateway with several SIM slots lets a business place and receive calls on its own Jazz, Zong, Ufone, or Telenor SIMs. The SIMs stay registered to that business.",
    },
    {
      q: "Can a foreign company run sales or support calls into Pakistan?",
      a: "Yes. A company outside Pakistan can run a local desk for Pakistani customers on SIMs or a PTCL line registered to the business, with the phone system on the office network. The calls are that company’s own business calls.",
    },
    {
      q: "How do COD verification calls work?",
      a: "A COD verification call is a short call after a cash-on-delivery order to confirm the address and that the customer still wants the parcel before it ships. The agent sees the order, and the result is stored on that order.",
    },
    {
      q: "What is a business phone number and phone system in Pakistan?",
      a: "A business phone system gives the company its own number, extensions, and a queue so several people can answer, instead of publishing a personal mobile. Desk phones or browser phones can sit on the same system.",
    },
    {
      q: "Do you add IVR, call recording, and CRM integration?",
      a: "Yes. An IVR menu routes the caller, call logging stores who spoke and the outcome, and call recording keeps the audio when the caller has been told the call is recorded. CRM integration shows the customer on the agent’s screen and writes the note back.",
    },
    {
      q: "What is Agent Line?",
      a: "Agent Line is a multi-agent calling portal built for a Pakistani e-commerce brand. Agents use a browser phone, Asterisk runs the phone system, and a 10-SIM GSM gateway on the office network carries the calls. The only link on this page is the GitHub repository.",
    },
    {
      q: "What is Rabtelo?",
      a: "Rabtelo is a calling desk and customer workspace for Pakistani e-commerce teams, with GSM lines, order records, call history, and follow-up notes in a Next.js portal connected to Asterisk. The GitHub repository is public at https://github.com/mafzalkalwardev/rabtelo, and there is no public demo link.",
    },
    {
      q: "Do these setups follow PTA rules?",
      a: "Yes. Setups follow Pakistan Telecommunication Authority (PTA) rules. GSM gateways and SIMs are for the client’s own registered business numbers and ordinary business calls. INDUS Web Agency does not build grey traffic routes, call termination, or bulk unsolicited calling.",
    },
  ],
};

export const PYTHON_RUST_PAGE: ServiceLanding = {
  path: "/python-rust-automation",
  title: "Custom Python and Rust Automation",
  description:
    "Custom Python automation, Rust development, web scraping, and workflow automation from INDUS Web Agency in Islamabad. Hire a remote or local team. Muhammad Afzal leads the work.",
  imageAlt:
    "Open Graph card for INDUS Web Agency custom Python and Rust automation, including web scraping, workflow automation, and AI agent workflows.",
  logoAlt:
    "INDUS Web Agency logo on the custom Rust and Python automation page.",
  eyebrow: "Islamabad · Rust and Python",
  h1: "Custom Rust and Python automation systems",
  hero:
    "Scrapers, data pipelines, CRM workflows, email verification, and AI agent workflows built for the way a team already works.",
  summary:
    "Muhammad Afzal, also known as Tony, is a Rust and Python automation engineer and the founder of INDUS Web Agency in Islamabad. The studio builds custom Python automation, Rust services, web scraping and data pipelines, workflow and CRM automation, email verification, API integrations, bots, back-office tools, and AI agent workflows for teams in Pakistan and abroad. The projects below are public GitHub repositories, or, in one case, a private repository described from its own source. This page does not link live product sites.",
  cardTitle: "Rust and Python automation",
  cardBlurb:
    "Custom Python automation, Rust systems, web scraping, and workflow automation from the Islamabad studio.",
  keywords: [
    "custom Python automation",
    "Rust developer",
    "web scraping services",
    "workflow automation agency Pakistan",
    "email verification",
    "AI agent workflows",
    "CRM automation",
    "Python automation Islamabad",
    "Muhammad Afzal",
    "INDUS Web Agency",
  ],
  serviceType: "Custom software automation",
  sections: [
    {
      id: "scraping-pipelines",
      heading: "Web scraping services and data pipelines",
      paragraphs: [
        "Web scraping services collect information that is already on pages the client is allowed to read, then clean it into rows a team can export or load somewhere else. A data pipeline is the path from that collection to a file, a database, or the next system.",
        "INDUS Web Agency writes the scraper and the cleanup for one workflow, such as public carrier records, instead of handing over a generic crawler. The FMCSA SAFER scraper linked below is one example of that shape.",
      ],
    },
    {
      id: "workflow-crm",
      heading: "Workflow and CRM automation",
      paragraphs: [
        "Workflow automation moves a lead, an order, or a ticket to the next step without retyping it. As a workflow automation agency in Pakistan, INDUS Web Agency connects the CRM a team already uses to the inbox, the sheet, or the internal tool where the work actually starts.",
        "The result is a path you can explain: this event creates that record, this person approves that step, this field is written back. The system follows the team’s process.",
      ],
    },
    {
      id: "mailforge",
      heading: "Email verification with MailForge",
      paragraphs: [
        "MailForge is the studio’s email verification system: a self-hosted desk for checking a list and running multi-sender workflows. The public repository is written in Go. It is the reference build for this part of the work, and the link on this page goes to that repository only.",
        "Custom Python automation around email usually means preparing the list, checking it, and handing the result to the tool that sends. MailForge is the checking and sending desk those jobs can sit next to.",
      ],
    },
    {
      id: "api-integrations",
      heading: "API integrations",
      paragraphs: [
        "An API integration passes a record between two systems that already exist: a store and a CRM, a form and a database, a ticket and a chat channel. The script or service speaks each system’s API and stops when a field does not match, instead of guessing.",
        "Muhammad Afzal builds these in Python when the job is a workflow, and in Rust when the job is a small, long-running service.",
      ],
    },
    {
      id: "bots",
      heading: "Bots for a repeated task",
      paragraphs: [
        "A bot here is a program that carries one repeated task a person would otherwise do by hand: check a status, file a row, or post a handoff into the channel the team already watches. It runs on a schedule or when an event arrives.",
        "The bot uses accounts and data the business owns. It is part of back-office automation, not a way to impersonate someone else.",
      ],
    },
    {
      id: "back-office",
      heading: "Back-office automation",
      paragraphs: [
        "Back-office automation is the work behind the sale: reconciling a sheet, provisioning accounts, turning a PDF into rows, or opening the desktop tool a dispatcher already uses. Laneora’s Rust rebuild, linked below, is a desktop session server and a Windows launcher of that kind.",
        "The aim is fewer copied fields and a record of what ran. People still handle the exceptions.",
      ],
    },
    {
      id: "ai-agent-workflows",
      heading: "AI agent workflows",
      paragraphs: [
        "An AI agent workflow is a series of steps where a model reads a task, uses tools the business allows, and stops for a person when the step needs a decision. Rustforge and the Python agent projects below are the reference builds: a self-hosted Rust engine, a Python harness, and a multi-agent example with a checkpoint a person can resume.",
        "INDUS Web Agency wires the agent to the client’s own documents and systems, and keeps a person on the steps that should not run unattended.",
      ],
    },
  ],
  projectsIntro:
    "Proof is the repository, not a live site. Cyberunity is included as source only. MailForge’s product website is not linked from this page.",
  projects: [
    {
      id: "mailforge-repo",
      heading: "MailForge",
      paragraphs: [
        "Self-hosted email operations: list verification and multi-sender workflows. The public source is Go. This page links the GitHub repository and not the product site.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/mailforge",
      repoName: "mafzalkalwardev/mailforge",
    },
    {
      id: "rustforge-ai",
      heading: "Rustforge",
      paragraphs: [
        "A self-hosted Rust AI engine, a coding CLI, and an MCP agent server. This is the Rust developer reference for agent-shaped tools.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/rustforge-ai",
      repoName: "mafzalkalwardev/rustforge-ai",
    },
    {
      id: "omni-harness",
      heading: "Omni Harness",
      paragraphs: [
        "A Python agent harness that can call a coding sub-agent and a browser, and that stores the run locally. It shows the shape of a custom Python automation agent with a record of what it did.",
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
    {
      id: "safer-scraper",
      heading: "FMCSA SAFER scraper",
      paragraphs: [
        "A Python scraper for carrier data on the public FMCSA SAFER site. It is the web scraping example: one allowed public source, cleaned into data the next step can use.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/fmcsa-safer-scraper",
      repoName: "mafzalkalwardev/fmcsa-safer-scraper",
    },
    {
      id: "laneora-rust",
      heading: "Laneora in Rust",
      paragraphs: [
        "A lighter Rust rebuild of the Laneora dispatch desktop: an Axum session server and a Windows WebView2 launcher. It is back-office software, linked here as source.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/laneora-rust",
      repoName: "mafzalkalwardev/laneora-rust",
    },
    {
      id: "cyberunity",
      heading: "Cyberunity",
      paragraphs: [
        "Cyberunity is a field desk for cyber-range exercise planning. It joins two range networks, ranks the dangerous paths, and shows what a patch changes. The GitHub repository is the only Cyberunity link on this page. The live site is not linked.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/cyberunity",
      repoName: "mafzalkalwardev/cyberunity",
    },
  ],
  cross: {
    href: "/pakistan-telecom-solutions",
    title: "Pakistan telecom and business calling",
    body: "Calling portals, PTCL and GSM lines, and SMS for teams operating in Pakistan are on the telecom page.",
  },
  also: [
    {
      href: "/web-scraping-data-mining",
      title: "Web scraping and data mining",
      body: "Automated scrapers, human-verified manual collection, public-page monitoring, and ETL pipelines. This page stays the Python and Rust hub.",
    },
    {
      href: "/python-automation-scripts",
      title: "Python automation scripts",
      body: "CSV and Excel processing, ETL, scheduled scripts, and offline Windows Python plus Ollama suites.",
    },
    {
      href: "/encryption-cybersecurity",
      title: "Encryption and cybersecurity",
      body: "Defensive encryption, key management, Windows hardening, and reviews of software the client owns.",
    },
  ],
  faqs: [
    {
      q: "What does custom Python automation include?",
      a: "Custom Python automation is software written for one company’s workflow: pulling data, checking records, updating a CRM, or running a job on a schedule. INDUS Web Agency builds that program around the steps the team already follows.",
    },
    {
      q: "Do you take Rust development work?",
      a: "Yes. Muhammad Afzal is a Rust developer as well as a Python automation engineer, and he uses Rust when a job needs a small, fast service, such as the Rustforge agent engine or the Laneora desktop rebuild.",
    },
    {
      q: "What web scraping services do you offer?",
      a: "Web scraping services collect data that is already visible on pages the client is allowed to read, then clean it into a pipeline the team can export or load into another system. The FMCSA SAFER scraper is a public example.",
    },
    {
      q: "Can you automate a CRM or an internal workflow?",
      a: "Yes. Workflow automation connects the tools a team already uses so a new lead, order, or ticket moves to the next step without retyping. A person can stay on any step that needs a decision.",
    },
    {
      q: "What is MailForge?",
      a: "MailForge is a self-hosted email system for list verification and multi-sender workflows. The public source is the mailforge repository on GitHub, and this page does not link a live MailForge site.",
    },
    {
      q: "Do you build API integrations and bots?",
      a: "Yes. API integrations pass data between systems the company already runs, and bots carry a repeated task such as a status check or a handoff a person would otherwise do by hand.",
    },
    {
      q: "What is an AI agent workflow?",
      a: "An AI agent workflow is a series of steps where a model reads a task, uses tools the business allows, and stops for a person when the step needs a decision. Rustforge, Omni Harness, and the LangGraph demo are the reference repositories.",
    },
    {
      q: "Where is INDUS Web Agency based, and who leads this work?",
      a: "INDUS Web Agency is based in Islamabad, Pakistan, and works with clients in Lahore, Karachi, the rest of Pakistan, and internationally. Muhammad Afzal (Tony), a Rust and Python automation engineer, is the founder and leads this work.",
    },
    {
      q: "Why is Cyberunity linked without a website?",
      a: "Cyberunity is included as a GitHub repository only. It is a field desk that joins two cyber-range networks, ranks the dangerous paths, and shows what a patch changes. This page does not link a live Cyberunity site.",
    },
    {
      q: "How do I hire INDUS Web Agency for an automation project?",
      a: "Email info@mail.induswebagency.com or use the contact form and the project inquiry. Say which workflow should change and which systems it has to touch. The proof on this page is the GitHub repositories.",
    },
  ],
};

export const VOICE_AI_TTS_PAGE: ServiceLanding = {
  path: "/voice-ai-tts",
  title: "Voice AI and Custom TTS",
  description:
    "Self-hosted Kokoro and Piper text-to-speech, brand voice files, and AI agents for Google Voice, SIP, and CRM. Hire a voice AI developer in Islamabad or remotely.",
  imageAlt:
    "Open Graph card for INDUS Web Agency voice AI and custom text-to-speech, covering self-hosted Kokoro and Piper voices and Google Voice agents.",
  logoAlt: "INDUS Web Agency logo on the voice AI and custom text-to-speech page.",
  eyebrow: "Islamabad · Voice and TTS",
  h1: "Voice AI and custom text-to-speech",
  hero:
    "Local Kokoro and Piper voices, an AI agent on the connected call, and the audio path into Google Voice, SIP, or a CRM.",
  summary:
    "INDUS Web Agency, founded by Muhammad Afzal in Islamabad, builds voice agents and text-to-speech for teams that already place or answer business calls. The public reference builds are Routelix and the Google Voice dispatch agent. Routelix speaks with Kokoro or Piper on the machine that owns the call, so a local campaign does not add a per-minute TTS API bill. The dispatch agent is the outbound Google Voice console, with call-state detection, frame-based voice activity detection, and Edge TTS when a networked neural voice is acceptable. This page links those GitHub repositories. It does not add a client count, a latency guarantee, or a case study.",
  cardTitle: "Voice AI and custom TTS",
  cardBlurb:
    "Self-hosted Kokoro and Piper speech, brand voice files, and AI agents on Google Voice, SIP, and a CRM.",
  keywords: [
    "self-hosted text to speech",
    "custom TTS",
    "Kokoro TTS",
    "Piper TTS",
    "AI voice agent",
    "Google Voice AI dialer",
    "voicemail detection",
    "barge-in voice agent",
    "on-prem voice AI",
    "voice agent CRM",
    "INDUS Web Agency",
  ],
  serviceType: "Voice AI and custom text-to-speech",
  sections: [
    {
      id: "self-hosted-tts",
      heading: "Self-hosted text-to-speech on your machine",
      paragraphs: [
        "Self-hosted text-to-speech loads a voice model from disk and plays audio on the computer that owns the call. Routelix does this with Kokoro, selected by a voice id (the console default is af_heart), and with Piper, which loads one ONNX file such as en_US-lessac-medium.onnx. Neither engine adds a per-minute third-party TTS bill. The shipped console is a Windows app. The same ONNX files can sit on a Windows PC, a Linux host, or a GPU you already run.",
        "Edge TTS and Groq are optional network steps in the same family of code. Edge TTS calls Microsoft neural voices, including en-US-GuyNeural, and needs the internet. Groq is a separate API account for speech-to-text or the reply model. Windows SAPI through pyttsx3 is the local fallback when that fallback is turned on. Short repeated lines, including the opening line and fillers such as “Got it”, are synthesized before the dial and served from a cache.",
      ],
    },
    {
      id: "brand-voice",
      heading: "Brand and founder voice variants",
      paragraphs: [
        "A brand voice here is a model file you keep, not a seat on a TTS vendor. Kokoro takes a voice id, a speed, and sentence and clause pauses. Piper takes one ONNX voice plus length and noise settings that change pace and variation. When the Google Voice dispatch agent uses Edge TTS, the voice named for Tony’s natural male read is en-US-GuyNeural, with ChristopherNeural as the backup male voice.",
        "A calmer read is a slower pace and longer pauses. A more direct read is a faster pace and a shorter voice. That is a variant of a published voice model. This page does not describe a neural clone made from a recording of a founder or a customer.",
      ],
    },
    {
      id: "voice-agents",
      heading: "Outbound and inbound voice agents",
      paragraphs: [
        "The outbound agent dials through Google Voice in Chrome and does not speak until the call is connected. AI Agent Solo is the one-line licensed product. Enterprise AI Multi-Slot dials up to five Google Voice slots and lets the agent speak on the call that was picked. Each simultaneous conversation needs its own playback and capture devices, because one TTS stream would otherwise go into every live call.",
        "On a connected call the agent listens and answers. Routelix does not ship a separate inbound queue. Inbound to a number the business publishes is the phone system: a queue, an IVR, and a browser phone. That work is on the Pakistan telecom page, including Asterisk, SIP, a PTCL landline, and a GSM gateway on SIMs registered to the business. The same capture and TTS loop can sit on that answer path when the phone system is part of the build.",
      ],
    },
    {
      id: "dialer-crm",
      heading: "Dialers, Google Voice, SIP, and CRM",
      paragraphs: [
        "The licensed AI dialers and Routelix use the operator’s own Google Voice account as the line. INDUS Web Agency does not resell phone minutes. A SIP or carrier path uses the phone system the business already has. Agent Line, linked from the Pakistan telecom page, is the public multi-agent portal: a browser phone, Asterisk, and a GSM gateway on the office network.",
        "Each finished call can store the outcome, the transcript, and the recording on that machine. Routelix files the row into its carrier CRM. Copying the same row into a CRM the client already runs is a separate integration, scoped to the fields that CRM accepts. The custom dialer and CRM process page is where the license-versus-build choice is written down.",
      ],
    },
    {
      id: "realtime-pipeline",
      heading: "Streaming audio, VAD, barge-in, and voicemail detection",
      paragraphs: [
        "Caller audio is captured in frames. Replies are split into sentences, synthesized, and played to a virtual audio cable so Google Voice hears the agent as its microphone. On the Windows console that cable is VB-CABLE: agent playback to CABLE Input, Chrome’s microphone on CABLE Output. That is the streaming path in the current build. It is not a separate WebRTC media server.",
        "Voice activity detection in this build is two frame counts in the dialer config, vad_speech_frames and vad_silence_frames. Playback can be stopped immediately, which is how a new utterance from the caller cuts the agent line instead of waiting for the sentence to finish. The Routelix README lists Silero VAD as a later upgrade. This page is describing the frame counter that is in the build.",
        "Answering-machine detection runs only after the call is connected. A beep or a mailbox phrase is treated as voicemail. A short live “hello” stays a person, including when a saved greeting fingerprint looks similar. The opening line does not play while the call is still ringing. min_ring_seconds has to pass before a connected, ended, or voicemail state is accepted.",
      ],
    },
    {
      id: "hosting-privacy",
      heading: "Where the audio lives",
      paragraphs: [
        "When speech-to-text, the language model, and TTS are the local engines, Routelix keeps speech, answers, and transcripts on that computer. Recordings, logs, and the Chrome profile are runtime files on the same machine. They are not part of the public repository.",
        "Edge TTS and Groq leave the machine for that step: text or audio goes to the provider on that account. A deployment note should say which of those switches are on. On-prem here means the PC or server you control. This page does not add a compliance certificate.",
      ],
    },
  ],
  projectsIntro:
    "Proof is the repository. These cards do not link a live product site, a phone number, or a customer result.",
  projects: [
    {
      id: "routelix",
      heading: "Routelix",
      paragraphs: [
        "Routelix is the public self-hosted AI auto dialer and carrier CRM. Kokoro or Piper speaks, faster-whisper can transcribe, and a local GGUF model can answer, so a campaign can run without a per-minute voice API. The line is the operator’s Google Voice account. Call logs, transcripts, recordings, and the carrier CRM are written from the same run.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/Routelix",
      repoName: "mafzalkalwardev/Routelix",
    },
    {
      id: "google-voice-dispatch-agent",
      heading: "Google Voice dispatch agent",
      paragraphs: [
        "The dispatch agent is the public outbound console for Google Voice in Chrome: call-state detection, frame voice activity detection, Groq speech-to-text and replies, and Edge TTS with an immediate stop. en-US-GuyNeural is the named natural male voice used for Tony when Edge TTS is on. That engine needs the network. The offline Kokoro and Piper path is the Routelix repository above.",
      ],
      repoUrl: "https://github.com/mafzalkalwardev/google-voice-dispatch-agent",
      repoName: "mafzalkalwardev/google-voice-dispatch-agent",
    },
  ],
  compliance: {
    title: "Lawful calling, and what these systems are not",
    body: "These systems place real phone calls. They are for calls the business has a lawful reason to make. The operator handles consent, do-not-call lists, accurate caller ID, and a recording disclosure where the law requires one. The call-state gate does not play the agent while the far end is still ringing, and voicemail audio waits for a beep, a mailbox phrase, or other hard evidence. INDUS Web Agency does not build grey traffic routes, call termination, or systems for bulk unsolicited calling.",
  },
  cross: {
    href: "/products/dialer-ai-agent",
    title: "AI Agent Solo",
    body: "The licensed one-line Google Voice agent. Local text-to-speech, voicemail handling, and call outcome logging are on that product page.",
  },
  also: [
    {
      href: "/products/dialer-ai-multi-slot",
      title: "Enterprise AI Multi-Slot",
      body: "Up to five Google Voice slots, with the agent speaking on the call that was picked, plus AMD and the CRM module.",
    },
    {
      href: "/pakistan-telecom-solutions",
      title: "Pakistan telecom and business calling",
      body: "SIP and Asterisk, PTCL landlines, and GSM gateways for inbound and outbound calls on the business’s own numbers.",
    },
    {
      href: "/process/custom-dialer-crm",
      title: "Custom dialer and CRM process",
      body: "How a licensed dialer and a custom CRM are scoped, including the timeline already published for that work.",
    },
    {
      href: "/multilingual-voice-calling-agents",
      title: "Multilingual voice calling agents",
      body: "The conversational page for agents that speak in your own language, live talk reply, and calling intelligent agents. This TTS page stays the engine and audio-route page.",
    },
    {
      href: "/ai-agents",
      title: "Custom AI agents",
      body: "DWS agents, automation agents, gateways, and online or offline chatbots from the same studio.",
    },
    {
      href: "/calling-sms-gateways",
      title: "Calling and SMS gateways",
      body: "Consent-managed calling gateways, SMS gateways, automated calling, and bulk messaging with delivery tracking.",
    },
    {
      href: "/compare/self-hosted-tts-vs-cloud-voice-apis",
      title: "Self-hosted TTS vs cloud voice APIs",
      body: "Cost structure, latency path, voice files, privacy, and operations for Kokoro or Piper versus cloud TTS.",
    },
    {
      href: "/blog/voxyrn-parallel-ai-voice-lines-benchmark",
      title: "Voxyrn parallel AI voice lines benchmark",
      body: "Logged local WebRTC load-test numbers for 1 to 10 parallel lines on an 8-logical-processor, 16 GiB Windows PC running Zipformer, Piper, and Qwen 2.5 1.5B.",
    },
    {
      href: "/realtime-voice-ai-infrastructure",
      title: "Real-time voice AI infrastructure",
      body: "SIP and VoIP paths, streaming speech, barge-in, VAD, and concurrent-line scaling. This TTS page stays the engine and audio-route page.",
    },
  ],
  directAnswers: [
    {
      q: "What is the difference between self-hosted TTS and cloud voice APIs?",
      a: "Self-hosted TTS loads Kokoro or Piper on the machine that owns the call, so speech is not billed per minute by a TTS vendor. Cloud voice APIs send text off-machine and typically charge per character or per minute. Edge TTS is the networked neural option in the dispatch agent. A longer comparison covers cost, latency, privacy, and operations.",
    },
    {
      q: "Does call audio stay on our machine?",
      a: "Yes, when speech-to-text, the language model, and TTS are the local engines. Routelix then keeps speech, answers, and transcripts on that computer. Edge TTS and Groq send that step to the provider. On-prem means the PC or server you control. This page does not add a compliance certificate.",
    },
    {
      q: "How do I hire INDUS Web Agency for voice AI or custom TTS?",
      a: "Email info@mail.induswebagency.com or WhatsApp +92 307 9670503. Say whether speech must stay on your machine, which phone line the calls use, and which CRM should receive the outcome. Muhammad Afzal replies from INDUS Web Agency in Islamabad. Proof on this page is the GitHub repositories.",
    },
  ],
  faqs: [
    {
      q: "What does self-hosted TTS cost compared with a cloud TTS API?",
      a: "Kokoro and Piper run on the machine you control, so speech is not billed per minute by a TTS vendor. You pay for that computer, and for the Google Voice line you already have. INDUS Web Agency does not resell minutes. Edge TTS, used by the dispatch agent for voices such as en-US-GuyNeural, needs a network call and is not the offline path. Groq, if you enable it for speech-to-text or replies, is a separate API account. A cloud TTS product that charges per character or per minute is the bill this setup is built to avoid.",
    },
    {
      q: "Does a self-hosted voice agent keep call audio on our own servers?",
      a: "Yes, when speech-to-text, the language model, and TTS are the local engines. Routelix then keeps speech, answers, and transcripts on that computer, and recordings stay in local runtime folders. If Edge TTS or Groq is on, that step sends text or audio to that provider. On-prem means the PC or server you control. Say which of those switches must stay off before a campaign starts.",
    },
    {
      q: "How do you host a custom brand or founder voice?",
      a: "The voice is a file on your machine. Kokoro uses a voice id, with af_heart as the console default, plus speed and pause settings. Piper loads one ONNX model, such as en_US-lessac-medium, and length and noise settings change the delivery. The dispatch agent’s natural male voice for Tony is en-US-GuyNeural when Edge TTS is selected, which needs the network. A calmer or more direct read is a different voice file and a different pace. This is not a clone synthesized from a recording of a person.",
    },
    {
      q: "What latency should we plan for?",
      a: "The agent does not speak until the call is connected. Short repeated lines are synthesized before the dial and played from a cache. Local Kokoro or Piper avoids the network hop that Edge TTS needs. There is no millisecond service level on this page. The first check is a call to a number you own, so you can hear the gap between the caller’s last word and the reply on your audio route.",
    },
    {
      q: "Can the voice agent connect to our dialer, Google Voice, SIP trunk, or CRM?",
      a: "Google Voice is the line on AI Agent Solo, Enterprise AI Multi-Slot, and Routelix. SIP, Asterisk, a PTCL landline, and a GSM gateway are the phone-system work on the Pakistan telecom page. The agent already stores the outcome, transcript, and recording, and Routelix files that row in its carrier CRM. Writing the same row into a CRM you already run is scoped as an integration, after the field list is known.",
    },
    {
      q: "Do you build inbound voice agents as well as outbound?",
      a: "The shipped agent listens and answers on a connected call, including after someone picks up an outbound dial. It does not ship a separate inbound queue. Inbound to a published business number is a queue and a browser phone on the phone system. The same capture, voice-activity, and TTS loop can be placed on that answer when the phone system is in the project.",
    },
    {
      q: "How do VAD, barge-in, and voicemail detection work?",
      a: "Voice activity detection here is a speech-frame count and a silence-frame count in the dialer config. Playback can be stopped immediately, so the caller can talk over the agent and the current sentence ends. Voicemail is accepted only after the call is connected and there is a beep, a mailbox phrase, or other hard evidence. A short “hello” is treated as a person. The opening line does not play during ringing.",
    },
    {
      q: "How long does a voice AI or custom TTS deployment take?",
      a: "A licensed AI dialer follows the same range as the custom dialer and CRM process page: days, once the Google Voice profile and the audio route are in place. Swapping a Kokoro or Piper voice and the campaign script sits on that dialer. A hybrid of a dialer plus a slim custom CRM is typically 3–6 weeks, which is the figure already published on that process page. An inbound queue or a SIP trunk that is not already connected is scoped after you name the phone system. There is no fixed package length for that path.",
    },
    {
      q: "How do I hire INDUS Web Agency for voice AI or custom TTS?",
      a: "Email info@mail.induswebagency.com or WhatsApp +92 307 9670503. Say whether speech must stay on your machine, which phone line the calls use, and which CRM should receive the outcome. Muhammad Afzal replies from INDUS Web Agency in Islamabad. The proof on this page is the GitHub repositories.",
    },
  ],
};

export const SERVICE_LANDINGS = [PAKISTAN_TELECOM_PAGE, PYTHON_RUST_PAGE, VOICE_AI_TTS_PAGE] as const;
