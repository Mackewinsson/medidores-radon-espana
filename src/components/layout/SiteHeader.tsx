"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    function handlePointerDown(e: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 min-w-0">
          <p className="truncate font-medium">
            Normativa CTE DB HS-6 · Criterios CSN (Límite 300 Bq/m³)
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-slate-300">Asesoramiento técnico en toda España</span>
            <a
              href="#presupuesto"
              className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors"
            >
              Solicitar estudio →
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs transition-all">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-2.5 min-w-0">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex min-h-[44px] items-center gap-2.5 group min-w-0 lg:shrink-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] text-sm font-black text-white shadow-xs transition-colors group-hover:bg-[var(--theme-accent-hover)]">
              {initials}
            </span>
            <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
              {nicheConfig.brandName}
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-4 xl:gap-5 min-w-0"
          >
            {nicheConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-600 hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#presupuesto"
              className="hidden md:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-[#92400E] transition-colors whitespace-nowrap"
            >
              Pedir presupuesto
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:border-[var(--theme-accent)] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-b border-slate-200 bg-white px-4 py-3 shadow-md"
        >
          <nav aria-label="Navegación móvil" className="mx-auto flex max-w-6xl flex-col gap-1">
            {nicheConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-[var(--theme-accent)] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[var(--theme-accent)] text-xs font-bold">
                  →
                </span>
              </Link>
            ))}
            <a
              href="#presupuesto"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-4 text-sm font-bold text-white hover:bg-[#92400E] transition-colors"
            >
              Pedir presupuesto técnico
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
