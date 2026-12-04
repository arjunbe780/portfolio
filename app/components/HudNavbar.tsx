"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "#about", code: "01" },
  { label: "Stack", href: "#stack", code: "02" },
  { label: "Projects", href: "#projects", code: "03" },
  { label: "Experience", href: "#experience", code: "04" },
  { label: "Contact", href: "#contact", code: "05" },
];

export function HudNavbar({
  onOpenCommand,
  onOpenResume,
  high3D,
  onToggle3D,
}: {
  onOpenCommand: () => void;
  onOpenResume: () => void;
  high3D: boolean;
  onToggle3D: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-cyan-400/15 bg-[#04070d]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Callsign Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-950/40 font-mono text-xs font-semibold text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.16)] transition group-hover:scale-105 group-hover:border-cyan-300 group-hover:shadow-[0_0_24px_rgba(0,240,255,0.35)]">
            AE
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
          </span>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wider text-white">
              ARJUNAN E
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300/75">
              SYS // 3D.HUD
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-slate-950/60 px-2 py-1 backdrop-blur-md md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <span className="font-mono text-[10px] text-cyan-400/60 group-hover:text-cyan-300">
                {item.code}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* 3D Intensity Toggle */}
          <button
            type="button"
            onClick={onToggle3D}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/75 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
            title="Toggle 3D WebGL & Perspective Tilt Intensity"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                high3D
                  ? "animate-pulse bg-emerald-400 shadow-[0_0_8px_#10b981]"
                  : "bg-slate-400"
              }`}
            />
            <span className="hidden sm:inline">
              3D FX: {high3D ? "HIGH" : "SUBTLE"}
            </span>
            <span className="sm:hidden">3D</span>
          </button>

          {/* Printable Resume Trigger */}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/50 bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-100 shadow-[0_0_16px_rgba(0,240,255,0.16)] transition hover:border-cyan-300 hover:brightness-110"
          >
            <span>Resume</span>
          </button>

          {/* Command Palette */}
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-slate-900/70 px-2.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/60 hover:bg-cyan-950/40 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 sm:inline-flex"
            aria-label="Open quick command palette"
          >
            <span className="text-cyan-400">⌘</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
              K
            </kbd>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-cyan-400/40 md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen ? (
        <div className="border-t border-cyan-400/15 bg-[#04070d]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-cyan-400/80">
                  {`//${item.code}`}
                </span>
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
