"use client";

import { useEffect, useRef } from "react";
import { ProjectItem } from "../data/portfolio";
import { ProjectMockup } from "./ProjectMockup";

export function ProjectDrawer({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--surface-1)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent-surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
              {project.category}
            </span>
            <h3
              id="drawer-project-title"
              className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
              {project.subtitle} • {project.company}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--border-strong)]"
            aria-label="Close case study drawer"
          >
            Esc
          </button>
        </div>

        {/* Visual Mockup */}
        <div className="mt-6">
          <ProjectMockup kind={project.mockup} />
        </div>

        {/* Case Study Structure: Problem -> Role -> Built -> Stack -> Impact */}
        <div className="mt-6 space-y-6">
          <section>
            <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Problem
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.problem}
            </p>
          </section>

          <section>
            <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              My Role
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">{project.role}</strong> —{" "}
              {project.roleSummary}
            </p>
          </section>

          <section>
            <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              What I Built
            </h4>
            <ul className="mt-2 space-y-2.5">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-3.5 text-sm leading-relaxed text-[var(--text)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Stack &amp; Platforms
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg border border-[var(--accent-2)]/30 bg-[var(--accent-2-surface)] px-3 py-1 font-mono text-xs text-[var(--accent-2)]"
                >
                  {platform}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--accent-2)]/30 bg-[var(--accent-2-surface)] p-4">
            <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-2)] uppercase">
              Result / Impact
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
              {project.impact}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
