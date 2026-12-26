"use client";

import { useEffect, useRef, useState } from "react";
import {
  HIRE_BUDGETS,
  HIRE_CLIENT_TYPES,
  HIRE_SERVICES,
  HIRE_TIMELINES,
  PORTFOLIO_PROFILE,
} from "../data/portfolio";

export function HireModal({
  open,
  onClose,
  onCopy,
}: {
  open: boolean;
  onClose: () => void;
  onCopy: (label: string, value: string) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [step, setStep] = useState(1);
  const [service, setService] = useState<string>(HIRE_SERVICES[0]);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [budget, setBudget] = useState<string>(HIRE_BUDGETS.INR.tiers[0]);
  const [timeline, setTimeline] = useState<string>(HIRE_TIMELINES[0]);
  const [clientType, setClientType] = useState<string>(HIRE_CLIENT_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const currentBudgets = HIRE_BUDGETS[currency];

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setError("");
    onClose();
  };

  const mailtoSubject = encodeURIComponent(
    `[Inquiry] ${service} · ${name || "Recruiter / Client"}`,
  );
  const mailtoBody = encodeURIComponent(
    `Hi ${PORTFOLIO_PROFILE.firstName},

${notes || "I would like to discuss an opportunity / build."}

Focus: ${service}
Engagement / Budget: ${budget} (${currency})
Timeline: ${timeline}
Team Type: ${clientType}

— ${name}
${email}`,
  );
  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleNext = () => {
    setError("");
    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }
    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email address.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hire-modal-title"
      onClick={resetAndClose}
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--panel)] p-6 text-[var(--foreground)] shadow-2xl sm:p-8"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-[rgba(var(--fg-rgb),0.65)]">
            <span className="h-[0.4rem] w-[0.4rem] rounded-full bg-[#7FB069]" />
            <span>Hire {PORTFOLIO_PROFILE.firstName}</span>
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={resetAndClose}
            aria-label="Close hire modal"
            className="focus-ring inline-flex min-h-[40px] items-center rounded-full border border-[var(--line)] px-3.5 font-mono text-xs text-[rgba(var(--fg-rgb),0.75)] hover:bg-[var(--surface)]"
          >
            Esc
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)]">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h2 id="hire-modal-title" className="text-2xl font-semibold tracking-tight">
              Brief ready to send
            </h2>
            <p className="max-w-[36ch] text-sm text-[rgba(var(--fg-rgb),0.72)]">
              Thanks, {name}. Click below to open your pre-filled email to{" "}
              <strong className="text-[var(--foreground)]">
                {PORTFOLIO_PROFILE.email}
              </strong>{" "}
              or copy it directly.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <a
                href={mailtoHref}
                className="pill pill--dark pill--arrow focus-ring"
              >
                <span className="pill__in">
                  <span>Open Email App</span>
                  <span className="pill__badge" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => onCopy("Email", PORTFOLIO_PROFILE.email)}
                className="focus-ring rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold hover:bg-[var(--surface)]"
              >
                Copy email
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2
              id="hire-modal-title"
              className="text-[1.45rem] font-semibold tracking-[-0.015em] sm:text-[1.75rem]"
            >
              Tell me what you need built.
            </h2>
            <p className="mt-1 text-[0.8125rem] text-[rgba(var(--fg-rgb),0.62)]">
              Five quick steps · Typical reply within {PORTFOLIO_PROFILE.replySla}
            </p>

            {/* Progress Bar */}
            <div className="my-5 flex items-center gap-3 text-[0.75rem] font-semibold text-[rgba(var(--fg-rgb),0.58)]">
              <span className="tnum">{step} of 5</span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                <div
                  className="h-full rounded-full bg-[var(--foreground)] transition-[width] duration-300"
                  style={{ width: `${(step / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <fieldset className="flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2.5 text-[1.05rem] font-semibold">
                  What are you looking for?
                </legend>
                {HIRE_SERVICES.map((opt) => {
                  const active = service === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={`focus-ring flex min-h-[46px] items-center gap-3 rounded-[var(--radius-control)] border px-4 py-2.5 text-left text-sm transition-all ${
                        active
                          ? "border-[var(--foreground)] bg-[var(--background)] shadow-[0_0_0_1px_var(--foreground)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:border-[rgba(var(--fg-rgb),0.3)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 flex-none rounded-full ${
                          active
                            ? "border-[5px] border-[var(--foreground)]"
                            : "border-[1.5px] border-[rgba(var(--fg-rgb),0.45)]"
                        }`}
                      />
                      <span className="font-medium">{opt}</span>
                    </button>
                  );
                })}
              </fieldset>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <fieldset className="flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2.5 text-[1.05rem] font-semibold">
                  What&apos;s the engagement or budget?
                </legend>
                <div className="mb-1 inline-flex gap-1 self-start rounded-full bg-[var(--surface)] p-1">
                  {(["INR", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setCurrency(c);
                        setBudget(HIRE_BUDGETS[c].tiers[0]);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        currency === c
                          ? "bg-[var(--panel)] text-[var(--foreground)] shadow-sm"
                          : "text-[rgba(var(--fg-rgb),0.62)]"
                      }`}
                    >
                      {c === "INR" ? "INR ₹" : "USD $"}
                    </button>
                  ))}
                </div>
                {currentBudgets.tiers.map((tier) => {
                  const active = budget === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setBudget(tier)}
                      className={`focus-ring flex min-h-[46px] items-center gap-3 rounded-[var(--radius-control)] border px-4 py-2.5 text-left text-sm transition-all ${
                        active
                          ? "border-[var(--foreground)] bg-[var(--background)] shadow-[0_0_0_1px_var(--foreground)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:border-[rgba(var(--fg-rgb),0.3)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 flex-none rounded-full ${
                          active
                            ? "border-[5px] border-[var(--foreground)]"
                            : "border-[1.5px] border-[rgba(var(--fg-rgb),0.45)]"
                        }`}
                      />
                      <span className="font-medium">{tier}</span>
                    </button>
                  );
                })}
              </fieldset>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <fieldset className="flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2.5 text-[1.05rem] font-semibold">
                  When are you looking to start?
                </legend>
                {HIRE_TIMELINES.map((item) => {
                  const active = timeline === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTimeline(item)}
                      className={`focus-ring flex min-h-[46px] items-center gap-3 rounded-[var(--radius-control)] border px-4 py-2.5 text-left text-sm transition-all ${
                        active
                          ? "border-[var(--foreground)] bg-[var(--background)] shadow-[0_0_0_1px_var(--foreground)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:border-[rgba(var(--fg-rgb),0.3)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 flex-none rounded-full ${
                          active
                            ? "border-[5px] border-[var(--foreground)]"
                            : "border-[1.5px] border-[rgba(var(--fg-rgb),0.45)]"
                        }`}
                      />
                      <span className="font-medium">{item}</span>
                    </button>
                  );
                })}
              </fieldset>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <fieldset className="flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2.5 text-[1.05rem] font-semibold">
                  Who is this for?
                </legend>
                {HIRE_CLIENT_TYPES.map((ct) => {
                  const active = clientType === ct;
                  return (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => setClientType(ct)}
                      className={`focus-ring flex min-h-[46px] items-center gap-3 rounded-[var(--radius-control)] border px-4 py-2.5 text-left text-sm transition-all ${
                        active
                          ? "border-[var(--foreground)] bg-[var(--background)] shadow-[0_0_0_1px_var(--foreground)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:border-[rgba(var(--fg-rgb),0.3)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 flex-none rounded-full ${
                          active
                            ? "border-[5px] border-[var(--foreground)]"
                            : "border-[1.5px] border-[rgba(var(--fg-rgb),0.45)]"
                        }`}
                      />
                      <span className="font-medium">{ct}</span>
                    </button>
                  );
                })}
              </fieldset>
            )}

            {/* Step 5 */}
            {step === 5 && (
              <fieldset className="flex flex-col gap-3 border-0 p-0">
                <legend className="mb-1 text-[1.05rem] font-semibold">
                  Last step: how do I reach you?
                </legend>
                <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                  <span>Your Name *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                  <span>Email Address *</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.75)]">
                  <span>Role / Project Notes</span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share role details, tech stack, or project scope..."
                    className="focus-ring rounded-[var(--radius-control)] border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)]"
                  />
                </label>
                {error && <p className="text-xs font-medium text-red-500">{error}</p>}
              </fieldset>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="focus-ring min-h-[44px] rounded-full border border-[var(--line)] px-5 text-sm font-medium hover:bg-[var(--surface)]"
                >
                  ← Back
                </button>
              ) : (
                <span className="font-mono text-xs text-[rgba(var(--fg-rgb),0.55)]">
                  {PORTFOLIO_PROFILE.email}
                </span>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="pill pill--dark pill--arrow focus-ring"
              >
                <span className="pill__in">
                  <span>{step === 5 ? "Finish brief" : "Continue"}</span>
                  <span className="pill__badge" aria-hidden="true">
                    →
                  </span>
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
