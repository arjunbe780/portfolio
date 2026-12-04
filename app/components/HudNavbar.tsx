"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function HudNavbar({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}) {
  const [activeId, setActiveId] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Monogram Identity */}
        <a
          href="#top"
          className="focus-ring flex min-h-[44px] items-center gap-2.5 rounded-xl px-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-surface)] font-mono text-xs font-semibold text-[var(--accent)]">
            AE
          </span>
          <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
            Arjunan E
          </span>
        </a>

        {/* Floating Pill Nav (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`focus-ring rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-[var(--accent-surface)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-1)] px-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="focus-ring hidden min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] px-3 font-mono text-xs text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:inline-flex"
            aria-label="Open command palette"
          >
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-surface)] px-3.5 text-xs font-semibold text-[var(--accent)] transition hover:brightness-110 active:scale-[0.97]"
          >
            Résumé
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text)] md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface-1)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`focus-ring flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium ${
                  activeId === item.id
                    ? "bg-[var(--accent-surface)] text-[var(--accent)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
