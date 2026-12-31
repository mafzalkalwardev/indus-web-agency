import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AiAgentClusterLanding } from "@/components/services/AiAgentClusterLanding";
import type { ClusterPage } from "@/lib/ai-agent-cluster";
import { pageSocialMeta } from "@/lib/seo-meta";
import { SPECIALTY_CLUSTER_PAGES } from "@/lib/specialty-cluster";
import { specialtyPageJsonLd } from "@/lib/specialty-schema";

export function specialtyMetadata(page: ClusterPage): Metadata {
  return {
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
}

export function SpecialtyServicePage({ page }: { page: ClusterPage }) {
  const jsonLd = specialtyPageJsonLd({
    serviceName: page.h1,
    description: page.summary,
    path: page.path,
    serviceType: page.serviceType,
    knowsAbout: page.knowsAbout,
    services: page.aeo.map((block) => ({
      name: block.question,
      description: block.answer,
    })),
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: page.breadcrumbName, path: page.path },
    ],
    faqs: page.faqs,
    software: page.software,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <AiAgentClusterLanding
        page={page}
        clusterPages={SPECIALTY_CLUSTER_PAGES}
        clusterNavLabel="Specialty services cluster"
      />
    </>
  );
}
