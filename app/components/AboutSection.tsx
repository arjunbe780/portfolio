import { CORE_DOMAINS, PORTFOLIO_PROFILE } from "../data/portfolio";
import { CornerReticles, SectionHeader } from "./HudPrimitives";
import { TiltCard } from "./TiltCard";

export function AboutSection({ high3D = true }: { high3D?: boolean }) {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader
        code="SYS_01 // PROFILE"
        title="About Me"
        subtitle="Architecting clean, modular interfaces and bridging frontend systems with production REST APIs."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Narrative Panel */}
        <TiltCard
          high3D={high3D}
          className="rounded-2xl p-6 sm:p-8 lg:col-span-6"
        >
          <CornerReticles />
          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300">
                MISSION BRIEFING
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                4+ YEARS PRODUCTION
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>{PORTFOLIO_PROFILE.summaryPrimary}</p>
              <p className="text-slate-300/90">
                {PORTFOLIO_PROFILE.summarySecondary}
              </p>
            </div>

            <div className="tilt-depth-sm mt-6 border-t border-white/10 pt-5">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                Target Roles &amp; Availability
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="skill-pill rounded-lg border border-violet-400/25 bg-violet-950/30 px-3 py-1 font-mono text-xs text-violet-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TiltCard>

        {/* 4 Domain Sector Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {CORE_DOMAINS.map((domain) => (
            <TiltCard
              key={domain.code}
              high3D={high3D}
              className="flex flex-col justify-between rounded-2xl p-5"
            >
              <CornerReticles color="violet" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-cyan-400">
                    {domain.code}
                  </div>
                  <h3 className="tilt-depth-sm font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                    {domain.description}
                  </p>
                </div>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-cyan-400/30 to-transparent" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
