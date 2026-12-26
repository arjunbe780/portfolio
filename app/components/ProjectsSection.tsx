"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DoorSlug, FEATURED_PROJECTS, ProjectItem } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { ProjectMockup } from "./ProjectMockup";

const CARD_BACKGROUNDS = [
  "var(--card-bg-1)",
  "var(--card-bg-2)",
  "var(--card-bg-3)",
];

const FILTERS: { id: "all" | DoorSlug; label: string }[] = [
  { id: "all", label: "All Builds (5)" },
  { id: "fintech-web", label: "FinTech & Web" },
  { id: "mobile-systems", label: "Mobile Systems" },
  { id: "apis-payments", label: "APIs & Payments" },
];

function StackingProjectCard({
  project,
  index,
  total,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  onInspect: () => void;
}) {
  const { reducedMotion } = usePortfolio();
  const wrapRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reverseLayout = index % 2 === 1;

  useEffect(() => {
    const wrap = wrapRef.current;
    const article = articleRef.current;
    const content = contentRef.current;
    if (!wrap || !article || !content || reducedMotion || index >= total - 1) {
      if (article) article.style.transform = "";
      if (content) content.style.opacity = "";
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (window.innerWidth < 1024) {
        article.style.transform = "";
        content.style.opacity = "";
        return;
      }
      const next = wrap.nextElementSibling;
      if (!next) return;
      const topPin = 84 + Math.min(index, 5) * 14;
      const height = Math.max(1, article.offsetHeight);
      const nextTop = next.getBoundingClientRect().top;
      const raw = (topPin + height - nextTop) / Math.max(1, height - 14);
      const u = Math.min(1, Math.max(0, raw));
      const scale = 1 - u * 0.045;
      const fade = 1 - u * 0.55;
      article.style.transform = `scale(${scale.toFixed(4)})`;
      content.style.opacity = fade.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [index, total, reducedMotion]);

  const bg = CARD_BACKGROUNDS[index % CARD_BACKGROUNDS.length];

  return (
    <div
      ref={wrapRef}
      className="lg:sticky"
      style={{
        top: `calc(5.25rem + ${Math.min(index, 5) * 14}px)`,
        zIndex: index + 1,
      }}
    >
      <article
        ref={articleRef}
        className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] p-5 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)] transition-colors duration-300 will-change-transform sm:p-10 lg:min-h-[30rem] lg:p-12"
        style={{ transformOrigin: "50% 0%", backgroundColor: bg }}
      >
        <div
          ref={contentRef}
          className={`grid w-full grid-cols-1 items-center gap-8 lg:min-h-[24rem] lg:gap-12 ${
            reverseLayout
              ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
              : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
          }`}
        >
          {/* Text & Outcome Side */}
          <div
            className={`flex w-full min-w-0 flex-col items-start ${
              reverseLayout ? "lg:order-2" : ""
            }`}
          >
            <div className="w-full break-words font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.58)]">
              {project.eyebrow}
            </div>
            <h3 className="mt-3 w-full break-words text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--foreground)] sm:text-[2.4rem]">
              {project.title}
            </h3>
            <p className="mt-1.5 w-full break-words text-[1rem] font-medium text-[rgba(var(--fg-rgb),0.68)]">
              {project.subtitle}
            </p>
            <p className="mt-4 w-full max-w-[46ch] break-words text-[0.95rem] leading-[1.6] text-[rgba(var(--fg-rgb),0.82)]">
              {project.outcome}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)]/55 px-3.5 py-1 text-[0.75rem] font-medium text-[rgba(var(--fg-rgb),0.84)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onInspect}
                aria-haspopup="dialog"
                className="pill pill--dark pill--arrow focus-ring"
              >
                <span className="pill__in">
                  <span>Case study</span>
                  <span className="pill__badge" aria-hidden="true">
                    →
                  </span>
                </span>
              </button>
              <span className="font-mono text-xs text-[rgba(var(--fg-rgb),0.6)]">
                {project.platforms.join(" · ")}
              </span>
            </div>
          </div>

          {/* 3D Device Mockup Side */}
          <div
            className={`flex w-full min-w-0 items-center justify-center ${
              reverseLayout ? "lg:order-1" : ""
            }`}
            style={{ perspective: "1100px" }}
          >
            {project.deviceKind === "desktop" ? (
              <div
                className="group w-full max-w-[33rem] transition-transform duration-500 hover:rotate-0"
                style={{
                  transform: reverseLayout
                    ? "rotateY(6deg) rotateX(2deg)"
                    : "rotateY(-6deg) rotateX(2deg)",
                }}
              >
                <div className="overflow-hidden rounded-[1.15rem] border-[6px] border-[#141212] bg-[var(--background)] shadow-[0_28px_56px_-20px_rgba(0,0,0,0.38)]">
                  <ProjectMockup kind={project.mockup} />
                </div>
                <div className="mx-auto h-7 w-14 bg-gradient-to-b from-[#9E9A96] to-[#D4D0CC]" />
                <div className="mx-auto h-2 w-36 rounded-full bg-[#C8C4C0] shadow-md" />
              </div>
            ) : (
              <div
                className="group w-[15.5rem] transition-transform duration-500 hover:rotate-0 sm:w-[17rem]"
                style={{
                  transform: reverseLayout
                    ? "rotateY(8deg) rotateX(3deg)"
                    : "rotateY(-8deg) rotateX(3deg)",
                }}
              >
                <div className="rounded-[2.2rem] border-[7px] border-[#1E1D1F] bg-[#141316] p-3.5 text-[#F2EFEA] shadow-[0_28px_56px_-20px_rgba(0,0,0,0.48)]">
                  <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold opacity-80">
                    <span>9:41</span>
                    <span className="h-3 w-12 rounded-full bg-black" />
                    <span>5G</span>
                  </div>
                  <div className="overflow-hidden rounded-[1.15rem] border border-white/10">
                    <ProjectMockup kind={project.mockup} />
                  </div>
                  <div className="mt-3 space-y-1.5 rounded-[1rem] bg-[#1E1D22] p-3">
                    <div className="text-xs font-bold leading-tight text-white">
                      {project.previewHeadline}
                    </div>
                    <div className="font-mono text-[10px] text-white/60">
                      {project.previewSub}
                    </div>
                  </div>
                  <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-white/30" />
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function ProjectsSection({
  projects = FEATURED_PROJECTS,
  showFilters = true,
  heading = "Selected Case Studies",
  eyebrow = "Shipped Production Work",
}: {
  projects?: ProjectItem[];
  showFilters?: boolean;
  heading?: string;
  eyebrow?: string;
}) {
  const { openProjectDrawer } = usePortfolio();
  const [filter, setFilter] = useState<"all" | DoorSlug>("all");

  const visibleProjects = useMemo(() => {
    if (!showFilters || filter === "all") return projects;
    return projects.filter((p) => p.doorCategories.includes(filter));
  }, [projects, showFilters, filter]);

  return (
    <section
      id="projects"
      aria-labelledby="projectsTitle"
      className="relative z-[1] bg-[var(--background)] py-20 sm:py-28"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.6)]">
              <span className="h-[0.4rem] w-[0.4rem] rounded-full bg-[var(--accent-gold)]" />
              <span>{eyebrow}</span>
            </p>
            <h2
              id="projectsTitle"
              className="mt-3 text-[2rem] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--foreground)] sm:text-[3rem] lg:text-[3.5rem]"
            >
              {heading}
            </h2>
          </div>

          {showFilters && (
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`focus-ring min-h-[40px] rounded-full border px-4 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[var(--foreground)] bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                        : "border-[var(--line)] bg-[var(--panel)] text-[rgba(var(--fg-rgb),0.75)] hover:border-[rgba(var(--fg-rgb),0.32)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-10 pb-8">
          {visibleProjects.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={visibleProjects.length}
              onInspect={() => openProjectDrawer(project, visibleProjects)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
