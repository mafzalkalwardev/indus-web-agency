import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { PROMPT_ENGINEERING_PAGE } from "@/lib/specialty-cluster";

const page = PROMPT_ENGINEERING_PAGE;

export const metadata = specialtyMetadata(page);

export default function PromptEngineeringPage() {
  return <SpecialtyServicePage page={page} />;
}
