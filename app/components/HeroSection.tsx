"use client";

import { MARQUEE_STACK, PORTFOLIO_PROFILE } from "../data/portfolio";
import { HeroOrbitCanvas } from "./HeroOrbitCanvas";

export function HeroSection({
  theme,
  onCopyEmail,
  onOpenResume,
}: {
  theme: "dark" | "light";
  onCopyEmail: () => void;
  onOpenResume: () => void;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)] pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Grid + Aurora background (global Matrix Rain sits behind the page) */}
      <div aria-hidden="true" className="hero-grid" />
      <div aria-hidden="true" className="aurora-bg" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Identity */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-2)]/30 bg-[var(--accent-2-surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-2)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                Available for Frontend &amp; Mobile Roles
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-1)]/85 px-3.5 py-1.5 font-mono text-xs text-[var(--text-muted)]">
                Chennai, India • Coimbatore &amp; Remote
              </span>
            </div>

            <div className="space-y-3">
              <h1
                className="font-bold tracking-[-0.03em] text-[var(--text)]"
                style={{ fontSize: "clamp(2.75rem, 6vw, 4.5rem)", lineHeight: 1.04 }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>
              <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                <span className="text-grad">{PORTFOLIO_PROFILE.title}</span>
              </p>
            </div>

            <p className="max-w-2xl text-base leading-[1.65] text-[var(--text-muted)] sm:text-lg">
              {PORTFOLIO_PROFILE.heroValueProp}
            </p>

            {/* Primary / Secondary / Tertiary CTAs (min 44px touch target) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:brightness-110 active:scale-[0.97]"
                style={{ background: "var(--accent-grad)" }}
              >
                <span>View Projects</span>
                <span aria-hidden="true">→</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface-2)] active:scale-[0.97]"
              >
                <span>View Résumé / PDF</span>
              </button>

              <button
                type="button"
                onClick={onCopyEmail}
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-1)]/70 px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)] active:scale-[0.97]"
              >
                <span aria-hidden="true" className="text-[var(--accent)]">
                  @
                </span>
                <span>{PORTFOLIO_PROFILE.email}</span>
              </button>
            </div>

            {/* Quick Proof Stats */}
            <dl className="grid max-w-lg grid-cols-3 gap-3 border-t border-[var(--border)] pt-5">
              {[
                { value: PORTFOLIO_PROFILE.experienceYears, label: "Experience" },
                { value: "7", label: "Production Apps" },
                { value: "4", label: "Industries" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-0.5 font-mono text-[11px] tracking-[0.04em] text-[var(--text-subtle)] uppercase">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Direct Social Proof Strip */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm text-[var(--text-muted)]">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 font-medium transition hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 font-medium transition hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.phoneHref}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 font-mono text-xs transition hover:text-[var(--accent-2)]"
              >
                <span>{PORTFOLIO_PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Contained Lightweight 3D Object (Hero Only) */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <HeroOrbitCanvas theme={theme} />
          </div>
        </div>

        {/* Subtle Tech Marquee (pauses on hover/focus) */}
        <div
          aria-label="Core technology stack"
          className="marquee-wrapper mt-12 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-1)]/75 py-3 backdrop-blur-sm"
        >
          <div className="marquee-track flex items-center gap-8 px-4">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2.5 whitespace-nowrap font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
