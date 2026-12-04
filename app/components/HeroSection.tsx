"use client";

import { PORTFOLIO_PROFILE, TELEMETRY_STATS } from "../data/portfolio";
import { CornerReticles, StatusPulse } from "./HudPrimitives";
import { TiltCard } from "./TiltCard";

export function HeroSection({
  onCopy,
  high3D = true,
}: {
  onCopy: (label: string, value: string) => void;
  high3D?: boolean;
}) {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Identity Column */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPulse label="AVAILABLE FOR NEW ROLES" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300">
              <span className="text-cyan-400">LOC //</span>
              {PORTFOLIO_PROFILE.location} • Open to Coimbatore &amp; Remote
            </span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.25em] text-cyan-300/85 uppercase">
              {PORTFOLIO_PROFILE.callsign}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
              <span className="text-holo">{PORTFOLIO_PROFILE.name}</span>
            </h1>
            <p className="font-[family-name:var(--font-display)] text-xl font-medium text-slate-200 sm:text-2xl">
              {PORTFOLIO_PROFILE.title}
            </p>
            <div className="inline-flex w-fit flex-wrap items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-950/25 px-3.5 py-2 font-mono text-xs text-cyan-200 sm:text-sm">
              <span className="text-cyan-400">&gt;</span>
              <span>{PORTFOLIO_PROFILE.stackHeadline}</span>
            </div>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
            4+ years shipping production web and cross-platform mobile apps in{" "}
            <strong className="font-semibold text-white">
              React.js, React Native, Angular &amp; TypeScript
            </strong>
            —from FinTech ledgers and Razorpay checkouts to live
            field-technician tracking, backed by hands-on Node.js, Python &amp;
            Laravel API debugging.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-cyan-300/60 bg-cyan-400/15 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-cyan-100 uppercase shadow-[0_0_28px_rgba(0,240,255,0.22)] transition hover:bg-cyan-400/25 hover:text-white"
            >
              <span>Inspect Featured Projects</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-medium tracking-wider text-slate-200 uppercase transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
            >
              Initiate Contact
            </a>

            <button
              type="button"
              onClick={() => onCopy("Email", PORTFOLIO_PROFILE.email)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <span className="text-cyan-400">@</span>
              <span>{PORTFOLIO_PROFILE.email}</span>
            </button>
          </div>

          {/* Quick Social & Direct Chips */}
          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-400">
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/70" />
              LinkedIn ↗
            </a>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70" />
              GitHub ↗
            </a>
            <button
              type="button"
              onClick={() => onCopy("Phone", PORTFOLIO_PROFILE.phone)}
              className="inline-flex items-center gap-1.5 transition hover:text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
              {PORTFOLIO_PROFILE.phone}
            </button>
          </div>
        </div>

        {/* Right 3D Interactive Telemetry Console */}
        <div className="lg:col-span-5">
          <TiltCard
            high3D={high3D}
            className="animate-float-slow overflow-hidden rounded-2xl p-6"
          >
            <CornerReticles size="md" />
            {/* Animated subtle scan beam */}
            <div
              aria-hidden="true"
              className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent"
            />

            <div className="relative z-10">
              {/* Console Header */}
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
                  <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300">
                    OPERATOR TELEMETRY
                  </span>
                </div>
                <span className="rounded border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                  WEBGL: ACTIVE
                </span>
              </div>

              {/* 2x2 3D Pop-Out Telemetry Grid */}
              <div className="tilt-depth-md grid grid-cols-2 gap-3">
                {TELEMETRY_STATS.map((stat) => (
                  <div
                    key={stat.code}
                    className="rounded-xl border border-white/10 bg-[#050a14]/80 p-3.5 transition hover:border-cyan-400/35"
                  >
                    <div className="font-mono text-[10px] tracking-widest text-slate-500">
                      {stat.code}
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Active Capabilities Strip */}
              <div className="tilt-depth-sm mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-400">
                  <span>CORE DEPLOYMENT TARGETS</span>
                  <span className="text-emerald-300">WEB • ANDROID • iOS</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "React.js",
                    "React Native",
                    "Angular",
                    "TypeScript",
                    "Redux",
                    "Razorpay",
                    "Node.js",
                    "Python",
                    "Laravel",
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="skill-pill rounded-md border border-cyan-400/20 bg-cyan-950/30 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
