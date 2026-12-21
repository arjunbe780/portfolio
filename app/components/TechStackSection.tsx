"use client";

import { useMemo, useState } from "react";
import {
  ProficiencyLevel,
  SKILL_GROUPS,
  SkillGroup,
} from "../data/portfolio";
import { RevealSection } from "./RevealSection";

const LEVEL_STYLES: Record<ProficiencyLevel, string> = {
  Daily:
    "border-[var(--accent)]/35 bg-[var(--accent-surface)] text-[var(--accent)]",
  Comfortable:
    "border-[var(--accent-2)]/35 bg-[var(--accent-2-surface)] text-[var(--accent-2)]",
  Familiar:
    "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-muted)]",
};

const LEVEL_BAR: Record<ProficiencyLevel, string> = {
  Daily: "bg-[var(--accent)]",
  Comfortable: "bg-[var(--accent-2)]",
  Familiar: "bg-[var(--text-subtle)]",
};

const LEVEL_STEPS: Record<ProficiencyLevel, number> = {
  Daily: 3,
  Comfortable: 2,
  Familiar: 1,
};

const LEVEL_OPTIONS: Array<"All" | ProficiencyLevel> = [
  "All",
  "Daily",
  "Comfortable",
  "Familiar",
];

const TOTAL_SKILLS = SKILL_GROUPS.reduce(
  (sum, group) => sum + group.skills.length,
  0,
);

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

function SkillGroupCard({
  group,
  wide,
}: {
  group: SkillGroup;
  wide: boolean;
}) {
  return (
    <div className="surface-card p-6">
      <div className="flex items-start gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
          <GroupIcon id={group.id} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[var(--text)]">
            {group.title}
          </h3>
          <p className="text-sm text-[var(--text-muted)]">{group.subtitle}</p>
        </div>
        <span className="ml-auto rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]">
          {group.skills.length}
        </span>
      </div>

      <div
        className={`mt-4 grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}
      >
        {group.skills.map((skill) => {
          const steps = LEVEL_STEPS[skill.level];
          return (
            <div
              key={skill.name}
              className="group/skill flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 px-3.5 py-2.5 transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
            >
              <span className="text-sm font-medium text-[var(--text)]">
                {skill.name}
              </span>
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="hidden items-center gap-1 sm:flex"
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-4 rounded-full transition-colors duration-300 ${
                        i < steps
                          ? LEVEL_BAR[skill.level]
                          : "bg-[var(--border-strong)]"
                      }`}
                    />
                  ))}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${LEVEL_STYLES[skill.level]}`}
                >
                  {skill.level}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TechStackSection() {
  const [category, setCategory] = useState<string>("all");
  const [level, setLevel] = useState<"All" | ProficiencyLevel>("All");

  const filteredGroups = useMemo(() => {
    return SKILL_GROUPS.map((group) => ({
      ...group,
      skills: group.skills.filter(
        (skill) => level === "All" || skill.level === level,
      ),
    })).filter(
      (group) =>
        (category === "all" || group.id === category) &&
        group.skills.length > 0,
    );
  }, [category, level]);

  const shownCount = filteredGroups.reduce(
    (sum, group) => sum + group.skills.length,
    0,
  );

  const resetFilters = () => {
    setCategory("all");
    setLevel("All");
  };

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <RevealSection>
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            04 / Skills
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Technical Toolkit
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Filter by discipline or proficiency to see how each tool fits into
            day-to-day delivery.
          </p>
        </div>

        {/* Interactive Filters */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)]/70 p-4 backdrop-blur-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter skills by discipline"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={category === "all"}
                onClick={() => setCategory("all")}
                className={`focus-ring min-h-[40px] rounded-xl border px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                  category === "all"
                    ? "border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface-2)]/60 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                All disciplines
              </button>
              {SKILL_GROUPS.map((group) => {
                const active = category === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(group.id)}
                    className={`focus-ring min-h-[40px] rounded-xl border px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface-2)]/60 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
            <div
              role="group"
              aria-label="Filter skills by proficiency"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 font-mono text-[11px] tracking-[0.06em] text-[var(--text-subtle)] uppercase">
                Proficiency
              </span>
              {LEVEL_OPTIONS.map((option) => {
                const active = level === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLevel(option)}
                    className={`focus-ring min-h-[36px] rounded-full border px-3 py-1 font-mono text-xs font-medium transition ${
                      active
                        ? "border-[var(--accent-2)] bg-[var(--accent-2-surface)] text-[var(--accent-2)]"
                        : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <span
              aria-live="polite"
              className="font-mono text-xs text-[var(--text-subtle)]"
            >
              Showing {shownCount} of {TOTAL_SKILLS} skills
            </span>
          </div>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="surface-card flex flex-col items-center gap-4 p-10 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No skills match that combination of discipline and proficiency.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="focus-ring inline-flex min-h-[44px] items-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-surface)] px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:brightness-110"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-5 ${
              filteredGroups.length > 1 ? "md:grid-cols-2" : ""
            }`}
          >
            {filteredGroups.map((group) => (
              <SkillGroupCard
                key={group.id}
                group={group}
                wide={filteredGroups.length === 1}
              />
            ))}
          </div>
        )}
      </RevealSection>
    </section>
  );
}
