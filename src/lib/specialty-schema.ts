import { SITE_CONTACT, SITE_SEO } from "@/lib/site-config";
import { absoluteCanonical } from "@/lib/seo-meta";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pakistanAndInternationalAreaServed,
  type FaqItem,
} from "@/lib/schema";

/** Stable Organization @id. Specialty Service nodes point here instead of inventing a second Organization. */
export const ORGANIZATION_ID = `${SITE_CONTACT.siteUrl}/#organization`;

function withoutContext<T extends { "@context": string }>(node: T): Omit<T, "@context"> {
  const { "@context": context, ...rest } = node;
  void context;
  return rest;
}

/**
 * Service, optional SoftwareApplication, FAQ, and breadcrumbs for a specialty page.
 * Service.provider references the site Organization @id.
 */
export function specialtyPageJsonLd(opts: {
  serviceName: string;
  description: string;
  path: string;
  serviceType: string;
  knowsAbout: string[];
  services: { name: string; description: string }[];
  breadcrumbs: { name: string; path: string }[];
  faqs: FaqItem[];
  software?: {
    name: string;
    description: string;
    applicationCategory: string;
    operatingSystem: string;
  };
}) {
  const url = absoluteCanonical(opts.path);
  const graph: object[] = [
    withoutContext(breadcrumbJsonLd(opts.breadcrumbs)),
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_SEO.name,
      url: SITE_CONTACT.siteUrl,
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: opts.serviceName,
      serviceType: opts.serviceType,
      description: opts.description,
      url,
      areaServed: pakistanAndInternationalAreaServed(),
      provider: { "@id": ORGANIZATION_ID },
      knowsAbout: opts.knowsAbout,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: opts.serviceName,
        itemListElement: opts.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
          },
        })),
      },
    },
  ];

  if (opts.software) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${url}#software`,
      name: opts.software.name,
      description: opts.software.description,
      url,
      applicationCategory: opts.software.applicationCategory,
      operatingSystem: opts.software.operatingSystem,
      provider: { "@id": ORGANIZATION_ID },
    });
  }

  graph.push(withoutContext(faqPageJsonLd(opts.faqs)));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
