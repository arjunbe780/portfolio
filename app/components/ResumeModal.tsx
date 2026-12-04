"use client";

import { useEffect, useRef } from "react";
import {
  EARLIER_EXPERIENCE,
  EDUCATION_DATA,
  PORTFOLIO_PROFILE,
  WORK_EXPERIENCE,
} from "../data/portfolio";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-6 py-4">
          <div>
            <h3
              id="resume-modal-title"
              className="text-base font-semibold text-[var(--text)]"
            >
              {PORTFOLIO_PROFILE.name} — Curriculum Vitae
            </h3>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Clean light print formatting enabled for PDF export
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring inline-flex min-h-[44px] items-center rounded-xl px-4 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              style={{ background: "var(--accent-grad)" }}
            >
              Print / Save PDF
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-xs text-[var(--text)]"
              aria-label="Close résumé modal"
            >
              Esc
            </button>
          </div>
        </div>

        {/* Printable Body */}
        <div
          id="resume-printable"
          className="space-y-5 overflow-y-auto p-6 text-sm text-[var(--text)] sm:p-8"
        >
          <div className="border-b border-[var(--border)] pb-4">
            <h2 className="text-2xl font-bold text-[var(--text)]">
              {PORTFOLIO_PROFILE.name.toUpperCase()}
            </h2>
            <p className="print-accent mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
              FRONTEND &amp; MOBILE DEVELOPER | REACT.JS • REACT NATIVE • ANGULAR •
              TYPESCRIPT
            </p>
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.location} ({PORTFOLIO_PROFILE.workModes}) •{" "}
              {PORTFOLIO_PROFILE.phone} • {PORTFOLIO_PROFILE.email}
            </p>
            <p className="print-accent mt-1 font-mono text-xs text-[var(--accent)]">
              linkedin.com/in/arjunan-e-364ba4325 • github.com/arjunbe780
            </p>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Summary
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.bioShort}
            </p>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Technical Skills
            </h4>
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">
                Frontend &amp; Mobile:
              </strong>{" "}
              React.js, React Native, Angular, Redux, TypeScript, JavaScript
              (ES6+), HTML5, CSS3
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">
                Backend, Databases &amp; Payments:
              </strong>{" "}
              Node.js, Python, Laravel (PHP), RESTful APIs, MySQL, MongoDB,
              Razorpay Payment Gateway
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">Tools &amp; Workflow:</strong>{" "}
              Git, GitHub, Bitbucket, Jira, Visual Studio Code, AI-Assisted
              Development Workflows, Agile, Scrum, SDLC
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="print-accent font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Work Experience
            </h4>
            {WORK_EXPERIENCE.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-[var(--text)]">
                  <span>
                    {exp.role} — {exp.company} ({exp.location})
                  </span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--text-muted)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pt-1 text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">
                Earlier Engineering Experience (Chennai):{" "}
              </strong>
              {EARLIER_EXPERIENCE.map(
                (item) => `${item.role} — ${item.company} (${item.period})`,
              ).join(" • ")}
            </div>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase">
              Education &amp; Languages
            </h4>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">
                {EDUCATION_DATA.degree}
              </strong>{" "}
              — {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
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
