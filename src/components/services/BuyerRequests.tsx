import { buyerSectionFor } from "@/lib/buyer-coverage";

export function BuyerRequests({ path }: { path: string }) {
  const section = buyerSectionFor(path);
  if (!section) return null;

  return (
    <section className="mt-12 scroll-mt-40" id="who-hires-us">
      <h2 className="text-2xl font-bold text-[#0c2340]">{section.heading}</h2>
      <p className="mt-3 leading-relaxed text-muted">{section.intro}</p>
      <h3 className="mt-6 text-lg font-bold text-[#0c2340]">Common requests we handle</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
        {section.requests.map((request) => (
          <li key={request}>{request}</li>
        ))}
      </ul>
    </section>
  );
}
