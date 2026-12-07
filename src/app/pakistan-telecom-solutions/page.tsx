import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceLanding } from "@/components/services/ServiceLanding";
import { serviceLandingJsonLd } from "@/lib/schema";
import { pageSocialMeta } from "@/lib/seo-meta";
import { PAKISTAN_TELECOM_PAGE, SERVICE_INQUIRY_EMAIL } from "@/lib/service-landings";

const page = PAKISTAN_TELECOM_PAGE;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  ...pageSocialMeta({
    title: page.title,
    description: page.description,
    path: page.path,
    keywords: page.keywords,
    imageAlt: page.imageAlt,
  }),
};

export default function PakistanTelecomSolutionsPage() {
  const jsonLd = serviceLandingJsonLd({
    serviceName: page.h1,
    description: page.summary,
    path: page.path,
    email: SERVICE_INQUIRY_EMAIL,
    serviceType: page.serviceType,
    knowsAbout: page.keywords,
    services: page.sections.map((section) => ({
      name: section.heading,
      description: section.paragraphs[0],
    })),
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Pakistan telecom", path: page.path },
    ],
    faqs: page.faqs,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceLanding page={page} />
    </>
  );
}
