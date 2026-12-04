"use client";

import { useEffect, useMemo, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { CornerReticles } from "./HudPrimitives";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  category: "Navigate" | "Connect" | "Links";
  perform: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onCopy,
}: {
  open: boolean;
  onClose: () => void;
  onCopy: (label: string, value: string) => void;
}) {
  const [query, setQuery] = useState("");

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-about",
        label: "Jump to About & Engineering Profile",
        hint: "#about",
        category: "Navigate",
        perform: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-stack",
        label: "Jump to Tech Stack Modules",
        hint: "#stack",
        category: "Navigate",
        perform: () => {
          document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Featured Projects Matrix",
        hint: "#projects",
        category: "Navigate",
        perform: () => {
          document
            .getElementById("projects")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-experience",
        label: "Jump to Work Experience & Education",
        hint: "#experience",
        category: "Navigate",
        perform: () => {
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact Transmission Hub",
        hint: "#contact",
        category: "Navigate",
        perform: () => {
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PORTFOLIO_PROFILE.email})`,
        hint: "Clipboard",
        category: "Connect",
        perform: () => {
          onCopy("Email", PORTFOLIO_PROFILE.email);
          onClose();
        },
      },
      {
        id: "copy-phone",
        label: `Copy Phone (${PORTFOLIO_PROFILE.phone})`,
        hint: "Clipboard",
        category: "Connect",
        perform: () => {
          onCopy("Phone", PORTFOLIO_PROFILE.phone);
          onClose();
        },
      },
      {
        id: "open-linkedin",
        label: "Open LinkedIn Profile",
        hint: "External",
        category: "Links",
        perform: () => {
          window.open(PORTFOLIO_PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile",
        hint: "External",
        category: "Links",
        perform: () => {
          window.open(PORTFOLIO_PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [onClose, onCopy],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="hud-panel relative w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-400/35 shadow-[0_24px_80px_rgba(0,240,255,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerReticles size="md" />
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <span className="font-mono text-xs text-cyan-400">&gt;_</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or action..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-400 hover:text-white"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-slate-500">
              NO MATCHING TELEMETRY COMMANDS
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.perform}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-200 transition hover:bg-cyan-400/12 hover:text-cyan-100"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300/80">
                    {item.category}
                  </span>
                  <span>{item.label}</span>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
