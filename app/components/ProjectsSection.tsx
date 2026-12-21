"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { FEATURED_PROJECTS, ProjectItem } from "../data/portfolio";
import { ProjectDrawer } from "./ProjectDrawer";
import { ProjectMockup } from "./ProjectMockup";
import { RevealSection } from "./RevealSection";

const FILTER_OPTIONS = [
  "All",
  "React Native",
  "React.js",
  "Angular",
  "Payments",
] as const;

type ProjectFilter = (typeof FILTER_OPTIONS)[number];

function ProjectButtonCard({
  project,
  featuredWide,
  onSelect,
}: {
  project: ProjectItem;
  featuredWide: boolean;
  onSelect: (trigger: HTMLElement) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  };

  const visibleTags = project.stack.slice(0, 4);
  const extraCount = project.stack.length - visibleTags.length;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`surface-card surface-card-interactive tilt-subtle group relative flex flex-col justify-between p-5 text-left sm:p-6 ${
        featuredWide ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-7" : ""
      }`}
    >
      {/* Stretched button keeps heading semantics valid while the whole card stays clickable */}
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${project.title} case study`}
        onClick={() => buttonRef.current && onSelect(buttonRef.current)}
        className="focus-ring absolute inset-0 z-10 rounded-[var(--radius-md)]"
      />

      {/* 16:10 Project Mockup */}
      <div className={featuredWide ? "md:col-span-6" : ""}>
        <ProjectMockup kind={project.mockup} />
      </div>

      {/* Card Content */}
      <div
        className={`mt-5 flex flex-col justify-between ${
          featuredWide ? "md:col-span-6 md:mt-0" : "flex-1"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[var(--text-subtle)]">
              {project.year}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text)] transition group-hover:text-[var(--accent)] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {project.outcome}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
            {extraCount > 0 ? (
              <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text-subtle)]">
                +{extraCount}
              </span>
            ) : null}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-semibold text-[var(--text)]">
            <span className="font-mono text-[var(--text-muted)]">
              {project.company}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
              <span>Case study</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const triggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return FEATURED_PROJECTS;
    if (filter === "Payments") {
      return FEATURED_PROJECTS.filter((p) =>
        p.stack.some(
          (s) =>
            s.toLowerCase().includes("razorpay") ||
            s.toLowerCase().includes("payment"),
        ),
      );
    }
    return FEATURED_PROJECTS.filter((p) => p.stack.includes(filter));
  }, [filter]);

  const handleOpen = (project: ProjectItem, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedProject(project);
  };

  const handleClose = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <RevealSection>
        <div className="mb-8">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            02 / Projects
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Featured Production Work
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Case studies from shipped FinTech, field-service, consumer, and
            sports-tech products. Select any card to read the problem, role, and
            outcome.
          </p>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by stack"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option)}
                  className={`focus-ring min-h-[44px] rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
            <span
              aria-live="polite"
              className="ml-auto font-mono text-xs text-[var(--text-subtle)]"
            >
              {filteredProjects.length} of {FEATURED_PROJECTS.length} projects
            </span>
          </div>
        </div>

        {/* Featured Wide Card + 2-Column Responsive Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <ProjectButtonCard
              key={project.id}
              project={project}
              featuredWide={filter === "All" && idx === 0}
              onSelect={(trigger) => handleOpen(project, trigger)}
            />
          ))}
        </div>
      </RevealSection>

      <ProjectDrawer
        project={selectedProject}
        projectList={filteredProjects}
        onSelectProject={handleSelectProject}
        onClose={handleClose}
      />
    </section>
  );
}
