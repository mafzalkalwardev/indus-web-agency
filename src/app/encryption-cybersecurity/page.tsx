import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { ENCRYPTION_CYBERSECURITY_PAGE } from "@/lib/specialty-cluster";

const page = ENCRYPTION_CYBERSECURITY_PAGE;

export const metadata = specialtyMetadata(page);

export default function EncryptionCybersecurityPage() {
  return <SpecialtyServicePage page={page} />;
}
