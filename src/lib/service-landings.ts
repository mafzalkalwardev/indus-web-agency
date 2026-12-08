import type { FaqItem } from "@/lib/schema";

/** Inquiry address for these two service pages. Do not substitute the studio Gmail. */
export const SERVICE_INQUIRY_EMAIL = "info@mail.induswebagency.com";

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
  faqs: FaqItem[];
}

export const PAKISTAN_TELECOM_PAGE: ServiceLanding = {
  path: "/pakistan-telecom-solutions",
  title: "Pakistan Telecom and Business Calling",
  description:
    "Auto dialer, call center software, PTCL dialer, and GSM gateway setups for businesses calling in Pakistan. Built by INDUS Web Agency in Islamabad.",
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
    "Custom Python automation, Rust development, web scraping, and workflow automation from INDUS Web Agency in Islamabad. Muhammad Afzal leads the work.",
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

export const SERVICE_LANDINGS = [PAKISTAN_TELECOM_PAGE, PYTHON_RUST_PAGE] as const;
