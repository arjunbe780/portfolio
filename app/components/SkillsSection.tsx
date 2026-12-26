"use client";

import { ProficiencyLevel, SKILL_GROUPS } from "../data/portfolio";

const LEVEL_STYLES: Record<ProficiencyLevel, string> = {
  Daily: "border-[var(--foreground)]/20 bg-[var(--btn-bg)] text-[var(--btn-fg)]",
  Comfortable:
    "border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)]",
  Familiar:
    "border-[var(--line)] bg-transparent text-[rgba(var(--fg-rgb),0.72)]",
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skillsTitle"
      className="relative z-[1] bg-[var(--background)] py-20 sm:py-28"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.6)]">
              <span className="h-[0.4rem] w-[0.4rem] rounded-full bg-[var(--dinfo-accent)]" />
              <span>Technical Arsenal</span>
            </p>
            <h2
              id="skillsTitle"
              className="mt-3 text-[2rem] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--foreground)] sm:text-[3rem]"
            >
              Core Stack &amp; Tooling
            </h2>
          </div>

          <p className="max-w-[40ch] text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.68)]">
            Honest proficiency cues grouped across web, cross-platform mobile,
            API debugging, and agile delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-[rgba(var(--fg-rgb),0.26)] sm:p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-[rgba(var(--fg-rgb),0.68)]">
                {group.subtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-[0.875rem] border border-[var(--line)] bg-[var(--background)]/75 px-4 py-2.5"
                  >
                    <span className="text-sm font-medium text-[var(--foreground)]">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        LEVEL_STYLES[skill.level]
                      }`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
