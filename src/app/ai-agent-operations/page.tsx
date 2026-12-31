import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { AI_AGENT_OPERATIONS_PAGE } from "@/lib/specialty-cluster";

const page = AI_AGENT_OPERATIONS_PAGE;

export const metadata = specialtyMetadata(page);

export default function AiAgentOperationsPage() {
  return <SpecialtyServicePage page={page} />;
}
