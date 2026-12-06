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
      className="my-12 scroll-mt-20 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-[var(--theme-text)]">{monetization.ctaTitle}</h2>
        {prefilled ? (
          <span className="rounded-full bg-[var(--theme-badge)]/15 px-3 py-1 text-xs font-semibold text-[var(--theme-badge)] ring-1 ring-[var(--theme-badge)]/30">
            Datos cargados desde calculadora
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-sm text-[var(--theme-muted)]">{monetization.ctaSubtitle}</p>

      {status === "sent" ? (
        <div className="mt-4 rounded-lg bg-[var(--theme-badge)]/15 border border-[var(--theme-badge)]/30 p-4 text-sm text-[var(--theme-badge)] font-medium">
          Solicitud recibida. Un técnico especialista en radón y humedades en {city} se pondrá en contacto contigo.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-phone"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-city"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Comunidad / Zona CSN
            </label>
            <select
              id="lead-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
            >
              {areaServed.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="lead-details"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <p className="text-xs text-[var(--theme-muted)] leading-relaxed">
              Sin spam ni compromiso · Comparativa independiente · Asesoramiento en Bq/m³ y CTE DB HS6
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
            >
              {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
            </button>
          </div>

          {status === "error" ? (
            <p className="sm:col-span-2 text-xs text-red-400">
              Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
