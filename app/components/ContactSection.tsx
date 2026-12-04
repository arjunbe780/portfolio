"use client";

import { FormEvent, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { CornerReticles, SectionHeader, StatusPulse } from "./HudPrimitives";
import { TiltCard } from "./TiltCard";

export function ContactSection({
  onCopy,
  high3D = true,
}: {
  onCopy: (label: string, value: string) => void;
  high3D?: boolean;
}) {
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("Frontend / React Native Opportunity");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bodyText = [
      senderName ? `From: ${senderName}` : "",
      "",
      message || "Hi Arjunan, I'd like to connect regarding a role.",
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
      className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-20"
    >
      <SectionHeader
        code="SYS_05 // UPLINK"
        title="Get In Touch"
        subtitle="Open to Frontend Developer (React.js / Angular), React Native Developer, and Frontend-Heavy Full-Stack roles."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Direct Channels */}
        <TiltCard
          high3D={high3D}
          className="flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <CornerReticles />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <StatusPulse label="CHENNAI • COIMBATORE • REMOTE" />
              </div>

              <h3 className="tilt-depth-sm font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                Direct Communication Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly via email or phone, or initiate a structured
                transmission using the quick composer.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email Channel */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050a14]/80 p-4 transition hover:border-cyan-400/40">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-widest text-cyan-400">
                      EMAIL ADDRESS
                    </div>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-white hover:text-cyan-200"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy("Email", PORTFOLIO_PROFILE.email)}
                    className="shrink-0 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-[11px] text-cyan-200 transition hover:bg-cyan-400/20"
                  >
                    COPY
                  </button>
                </div>

                {/* Phone Channel */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050a14]/80 p-4 transition hover:border-emerald-400/40">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-widest text-emerald-400">
                      PHONE / DIRECT
                    </div>
                    <a
                      href={PORTFOLIO_PROFILE.phoneHref}
                      className="mt-0.5 block text-sm font-medium text-white hover:text-emerald-200"
                    >
                      {PORTFOLIO_PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy("Phone", PORTFOLIO_PROFILE.phone)}
                    className="shrink-0 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-200 transition hover:bg-emerald-400/20"
                  >
                    COPY
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-center font-mono text-xs text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                LinkedIn ↗
              </a>
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-center font-mono text-xs text-slate-200 transition hover:border-violet-400/50 hover:text-violet-200"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </TiltCard>

        {/* Right Quick Mailto Transmission Form */}
        <TiltCard
          high3D={high3D}
          maxTiltHigh={4.5}
          className="rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <CornerReticles color="violet" />
          <form onSubmit={handleSubmit} className="relative z-10">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono text-[11px] tracking-[0.2em] text-violet-300">
                MESSAGE COMPOSER // MAILTO DISPATCH
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                DIRECT CLIENT LAUNCH
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sender-name"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                >
                  Your Name
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full rounded-xl border border-white/10 bg-[#050a14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-subject"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                >
                  Subject / Role
                </label>
                <input
                  id="sender-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#050a14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="sender-message"
                className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
              >
                Message Payload
              </label>
              <textarea
                id="sender-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, project scope, or interview availability..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#050a14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-slate-500">
                Opens your default email client pre-addressed to{" "}
                <span className="text-slate-300">{PORTFOLIO_PROFILE.email}</span>
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/60 bg-cyan-400/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-cyan-100 uppercase shadow-[0_0_24px_rgba(0,240,255,0.18)] transition hover:bg-cyan-400/25 hover:text-white"
              >
                <span>Launch Email Dispatch</span>
                <span>→</span>
              </button>
            </div>
          </form>
        </TiltCard>
      </div>
    </section>
  );
}
