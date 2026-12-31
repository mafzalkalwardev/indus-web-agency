import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { AI_APP_INTEGRATION_PAGE } from "@/lib/specialty-cluster";

const page = AI_APP_INTEGRATION_PAGE;

export const metadata = specialtyMetadata(page);

export default function AiAppIntegrationPage() {
  return <SpecialtyServicePage page={page} />;
}
