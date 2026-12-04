"use client";

import { useState } from "react";
import { TECH_MODULES } from "../data/portfolio";
import { CornerReticles, SectionHeader } from "./HudPrimitives";

type ModuleFilter = "all" | "frontend" | "backend" | "workflow";

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<ModuleFilter>("all");

  const visibleModules =
    activeTab === "all"
      ? TECH_MODULES
      : TECH_MODULES.filter((mod) => mod.id === activeTab);

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader
        code="SYS_02 // CAPABILITIES"
        title="Tech Stack"
        subtitle="Modular frontend & mobile frameworks paired with full-stack API debugging and modern delivery workflows."
      />

      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Systems" },
          { id: "frontend", label: "Frontend & Mobile" },
          { id: "backend", label: "Backend, DB & Payments" },
          { id: "workflow", label: "Tools & Workflow" },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as ModuleFilter)}
              className={`rounded-xl border px-4 py-2 font-mono text-xs transition ${
                isActive
                  ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-100 shadow-[0_0_20px_rgba(0,240,255,0.18)]"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-cyan-400/30 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Stack Modules Grid */}
      <div
        className={`grid gap-6 ${
          visibleModules.length === 1
            ? "grid-cols-1"
            : "grid-cols-1 lg:grid-cols-3"
        }`}
      >
        {visibleModules.map((mod) => (
          <div
            key={mod.id}
            className="hud-panel hud-panel-hover relative flex flex-col rounded-2xl p-6"
          >
            <CornerReticles
              color={
                mod.id === "backend"
                  ? "violet"
                  : mod.id === "workflow"
                    ? "emerald"
                    : "cyan"
              }
            />

            <div className="mb-4 border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] tracking-[0.22em] text-cyan-400">
                {mod.code}
              </span>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                {mod.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{mod.subtitle}</p>
            </div>

            <div className="flex flex-1 flex-col gap-5">
              {mod.groups.map((group) => (
                <div key={group.label}>
                  <h4 className="mb-2.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    {group.label}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#070d1a] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                      >
                        <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
