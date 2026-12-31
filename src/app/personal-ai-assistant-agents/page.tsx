import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { PERSONAL_AI_ASSISTANT_AGENTS_PAGE } from "@/lib/specialty-cluster";

const page = PERSONAL_AI_ASSISTANT_AGENTS_PAGE;

export const metadata = specialtyMetadata(page);

export default function PersonalAiAssistantAgentsPage() {
  return <SpecialtyServicePage page={page} />;
}
