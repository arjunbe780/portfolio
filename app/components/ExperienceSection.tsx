"use client";

import { useEffect, useRef, useState } from "react";
import {
  CAREER_TRANSITION,
  EARLIER_EXPERIENCE,
  EDUCATION_DATA,
  ExperienceItem,
  WORK_EXPERIENCE,
} from "../data/portfolio";
import { RevealSection } from "./RevealSection";

function ExperienceCard({ item }: { item: ExperienceItem }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = item.highlights.length > 2;
  const visibleBullets = expanded
    ? item.highlights
    : item.highlights.slice(0, 2);

  return (
    <div className="surface-card p-6 sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3.5">
          {/* Company Monogram Avatar */}
          <span
            aria-hidden="true"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold ${
              item.current
                ? "border-[var(--accent-2)]/40 bg-[var(--accent-2-surface)] text-[var(--accent-2)]"
                : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent)]"
            }`}
          >
            {item.monogram}
          </span>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-[var(--text)] sm:text-xl">
                {item.role}
              </h3>
              {item.current ? (
                <span className="rounded-full border border-[var(--accent-2)]/40 bg-[var(--accent-2-surface)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-2)]">
                  Current
                </span>
              ) : null}
            </div>
            <p className="mt-0.5 text-sm font-medium text-[var(--text-muted)]">
              {item.company} • {item.location}
            </p>
          </div>
        </div>

        <span className="w-fit rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 font-mono text-xs text-[var(--text-muted)]">
          {item.period}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
        {item.summary}
      </p>

      <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
        {visibleBullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {hasMore ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="focus-ring mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 font-mono text-xs font-medium text-[var(--accent)] transition hover:underline"
        >
          {expanded
            ? "Show less"
            : `Show ${item.highlights.length - 2} more highlights`}
        </button>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateLine = () => {
      rafId = 0;
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.7;
      const total = rect.height;
      if (total <= 0) return;
      const filled = Math.min(1, Math.max(0, (start - rect.top) / total));
      setLineProgress(filled * 100);
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateLine);
    };

    updateLine();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <RevealSection>
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            03 / Experience
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Career Timeline &amp; Education
          </h2>
        </div>

        {/* Vertical Timeline with Scroll-Progress Line */}
        <div ref={timelineRef} className="relative space-y-6 pl-7 sm:pl-10">
          {/* Track Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2.5 top-4 w-0.5 bg-[var(--border)] sm:left-3.5"
          />
          {/* Animated Scroll Progress Fill */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-4 w-0.5 transition-[height] duration-100 sm:left-3.5"
            style={{
              height: `calc(${lineProgress}% - 1rem)`,
              maxHeight: "calc(100% - 2rem)",
              background: "var(--accent-grad)",
            }}
          />

          {WORK_EXPERIENCE.map((item) => (
            <div key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[23px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg)] sm:-left-[31px] ${
                  item.current
                    ? "bg-[var(--accent-2)]"
                    : "bg-[var(--accent)]"
                }`}
              />
              <ExperienceCard item={item} />
            </div>
          ))}

          {/* Career Transition Note (Clarity between Electronics & Software) */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] bg-[var(--border-strong)] sm:-left-[30px]"
            />
            <div className="surface-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--text)]">
                  {CAREER_TRANSITION.label}
                </span>
                <span className="font-mono text-xs text-[var(--text-subtle)]">
                  {CAREER_TRANSITION.period}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                {CAREER_TRANSITION.note}
              </p>
            </div>
          </div>
        </div>

        {/* Compact Earlier Career + Education Row */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="surface-card p-6">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
              Earlier Engineering Career (Chennai)
            </p>
            <div className="mt-4 space-y-3">
              {EARLIER_EXPERIENCE.map((role) => (
                <div
                  key={role.company}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {role.role}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {role.company}
                    </p>
                  </div>
                  <span className="w-fit font-mono text-xs text-[var(--text-muted)]">
                    {role.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-6">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
              Education &amp; Languages
            </p>
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  B.E. Degree
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {EDUCATION_DATA.period}
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold text-[var(--text)]">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {EDUCATION_DATA.institution}
              </p>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {EDUCATION_DATA.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/50 p-3.5"
                >
                  <div className="text-sm font-semibold text-[var(--text)]">
                    {lang.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {lang.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
