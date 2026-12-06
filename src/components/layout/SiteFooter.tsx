import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-600">
      <div className="mx-auto max-w-4xl px-4 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-slate-900">{nicheConfig.brandName}</p>
          <p className="mt-1 leading-relaxed">{nicheConfig.description}</p>
          <p className="mt-2 text-slate-500">
            Zonas cubiertas: {nicheConfig.areaServed.join(" · ")}
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-2">Guías y comparativas</p>
          <ul className="space-y-1.5">
            {nichePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/`} className="hover:text-slate-900 underline-offset-2 hover:underline">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
