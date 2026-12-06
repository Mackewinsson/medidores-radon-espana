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
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[var(--theme-bg)]/90 border-b border-[var(--theme-border)] transition-all"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-h-[44px] items-center gap-2.5 group min-w-0"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-[var(--theme-accent-text)] shadow-sm transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-[var(--theme-text)]">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--theme-muted)]"
        >
          {nicheConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[var(--theme-text)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#presupuesto"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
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
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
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

      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-xl px-4 py-3"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-semibold text-[var(--theme-text)] hover:bg-[var(--theme-surface)] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[var(--theme-accent)] text-xs">
                  →
                </span>
              </Link>
            ))}
            <a
              href="#presupuesto"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
            >
              Pedir presupuesto técnico
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
