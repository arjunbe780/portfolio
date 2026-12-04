"use client";

import { useEffect, useMemo, useState } from "react";
import { FEATURED_PROJECTS, ProjectItem } from "../data/portfolio";
import { CornerReticles, SectionHeader } from "./HudPrimitives";
import { TiltCard } from "./TiltCard";

const FILTER_OPTIONS = [
  "All",
  "React Native",
  "React.js",
  "Angular",
  "Payments",
] as const;

type ProjectFilter = (typeof FILTER_OPTIONS)[number];

const ACCENT_MAP: Record<
  ProjectItem["accent"],
  { badge: string; dot: string; reticle: "cyan" | "violet" | "emerald" }
> = {
  cyan: {
    badge: "border-cyan-400/35 bg-cyan-950/35 text-cyan-300",
    dot: "bg-cyan-400",
    reticle: "cyan",
  },
  violet: {
    badge: "border-violet-400/35 bg-violet-950/35 text-violet-300",
    dot: "bg-violet-400",
    reticle: "violet",
  },
  emerald: {
    badge: "border-emerald-400/35 bg-emerald-950/35 text-emerald-300",
    dot: "bg-emerald-400",
    reticle: "emerald",
  },
  sky: {
    badge: "border-sky-400/35 bg-sky-950/35 text-sky-300",
    dot: "bg-sky-400",
    reticle: "cyan",
  },
  amber: {
    badge: "border-amber-400/35 bg-amber-950/35 text-amber-300",
    dot: "bg-amber-400",
    reticle: "violet",
  },
};

export function ProjectsSection({ high3D = true }: { high3D?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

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

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader
        code="SYS_03 // DEPLOYMENTS"
        title="Featured Projects"
        subtitle="Production web and cross-platform mobile systems shipped across FinTech, Consumer, Field-Service, and Sports Tech."
      />

      {/* Stack Filter Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-xl border px-4 py-2 font-mono text-xs transition ${
                  active
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-100 shadow-[0_0_20px_rgba(0,240,255,0.18)]"
                    : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-cyan-400/30 hover:text-slate-200"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-slate-500">
          SHOWING {filteredProjects.length} OF {FEATURED_PROJECTS.length}{" "}
          SYSTEMS
        </span>
      </div>

      {/* 3D Project Dossier Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const accent = ACCENT_MAP[project.accent];
          const spanFull =
            filteredProjects.length % 2 === 1 && index === 0
              ? "md:col-span-2"
              : "";

          return (
            <TiltCard
              key={project.id}
              high3D={high3D}
              onClick={() => setSelectedProject(project)}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl p-6 sm:p-7 ${spanFull}`}
            >
              <CornerReticles color={accent.reticle} />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  {/* Top Meta Row */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] ${accent.badge}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {project.code}
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {project.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Role with 3D Z-depth */}
                  <h3 className="tilt-depth-sm font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white transition group-hover:text-cyan-200">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-200/90">
                    {project.subtitle}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-slate-400">
                    {project.role} • {project.company}
                  </p>

                  {/* Overview */}
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.overview}
                  </p>

                  {/* Key Contributions */}
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {project.contributions.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Stack + Inspect Button */}
                <div className="tilt-depth-sm mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-cyan-400/20 bg-cyan-950/30 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition group-hover:border-cyan-400/50 group-hover:bg-cyan-400/15 group-hover:text-cyan-100">
                    <span>Inspect</span>
                    <span>↗</span>
                  </span>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Architecture Dossier Modal */}
      {selectedProject ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} project dossier`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="hud-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/40 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <CornerReticles size="md" />

            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-400">
                  {selectedProject.code}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-cyan-200">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              >
                CLOSE [ESC]
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#050a14] p-4 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[10px] text-slate-500">ROLE</div>
                <div className="mt-1 text-xs font-medium text-slate-200">
                  {selectedProject.role}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-500">
                  ORGANIZATION
                </div>
                <div className="mt-1 text-xs font-medium text-slate-200">
                  {selectedProject.company}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] text-slate-500">
                  SECTOR
                </div>
                <div className="mt-1 text-xs font-medium text-cyan-300">
                  {selectedProject.domain}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="mb-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  System Overview
                </h4>
                <p className="text-sm leading-relaxed text-slate-200">
                  {selectedProject.overview}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Key Engineering Contributions
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="skill-pill rounded-lg border border-cyan-400/25 bg-cyan-950/35 px-3 py-1 font-mono text-xs text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
