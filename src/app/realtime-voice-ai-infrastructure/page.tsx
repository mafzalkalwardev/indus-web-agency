import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { REALTIME_VOICE_AI_PAGE } from "@/lib/specialty-cluster";

const page = REALTIME_VOICE_AI_PAGE;

export const metadata = specialtyMetadata(page);

export default function RealtimeVoiceAiInfrastructurePage() {
  return <SpecialtyServicePage page={page} />;
}
