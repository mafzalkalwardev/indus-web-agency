import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { AI_REPORTING_DASHBOARDS_PAGE } from "@/lib/specialty-cluster";

const page = AI_REPORTING_DASHBOARDS_PAGE;

export const metadata = specialtyMetadata(page);

export default function AiReportingDashboardsPage() {
  return <SpecialtyServicePage page={page} />;
}
