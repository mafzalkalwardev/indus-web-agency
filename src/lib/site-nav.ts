/** Shared navigation — studio (custom builds) + product shelf (subscriptions) */

export const STUDIO_NAV = [
  { href: "/services", label: "Services", hint: "Custom dev & design" },
  { href: "/pakistan-telecom-solutions", label: "Pakistan telecom", hint: "Business calling in Pakistan" },
  { href: "/python-rust-automation", label: "Rust & Python", hint: "Custom automation" },
  { href: "/voice-ai-tts", label: "Voice AI", hint: "Custom TTS and voice agents" },
  { href: "/ai-agents", label: "AI agents", hint: "Custom agents, gateways, and local models" },
  { href: "/work", label: "Work", hint: "Portfolio & case studies" },
  { href: "/start-project", label: "Start a project", hint: "Request a quote" },
] as const;

export const PRODUCT_NAV = [
  { href: "/products", label: "Products", hint: "MailForge, Routelix, and more" },
  { href: "/telecom", label: "Telecom", hint: "Dialers & CRMs" },
  { href: "/demos", label: "Live demos", hint: "See products in action" },
  { href: "/pricing", label: "Pricing", hint: "Plans from $19/mo" },
  { href: "/compare", label: "Compare", hint: "Dialer tiers" },
] as const;

export const COMPANY_NAV = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_PRODUCT_LINKS = [
  { href: "/products", label: "All products", hint: "Sites we publish" },
  { href: "/products#licensed-downloads", label: "Licensed downloads", hint: "Dialers, email, scrapers" },
  { href: "/pricing", label: "Pricing", hint: "Licensed plans" },
] as const;

export const FOOTER_STUDIO_LINKS = [
  { href: "/services", label: "Agency services" },
  { href: "/pakistan-telecom-solutions", label: "Pakistan telecom solutions" },
  { href: "/python-rust-automation", label: "Python and Rust automation" },
  { href: "/voice-ai-tts", label: "Voice AI and custom TTS" },
  { href: "/ai-agents", label: "Custom AI agents" },
  { href: "/device-bridges-gateways", label: "Device bridges and gateways" },
  { href: "/offline-ai-model-training", label: "Offline AI model training" },
  { href: "/multilingual-voice-calling-agents", label: "Multilingual voice calling agents" },
  { href: "/calling-sms-gateways", label: "Calling and SMS gateways" },
  { href: "/mobile-app-development", label: "Mobile app development" },
  { href: "/web-scraping-data-mining", label: "Web scraping and data mining" },
  { href: "/autonomous-agents-synchronized-systems", label: "Autonomous agents and synchronized systems" },
  { href: "/python-automation-scripts", label: "Python automation scripts" },
  { href: "/ai-reporting-dashboards", label: "AI reporting dashboards" },
  { href: "/prompt-engineering", label: "Prompt engineering" },
  { href: "/ai-app-integration", label: "AI app integration" },
  { href: "/ai-agent-operations", label: "AI agent operations" },
  { href: "/personal-ai-assistant-agents", label: "Personal AI assistant agents" },
  { href: "/ai-chatbots-rag-development", label: "AI chatbots and RAG development" },
  { href: "/ecommerce-social-automation", label: "E-commerce social automation" },
  { href: "/ghl-vapi-n8n-ai-calling", label: "GHL, Vapi, and n8n AI calling" },
  { href: "/encryption-cybersecurity", label: "Encryption and cybersecurity" },
  { href: "/realtime-voice-ai-infrastructure", label: "Real-time voice AI infrastructure" },
  { href: "/work", label: "Selected work" },
  { href: "/start-project", label: "Project inquiry" },
  { href: "/about", label: "About the studio" },
  { href: "/founder", label: "Founder" },
] as const;

export const PRODUCT_CATEGORIES = [
  { href: "/products?cat=dialer", label: "Auto Dialers", hint: "From $29/mo" },
  { href: "/products?cat=email", label: "Email Tools", hint: "Verify & send" },
  { href: "/products?cat=scraper", label: "Web Scrapers", hint: "Lead extraction" },
  { href: "/products?cat=bundle", label: "Bundles", hint: "Mailforge & more" },
] as const;

export const RESOURCE_NAV = [
  { href: "/guides", label: "Guides", hint: "SEO articles" },
  { href: "/process/custom-dialer-crm", label: "Dialer+CRM process", hint: "How we build" },
  { href: "/resources/dialer-crm-checklist", label: "Stack checklist", hint: "Free lead magnet" },
  { href: "/telecom/verticals/insurance", label: "Insurance vertical", hint: "Dialer + CRM" },
  { href: "/telecom/crm-types", label: "CRM types", hint: "Telecom taxonomy" },
  { href: "/compare/indus-vs-cloud-dialers", label: "vs cloud dialers", hint: "Orum/Mojo-style" },
  { href: "/compare/gv-auto-dialer-vs-desktop-dialer", label: "Chrome vs desktop dialer", hint: "GV Auto Dialer" },
  { href: "/compare/self-hosted-tts-vs-cloud-voice-apis", label: "TTS vs cloud APIs", hint: "Voice architecture" },
  { href: "/tools/dialer-calculator", label: "Dialer calculator", hint: "Free tool" },
  { href: "/resources/dialer-guide", label: "Comparison guide", hint: "Free download" },
] as const;

export const TELECOM_NAV = [
  { href: "/telecom", label: "Telecom hub", hint: "Outbound stack" },
  { href: "/telecom/best-auto-dialers", label: "Auto dialers", hint: "Cold call & AI" },
  { href: "/telecom/use-cases", label: "Use cases", hint: "15 intents" },
  { href: "/telecom/auto-dialers", label: "Auto dialers", hint: "Google Voice plans" },
  { href: "/telecom/crm-types", label: "CRM types", hint: "14 categories" },
  { href: "/telecom/markets", label: "Markets", hint: "Global GEO" },
  { href: "/telecom/usa", label: "USA", hint: "US geo hub" },
  { href: "/telecom/canada", label: "Canada", hint: "CA geo hub" },
] as const;
