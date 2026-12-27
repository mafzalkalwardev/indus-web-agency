import Link from "next/link";
import { href } from "@/lib/paths";

export interface EngineeringNote {
  href: string;
  title: string;
  body: string;
}

/** Contextual links from commercial pages to engineering teardowns. */
export function EngineeringNotes({
  heading = "Engineering notes",
  intro,
  items,
}: {
  heading?: string;
  intro: string;
  items: readonly EngineeringNote[];
}) {
  if (!items.length) return null;
  return (
    <section className="border-t border-line bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold text-[#0c2340]">{heading}</h2>
        <p className="mt-2 max-w-2xl text-muted">{intro}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="rounded-2xl border border-line bg-paper p-6 transition hover:border-cyan-200 hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-[#0c2340]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
