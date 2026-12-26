"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { DoorCategory, PORTFOLIO_PROFILE } from "../data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  category: "Navigate" | "Doors" | "Actions" | "Links";
  perform: () => void;
}

export function CommandPalette({
  open,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenAbilityCard,
  onOpenHire,
  onClose,
  onCopy,
  doorCategories,
}: {
  open: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenAbilityCard: () => void;
  onOpenHire: () => void;
  onClose: () => void;
  onCopy: (label: string, value: string) => void;
  doorCategories: DoorCategory[];
}) {
  if (!open) return null;

  return (
    <CommandPaletteDialog
      theme={theme}
      onToggleTheme={onToggleTheme}
      onOpenResume={onOpenResume}
      onOpenAbilityCard={onOpenAbilityCard}
      onOpenHire={onOpenHire}
      onClose={onClose}
      onCopy={onCopy}
      doorCategories={doorCategories}
    />
  );
}

function CommandPaletteDialog({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenAbilityCard,
  onOpenHire,
  onClose,
  onCopy,
  doorCategories,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenAbilityCard: () => void;
  onOpenHire: () => void;
  onClose: () => void;
  onCopy: (label: string, value: string) => void;
  doorCategories: DoorCategory[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-home",
        label: "Jump to Hero",
        hint: "#home",
        category: "Navigate",
        perform: () => {
          router.push("/");
          window.scrollTo({ top: 0 });
          onClose();
        },
      },
      {
        id: "nav-works",
        label: "Jump to The 4 Doors",
        hint: "#works",
        category: "Navigate",
        perform: () => {
          const el = document.getElementById("works");
          if (el) el.scrollIntoView();
          else router.push("/#works");
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Selected Case Studies",
        hint: "#projects",
        category: "Navigate",
        perform: () => {
          const el = document.getElementById("projects");
          if (el) el.scrollIntoView();
          else router.push("/#projects");
          onClose();
        },
      },
      {
        id: "nav-story",
        label: "Jump to My Story (Timeline)",
        hint: "#about",
        category: "Navigate",
        perform: () => {
          const el = document.getElementById("about");
          if (el) el.scrollIntoView();
          else router.push("/#about");
          onClose();
        },
      },
      {
        id: "nav-skills",
        label: "Jump to Core Stack & Tooling",
        hint: "#skills",
        category: "Navigate",
        perform: () => {
          const el = document.getElementById("skills");
          if (el) el.scrollIntoView();
          else router.push("/#skills");
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        hint: "#contact",
        category: "Navigate",
        perform: () => {
          const el = document.getElementById("contact");
          if (el) el.scrollIntoView();
          else router.push("/#contact");
          onClose();
        },
      },
      ...doorCategories.map((door) => ({
        id: `door-${door.id}`,
        label: `Open Door 0${door.index + 1}: ${door.title}`,
        hint: door.route,
        category: "Doors" as const,
        perform: () => {
          onClose();
          router.push(door.route);
        },
      })),
      {
        id: "open-ability",
        label: "Inspect 3D Ability Card",
        hint: "Modal",
        category: "Actions",
        perform: () => {
          onClose();
          onOpenAbilityCard();
        },
      },
      {
        id: "open-hire",
        label: "Start 5-Step Hire / Project Brief",
        hint: "Modal",
        category: "Actions",
        perform: () => {
          onClose();
          onOpenHire();
        },
      },
      {
        id: "open-resume",
        label: "Open Printable Résumé (PDF)",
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
        hint: "Pull Cord",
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
        id: "link-linkedin",
        label: "Open LinkedIn Profile",
        hint: "External",
        category: "Links",
        perform: () => {
          window.open(PORTFOLIO_PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-github",
        label: "Open GitHub Profile",
        hint: "External",
        category: "Links",
        perform: () => {
          window.open(PORTFOLIO_PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [
      doorCategories,
      onClose,
      onCopy,
      onOpenAbilityCard,
      onOpenHire,
      onOpenResume,
      onToggleTheme,
      router,
      theme,
    ],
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0,
        );
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
        return;
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filtered, activeIndex, onClose]);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] text-[var(--foreground)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
          <span
            aria-hidden="true"
            className="font-mono text-xs font-semibold text-[var(--dinfo-accent)]"
          >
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
            placeholder="Jump to a section, open a door, or copy email..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder-[rgba(var(--fg-rgb),0.45)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-lg border border-[var(--line)] px-2.5 py-1 font-mono text-[11px] text-[rgba(var(--fg-rgb),0.65)] hover:text-[var(--foreground)]"
          >
            Esc
          </button>
        </div>

        <ul
          role="listbox"
          className="max-h-80 overflow-y-auto p-2"
          aria-label="Command actions"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-[rgba(var(--fg-rgb),0.6)]">
              No matching commands found.
            </li>
          ) : (
            filtered.map((action, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li key={action.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={action.perform}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="font-medium">{action.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected
                          ? "opacity-75"
                          : "text-[rgba(var(--fg-rgb),0.55)]"
                      }`}
                    >
                      {action.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
