import { SpecialtyServicePage, specialtyMetadata } from "@/components/services/SpecialtyServicePage";
import { PYTHON_AUTOMATION_SCRIPTS_PAGE } from "@/lib/specialty-cluster";

const page = PYTHON_AUTOMATION_SCRIPTS_PAGE;

export const metadata = specialtyMetadata(page);

export default function PythonAutomationScriptsPage() {
  return <SpecialtyServicePage page={page} />;
}
