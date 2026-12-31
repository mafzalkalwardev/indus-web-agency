import type { Metadata } from "next";
import { buyerKeywordsFor } from "@/lib/buyer-coverage";
import { SITE_CONTACT, SITE_SEO } from "@/lib/site-config";

/**
 * Root-relative path for a self-referencing canonical.
 * Homepage is "/". Every other path has a leading slash and no trailing slash,
 * matching `trailingSlash: false`.
 */
export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "") || "/";
}

/**
 * Absolute www URL for a path. Homepage is `https://www.induswebagency.com`
 * (no trailing slash), which is what Next.js emits for canonical "/" when
 * `trailingSlash` is false. Other paths have no trailing slash.
 */
export function absoluteCanonical(path: string): string {
  const canonical = canonicalPath(path);
  if (canonical === "/") return SITE_CONTACT.siteUrl;
  return `${SITE_CONTACT.siteUrl}${canonical}`;
}

/**
 * Absolute `/api/og` URL on the canonical host.
 * The GitHub Pages workflow deletes `src/app/api` before static export, so
 * cards point at www.induswebagency.com instead of a Pages-relative path.
 */
export function ogImageUrl(title: string, subtitle: string): string {
  return `${SITE_CONTACT.siteUrl}/api/og?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle.slice(0, 140))}`;
}

export const DEFAULT_OG_TITLE = "INDUS Web Agency";
export const DEFAULT_OG_SUBTITLE = "Outbound auto dialers, custom CRMs, and web software";

export const defaultOgImage = {
  url: ogImageUrl(DEFAULT_OG_TITLE, DEFAULT_OG_SUBTITLE),
  width: 1200,
  height: 630,
  alt: "INDUS Web Agency — outbound auto dialers, custom CRMs, and web software",
};

/** Open Graph defaults shared by the root layout and pages that only override the URL. */
export const siteOpenGraph: Metadata["openGraph"] = {
  type: "website",
  siteName: SITE_SEO.name,
  title: SITE_SEO.title,
  description: SITE_SEO.description,
  images: [defaultOgImage],
};

/**
 * Self-referencing canonical and og:url for an indexable page.
 * `openGraph` is replaced (not deep-merged) when a page sets it, so this
 * repeats the site defaults and only changes `url`.
 */
export function selfReferencingMeta(path: string): Pick<Metadata, "alternates" | "openGraph"> {
  const canonical = canonicalPath(path);
  return {
    alternates: { canonical },
    openGraph: {
      ...siteOpenGraph,
      url: canonical,
    },
  };
}

/** Build Open Graph / Twitter metadata with a generated OG image. */
export function pageSocialMeta(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Alt text for the generated Open Graph and Twitter image. */
  imageAlt?: string;
}): Pick<Metadata, "openGraph" | "twitter" | "keywords" | "alternates"> {
  const path = canonicalPath(opts.path);
  const ogUrl = ogImageUrl(opts.title, opts.description.slice(0, 120));
  const imageAlt = opts.imageAlt ?? opts.title;
  const extraKeywords = buyerKeywordsFor(opts.path).filter(
    (keyword) => !opts.keywords?.includes(keyword),
  );
  const keywords = opts.keywords ? [...opts.keywords, ...extraKeywords] : extraKeywords.length ? extraKeywords : opts.keywords;
  return {
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_SEO.name,
      title: opts.title,
      description: opts.description,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [{ url: ogUrl, alt: imageAlt }],
    },
  };
}

/** Open Graph article metadata plus Twitter card for a published write-up. */
export function articleSocialMeta(opts: {
  title: string;
  description: string;
  path: string;
  publishedTime: string;
  authors?: string[];
  keywords?: string[];
  imageAlt?: string;
}): Pick<Metadata, "openGraph" | "twitter" | "keywords" | "alternates" | "authors"> {
  const path = canonicalPath(opts.path);
  const ogUrl = ogImageUrl(opts.title, opts.description.slice(0, 120));
  const imageAlt = opts.imageAlt ?? opts.title;
  const authors = opts.authors ?? ["Muhammad Afzal Kalwar"];
  return {
    keywords: opts.keywords,
    authors: authors.map((name) => ({ name })),
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_SEO.name,
      title: opts.title,
      description: opts.description,
      publishedTime: `${opts.publishedTime.slice(0, 10)}T00:00:00.000Z`,
      authors,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [{ url: ogUrl, alt: imageAlt }],
    },
  };
}
