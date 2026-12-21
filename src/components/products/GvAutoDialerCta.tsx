import { GV_AUTO_DIALER } from "@/lib/site-config";

/** Visible Chrome Web Store link for GV Auto Dialer. */
export function GvAutoDialerCta({ className = "mt-8" }: { className?: string }) {
  return (
    <aside className={`rounded-2xl border border-cyan-200 bg-cyan-50/70 p-5 sm:p-6 ${className}`}>
      <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-cyan-800">
        Chrome Web Store
      </p>
      <p className="mt-2 text-lg font-bold text-[#0c2340]">GV Auto Dialer by INDUS Web Agency</p>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
        Free 1-hour trial. Import a CSV or Excel list, dial contacts sequentially in voice.google.com, tag each
        outcome, and set a delay from 0 to 60 seconds between calls.
      </p>
      <a
        href={GV_AUTO_DIALER.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007492]"
      >
        Install GV Auto Dialer
      </a>
    </aside>
  );
}
