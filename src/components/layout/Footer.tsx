import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight, Hammer, Boxes, MapPin } from "lucide-react";
import { href, basePath } from "@/lib/paths";
import { FOOTER_STUDIO_LINKS, FOOTER_PRODUCT_LINKS } from "@/lib/site-nav";
import { LIVE_PRODUCTS } from "@/lib/products";

export function Footer() {
  const bp = basePath();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#0c2340] text-slate-300 print:hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(34,211,238,0.12),transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
        {/* Dual-path CTA */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-500/20" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-cyan-300">
                <Hammer className="h-3 w-3" /> Custom builds
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                Need software built for your business?
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                Websites, apps, dialers, and automation — scoped, designed, and shipped by our studio.
                Typical response within 24 hours.
              </p>
              <Link
                href={href("/start-project")}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent-strong px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007492]"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-500/20" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-cyan-300">
                <Boxes className="h-3 w-3" /> Software shelf
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                Products we publish, plus licensed downloads
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                MailForge, Routelix, Laneora, and the rest of the product line. Licensed dialer, email,
                and scraper downloads start at $19/mo.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={href("/products")}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0c2340] transition hover:bg-slate-100"
                >
                  Browse products <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={href("/demos")}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Live demos
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Link grid */}
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href={href("/")} className="inline-flex items-center gap-2.5">
              <Image
                src={`${bp}/images/logo-icon.png`}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <div>
                <span className="block text-lg font-bold text-white">INDUS</span>
                <span className="block text-xs text-cyan-400">Web Agency</span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A software studio and product company — we build custom solutions for clients and ship the
              same in-house automation tools as subscriptions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300">50+ projects shipped</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300">13 licensed products</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300">24h response</span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cyan-400">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_STUDIO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={href(item.href)} className="text-sm text-slate-300 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cyan-400">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LIVE_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link href={href(`/products#${product.id}`)} className="text-sm text-slate-300 transition hover:text-white">
                    {product.name}
                    {product.comingSoon ? <span className="text-slate-400"> — Coming soon</span> : null}
                  </Link>
                </li>
              ))}
              {FOOTER_PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={href(item.href)} className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cyan-400">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link href={href("/agency/islamabad")} className="text-sm text-slate-300 transition hover:text-white">Web agencies Islamabad</Link></li>
              <li><Link href={href("/compare/web-agency-islamabad")} className="text-sm text-slate-300 transition hover:text-white">Islamabad agency comparison</Link></li>
              <li><Link href={href("/process/custom-dialer-crm")} className="text-sm text-slate-300 transition hover:text-white">How we build dialer + CRM</Link></li>
              <li><Link href={href("/resources/dialer-crm-checklist")} className="text-sm text-slate-300 transition hover:text-white">Dialer + CRM checklist</Link></li>
              <li><Link href={href("/telecom")} className="text-sm text-slate-300 transition hover:text-white">Telecom hub</Link></li>
              <li><Link href={href("/telecom/best-auto-dialers")} className="text-sm text-slate-300 transition hover:text-white">Auto dialers</Link></li>
              <li><Link href={href("/telecom/verticals/insurance")} className="text-sm text-slate-300 transition hover:text-white">Insurance dialer + CRM</Link></li>
              <li><Link href={href("/compare/indus-vs-cloud-dialers")} className="text-sm text-slate-300 transition hover:text-white">vs Orum/Mojo-style dialers</Link></li>
              <li><Link href={href("/compare/ai-dialer-crm-vs-saas")} className="text-sm text-slate-300 transition hover:text-white">AI dialer CRM vs SaaS</Link></li>
              <li><Link href={href("/compare/custom-crm-vs-off-the-shelf")} className="text-sm text-slate-300 transition hover:text-white">Custom CRM vs off-the-shelf</Link></li>
              <li><Link href={href("/work/ai-custom-dialer-crm")} className="text-sm text-slate-300 transition hover:text-white">AI dialer + CRM case study</Link></li>
              <li><Link href={href("/telecom/use-cases")} className="text-sm text-slate-300 transition hover:text-white">Dialer use cases</Link></li>
              <li><Link href={href("/telecom/markets")} className="text-sm text-slate-300 transition hover:text-white">Global markets</Link></li>
              <li><Link href={href("/telecom/crm-types")} className="text-sm text-slate-300 transition hover:text-white">Telecom CRM types</Link></li>
              <li><Link href={href("/guides")} className="text-sm text-slate-300 transition hover:text-white">Guides & articles</Link></li>
              <li><Link href={href("/tools/dialer-calculator")} className="text-sm text-slate-300 transition hover:text-white">Dialer calculator</Link></li>
              <li><Link href={href("/resources/dialer-guide")} className="text-sm text-slate-300 transition hover:text-white">Free comparison guide</Link></li>
              <li><Link href={href("/resources/dialer-comparison")} className="text-sm text-slate-300 transition hover:text-white">Printable comparison chart</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cyan-400">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a href="mailto:info@mail.induswebagency.com" className="text-slate-300 transition hover:text-white">
                  info@mail.induswebagency.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span className="text-slate-400">Islamabad, Pakistan · Remote worldwide</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative mt-12 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <p className="text-center text-xs text-slate-400 sm:text-left">
            © {year} INDUS Web Agency. Custom software studio &amp; automation product shelf.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link href={href("/faq")} className="transition hover:text-cyan-400">FAQ</Link>
            <Link href={href("/terms")} className="transition hover:text-cyan-400">Terms</Link>
            <Link href={href("/privacy")} className="transition hover:text-cyan-400">Privacy</Link>
            <Link href={href("/signup")} className="transition hover:text-cyan-400">Create account</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
