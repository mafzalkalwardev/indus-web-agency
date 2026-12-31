import {
  FOUNDER_FAQS,
  FOUNDER_PAGE_URL,
  FOUNDER_PUBLIC,
  ORGANIZATION_ID,
  PERSON_ID,
  PERSON_SAME_AS,
  PUBLIC_AGENCY_EMAIL,
} from "@/lib/founder";
import { buyerFaqsFor } from "@/lib/buyer-coverage";
import { ORGANIZATION_KNOWS_ABOUT, ORGANIZATION_SAME_AS, SITE_CONTACT, SITE_SEO } from "@/lib/site-config";
import { absoluteCanonical } from "@/lib/seo-meta";

export function personRef() {
  return { "@id": PERSON_ID };
}

export function organizationRef() {
  return { "@id": ORGANIZATION_ID };
}

/** Canonical Person node. Other graphs should point at PERSON_ID rather than inventing a second Person. */
export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: FOUNDER_PUBLIC.name,
    alternateName: [...FOUNDER_PUBLIC.alternateName],
    jobTitle: FOUNDER_PUBLIC.title,
    description: FOUNDER_PUBLIC.bio,
    url: FOUNDER_PAGE_URL,
    email: PUBLIC_AGENCY_EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    worksFor: organizationRef(),
    sameAs: [...PERSON_SAME_AS],
  };
}

/** Canonical Organization node used in the root layout and on /founder. */
export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_SEO.name,
    legalName: SITE_SEO.legalName,
    url: SITE_CONTACT.siteUrl,
    logo: `${SITE_CONTACT.siteUrl}/images/logo-trimmed.png`,
    email: PUBLIC_AGENCY_EMAIL,
    telephone: SITE_CONTACT.whatsapp,
    founder: personRef(),
    sameAs: [...ORGANIZATION_SAME_AS],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: PUBLIC_AGENCY_EMAIL,
        telephone: SITE_CONTACT.whatsapp,
        availableLanguage: ["en"],
      },
    ],
    knowsAbout: [...ORGANIZATION_KNOWS_ABOUT],
    areaServed: "Worldwide",
    knowsLanguage: ["en"],
  };
}

export function founderProfileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      withoutContext(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Founder", path: "/founder" },
        ]),
      ),
      {
        "@type": "ProfilePage",
        "@id": `${FOUNDER_PAGE_URL}#profile`,
        url: FOUNDER_PAGE_URL,
        name: FOUNDER_PUBLIC.pageTitle,
        description: FOUNDER_PUBLIC.pageDescription,
        mainEntity: personRef(),
        about: personRef(),
      },
      personJsonLd(),
      organizationJsonLd(),
      withoutContext(faqPageJsonLd(FOUNDER_FAQS)),
    ],
  };
}

export type FaqItem = { q: string; a: string };

export function faqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteCanonical(item.path),
    })),
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  modifiedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.publishedAt,
    dateModified: opts.modifiedAt || opts.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_SEO.name,
      url: SITE_CONTACT.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_SEO.name,
      url: SITE_CONTACT.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONTACT.siteUrl}/images/logo-trimmed.png`,
      },
    },
    mainEntityOfPage: `${SITE_CONTACT.siteUrl}${opts.path}`,
  };
}

/** Engineering write-ups: Person author, Organization publisher, TechArticle type. */
export function techArticleJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  modifiedAt?: string;
  keywords?: string[];
}) {
  const url = absoluteCanonical(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.publishedAt,
    dateModified: opts.modifiedAt || opts.publishedAt,
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: FOUNDER_PUBLIC.name,
      url: FOUNDER_PAGE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_SEO.name,
      url: SITE_CONTACT.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONTACT.siteUrl}/images/logo-trimmed.png`,
      },
    },
    mainEntityOfPage: url,
    url,
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
  };
}

export function softwareItemListJsonLd(opts: {
  name: string;
  path: string;
  items: {
    name: string;
    description: string;
    url: string;
    anchorId: string;
    operatingSystem?: string;
  }[];
}) {
  const pageUrl = absoluteCanonical(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: opts.name,
    url: pageUrl,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${pageUrl}#${item.anchorId}`,
      item: {
        "@type": "SoftwareApplication",
        name: item.name,
        description: item.description,
        url: item.url,
        ...(item.operatingSystem ? { operatingSystem: item.operatingSystem } : {}),
        provider: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: SITE_SEO.name,
          url: SITE_CONTACT.siteUrl,
        },
      },
    })),
  };
}

export function serviceOfferCatalogJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  services: { name: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteCanonical(opts.path),
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_SEO.name,
      url: SITE_CONTACT.siteUrl,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
  };
}

/** Cities named in Pakistan service-area markup, plus international coverage. */
export function pakistanAndInternationalAreaServed() {
  return [
    { "@type": "Country", name: "Pakistan" },
    ...["Islamabad", "Lahore", "Karachi"].map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "Country", name: "Pakistan" },
    })),
    { "@type": "Place", name: "International" },
  ];
}

function withoutContext<T extends { "@context": string }>(node: T): Omit<T, "@context"> {
  const { "@context": context, ...rest } = node;
  void context;
  return rest;
}

/**
 * One JSON-LD graph: breadcrumbs, FAQ, the Service, and the studio as a
 * ProfessionalService / LocalBusiness (both are Organization subtypes).
 */
export function serviceLandingJsonLd(opts: {
  serviceName: string;
  description: string;
  path: string;
  email: string;
  serviceType: string;
  knowsAbout: string[];
  services: { name: string; description: string }[];
  breadcrumbs: { name: string; path: string }[];
  faqs: FaqItem[];
}) {
  const faqs = [...opts.faqs, ...buyerFaqsFor(opts.path)];
  const url = absoluteCanonical(opts.path);
  const orgId = `${url}#organization`;
  const areaServed = pakistanAndInternationalAreaServed();
  const logo = `${SITE_CONTACT.siteUrl}/images/logo-trimmed.png`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      withoutContext(breadcrumbJsonLd(opts.breadcrumbs)),
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": orgId,
        name: SITE_SEO.name,
        legalName: SITE_SEO.legalName,
        description: opts.description,
        url,
        image: logo,
        logo,
        email: opts.email,
        founder: personRef(),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Islamabad",
          addressCountry: "PK",
        },
        areaServed,
        knowsAbout: opts.knowsAbout,
        parentOrganization: organizationRef(),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: opts.serviceName,
        serviceType: opts.serviceType,
        description: opts.description,
        url,
        areaServed,
        provider: { "@id": orgId },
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
      withoutContext(faqPageJsonLd(faqs)),
    ],
  };
}

/** Service, optional SoftwareApplication, FAQ, and breadcrumbs for a cluster page. */
export function clusterPageJsonLd(opts: {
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
      "@type": "Service",
      "@id": `${url}#service`,
      name: opts.serviceName,
      serviceType: opts.serviceType,
      description: opts.description,
      url,
      areaServed: pakistanAndInternationalAreaServed(),
      provider: {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_SEO.name,
        url: SITE_CONTACT.siteUrl,
      },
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
      provider: {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_SEO.name,
        url: SITE_CONTACT.siteUrl,
      },
    });
  }

  graph.push(withoutContext(faqPageJsonLd([...opts.faqs, ...buyerFaqsFor(opts.path)])));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function howToJsonLd(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
  };
}
