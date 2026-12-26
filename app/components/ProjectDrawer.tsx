"use client";

import { useEffect, useRef } from "react";
import { FEATURED_PROJECTS, ProjectItem } from "../data/portfolio";
import { ProjectMockup } from "./ProjectMockup";

export function ProjectDrawer({
  project,
  projectList = FEATURED_PROJECTS,
  onSelectProject,
  onClose,
}: {
  project: ProjectItem | null;
  projectList?: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const inField = targetTag === "INPUT" || targetTag === "TEXTAREA";
      if (!inField && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const list = projectList.length > 0 ? projectList : FEATURED_PROJECTS;
        if (list.length > 1 && project) {
          e.preventDefault();
          const currentIndex = list.findIndex((p) => p.id === project.id);
          const step = e.key === "ArrowRight" ? 1 : -1;
          const next = list[(currentIndex + step + list.length) % list.length];
          if (next) onSelectProject(next);
        }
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
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, onSelectProject, project, projectList]);

  if (!project) return null;

  const list = projectList.length > 0 ? projectList : FEATURED_PROJECTS;
  const currentIndex = Math.max(
    0,
    list.findIndex((p) => p.id === project.id),
  );
  const prevProject = list[(currentIndex - 1 + list.length) % list.length];
  const nextProject = list[(currentIndex + 1) % list.length];

  return (
    <div
      className="fixed inset-0 z-[115] flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--line)] bg-[var(--panel)] p-6 text-[var(--foreground)] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--dinfo-accent)]">
              {project.category}
            </span>
            <h3
              id="drawer-project-title"
              className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[rgba(var(--fg-rgb),0.72)]">
              {project.subtitle} • {project.company}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 font-mono text-xs text-[var(--foreground)] hover:bg-[var(--surface)]"
          >
            Esc
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6">
          <ProjectMockup kind={project.mockup} />

          {/* Problem */}
          <section aria-label="Problem">
            <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--dinfo-accent)] uppercase">
              01 / Problem
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.78)]">
              {project.problem}
            </p>
          </section>

          {/* My Role */}
          <section aria-label="My Role">
            <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--dinfo-accent)] uppercase">
              02 / My Role
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
              {project.role} — {project.roleSummary}
            </p>
          </section>

          {/* What I Built */}
          <section aria-label="What I Built">
            <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--dinfo-accent)] uppercase">
              03 / What I Built
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.82)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--foreground)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Stack & Platforms */}
          <section aria-label="Stack and Platforms">
            <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--dinfo-accent)] uppercase">
              04 / Stack &amp; Platforms
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg border border-[var(--line)] bg-[var(--btn-bg)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--btn-fg)]"
                >
                  {platform}
                </span>
              ))}
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--line)] bg-[var(--background)] px-2.5 py-1 font-mono text-xs text-[rgba(var(--fg-rgb),0.8)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Result / Impact */}
          <section
            aria-label="Result and Impact"
            className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-4"
          >
            <h4 className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-2)] uppercase">
              05 / Result &amp; Impact
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]">
              {project.impact}
            </p>
          </section>
        </div>

        {/* Drawer Navigation Footer */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
          >
            <span aria-hidden="true">←</span>
            <span className="truncate max-w-[120px]">{prevProject.title}</span>
          </button>

          <span className="tnum font-mono text-xs text-[rgba(var(--fg-rgb),0.58)]">
            {currentIndex + 1} / {list.length}
          </span>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
          >
            <span className="truncate max-w-[120px]">{nextProject.title}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
