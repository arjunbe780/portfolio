"use client";

import { useRef, useState } from "react";
import { FEATURED_PROJECTS, PORTFOLIO_PROFILE } from "../data/portfolio";
import { FlipCalendar } from "./FlipCalendar";
import { usePortfolio } from "./PortfolioProvider";
import { SoloBot } from "./SoloBot";

const DOMAIN_SPOTLIGHTS = [
  {
    id: "fintech",
    label: "FinTech",
    projectTitle: "REVREX",
    company: "Datacaliper Pvt Ltd",
    summary: "Modular React.js & TypeScript general-ledger screens backed by Python REST APIs.",
    stack: ["React.js", "TypeScript", "Python"],
    projectId: "revrex",
  },
  {
    id: "mobile",
    label: "Mobile",
    projectTitle: "Vitaraka & ATS",
    company: "Approlabs Pvt Ltd",
    summary: "Live field-engineer tracking, inventory dispatch & digital invoicing on Android & iOS.",
    stack: ["React Native", "Node.js", "MySQL"],
    projectId: "vitaraka-ats",
  },
  {
    id: "payments",
    label: "Payments",
    projectTitle: "KiddeBudde Suite",
    company: "Approlabs Pvt Ltd",
    summary: "Dual-sided consumer mobile app & vendor portal with end-to-end Razorpay checkout.",
    stack: ["React Native", "React.js", "Razorpay"],
    projectId: "kiddebudde",
  },
  {
    id: "sports",
    label: "Sports",
    projectTitle: "22 Yards",
    company: "Approlabs Pvt Ltd",
    summary: "Real-time cricket match scoring and tournament organizer admin portal in Angular.",
    stack: ["Angular", "Node.js", "MySQL"],
    projectId: "22-yards",
  },
] as const;

export function HeroSection() {
  const {
    openAbilityCard,
    openHireModal,
    openResumeModal,
    openProjectDrawer,
    copyToClipboard,
    reducedMotion,
  } = usePortfolio();

  const specCardRef = useRef<HTMLDivElement>(null);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);

  const activeSpotlight = DOMAIN_SPOTLIGHTS[activeDomainIdx];

  const scrollToWorks = () => {
    document
      .getElementById("works")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const handleSpecMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = specCardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
  };

  const handleSpecLeave = () => {
    if (specCardRef.current) {
      specCardRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    }
  };

  const inspectActiveProject = () => {
    const found = FEATURED_PROJECTS.find((p) => p.id === activeSpotlight.projectId);
    if (found) openProjectDrawer(found, FEATURED_PROJECTS);
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="hero relative isolate z-[2] flex min-h-[100svh] flex-col overflow-hidden rounded-b-[2rem] shadow-[0_1px_0_rgba(15,20,25,0.08),0_1.75rem_3rem_-1.5rem_rgba(15,20,25,0.22)]"
      style={{
        background:
          "radial-gradient(120% 90% at 62% 30%, var(--hero-from) 0%, var(--hero-mid) 48%, var(--hero-to) 100%)",
      }}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 80%)",
        }}
      />

      {/* Dark Mode Radial Stage Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 [html[data-mode='dark']_&]:opacity-100"
        style={{
          background:
            "radial-gradient(120% 90% at 62% 30%, #131B29 0%, #0B0E14 50%, #06080C 100%)",
        }}
      />

      {/* Main Hero Content (No Avatar — Interactive Engineering Spotlight) */}
      <div className="hero__content shell relative z-20 flex flex-1 flex-col justify-center gap-10 pb-12 pt-28 lg:grid lg:min-h-[calc(100lvh-var(--bar-h))] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-16 lg:pt-28">
        {/* Left Column */}
        <div className="hero__left flex min-w-0 flex-col gap-6 lg:col-span-7">
          <p className="inline-flex items-center gap-2 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-[rgba(var(--fg-rgb),0.72)]">
            <span className="h-[0.45rem] w-[0.45rem] rounded-full bg-[#10B981] shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
            <span>{PORTFOLIO_PROFILE.roleLabel}</span>
          </p>

          <h1 className="h1 text-[2.625rem] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-[3.5rem] md:text-[4.25rem] lg:text-[4.75rem]">
            <span className="block">{PORTFOLIO_PROFILE.greetingLine}</span>
            <span className="block text-[rgba(var(--fg-rgb),0.46)]">
              {PORTFOLIO_PROFILE.subGreeting}
            </span>
            <FlipCalendar />
          </h1>

          <p className="max-w-[54ch] text-[0.98rem] leading-[1.65] text-[rgba(var(--fg-rgb),0.76)] sm:text-[1.0625rem]">
            {PORTFOLIO_PROFILE.heroValueProp}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={openHireModal}
              className="pill pill--dark pill--arrow focus-ring"
            >
              <span className="pill__in">
                <span>Start a conversation</span>
                <span className="pill__badge" aria-hidden="true">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToWorks}
              className="pill pill--outline focus-ring"
            >
              <span className="pill__in">
                <span>Explore pillars</span>
              </span>
            </button>

            <button
              type="button"
              onClick={openResumeModal}
              className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-medium text-[rgba(var(--fg-rgb),0.78)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:decoration-[var(--accent)]"
            >
              View Résumé / PDF
            </button>
          </div>
        </div>

        {/* Right Column: Autonomous Bot + Interactive Domain Switcher & Operator Dossier */}
        <div className="lg:col-span-5">
          <SoloBot />
          <div
            ref={specCardRef}
            onPointerMove={handleSpecMove}
            onPointerLeave={handleSpecLeave}
            className="tilt-subtle rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)]/90 p-6 shadow-[0_24px_54px_-24px_rgba(15,20,25,0.2)] backdrop-blur-md transition-[transform,border-color] duration-300 sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[rgba(var(--fg-rgb),0.68)]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>Shipped Domain Explorer</span>
              </div>
              <span className="rounded-full border border-[var(--line)] bg-[var(--surface)]/75 px-2.5 py-0.5 font-mono text-[0.7rem] font-medium text-[rgba(var(--fg-rgb),0.8)]">
                Chennai • Remote
              </span>
            </div>

            {/* Key Proof Metrics */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                ["4.5+ Yrs", "Experience"],
                ["7 Apps", "Shipped"],
                ["4", "Industries"],
              ].map(([val, lbl]) => (
                <div
                  key={lbl}
                  className="rounded-[0.95rem] border border-[var(--line)] bg-[var(--background)]/75 px-3 py-2.5 text-center"
                >
                  <div className="tnum text-lg font-bold tracking-tight text-[var(--foreground)] sm:text-xl">
                    {val}
                  </div>
                  <div className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[rgba(var(--fg-rgb),0.6)]">
                    {lbl}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Domain Selector */}
            <div
              role="tablist"
              aria-label="Preview shipped domain"
              className="mt-4 grid grid-cols-4 gap-1 rounded-xl border border-[var(--line)] bg-[var(--background)]/70 p-1"
            >
              {DOMAIN_SPOTLIGHTS.map((dom, idx) => {
                const active = idx === activeDomainIdx;
                return (
                  <button
                    key={dom.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDomainIdx(idx)}
                    className={`focus-ring rounded-lg py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? "bg-[var(--btn-bg)] text-[var(--btn-fg)] shadow-sm"
                        : "text-[rgba(var(--fg-rgb),0.68)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {dom.label}
                  </button>
                );
              })}
            </div>

            {/* Selected Domain Snapshot */}
            <div className="mt-3 rounded-[1rem] border border-[var(--line)] bg-[var(--background)]/65 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {activeSpotlight.projectTitle}
                </p>
                <span className="font-mono text-[11px] text-[var(--dinfo-accent)]">
                  {activeSpotlight.company}
                </span>
              </div>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[rgba(var(--fg-rgb),0.75)]">
                {activeSpotlight.summary}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {activeSpotlight.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[rgba(var(--fg-rgb),0.82)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={inspectActiveProject}
                  className="focus-ring font-mono text-[11px] font-semibold text-[var(--dinfo-accent)] underline underline-offset-4 hover:opacity-80"
                >
                  Inspect →
                </button>
              </div>
            </div>

            {/* Interactive Ability Pass + Copy Email */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--line)] pt-4">
              <button
                type="button"
                id="holoOpen"
                onClick={openAbilityCard}
                aria-haspopup="dialog"
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn-bg)] px-4 text-[0.8125rem] font-semibold text-[var(--btn-fg)] shadow-md transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" />
                <span>Developer pass</span>
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard("Email", PORTFOLIO_PROFILE.email)}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 font-mono text-[0.75rem] font-medium text-[rgba(var(--fg-rgb),0.8)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                <span>Copy email</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Status Bar */}
      <div className="hero__bar shell relative z-20 flex h-[var(--bar-h)] shrink-0 items-center justify-between gap-3 border-t border-[var(--line)] text-[0.75rem] font-medium uppercase tracking-[0.025em] text-[rgba(var(--fg-rgb),0.72)]">
        <span>{PORTFOLIO_PROFILE.availabilityHero}</span>
        <span className="hidden sm:inline">{PORTFOLIO_PROFILE.remoteStatus}</span>
        <button
          type="button"
          onClick={scrollToWorks}
          className="focus-ring inline-flex items-center gap-2 rounded px-1 py-1 transition-colors hover:text-[var(--foreground)]"
        >
          <span>Scroll to explore</span>
          <span className="inline-block animate-bounce" aria-hidden="true">
            ↓
          </span>
        </button>
      </div>
    </section>
  );
}
