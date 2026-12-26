"use client";

import { useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function ContactSection() {
  const { openHireModal, openResumeModal, copyToClipboard } = usePortfolio();
  const [senderName, setSenderName] = useState("");
  const [senderSubject, setSenderSubject] = useState("");
  const [senderMessage, setSenderMessage] = useState("");

  const handleQuickCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() ||
        `Portfolio Inquiry from ${senderName.trim() || "Recruiter"}`,
    );
    const body = encodeURIComponent(
      `Hi ${PORTFOLIO_PROFILE.firstName},\n\n${
        senderMessage.trim() || "I would love to connect regarding an opportunity."
      }\n\nBest regards,\n${senderName.trim() || ""}`,
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contactTitle"
      className="relative z-[1] border-t border-[var(--line)] bg-[var(--background)] py-20 sm:py-28"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.6)]">
              <span className="h-[0.4rem] w-[0.4rem] rounded-full bg-[#7FB069]" />
              <span>Direct Contact</span>
            </p>
            <h2
              id="contactTitle"
              className="mt-3 text-[2rem] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--foreground)] sm:text-[3rem]"
            >
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[rgba(var(--fg-rgb),0.74)]">
              Available for Frontend (React.js / Angular), React Native, and
              frontend-heavy full-stack roles in{" "}
              <strong className="font-semibold text-[var(--foreground)]">
                Chennai, Coimbatore, or Remote
              </strong>
              .
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => copyToClipboard("Email", PORTFOLIO_PROFILE.email)}
                className="focus-ring flex flex-col items-start rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] p-4 text-left transition-colors hover:border-[rgba(var(--fg-rgb),0.28)]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[rgba(var(--fg-rgb),0.58)]">
                  Email (Click to copy)
                </span>
                <span className="mt-1 truncate text-sm font-semibold text-[var(--foreground)]">
                  {PORTFOLIO_PROFILE.email}
                </span>
              </button>

              <button
                type="button"
                onClick={() => copyToClipboard("Phone", PORTFOLIO_PROFILE.phone)}
                className="focus-ring flex flex-col items-start rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] p-4 text-left transition-colors hover:border-[rgba(var(--fg-rgb),0.28)]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[rgba(var(--fg-rgb),0.58)]">
                  Phone (Click to copy)
                </span>
                <span className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {PORTFOLIO_PROFILE.phone}
                </span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openHireModal}
                className="pill pill--dark pill--arrow focus-ring"
              >
                <span className="pill__in">
                  <span>Start 5-step brief</span>
                  <span className="pill__badge" aria-hidden="true">
                    →
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={openResumeModal}
                className="pill pill--outline focus-ring"
              >
                <span className="pill__in">
                  <span>Print Résumé PDF</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Quick Email Composer */}
          <form
            onSubmit={handleQuickCompose}
            className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--panel)] p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              Send a quick note
            </h3>
            <p className="mt-1 text-xs text-[rgba(var(--fg-rgb),0.65)]">
              Opens your default email client pre-addressed to{" "}
              {PORTFOLIO_PROFILE.email}.
            </p>

            <div className="mt-5 space-y-3.5">
              <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                <span>Your Name</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter or Hiring Manager"
                  className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                <span>Subject</span>
                <input
                  type="text"
                  value={senderSubject}
                  onChange={(e) => setSenderSubject(e.target.value)}
                  placeholder="Frontend / React Native Role"
                  className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                <span>Message</span>
                <textarea
                  rows={4}
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Share role details, interview schedule, or project goals..."
                  className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                />
              </label>

              <div className="pt-1">
                <button type="submit" className="pill pill--dark pill--arrow focus-ring">
                  <span className="pill__in">
                    <span>Compose email</span>
                    <span className="pill__badge" aria-hidden="true">
                      →
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
