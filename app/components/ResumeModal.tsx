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
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--panel)] text-[var(--foreground)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-6 py-4">
          <div>
            <h3
              id="resume-modal-title"
              className="text-base font-semibold text-[var(--foreground)]"
            >
              {PORTFOLIO_PROFILE.name} — Curriculum Vitae
            </h3>
            <p className="font-mono text-xs text-[rgba(var(--fg-rgb),0.62)]">
              Clean light print formatting enabled for PDF export
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring inline-flex min-h-[44px] items-center rounded-full bg-[var(--btn-bg)] px-5 text-xs font-semibold text-[var(--btn-fg)] transition hover:opacity-90"
            >
              Print / Save PDF
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--background)] px-3.5 font-mono text-xs text-[var(--foreground)]"
              aria-label="Close résumé modal"
            >
              Esc
            </button>
          </div>
        </div>

        {/* Printable Body */}
        <div
          id="resume-printable"
          className="space-y-5 overflow-y-auto p-6 text-sm text-[var(--foreground)] sm:p-8"
        >
          <div className="border-b border-[var(--line)] pb-4">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">
              {PORTFOLIO_PROFILE.name.toUpperCase()}
            </h2>
            <p className="print-accent mt-0.5 font-mono text-xs font-semibold text-[var(--dinfo-accent)]">
              FRONTEND &amp; MOBILE DEVELOPER | REACT.JS • REACT NATIVE • ANGULAR •
              TYPESCRIPT
            </p>
            <p className="mt-1.5 text-xs text-[rgba(var(--fg-rgb),0.72)]">
              {PORTFOLIO_PROFILE.location} ({PORTFOLIO_PROFILE.workModes}) •{" "}
              {PORTFOLIO_PROFILE.email} • {PORTFOLIO_PROFILE.phone}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[rgba(var(--fg-rgb),0.6)]">
              LinkedIn: {PORTFOLIO_PROFILE.linkedin} • GitHub:{" "}
              {PORTFOLIO_PROFILE.github}
            </p>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-wider text-[var(--dinfo-accent)] uppercase">
              Profile Summary
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[rgba(var(--fg-rgb),0.78)]">
              {PORTFOLIO_PROFILE.bioShort} Strong experience shipping FinTech
              accounting UIs, Razorpay payment flows, live technician tracking,
              and automated digital invoicing backed by Node.js, Python, and
              Laravel REST APIs.
            </p>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-wider text-[var(--dinfo-accent)] uppercase">
              Technical Skills
            </h4>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[rgba(var(--fg-rgb),0.78)]">
              <li>
                <strong className="text-[var(--foreground)]">
                  Frontend &amp; Mobile:
                </strong>{" "}
                React.js, React Native (Android &amp; iOS), Angular, Redux,
                TypeScript, JavaScript (ES6+), HTML5, CSS3
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Backend, DB &amp; Payments:
                </strong>{" "}
                Node.js, Python, Laravel (PHP), RESTful APIs, MySQL, MongoDB,
                Razorpay Payment Gateway
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Tools &amp; Workflow:
                </strong>{" "}
                Git, GitHub, Bitbucket, Jira, VS Code, AI-Assisted Workflows,
                Agile / Scrum
              </li>
            </ul>
          </div>

          <div>
            <h4 className="print-accent font-mono text-xs font-semibold tracking-wider text-[var(--dinfo-accent)] uppercase">
              Work Experience
            </h4>
            <div className="mt-2 space-y-4">
              {WORK_EXPERIENCE.map((job) => (
                <div key={job.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="text-xs font-bold text-[var(--foreground)]">
                      {job.role} — {job.company} ({job.location})
                    </h5>
                    <span className="font-mono text-[11px] text-[rgba(var(--fg-rgb),0.6)]">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[rgba(var(--fg-rgb),0.78)]">
                    {job.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-4 sm:grid-cols-2">
            <div>
              <h4 className="print-accent font-mono text-xs font-semibold tracking-wider text-[var(--dinfo-accent)] uppercase">
                Earlier Engineering
              </h4>
              <ul className="mt-1.5 space-y-1 text-xs text-[rgba(var(--fg-rgb),0.75)]">
                {EARLIER_EXPERIENCE.map((item) => (
                  <li key={item.company}>
                    <strong className="text-[var(--foreground)]">
                      {item.role}
                    </strong>{" "}
                    — {item.company} ({item.period})
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="print-accent font-mono text-xs font-semibold tracking-wider text-[var(--dinfo-accent)] uppercase">
                Education &amp; Languages
              </h4>
              <p className="mt-1.5 text-xs font-semibold text-[var(--foreground)]">
                {EDUCATION_DATA.degree}
              </p>
              <p className="text-xs text-[rgba(var(--fg-rgb),0.75)]">
                {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
              </p>
              <p className="mt-1 text-xs text-[rgba(var(--fg-rgb),0.75)]">
                Languages: English (Full Professional) • Tamil (Native)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
