import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { AI_CHATBOTS_RAG_PAGE } from "@/lib/specialty-cluster";

const page = AI_CHATBOTS_RAG_PAGE;

export const metadata = specialtyMetadata(page);

export default function AiChatbotsRagDevelopmentPage() {
  return <SpecialtyServicePage page={page} />;
}
