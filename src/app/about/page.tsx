import { FadeIn } from "@/components/agency/FadeIn";
import { AboutPageContent } from "@/components/agency/AboutPageContent";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { selfReferencingMeta } from "@/lib/seo-meta";
import { href } from "@/lib/paths";

export const metadata = {
  title: { absolute: "About INDUS Web Agency Engineers Behind the Dialers" },
  description:
    "Meet Muhammad Afzal and Muhammad Ahmed, the INDUS team behind Google Voice dialers, custom CRMs, and licensed tools. Read the studio story or start a project.",
  ...selfReferencingMeta("/about"),
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <section className="relative overflow-hidden border-b border-line bg-[#0c2340] py-24 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <FadeIn>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-cyan-400" />
              <p className="eyebrow text-slate-300">About INDUS</p>
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              Built by Muhammad Afzal &amp; Muhammad Ahmed
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              A two-person engineering team — founder &amp; principal engineer, and full-stack developer. CRM,
              dispatch dialers, email platforms, scrapers, and the licensed products on this site.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={href("/start-project")}>
                  Work with us <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={href("/founder")}>Founder profile</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={href("/contact")}>Contact the team</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <AboutPageContent />
    </div>
  );
}
