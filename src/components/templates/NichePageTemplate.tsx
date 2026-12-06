import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const trustKpis = [
    { label: "Normativa", value: "CTE DB HS-6 / CSN", note: "RD 1029/2022" },
    { label: "Umbral legal", value: "300 Bq/m³ Verificado", note: "Recomendación OMS: 100" },
    { label: "Equipos", value: "Digitales y Pasivos CR-39", note: "Acreditación ISO 17025" },
    { label: "Cobertura", value: "Toda España", note: "Zonas I y II CSN" },
  ];

  const heroGuarantees = [
    "Cumplimiento CTE DB HS-6",
    "Detectores Digitales e ISO 17025",
    "Viviendas y Centros de Trabajo",
  ];

  const hasSections = Boolean(page.sections && page.sections.length > 0);
  const hasCalcOrTable = Boolean(page.comparisonTable || page.showCalculator);
  const hasProcessOrFaq = Boolean(page.howTo || page.faqs.length > 0);

  return (
    <>
      <JsonLd page={page} />
      <main className="w-full min-w-0">
        {isHome ? (
          <>
            <section
              aria-label="Presentación técnica"
              className="bg-gradient-to-b from-amber-50/50 via-white to-white border-b border-slate-200"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 lg:py-16">
                <div className="lg:col-span-7 min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-4">
                      <span
                        className="h-2 w-2 rounded-full bg-[#B45309]"
                        aria-hidden="true"
                      />
                      {page.kicker}
                    </p>
                  ) : null}

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    {page.h1}
                  </h1>

                  <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                    {nicheConfig.tagline}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-500">
                    Por{" "}
                    <span className="font-semibold text-slate-800">{nicheConfig.author.name}</span>{" "}
                    · {nicheConfig.author.role}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href="#presupuesto"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#92400E] transition-colors"
                    >
                      {nicheConfig.monetization.ctaButtonText}
                    </a>
                    <a
                      href={page.showCalculator ? "#calculadora" : "#comparativa"}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-colors"
                    >
                      {page.showCalculator ? "Calcular coste y Bq/m³" : "Ver comparativa técnica"}
                    </a>
                  </div>

                  <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-700">
                    {heroGuarantees.map((item) => (
                      <li key={item} className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-extrabold text-[#B45309]"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <div className="relative">
                    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/hero.jpg"
                        alt="Medición técnica de gas radón en España con detector digital y dosímetro homologado"
                        width={1344}
                        height={768}
                        fetchPriority="high"
                        decoding="async"
                        className="block h-auto w-full object-cover"
                      />
                    </div>
                    <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-3.5 shadow-lg">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                        Referencia oficial España
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900">
                        {page.keyMetricBadge || "Umbral Legal 300 Bq/m³ · RD 1029/2022"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Indicadores clave" className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {trustKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {kpi.label}
                      </dt>
                      <dd className="mt-1 text-sm sm:text-base font-extrabold text-slate-900">
                        {kpi.value}
                      </dd>
                      <dd className="mt-0.5 text-xs text-slate-600">{kpi.note}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </>
        ) : (
          <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Migas de pan" className="mb-4 text-xs text-slate-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? <span className="text-slate-400">/</span> : null}
                      <Link
                        href={crumb.href}
                        className="hover:text-[var(--theme-accent)] font-medium transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="min-w-0 max-w-3xl">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#B45309]"
                        aria-hidden="true"
                      />
                      {page.kicker}
                    </p>
                  ) : null}
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {page.h1}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600">
                    Por{" "}
                    <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span>{" "}
                    · {nicheConfig.author.role}
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href="#presupuesto"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors"
                  >
                    {nicheConfig.monetization.ctaButtonText}
                  </a>
                </div>
              </div>
            </div>
          </header>
        )}

        <div className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {hasSections ? (
              <div
                className={
                  page.sections!.length > 1 ? "grid md:grid-cols-2 gap-6" : "grid grid-cols-1 gap-6"
                }
              >
                {page.sections!.map((sec, idx) => (
                  <section
                    key={sec.heading}
                    className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs flex flex-col"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 text-xs font-extrabold text-[#B45309]"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-extrabold tracking-tight text-slate-900 leading-snug">
                        {sec.heading}
                      </h2>
                    </div>

                    <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets ? (
                      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-extrabold text-[#B45309]"
                            >
                              ✓
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {hasCalcOrTable ? (
          <div className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </div>
        ) : null}

        {hasProcessOrFaq ? (
          <div className="bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              <FaqSection faqs={page.faqs} />
            </div>
          </div>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="bg-white border-t border-slate-200 py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                Lecturas y guías relacionadas
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm font-bold text-slate-900 hover:border-[var(--theme-accent)] hover:bg-amber-50/40 transition-colors"
                    >
                      <span>{rel.h1}</span>
                      <span className="mt-3 text-xs font-semibold text-[#B45309]">
                        Leer guía técnica →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
