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
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-1">
            Estimación técnica
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            {calculator.title}
          </h2>
        </div>
        <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900 shrink-0">
          Cálculo en EUR · Bq/m³
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="calc-building"
            className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2"
          >
            Tipo de inmueble
          </label>
          <select
            id="calc-building"
            value={buildingType}
            onChange={(e) => setBuildingType(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
          >
            {calculator.buildingTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-option"
            className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2"
          >
            Tipo de medición o actuación
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-600">{activeOption.notes}</p>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-units"
            className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2"
          >
            Puntos a controlar:{" "}
            <span className="text-slate-900 font-extrabold text-sm">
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
            className="w-full accent-[var(--theme-accent)] cursor-pointer h-2 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[11px] font-medium text-slate-500 mt-1.5">
            <span>{calculator.minUnits}</span>
            <span>{calculator.maxUnits}</span>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-city"
            className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-2"
          >
            Zona CSN / Comunidad
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-amber-50/70 p-4 sm:p-5 border border-amber-200">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-900/80">
            Rango orientativo en {city} ({units} {calculator.unitLabel})
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#B45309] mt-0.5">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-[11px] text-slate-600 mt-1">{activeOption.disclaimer}</p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefillLead}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors shrink-0"
        >
          Pedir estudio en {city}
        </a>
      </div>
    </section>
  );
}
