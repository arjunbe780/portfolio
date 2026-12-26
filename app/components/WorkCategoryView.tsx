"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  DOOR_CATEGORIES,
  DoorCategory,
  FEATURED_PROJECTS,
} from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { ProjectsSection } from "./ProjectsSection";

export function WorkCategoryView({ door }: { door: DoorCategory }) {
  const router = useRouter();
  const { triggerReturnToDoor, triggerSingleDoorPortal, openHireModal } =
    usePortfolio();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [door.id]);

  const matchingProjects = FEATURED_PROJECTS.filter((p) =>
    p.doorCategories.includes(door.id),
  );
  const otherDoors = DOOR_CATEGORIES.filter((d) => d.id !== door.id);

  return (
    <div className="bg-[var(--background)] pb-20 pt-28 text-[var(--foreground)] sm:pt-36">
      <div className="shell">
        <div className="border-b border-[var(--line)] pb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dinfo-accent)]">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: door.doorColorLight }}
            />
            <span>
              Door 0{door.index + 1} · {door.tagline}
            </span>
          </div>

          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[0.96] tracking-[-0.03em] sm:text-[4.25rem] lg:text-[5.75rem]">
            {door.title}
          </h1>

          <p className="mt-5 max-w-[56ch] text-[1.0625rem] leading-[1.6] text-[rgba(var(--fg-rgb),0.72)]">
            {door.heroDescription}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {door.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--foreground)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--dinfo-accent)] text-[var(--background)]"
                >
                  <svg
                    className="h-2.5 w-2.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openHireModal}
              className="pill pill--dark pill--arrow focus-ring"
            >
              <span className="pill__in">
                <span>Discuss a {door.title} build</span>
                <span className="pill__badge" aria-hidden="true">
                  →
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                triggerReturnToDoor(door.index, () => router.push("/#works"))
              }
              className="pill pill--outline focus-ring"
            >
              <span className="pill__in">
                <span>← Back to the doors</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Matching Stacking Project Cards */}
      <ProjectsSection
        projects={matchingProjects}
        showFilters={false}
        eyebrow={`${matchingProjects.length} Matching Builds`}
        heading={`${door.title} Case Studies`}
      />

      {/* Other Doors Quick Switcher */}
      <div className="shell border-t border-[var(--line)] pt-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.6)]">
          Explore the other doors
        </p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherDoors.map((other) => (
            <Link
              key={other.id}
              href={other.route}
              onClick={(e) => {
                e.preventDefault();
                triggerSingleDoorPortal(other, () => router.push(other.route));
              }}
              className="focus-ring group rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] p-5 transition-all hover:-translate-y-0.5 hover:border-[rgba(var(--fg-rgb),0.28)]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--dinfo-accent)]">
                Door 0{other.index + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--foreground)]">
                {other.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[rgba(var(--fg-rgb),0.68)]">
                {other.tagline}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Floating Back to the Doors Pill */}
      <button
        type="button"
        onClick={() =>
          triggerReturnToDoor(door.index, () => router.push("/#works"))
        }
        className="focus-ring fixed bottom-6 left-5 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 text-[0.8125rem] font-medium text-[var(--foreground)] shadow-lg backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 sm:left-8"
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        <span>Back to the doors</span>
      </button>
    </div>
  );
}
