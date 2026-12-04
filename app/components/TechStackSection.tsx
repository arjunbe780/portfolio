import { ProficiencyLevel, SKILL_GROUPS } from "../data/portfolio";
import { RevealSection } from "./RevealSection";

const LEVEL_STYLES: Record<ProficiencyLevel, string> = {
  Daily:
    "border-[var(--accent)]/35 bg-[var(--accent-surface)] text-[var(--accent)]",
  Comfortable:
    "border-[var(--accent-2)]/35 bg-[var(--accent-2-surface)] text-[var(--accent-2)]",
  Familiar:
    "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-muted)]",
};

function GroupIcon({ id }: { id: string }) {
  if (id === "frontend") {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5 text-[var(--accent)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8M12 18v2" />
      </svg>
    );
  }
  if (id === "mobile") {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5 text-[var(--accent-2)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  }
  if (id === "backend") {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5 text-[var(--accent)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13 4l-2 16" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 text-[var(--accent-2)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  );
}

export function TechStackSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <RevealSection>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
              04 / Skills
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Technical Toolkit
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Proficiency: Daily • Comfortable • Familiar
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="surface-card p-6">
              <div className="flex items-start gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
                  <GroupIcon id={group.id} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {group.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 px-3.5 py-2.5"
                  >
                    <span className="text-sm font-medium text-[var(--text)]">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${LEVEL_STYLES[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
