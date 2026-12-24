export interface DirectAnswer {
  q: string;
  a: string;
}

/** Quotable 40–60 word answers under question headings, for answer engines. */
export function DirectAnswers({
  items,
  className = "mt-12",
}: {
  items: readonly DirectAnswer[];
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <div className={className}>
      {items.map((item) => (
        <section key={item.q} className="mt-10 first:mt-0">
          <h2 className="text-xl font-bold text-[#0c2340]">{item.q}</h2>
          <p className="mt-3 leading-relaxed text-[#0c2340]">{item.a}</p>
        </section>
      ))}
    </div>
  );
}
