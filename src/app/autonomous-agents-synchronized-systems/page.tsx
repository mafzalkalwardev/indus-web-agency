import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AiAgentClusterLanding } from "@/components/services/AiAgentClusterLanding";
import { clusterPageJsonLd } from "@/lib/schema";
import { pageSocialMeta } from "@/lib/seo-meta";
import { AUTONOMOUS_AGENTS_PAGE, SERVICE_CLUSTER_PAGES } from "@/lib/service-cluster";

const page = AUTONOMOUS_AGENTS_PAGE;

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

export default function AutonomousAgentsSynchronizedSystemsPage() {
  const jsonLd = clusterPageJsonLd({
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
      { name: "Custom AI agents", path: "/ai-agents" },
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
        clusterPages={SERVICE_CLUSTER_PAGES}
        clusterNavLabel="Operations and build cluster"
      />
    </>
  );
}
