import type { Metadata } from "next";
import {
  BlogArticle,
  BlogFigure,
  BlogPre,
  BlogTable,
  Code,
  SiteLink,
} from "@/components/blog/BlogArticle";
import { getBlogPost, SOCIAL_LEAD_FAQS } from "@/lib/blog";
import { breadcrumbJsonLd, faqPageJsonLd, techArticleJsonLd } from "@/lib/schema";
import { articleSocialMeta } from "@/lib/seo-meta";

const post = getBlogPost("ai-social-lead-generation-human-in-the-loop-outreach")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  ...articleSocialMeta({
    title: post.title,
    description: post.description,
    path: post.path,
    publishedTime: post.publishedAt,
    keywords: post.tags,
  }),
};

const LOOP = `  [Permissioned Community Feeds]
               |
               v
  [1. Policy & Rate Governor] ---(Active hours, daily caps, group rules)---+
               |                                                           |
               | (Platform warning?) ------> [IMMEDIATE HARD STOP]         |
               v                             (Manual owner inspection)     |
  [2. Bilingual EN/ES AI Triage]                                           |
      - Intent category & confidence >= 0.80                               |
      - Freshness, crowd & opt-out checks + 14-day cooldown                |
               |                                                           |
               v                                                           |
  [3. Local SQLite Store & Lead Register]                                  |
      - Structured lead record + contextual draft (comment / post / CTA)   |
               |                                                           |
               v                                                           |
  [4. Human Owner Review (Local Dashboard or Telegram)]                    |
      - [Approve]  [Edit & Approve]  [Skip]  [Block Author / Group]        |
               |                                                           |
               +----------(Re-verified by Governor before send)------------+
               |
               v
  [5. Compliant Reply & Human-Led Sales Conversation (DM / Phone / WhatsApp)]`;

export default function SocialLeadGenerationPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: post.path },
    ]),
    techArticleJsonLd({
      title: post.title,
      description: post.description,
      path: post.path,
      publishedAt: post.publishedAt,
      keywords: post.tags,
    }),
    faqPageJsonLd(SOCIAL_LEAD_FAQS),
  ];

  return (
    <BlogArticle
      jsonLd={jsonLd}
      eyebrow="Human-in-the-loop lead generation"
      title={post.title}
      description="A human-in-the-loop AI client acquisition system monitors permissioned community feeds, qualifies urgent English and Spanish buyer requests, and drafts policy-checked comments, posts, and DM follow-up prompts into a local approval queue. Business owners review, edit, or skip every message before anything goes out—combining fast response times with strict brand safety, opt-out enforcement, and full auditability."
      publishedAt={post.publishedAt}
      readMinutes={post.readMinutes}
      toc={[
        { id: "the-problem", label: "The Problem: Urgent Buyers Buried in Noisy Community Feeds" },
        { id: "the-solution", label: "The Solution: Local, Human-Approved Social Lead Generation AI" },
        { id: "acquisition-loop", label: "The Human-Approved Client Acquisition Loop" },
        { id: "comparison", label: "Manual Scrolling vs. Blind Auto-Spam Bots vs. Human-in-the-Loop AI Triage" },
        { id: "verticals", label: "Adapting This Modular Pattern to Any Service Vertical" },
      ]}
      faqs={SOCIAL_LEAD_FAQS}
      related={[
        { href: "/ai-agents", label: "Custom AI agents" },
        { href: "/autonomous-agents-synchronized-systems", label: "Autonomous agents and synchronized systems" },
        { href: "/web-scraping-data-mining", label: "Web scraping and data mining" },
        { href: "/blog/nested-feed-web-scraping-reliability-teardown", label: "Nested-feed scraping teardown" },
        { href: "/telecom", label: "Outbound telecom software" },
        { href: "/products", label: "Licensed products" },
      ]}
    >
      <section id="the-problem" className="scroll-mt-28">
        <h2>The Problem: Urgent Buyers Buried in Noisy Community Feeds</h2>
        <p className="mt-3">
          For service businesses, the highest-intent leads rarely come from cold ads. They appear in
          real time inside niche community groups where buyers post urgent needs in plain language.
        </p>
        <p className="mt-3">
          When <strong>Indus Transport LLC</strong> expanded its truck dispatching operation, its team
          hit a familiar bottleneck. Owner-operators regularly post in freight groups seeking immediate
          loads—switching between English and Spanish depending on the corridor. A driver with an empty
          flatbed in Laredo or a dry van in Dallas needs a dispatcher <em>now</em>, not tomorrow.
        </p>
        <p className="mt-3">Manual monitoring failed on four fronts:</p>
        <ul className="mt-3">
          <li>
            <strong>Hours lost scrolling:</strong> Staff spent half their shift sifting through broker
            ads, competing promos, and off-topic posts.
          </li>
          <li>
            <strong>Missed bilingual demand:</strong> Urgent Spanish requests (
            <em>&quot;Busco carga para flatbed en Laredo, disponible hoy&quot;</em>) were easy for
            English-first staff to miss.
          </li>
          <li>
            <strong>Slow response times:</strong> By the time someone spotted a real buyer, competitors
            had already commented or the thread was stale.
          </li>
          <li>
            <strong>Risky shortcuts:</strong> Blind auto-spam bots promise volume, but they blast
            irrelevant templates, ignore group rules, erode brand trust, and violate platform policies.
          </li>
        </ul>
        <p className="mt-3">
          The team needed a disciplined <strong>AI business automation agent</strong> built around
          permissioned monitoring, <strong>bilingual lead qualification</strong>, and mandatory human
          sign-off.
        </p>
      </section>

      <section id="the-solution" className="scroll-mt-28">
        <h2>The Solution: Local, Human-Approved Social Lead Generation AI</h2>
        <p className="mt-3">
          <SiteLink href="/founder">Muhammad Afzal Kalwar</SiteLink> at <SiteLink href="/ai-agents">INDUS Web Agency</SiteLink>{" "}
          engineered <Code>indus-fb-agent</Code>—a local Windows dashboard (Python, Flask, and SQLite
          bound to <Code>127.0.0.1:8765</Code>, protected by local access and CSRF tokens) built for
          compliant <strong>social lead generation AI</strong>.
        </p>
        <p className="mt-3">
          One principle governs the architecture:{" "}
          <strong>
            the AI handles reading, sorting, and drafting, while the business owner approves every
            outgoing word.
          </strong>
        </p>
        <div className="mt-6">
          <BlogFigure
            src="/images/blog/indus-fb-agent-desktop.png"
            alt="Operations Overview Dashboard showing agent status, daily limits, and system health"
            width={1440}
            height={900}
          />
        </div>

        <h3 className="mt-8">1. Bilingual English &amp; Spanish Intent Triage</h3>
        <p className="mt-3">
          Posts from already-joined, permissioned groups run through a structured JSON classifier (
          <Code>language.py</Code>) that separates real buyer intent from noise across six
          categories—including <Code>driver_needs_load</Code>, <Code>truck_available</Code>,{" "}
          <Code>broker_posting_load</Code>, and <Code>dispatcher_promo</Code>—extracting:
        </p>
        <ul className="mt-3">
          <li>
            Dominant language (<Code>en</Code>, <Code>es</Code>, or <Code>other</Code>) and confidence
            score (<Code>0.0</Code>–<Code>1.0</Code>)
          </li>
          <li>
            Operational context (equipment, origin, destination, urgency, and validated ISO availability
            dates)
          </li>
          <li>Disqualification cues (such as signals the poster already has a dispatcher)</li>
        </ul>
        <p className="mt-3">
          Posts missing reliable timestamps or comment counts, stale posts past the freshness window
          (default 6 hours), or crowded threads are automatically withheld or routed to{" "}
          <strong>Review only</strong>.
        </p>
        <div className="mt-6">
          <BlogFigure
            src="/images/blog/indus-fb-agent-lead-detail.png"
            alt="Bilingual Spanish lead detail drawer showing original post, structured classification, and follow-up notes"
            width={1440}
            height={900}
          />
        </div>

        <h3 className="mt-8">2. Human-in-the-Loop Comment and DM Drafting</h3>
        <p className="mt-3">
          When a lead qualifies, the system never invents unverified claims. Instead,{" "}
          <strong>human-in-the-loop comment and DM drafting</strong> selects a concise, language-matched
          reply from owner-approved templates grounded in <Code>company.yaml</Code>—encoding brand name,
          services, preferred CTA (inbound DM, WhatsApp, or phone), forbidden claims (
          <em>&quot;guaranteed loads&quot;</em>, <em>&quot;guaranteed income&quot;</em>), blocked words,
          and pricing disclosure rules.
        </p>
        <p className="mt-3">
          Every drafted comment, promotional post, or DM-invitation reply enters the{" "}
          <strong>Approvals</strong> queue with an expiration timer. From the local dashboard or private
          Telegram alerts, the owner can <strong>Approve</strong>, <strong>Edit and approve</strong>,{" "}
          <strong>Skip</strong>, <strong>Block group</strong>, or <strong>Block author</strong>.
        </p>
        <p className="mt-3">
          Critically, <strong>no automated DMs are ever sent.</strong> Direct messages remain strictly
          human-led—initiated when a prospect replies to an approved invitation (
          <em>&quot;Send me a DM&quot;</em> / <em>&quot;Escríbeme por privado&quot;</em>) or when the
          owner follows up personally.
        </p>
        <div className="mt-6">
          <BlogFigure
            src="/images/blog/indus-fb-agent-approvals.png"
            alt="Approvals queue showing bilingual English and Spanish drafts with Approve, Edit, Skip, and Block controls"
            width={1440}
            height={960}
          />
        </div>

        <h3 className="mt-8">3. Compliance Guardrails, Opt-Outs, and Safety Stops</h3>
        <p className="mt-3">
          What distinguishes an expert, advanced-level developer building{" "}
          <SiteLink href="/autonomous-agents-synchronized-systems">custom AI agents for business</SiteLink>{" "}
          from a fragile script is deterministic governance. In <Code>indus-fb-agent</Code>,{" "}
          <Code>governor.py</Code> enforces strict boundaries:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Bilingual opt-out suppression:</strong> Posts with English or Spanish opt-out phrases
            (<em>&quot;no dispatchers&quot;</em>, <em>&quot;do not contact&quot;</em>,{" "}
            <em>&quot;no soliciting&quot;</em>, <em>&quot;no despachadores&quot;</em>,{" "}
            <em>&quot;no me contacten&quot;</em>) are suppressed immediately.
          </li>
          <li>
            <strong>Author cooldowns:</strong> Contacted authors enter a 14-day minimum cooldown; marking
            a lead <Code>lost</Code> suppresses future outreach permanently.
          </li>
          <li>
            <strong>Group rules &amp; daily caps:</strong> Group rules must be re-verified every 14 days.
            Active hours (e.g., 08:00–21:00 New York time), per-group spacing, and hard daily ceilings
            prevent over-activity.
          </li>
          <li>
            <strong>Phased rollout gates:</strong> New installs start in <strong>Phase 0</strong>{" "}
            (read-only setup and diagnostics). Unlocking outreach requires measurable evidence
            gates—including ≥90% precision measured separately on real hand-labeled English and Spanish
            datasets.
          </li>
          <li>
            <strong>Instant safety stops &amp; audit trails:</strong> Any platform warning triggers a
            persistent hard stop requiring manual owner inspection before resuming. Every classification,
            approval decision, and event is logged in SQLite with 14-day automated local backups and
            CSV/Google Sheets export.
          </li>
        </ul>
      </section>

      <section id="acquisition-loop" className="scroll-mt-28">
        <h2>The Human-Approved Client Acquisition Loop</h2>
        <div className="mt-5">
          <BlogFigure
            src="/images/blog/indus-fb-agent-workflow.png"
            alt="Workflow diagram from the local dashboard through phase and rate checks, bilingual classification, SQLite, lead alerts, and owner review"
            width={1568}
            height={228}
            scrollable
          />
        </div>
        <div className="mt-5">
          <BlogPre>{LOOP}</BlogPre>
        </div>
      </section>

      <section id="comparison" className="scroll-mt-28">
        <h2>Manual Scrolling vs. Blind Auto-Spam Bots vs. Human-in-the-Loop AI Triage</h2>
        <BlogTable
          headers={[
            "Dimension",
            "Manual Scrolling",
            "Blind Auto-Spam Bots",
            "Human-in-the-Loop AI Lead Triage",
          ]}
          rows={[
            [
              "Response Speed",
              "Slow; urgent posts missed during busy shifts",
              "Fast, but fires on stale or off-topic posts",
              "Fast alerts on fresh, qualified posts during active hours",
            ],
            [
              "Message Relevance",
              "High when staffed, inconsistent under load",
              "Low; copy-paste templates ignore context",
              "High; language-matched drafts reviewed by a human",
            ],
            [
              "Account & Brand Safety",
              "Safe, but unscalable",
              "High risk of policy violations and brand damage",
              "High; permissioned scope, hard caps, rule checks, safety stops",
            ],
            [
              "Bilingual Coverage",
              "Depends on who is on shift",
              "Weak; frequent language mismatches",
              "Native EN/ES triage, separate precision gates, matched CTAs",
            ],
            [
              "Auditability",
              "None; scattered notes",
              "Minimal or opaque logs",
              "Full SQLite audit trail, approval history, backups, CSV export",
            ],
          ]}
        />
      </section>

      <section id="verticals" className="scroll-mt-28">
        <h2>Adapting This Modular Pattern to Any Service Vertical</h2>
        <p className="mt-3">
          While <Code>indus-fb-agent</Code> launched for freight dispatch, the architecture is
          vertical-agnostic. Because business identity, tone, forbidden claims, qualification schemas,
          and limits live in YAML (<Code>company.yaml</Code>, <Code>limits.yaml</Code>,{" "}
          <Code>queries.yaml</Code>), the same{" "}
          <SiteLink href="/web-scraping-data-mining">web scraping, data mining</SiteLink>, and
          human-review loop adapts to:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Home Services (HVAC, Roofing, Plumbing):</strong> Surface urgent English and Spanish
            repair requests in neighborhood boards and queue helpful replies for owner approval.
          </li>
          <li>
            <strong>B2B Agencies &amp; Consultants:</strong> Track founder communities for software,
            marketing, or automation requests while filtering out agency self-promotion.
          </li>
          <li>
            <strong>Real Estate &amp; Property Management:</strong> Capture relocation and rental
            inquiries with brokerage compliance and forbidden-claims checks enforced automatically.
          </li>
          <li>
            <strong>Recruiting &amp; Staffing:</strong> Identify skilled bilingual candidates seeking
            placements while respecting 14-day cooldowns and full outreach history.
          </li>
        </ul>
        <p className="mt-3">
          In every vertical, teams stop burning hours scrolling and focus on closing qualified
          buyers—while keeping 100% control over their brand voice.
        </p>
        <p className="mt-6 text-sm">
          <em>
            Ready to turn noisy community demand into a structured, human-approved sales pipeline?
            Explore how <SiteLink href="/ai-agents">INDUS Web Agency builds custom AI agents</SiteLink>,{" "}
            <SiteLink href="/autonomous-agents-synchronized-systems">autonomous synchronized systems</SiteLink>
            , and <SiteLink href="/web-scraping-data-mining">reliable data-mining pipelines</SiteLink>{" "}
            tailored to your business.
          </em>
        </p>
      </section>
    </BlogArticle>
  );
}
