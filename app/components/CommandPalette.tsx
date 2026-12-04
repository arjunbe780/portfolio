"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  category: "Navigate" | "Actions" | "Links";
  perform: () => void;
}

export function CommandPalette({
  open,
  theme,
  onToggleTheme,
  onOpenResume,
  onClose,
  onCopy,
}: {
  open: boolean;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onClose: () => void;
  onCopy: (label: string, value: string) => void;
}) {
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-about",
        label: "Jump to About",
        hint: "#about",
        category: "Navigate",
        perform: () => {
          document.getElementById("about")?.scrollIntoView();
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Projects",
        hint: "#projects",
        category: "Navigate",
        perform: () => {
          document.getElementById("projects")?.scrollIntoView();
          onClose();
        },
      },
      {
        id: "nav-experience",
        label: "Jump to Experience & Education",
        hint: "#experience",
        category: "Navigate",
        perform: () => {
          document.getElementById("experience")?.scrollIntoView();
          onClose();
        },
      },
      {
        id: "nav-skills",
        label: "Jump to Skills",
        hint: "#skills",
        category: "Navigate",
        perform: () => {
          document.getElementById("skills")?.scrollIntoView();
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        hint: "#contact",
        category: "Navigate",
        perform: () => {
          document.getElementById("contact")?.scrollIntoView();
          onClose();
        },
      },
      {
        id: "open-resume",
        label: "Open Printable Résumé",
        hint: "Modal",
        category: "Actions",
        perform: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "toggle-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "Theme",
        category: "Actions",
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PORTFOLIO_PROFILE.email})`,
        hint: "Clipboard",
        category: "Actions",
        perform: () => {
          onCopy("Email", PORTFOLIO_PROFILE.email);
          onClose();
        },
      },
      {
        id: "copy-phone",
        label: `Copy Phone (${PORTFOLIO_PROFILE.phone})`,
        hint: "Clipboard",
        category: "Actions",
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
          window.open(
            PORTFOLIO_PROFILE.linkedin,
            "_blank",
            "noopener,noreferrer",
          );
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
    [onClose, onCopy, onOpenResume, onToggleTheme, theme],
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

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-palette-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="command-palette-title" className="sr-only">
          Command Palette
        </h2>
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <span aria-hidden="true" className="font-mono text-xs text-[var(--accent)]">
            ⌘K
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy email, open résumé, or switch theme..."
            aria-label="Filter commands"
            className="min-h-[44px] w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="focus-ring min-h-[44px] rounded-lg border border-[var(--border)] px-3 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.perform}
                className="focus-ring flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-[var(--text)] transition hover:bg-[var(--surface-2)]"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-[var(--surface-2)] px-2 py-0.5 font-mono text-xs text-[var(--accent)]">
                    {item.category}
                  </span>
                  <span>{item.label}</span>
                </div>
                <span className="font-mono text-xs text-[var(--text-subtle)]">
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
