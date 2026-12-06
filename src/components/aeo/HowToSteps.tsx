import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  const gridColsClass =
    steps.length === 3 ? "grid sm:grid-cols-3 gap-5" : "grid sm:grid-cols-2 lg:grid-cols-4 gap-5";

  return (
    <section aria-labelledby="howto-heading">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-1">
          Metodología técnica
        </p>
        <h2 id="howto-heading" className="text-2xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h2>
      </div>
      <ol className={gridColsClass}>
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-2xs"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#B45309] text-xs font-extrabold text-white shadow-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              {step.duration ? (
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {step.duration}
                </span>
              ) : null}
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">{step.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
