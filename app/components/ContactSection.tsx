"use client";

import { FormEvent, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { RevealSection } from "./RevealSection";

const SUBJECT_PRESETS = [
  "Frontend / React Native Role",
  "Contract / Freelance",
  "Interview Invitation",
  "General Hello",
];

export function ContactSection({
  onCopy,
}: {
  onCopy: (label: string, value: string) => void;
}) {
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState(SUBJECT_PRESETS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bodyText = [
      senderName ? `From: ${senderName}` : "",
      "",
      message || "Hi Arjunan, I'd like to connect regarding an opportunity.",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <RevealSection>
        <div className="surface-card overflow-hidden p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Full-Width CTA Band */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
                  05 / Contact
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
                  Let&apos;s build something reliable.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  Open to Frontend Developer (React.js / Angular), React Native
                  Developer, and Frontend-Heavy Full-Stack roles in{" "}
                  <strong className="text-[var(--text)]">
                    Chennai, Coimbatore, or Remote
                  </strong>
                  .
                </p>
              </div>

              {/* Action Buttons (Email, LinkedIn, GitHub, Call) */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110 active:scale-[0.97]"
                    style={{ background: "var(--accent-grad)" }}
                  >
                    Email Me
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy("Email", PORTFOLIO_PROFILE.email)}
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2 font-mono text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)] active:scale-[0.97]"
                  >
                    Copy Email
                  </button>
                  <a
                    href={PORTFOLIO_PROFILE.phoneHref}
                    className="focus-ring inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 font-mono text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent-2)]"
                  >
                    Call {PORTFOLIO_PROFILE.phone}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PORTFOLIO_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-2 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-2 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Quick Message Composer */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/55 p-5 sm:p-6 lg:col-span-7"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[var(--text)] uppercase">
                  Quick Email Note
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {PORTFOLIO_PROFILE.email}
                </span>
              </div>

              {/* Quick Subject Presets */}
              <div
                role="group"
                aria-label="Quick subject presets"
                className="mb-4 flex flex-wrap items-center gap-2"
              >
                <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--text-subtle)] uppercase">
                  Quick subject
                </span>
                {SUBJECT_PRESETS.map((preset) => {
                  const active = subject === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSubject(preset)}
                      className={`focus-ring min-h-[36px] rounded-full border px-3 py-1 font-mono text-xs font-medium transition ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface-1)]/60 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="focus-ring min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-3.5 py-2 text-sm text-[var(--text)] placeholder-[var(--text-subtle)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="focus-ring min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-3.5 py-2 text-sm text-[var(--text)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or interview schedule..."
                  className="focus-ring w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder-[var(--text-subtle)]"
                />
                <div className="mt-1.5 flex justify-end">
                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                    {message.length} / 600
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--text-muted)]">
                  Opens your default email client pre-addressed to Arjunan.
                </p>
                <button
                  type="submit"
                  className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-surface)] px-5 py-2 text-sm font-semibold text-[var(--accent)] transition hover:brightness-110 active:scale-[0.97]"
                >
                  <span>Send via Email</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
