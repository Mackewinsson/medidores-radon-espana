import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogCanonical = getCanonicalUrl("blog");
const blogTitle = "Blog Técnico de Radón en España: Normativa, Equipos y Mitigación";
const blogDescription =
  "Artículos técnicos sobre gas radón en España: obligaciones del RD 1029/2022 en oficinas, medidores digitales vs CR-39 ENAC, mapas Zona I/II del CSN y ventilación de sótanos.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogCanonical,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: blogCanonical,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const blogPosts = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full min-w-0 bg-white">
      <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Migas de pan" className="mb-4 text-xs text-slate-600">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link
                  href="/"
                  className="hover:text-[var(--theme-accent)] font-medium transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-slate-400">/</span>
                <span className="font-semibold text-slate-900">Blog técnico</span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="min-w-0 max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B45309]" aria-hidden="true" />
                Blog Técnico · CTE DB HS-6 &amp; RD 1029/2022
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Guías técnicas y normativa sobre gas radón en España
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Análisis prácticos sobre cumplimiento laboral del RD 1029/2022, comparación entre
                detectores digitales y dosímetros CR-39 acreditados, zonas CSN I/II y soluciones de
                mitigación en sótanos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors"
              >
                {nicheConfig.monetization.ctaButtonText}
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-colors"
              >
                Ir a comparativa
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section aria-label="Artículos técnicos publicados" className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-[#B45309] transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {post.keyMetricBadge ? (
                      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900">
                        {post.keyMetricBadge}
                      </span>
                    ) : null}
                    <time
                      dateTime={post.datePublished}
                      className="text-xs font-medium text-slate-500"
                    >
                      {post.datePublished}
                    </time>
                  </div>

                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 leading-snug">
                    <Link
                      href={`/${post.slug}/`}
                      className="hover:text-[#B45309] transition-colors"
                    >
                      {post.h1}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {post.directAnswer}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <Link
                    href={`/${post.slug}/`}
                    className="inline-flex items-center text-sm font-bold text-[#B45309] hover:text-[#92400E] transition-colors"
                  >
                    Leer artículo completo →
                  </Link>
                  <a
                    href="#presupuesto"
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors"
                  >
                    Pedir estudio
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}
