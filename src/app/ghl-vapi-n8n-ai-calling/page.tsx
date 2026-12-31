import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { GHL_VAPI_N8N_AI_CALLING_PAGE } from "@/lib/specialty-cluster";

const page = GHL_VAPI_N8N_AI_CALLING_PAGE;

export const metadata = specialtyMetadata(page);

export default function GhlVapiN8nAiCallingPage() {
  return <SpecialtyServicePage page={page} />;
}
