import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceLanding } from "@/components/services/ServiceLanding";
import { serviceLandingJsonLd } from "@/lib/schema";
import { buyerKeywordsFor } from "@/lib/buyer-coverage";
import { ogImageUrl, selfReferencingMeta } from "@/lib/seo-meta";
import { SERVICE_INQUIRY_EMAIL, VOICE_AI_TTS_PAGE } from "@/lib/service-landings";

const page = VOICE_AI_TTS_PAGE;

const ogImage = {
  url: ogImageUrl(page.title, page.description),
  width: 1200,
  height: 630,
  alt: page.imageAlt,
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [...page.keywords, ...buyerKeywordsFor(page.path)],
  ...selfReferencingMeta(page.path),
  openGraph: {
    ...selfReferencingMeta(page.path).openGraph,
    title: page.title,
    description: page.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.description,
    images: [ogImage],
  },
};

export default function VoiceAiTtsPage() {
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
      { name: "Voice AI and custom TTS", path: page.path },
    ],
    faqs: [...(page.directAnswers ?? []), ...page.faqs],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceLanding page={page} />
    </>
  );
}
