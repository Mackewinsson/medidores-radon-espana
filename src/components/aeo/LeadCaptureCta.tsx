"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(areaServed[0] ?? "Galicia");
  const [details, setDetails] = useState("");
  const [prefilled, setPrefilled] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function handlePrefill(event: Event) {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) {
        setCity(customEvent.detail.city);
      }
      if (customEvent.detail.details) {
        setDetails(customEvent.detail.details);
      }
      setPrefilled(true);
      setStatus("idle");
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, handlePrefill);
    return () => window.removeEventListener(CALCULATOR_PREFILL_EVENT, handlePrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    const text = encodeURIComponent(
      `Hola, solicito estudio de radón en ${city}.\nNombre: ${name}\nTeléfono: ${phone}\nDetalles: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  return (
    <section
      id="presupuesto"
      className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            Presupuesto técnico sin compromiso
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {monetization.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {monetization.ctaSubtitle}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-[#B45309]"
              >
                ✓
              </span>
              <span>Protocolo adaptado a CTE DB HS-6 y RD 1029/2022 (300 Bq/m³).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-[#B45309]"
              >
                ✓
              </span>
              <span>Dosímetros pasivos CR-39 analizados en laboratorio ISO/IEC 17025.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-[#B45309]"
              >
                ✓
              </span>
              <span>Diagnóstico y mitigación por despresurización del terreno (SDD).</span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Cobertura Zona I y II CSN
            </p>
            <div className="flex flex-wrap gap-2">
              {areaServed.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Datos del inmueble o centro de trabajo
              </h3>
              {prefilled ? (
                <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
                  Datos cargados desde calculadora
                </span>
              ) : null}
            </div>

            {status === "sent" ? (
              <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950 font-medium">
                Solicitud recibida. Un técnico especialista en radón y humedades en {city} se pondrá en contacto contigo.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Laura"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-phone"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="600 000 000"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-city"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Comunidad / Zona CSN
                  </label>
                  <select
                    id="lead-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
                  >
                    {areaServed.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-details"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Inmueble, nivel Bq/m³ o servicio
                  </label>
                  <input
                    id="lead-details"
                    type="text"
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Sótano 85 m², lectura 420 Bq/m³ o informe CTE HS6"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Sin spam ni compromiso · Comparativa independiente · Asesoramiento en Bq/m³ y CTE DB HS-6
                  </p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[#B45309] px-6 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
                  </button>
                </div>

                {status === "error" ? (
                  <p className="sm:col-span-2 text-xs font-medium text-red-600">
                    Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
