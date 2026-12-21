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
  const [activeIndex, setActiveIndex] = useState(0);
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

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
        return;
      }
      if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length,
        );
        return;
      }
      if (e.key === "Enter" && filtered.length > 0) {
        e.preventDefault();
        filtered[Math.min(activeIndex, filtered.length - 1)]?.perform();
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
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, filtered, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const activeEl = document.getElementById(
      `command-option-${activeIndex}`,
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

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
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, copy email, open résumé, or switch theme..."
            aria-label="Filter commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered.length > 0 ? `command-option-${activeIndex}` : undefined
            }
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

        <div
          id="command-list"
          role="listbox"
          aria-label="Commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={item.id}
                  id={`command-option-${index}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={item.perform}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                    isActive
                      ? "bg-[var(--accent-surface)] text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-xs ${
                        isActive
                          ? "bg-[var(--surface-1)] text-[var(--accent)]"
                          : "bg-[var(--surface-2)] text-[var(--accent)]"
                      }`}
                    >
                      {item.category}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-subtle)]">
                    {item.hint}
                  </span>
                </div>
              );
            })
          )}
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] text-[var(--text-subtle)]">
          <span>↑↓ to navigate · ↵ to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
