import type { Metadata } from "next";
import {
  BlogArticle,
  BlogTable,
  Code,
  ExtLink,
  SiteLink,
} from "@/components/blog/BlogArticle";
import { getBlogPost, NESTED_FEED_FAQS } from "@/lib/blog";
import { breadcrumbJsonLd, faqPageJsonLd, techArticleJsonLd } from "@/lib/schema";
import { articleSocialMeta } from "@/lib/seo-meta";

const post = getBlogPost("nested-feed-web-scraping-reliability-teardown")!;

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

export default function NestedFeedTeardownPage() {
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
    faqPageJsonLd(NESTED_FEED_FAQS),
  ];

  return (
    <BlogArticle
      jsonLd={jsonLd}
      eyebrow="Scraping reliability teardown"
      title={post.title}
      description="Most feed scrapers do not crash when a DOM shifts—they quietly merge reply timestamps into parent posts, invent zero-comment counts, and drop valid classifications. Here are the seven checks that catch silent corruption."
      publishedAt={post.publishedAt}
      readMinutes={post.readMinutes}
      toc={[
        { id: "isolate-parent-card-identity", label: "1. Isolate Parent Card Identity and Timestamps from Nested Replies" },
        { id: "recover-verified-parent-cards", label: "2. Recover Verified Parent Cards with Unknown Timestamps" },
        { id: "separate-authored-user-text", label: "3. Separate Authored User Text from System Notices" },
        { id: "infer-zero-comments", label: "4. Infer Zero Comments Only from Unambiguous Parent Controls" },
        { id: "preserve-valid-classifications", label: "5. Preserve Valid Classifications When Extracted Dates Are Malformed" },
        { id: "recover-interrupted-evaluations", label: "6. Recover Interrupted Evaluations Under a Shared Lock" },
        { id: "report-partial-scans", label: "7. Report Partial Scans Explicitly and Separate Manual-Review Queues" },
        { id: "fragile-vs-resilient", label: "Fragile Scrapers vs. Resilient Verified Pipelines" },
      ]}
      faqs={NESTED_FEED_FAQS}
      related={[
        { href: "/web-scraping-data-mining", label: "Web scraping and data mining" },
        { href: "/ai-agents", label: "Custom AI agents" },
        { href: "/autonomous-agents-synchronized-systems", label: "Autonomous agents and synchronized systems" },
        { href: "/products", label: "Licensed products" },
      ]}
    >
      <p>
        A loud scraper failure—an HTTP 500 or unhandled <Code>TimeoutError</Code>—gets fixed in
        minutes. The costly failures in{" "}
        <SiteLink href="/web-scraping-data-mining">web scraping and data mining</SiteLink> pipelines
        are the ones that return HTTP 200 and write plausible-looking wrong data into your database.
      </p>
      <p>
        Modern web feeds—directories, logistics boards, marketplace threads, and permissioned
        community portals—are deeply nested DOM trees. One feed card routinely mixes a parent post,
        previewed replies, relative timestamps, localized buttons, and system banners.
      </p>
      <p>
        While hardening a local, human-in-the-loop bilingual (English/Spanish) freight-request triage
        dashboard (<Code>indus-fb-agent</Code>, built strictly for lawful, permissioned monitoring
        with explicit human approval gates), we fixed seven silent failure modes in a single day of
        testing. Each check generalizes to any engineering team building automated scrapers,
        manual-QA collection pipelines, or <SiteLink href="/ai-agents">AI agents</SiteLink> over
        semi-structured feeds.
      </p>

      <section id="isolate-parent-card-identity" className="scroll-mt-28">
        <h2>1. Isolate Parent Card Identity and Timestamps from Nested Replies</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> Grabbing the first <Code>/posts/</Code> or{" "}
          <Code>/permalink/</Code> link inside a card often matches a previewed reply containing{" "}
          <Code>comment_id=</Code>. Your pipeline then stamps a three-day-old parent post with a
          two-minute-old reply time—or collapses two distinct posts inside one wrapper into a single
          record.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Inspect all candidate post links in the card (rejecting bloated
          containers with &gt;30 links), canonicalize URLs, and <strong>fail closed</strong> if more
          than one distinct parent URL appears. Treat <Code>comment_id=</Code> links as supplying{" "}
          <em>only</em> a parent ID—never a parent timestamp—and resolve the timestamp strictly from a
          non-comment primary link or an explicit parent header stamp. Share this exact parser across
          diagnostic scans and multi-viewport worker scrolls, logging every rejected card instead of
          silently dropping it.
        </p>
      </section>

      <section id="recover-verified-parent-cards" className="scroll-mt-28">
        <h2>2. Recover Verified Parent Cards with Unknown Timestamps—Without Qualifying Them</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> When a parent timestamp is missing or rendered in an
          unsupported format, brittle scrapers either crash the entire page scan or fabricate{" "}
          <Code>time.now()</Code>, making stale posts look brand new.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Isolate field-level timeouts per card so one broken element never
          aborts the feed visit. If a card still passes independent parent verification—one canonical
          parent URL, a unique visible author link, and a unique visible post body—store it with{" "}
          <Code>timestamp = null</Code> for audit visibility, and enforce a hard downstream rule:{" "}
          <strong>posts with unknown timestamps never qualify for automated actions.</strong>
        </p>
      </section>

      <section id="separate-authored-user-text" className="scroll-mt-28">
        <h2>3. Separate Authored User Text from System Notices and Account Warnings</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> Responsible pipelines watch for platform warnings or
          account-restriction notices so they can stop immediately. Running a regex over{" "}
          <Code>document.body.innerText</Code> causes false emergency stops whenever a user writes
          words like <em>&quot;checkpoint&quot;</em> or <em>&quot;suspended&quot;</em> inside a post,
          comment, or group rules sidebar. Loosening the regex risks missing a real platform banner.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Clone the DOM in the browser before checking warning patterns.
          Extract text and <Code>aria-label</Code> values from explicit system notice containers first
          (<Code>dialog</Code>, <Code>header</Code>, <Code>[role=&quot;alert&quot;]</Code>,{" "}
          <Code>[role=&quot;alertdialog&quot;]</Code>, <Code>[role=&quot;dialog&quot;]</Code>,{" "}
          <Code>[role=&quot;banner&quot;]</Code>, <Code>[role=&quot;status&quot;]</Code>,{" "}
          <Code>[aria-live=&quot;assertive&quot;]</Code>) so system alerts always take precedence.
          Strip <em>only</em> explicitly marked user-authored containers (post bodies, comment bodies,
          and English/Spanish group rules) plus scripts and styles, then run the warning detector on
          the remaining chrome plus system notices.
        </p>
      </section>

      <section id="infer-zero-comments" className="scroll-mt-28">
        <h2>4. Infer Zero Comments Only from Unambiguous Parent Controls</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> Triage systems often prioritize posts with zero
          replies. Defaulting to <Code>0</Code> whenever <Code>\d+ comments</Code> fails to match
          mislabels collapsed threads as zero-reply posts—and flattening card text can glue a relative
          timestamp (<Code>&quot;4m&quot;</Code>) onto a <Code>&quot;Comment&quot;</Code> button.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Clone the card and check for any nested reply markers (
          <Code>[role=&quot;article&quot;]</Code>, <Code>article</Code>,{" "}
          <Code>a[href*=&quot;comment_id=&quot;]</Code>, or comment-body test IDs). Remove the post
          body, headings, timestamps, permalinks, and nested articles, and blank bare{" "}
          <Code>Comment</Code> / <Code>Comentar</Code> button labels. If explicit count strings
          appear, require every extracted count to agree on one value (and reject <Code>0</Code> when
          reply nodes exist). Return <Code>0</Code> <strong>only</strong> when there are zero reply
          markers, no stray digits or reply/comment keywords in the remaining card chrome, and{" "}
          <strong>
            exactly one visible parent <Code>Comment</Code> / <Code>Comentar</Code> button
          </strong>
          . Otherwise return <Code>null</Code> (unknown) and withhold qualification.
        </p>
      </section>

      <section id="preserve-valid-classifications" className="scroll-mt-28">
        <h2>5. Preserve Valid Classifications When Extracted Dates Are Malformed</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> LLM classifiers normalizing bilingual posts into JSON
          often emit relative phrases (<Code>&quot;tomorrow&quot;</Code>,{" "}
          <Code>&quot;next week&quot;</Code>) or invalid calendar dates even when asked for ISO dates.
          Calling <Code>date.fromisoformat()</Code> without catching errors throws{" "}
          <Code>ValueError</Code> and discards an otherwise valid, high-confidence classification.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Instruct the model to return <Code>YYYY-MM-DD</Code> or{" "}
          <Code>null</Code> and never guess relative dates. Validate <Code>available_date</Code> inside
          a <Code>try/except</Code>, coercing any invalid date to <Code>null</Code> while keeping the
          rest of the validated record intact—and treat any prompt update as a gate requiring a fresh
          bilingual evaluation run.
        </p>
      </section>

      <section id="recover-interrupted-evaluations" className="scroll-mt-28">
        <h2>6. Recover Interrupted Evaluations Under a Shared Lock</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> Quality-gated pipelines run batch LLM evaluations
          against hand-labeled CSV/JSONL sets (for example, requiring ≥90% precision separately per
          language) before opening downstream phases. If a host restarts mid-run, a stale{" "}
          <Code>evaluating = True</Code> flag in SQLite permanently blocks new runs—while blindly
          clearing that flag on startup risks colliding with a live evaluation in another process.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Protect evaluations with a shared cross-process lock (separate
          locks for production and demo modes). On dashboard startup, attempt a non-blocking acquire:
          only when the lock is free and <Code>evaluating</Code> is <Code>True</Code>, clear the stale
          flag and set progress to <Code>&quot;Interrupted. Run the evaluation again.&quot;</Code>{" "}
          Startup recovery must never clear an active safety stop or auto-resume a worker.
        </p>
      </section>

      <section id="report-partial-scans" className="scroll-mt-28">
        <h2>7. Report Partial Scans Explicitly and Separate Manual-Review Queues</h2>
        <p className="mt-3">
          <strong>The silent failure:</strong> If an upstream LLM provider times out on card 8 of 12,
          returning a generic <Code>&quot;Provider error&quot;</Code> hides the 7 items already
          ingested—and mixing uncertain items into the main lead register invites accidental operator
          action.
        </p>
        <p className="mt-3">
          <strong>The check:</strong> Catch per-item provider errors inside the scan loop and log an
          explicit <Code>partial</Code> scan event with exact counts (
          <Code>
            &quot;Partial scan. X new, Y qualified. ... Retry at the next eligible visit.&quot;
          </Code>
          ). Route uncertain or incomplete-metadata posts into a dedicated, read-only{" "}
          <strong>Review</strong> queue separated from qualified leads, with no outbound approval
          controls attached.
        </p>
      </section>

      <section id="fragile-vs-resilient" className="scroll-mt-28">
        <h2>Fragile Scrapers vs. Resilient Verified Pipelines</h2>
        <BlogTable
          headers={["Dimension", "Fragile Scraper", "Resilient Verified Pipeline"]}
          rows={[
            [
              "Card identity",
              "First /posts/ link in DOM",
              "Canonical parent check; comment_id= isolated; rejects multi-post cards",
            ],
            [
              "Missing timestamps",
              "Crashes scan or fabricates now()",
              "Per-field timeout isolation; stores null; blocks qualification",
            ],
            [
              "Platform warnings",
              "Regex over raw body.innerText",
              "Cloned DOM strips marked user text; system notice roles take precedence",
            ],
            [
              "Zero-comment logic",
              "Defaults to 0 on regex miss",
              "Infers 0 only from one visible parent button with zero ambiguity",
            ],
            [
              "LLM date parsing",
              "Uncaught fromisoformat() drops record",
              "Coerces invalid dates to null; keeps valid classification; re-gates eval",
            ],
            [
              "Crash recovery",
              "Stuck evaluating flag or blind reset",
              "Shared lock clears stale state safely without touching active runs or stops",
            ],
            [
              "Mid-scan failures",
              "Generic error hides ingested rows",
              "Explicit partial scan telemetry + isolated read-only review queue",
            ],
          ]}
        />
        <p className="mt-5">
          Reliable{" "}
          <SiteLink href="/autonomous-agents-synchronized-systems">
            autonomous agents and synchronized systems
          </SiteLink>{" "}
          depend less on clever selectors and more on{" "}
          <strong>failing closed when metadata is ambiguous</strong>—always inside lawful,
          permissioned access boundaries with human-in-the-loop verification.
        </p>
        <p className="mt-6 text-sm">
          <em>
            Teardown by{" "}
            <ExtLink href="https://github.com/mafzalkalwardev">Muhammad Afzal Kalwar</ExtLink>, Founder
            of INDUS Web Agency. Grounded in verified reliability fixes from{" "}
            <Code>mafzalkalwardev/indus-fb-agent</Code>.
          </em>
        </p>
      </section>
    </BlogArticle>
  );
}
