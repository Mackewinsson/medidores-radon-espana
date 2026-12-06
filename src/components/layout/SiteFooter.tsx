import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const guidePages = nichePages.filter((page) => !page.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((page) => page.slug.startsWith("zonas/"));

  return (
    <>
      <footer className="mt-auto border-t border-slate-200 bg-slate-50 pt-12 pb-24 md:pb-10 text-sm text-slate-600">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <p className="text-base font-extrabold tracking-tight text-slate-900">
                {nicheConfig.brandName}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                {nicheConfig.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900">
                CTE DB HS-6 · RD 1029/2022
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Guías y normativa
              </p>
              <ul className="space-y-2 text-xs">
                {guidePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Zonas CSN prioritarias
              </p>
              <ul className="space-y-2 text-xs">
                {zonePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Asesoramiento técnico
              </p>
              <p className="text-xs font-semibold text-slate-800">{nicheConfig.author.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {nicheConfig.author.role}
              </p>
              <p className="mt-2.5 text-xs text-slate-500">
                Cobertura: {nicheConfig.areaServed.join(" · ")}
              </p>
              <a
                href="#presupuesto"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors"
              >
                {nicheConfig.monetization.ctaButtonText}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500">
            <p>© 2026 {nicheConfig.brandName}. Todos los derechos reservados.</p>
            <p>Información técnica sobre gas radón (Bq/m³), laboratorio ISO/IEC 17025 y CTE DB HS-6.</p>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-lg px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 min-w-0">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--theme-accent)]">
              CTE DB HS-6 · 300 Bq/m³
            </p>
            <p className="truncate text-xs font-semibold text-slate-900">
              Medición y mitigación acreditada
            </p>
          </div>
          <a
            href="#presupuesto"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#B45309] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors"
          >
            Pedir presupuesto
          </a>
        </div>
      </div>
    </>
  );
}
