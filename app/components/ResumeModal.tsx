"use client";

import { useEffect } from "react";
import {
  EARLIER_EXPERIENCE,
  EDUCATION_DATA,
  PORTFOLIO_PROFILE,
  WORK_EXPERIENCE,
} from "../data/portfolio";
import { CornerReticles } from "./HudPrimitives";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={onClose}
    >
      <div
        className="hud-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-400/35"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerReticles size="md" />

        {/* Modal Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
              {PORTFOLIO_PROFILE.name} — Curriculum Vitae
            </h3>
            <p className="font-mono text-xs text-slate-400">
              Printable Snapshot • Save as PDF via browser print
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300/60 bg-cyan-400/20 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/30"
            >
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              ESC
            </button>
          </div>
        </div>

        {/* Printable Body */}
        <div
          id="resume-printable"
          className="space-y-5 overflow-y-auto p-6 text-sm text-slate-200 sm:p-8"
        >
          <div className="border-b border-white/15 pb-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              {PORTFOLIO_PROFILE.name.toUpperCase()}
            </h2>
            <p className="mt-0.5 font-mono text-xs font-semibold text-cyan-300">
              FRONTEND &amp; MOBILE DEVELOPER | REACT.JS • REACT NATIVE • ANGULAR •
              TYPESCRIPT
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              {PORTFOLIO_PROFILE.location} (Open to Coimbatore &amp; Remote) •{" "}
              {PORTFOLIO_PROFILE.phone} • {PORTFOLIO_PROFILE.email}
            </p>
            <p className="mt-1 font-mono text-[11px] text-cyan-300/80">
              linkedin.com/in/arjunan-e-364ba4325 • github.com/arjunbe780
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
              About Me
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {PORTFOLIO_PROFILE.summaryPrimary}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
              Technical Skills
            </h4>
            <p className="mt-1.5 text-xs text-slate-300">
              <strong className="text-white">Frontend &amp; Mobile:</strong>{" "}
              React.js, React Native, Angular, Redux, TypeScript, JavaScript
              (ES6+), HTML5, CSS3
            </p>
            <p className="mt-1 text-xs text-slate-300">
              <strong className="text-white">
                Backend, Databases &amp; Integrations:
              </strong>{" "}
              Node.js, Python, Laravel (PHP), RESTful APIs, MySQL, MongoDB,
              Razorpay Payment Gateway
            </p>
            <p className="mt-1 text-xs text-slate-300">
              <strong className="text-white">Tools &amp; Workflow:</strong> Git,
              GitHub, Bitbucket, Jira, Visual Studio Code, AI-Assisted
              Development Workflows, Agile, Scrum, SDLC
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
              Work Experience
            </h4>
            {WORK_EXPERIENCE.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex flex-wrap justify-between gap-2 font-bold text-white">
                  <span>
                    {exp.role} — {exp.company} ({exp.location})
                  </span>
                  <span className="font-mono text-slate-400">{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pt-1 text-xs text-slate-300">
              <span className="font-semibold text-white">
                Earlier Engineering Experience (Chennai):{" "}
              </span>
              {EARLIER_EXPERIENCE.map(
                (item) => `${item.role} — ${item.company} (${item.period})`,
              ).join(" • ")}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
              Education &amp; Languages
            </h4>
            <p className="mt-1 text-xs text-slate-300">
              <strong className="text-white">{EDUCATION_DATA.degree}</strong> —{" "}
              {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Languages:{" "}
              {EDUCATION_DATA.languages
                .map((l) => `${l.name} (${l.level})`)
                .join(" • ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
