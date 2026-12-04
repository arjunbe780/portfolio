import {
  EARLIER_EXPERIENCE,
  EDUCATION_DATA,
  WORK_EXPERIENCE,
} from "../data/portfolio";
import { CornerReticles, SectionHeader } from "./HudPrimitives";
import { TiltCard } from "./TiltCard";

export function ExperienceSection({ high3D = true }: { high3D?: boolean }) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader
        code="SYS_04 // CHRONOLOGY"
        title="Work Experience & Education"
        subtitle="Software engineering career trajectory across FinTech, Field-Service, Consumer Platforms, and foundational engineering."
      />

      {/* Primary Software Engineering Circuit Timeline */}
      <div className="relative space-y-6 pl-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/50 before:to-transparent sm:pl-9">
        {WORK_EXPERIENCE.map((exp) => (
          <div key={exp.id} className="relative">
            {/* Timeline Node Dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-6 top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-9 ${
                exp.current
                  ? "border-cyan-300 bg-cyan-950 shadow-[0_0_16px_rgba(0,240,255,0.65)]"
                  : "border-violet-400/50 bg-slate-950"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  exp.current ? "bg-cyan-400" : "bg-violet-400"
                }`}
              />
            </span>

            <TiltCard high3D={high3D} className="rounded-2xl p-6 sm:p-7">
              <CornerReticles color={exp.current ? "cyan" : "violet"} />

              <div className="relative z-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400">
                        {exp.code}
                      </span>
                      {exp.current ? (
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-950/40 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                          ACTIVE ROLE
                        </span>
                      ) : null}
                    </div>
                    <h3 className="tilt-depth-sm font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
                      {exp.company}{" "}
                      <span className="text-slate-400">• {exp.location}</span>
                    </p>
                  </div>

                  <div className="w-fit rounded-xl border border-white/10 bg-[#050a14] px-3.5 py-1.5 font-mono text-xs text-slate-300">
                    {exp.period}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="tilt-depth-sm mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="skill-pill rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>

      {/* Bottom Row: Earlier Engineering + Education & Languages */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Earlier Engineering Experience */}
        <TiltCard high3D={high3D} className="rounded-2xl p-6">
          <CornerReticles color="emerald" />
          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-emerald-300">
                FOUNDATION // EARLIER ENGINEERING (CHENNAI)
              </span>
            </div>
            <div className="space-y-4">
              {EARLIER_EXPERIENCE.map((item) => (
                <div
                  key={item.company}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#050a14]/70 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {item.role}
                    </h4>
                    <p className="text-xs text-slate-400">{item.company}</p>
                  </div>
                  <span className="w-fit rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* Education & Languages */}
        <TiltCard high3D={high3D} className="rounded-2xl p-6">
          <CornerReticles color="cyan" />
          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300">
                ACADEMIC // EDUCATION &amp; LANGUAGES
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#050a14]/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-widest text-cyan-400">
                  UNDERGRADUATE DEGREE
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {EDUCATION_DATA.period}
                </span>
              </div>
              <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                {EDUCATION_DATA.degree}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {EDUCATION_DATA.institution}
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {EDUCATION_DATA.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                >
                  <div className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                    {lang.name}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {lang.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
