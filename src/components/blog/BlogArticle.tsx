import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/agency/PageHero";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { href } from "@/lib/paths";
import type { FaqItem } from "@/lib/schema";
import { BLOG_AUTHOR } from "@/lib/blog";

export function SiteLink({ href: path, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href(path)} className="font-medium text-cyan-700 hover:underline">
      {children}
    </Link>
  );
}

export function ExtLink({ href: url, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-cyan-700 hover:underline">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-paper-sunk px-1.5 py-0.5 font-mono text-[0.85em] text-[#0c2340]">{children}</code>
  );
}

export function BlogFigure({
  src,
  alt,
  width,
  height,
  scrollable = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Keep wide diagrams readable by scrolling instead of shrinking labels away. */
  scrollable?: boolean;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white">
      {scrollable ? (
        <p className="border-b border-line px-4 py-2 text-xs text-muted">Swipe sideways to read the full diagram.</p>
      ) : null}
      <div className={scrollable ? "overflow-x-auto" : undefined}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={scrollable ? "h-auto w-auto max-w-none min-w-[980px]" : "h-auto w-full"}
        />
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">{alt}</figcaption>
    </figure>
  );
}

export function BlogPre({ children }: { children: string }) {
  return (
    <div>
      <p className="mb-2 text-xs text-muted sm:hidden">Swipe sideways to read the full diagram.</p>
      <pre className="overflow-x-auto rounded-2xl border border-line bg-[#0c2340] p-4 font-mono text-[0.72rem] leading-relaxed text-cyan-50 sm:text-xs">
        {children}
      </pre>
    </div>
  );
}

export function DirectAnswer({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-5 text-[#0c2340]" aria-label="Direct answer">
      <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cyan-700">Direct answer</p>
      <div className="mt-2 leading-relaxed">{children}</div>
    </aside>
  );
}

export function BlogTable({
  headers,
  rows,
  numericFrom,
}: {
  headers: string[];
  rows: string[][];
  numericFrom?: number;
}) {
  return (
    <div className="mt-5">
      <p className="mb-2 text-xs text-muted sm:hidden">Swipe sideways to see every column.</p>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-slate-50">
            {headers.map((header, index) => (
              <th
                key={header}
                className={`px-3 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-muted ${
                  numericFrom !== undefined && index >= numericFrom ? "text-right" : ""
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-line last:border-0">
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${index}`}
                  className={`px-3 py-3 align-top leading-relaxed ${
                    index === 0 ? "font-semibold text-[#0c2340]" : "text-muted"
                  } ${numericFrom !== undefined && index >= numericFrom ? "text-right tabular-nums" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

export function BlogArticle({
  jsonLd,
  eyebrow,
  title,
  description,
  publishedAt,
  readMinutes,
  toc,
  faqs,
  related,
  children,
}: {
  jsonLd: object[];
  eyebrow: string;
  title: string;
  description: string;
  publishedAt: string;
  readMinutes: number;
  toc: { id: string; label: string }[];
  faqs?: FaqItem[];
  related: { href: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="bg-paper">
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={eyebrow} title={title} description={description}>
        <p className="mt-4 font-mono text-xs text-cyan-300/90">
          <Link href={href("/founder")} className="underline-offset-2 hover:underline">
            {BLOG_AUTHOR}
          </Link>{" "}
          · {readMinutes} min read · Published {publishedAt}
        </p>
      </PageHero>
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <nav aria-label="Table of contents" className="mb-10 rounded-xl border border-line bg-white p-5">
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cyan-700">
            On this page
          </p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-cyan-700 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
            {faqs?.length ? (
              <li>
                <a href="#faq" className="text-cyan-700 hover:underline">
                  FAQ
                </a>
              </li>
            ) : null}
          </ol>
        </nav>

        <div className="space-y-10 text-[1.02rem] leading-relaxed text-muted [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0c2340] [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0c2340] [&_strong]:font-semibold [&_strong]:text-[#0c2340] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5">
          {children}
        </div>

        {faqs?.length ? (
          <div id="faq" className="scroll-mt-28">
            <FaqSection faqs={faqs} title="Frequently Asked Questions (FAQ)" />
          </div>
        ) : null}

        <div className="mt-12 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-6">
          <p className="font-semibold text-[#0c2340]">Related service pages</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {related.map((link) => (
              <li key={link.href}>
                <Link
                  href={href(link.href)}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium text-cyan-700 hover:border-cyan-200"
                >
                  {link.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={href("/blog")}
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-[#0c2340]"
        >
          <ArrowLeft className="h-4 w-4" /> All engineering articles
        </Link>
      </article>
    </div>
  );
}
