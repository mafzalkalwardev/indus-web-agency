import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { ECOMMERCE_SOCIAL_AUTOMATION_PAGE } from "@/lib/specialty-cluster";

const page = ECOMMERCE_SOCIAL_AUTOMATION_PAGE;

export const metadata = specialtyMetadata(page);

export default function EcommerceSocialAutomationPage() {
  return <SpecialtyServicePage page={page} />;
}
