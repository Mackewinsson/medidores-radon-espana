"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "radon:calculator-prefill";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [units, setUnits] = useState<number>(calculator.defaultUnits);
  const [selectedId, setSelectedId] = useState<string>(calculator.options[0].id);
  const [buildingType, setBuildingType] = useState<string>(calculator.buildingTypes[0]);
  const [city, setCity] = useState<string>(areaServed[0] ?? "Galicia");

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const minTotal = Math.round(units * activeOption.minPerUnit);
  const maxTotal = Math.round(units * activeOption.maxPerUnit);

  function handlePrefillLead() {
    if (typeof window === "undefined") return;
    const summary = `${buildingType} · ${activeOption.label} · ${units} ${calculator.unitLabel} (est. ${minTotal.toLocaleString("es-ES")}–${maxTotal.toLocaleString("es-ES")} €)`;
    window.dispatchEvent(
      new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, {
        detail: {
          city,
          details: summary,
        },
      })
    );
  }

  return (
    <section
      id="calculadora"
      className="my-8 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 text-[var(--theme-text)] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold text-[var(--theme-text)]">{calculator.title}</h2>
        <span className="rounded-full bg-[var(--theme-badge)]/15 px-3 py-1 text-xs font-semibold text-[var(--theme-badge)] ring-1 ring-[var(--theme-badge)]/30">
          Cálculo en EUR · Bq/m³
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="calc-building"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Tipo de inmueble
          </label>
          <select
            id="calc-building"
            value={buildingType}
            onChange={(e) => setBuildingType(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.buildingTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Tipo de medición o actuación
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-[var(--theme-muted)]">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-units"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Puntos a controlar:{" "}
            <span className="text-[var(--theme-text)] text-sm">
              {units} {calculator.unitLabel}
            </span>
          </label>
          <input
            id="calc-units"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={1}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full accent-[var(--theme-accent)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[var(--theme-muted)] mt-1">
            <span>{calculator.minUnits}</span>
            <span>{calculator.maxUnits}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Zona CSN / Comunidad
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-[var(--theme-surface-elevated)] p-4 border border-[var(--theme-border)]">
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--theme-muted)]">
            Rango orientativo en {city} ({units} {calculator.unitLabel})
          </p>
          <p className="text-2xl font-extrabold text-[var(--theme-accent)] mt-0.5">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-[11px] text-[var(--theme-muted)] mt-0.5">{activeOption.disclaimer}</p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefillLead}
          className="inline-flex items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Pedir estudio en {city}
        </a>
      </div>
    </section>
  );
}
