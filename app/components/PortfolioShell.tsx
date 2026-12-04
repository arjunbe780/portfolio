"use client";

import { useCallback, useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { AboutSection } from "./AboutSection";
import { CommandPalette } from "./CommandPalette";
import { ContactSection } from "./ContactSection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import { HudNavbar } from "./HudNavbar";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { ScrollProgress } from "./ScrollProgress";
import { TechStackSection } from "./TechStackSection";

export function PortfolioShell() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleCopy = useCallback(async (label: string, value: string) => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }
    setToast(copied ? `${label} copied: ${value}` : `${label}: ${value}`);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] font-sans text-[var(--text)]">
      {/* Skip to content link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="focus-ring sr-only fixed left-4 top-4 z-50 rounded-xl bg-[var(--surface-1)] px-4 py-2 text-sm font-semibold text-[var(--text)] focus:not-sr-only"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <HudNavbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          theme={theme}
          onCopyEmail={() => handleCopy("Email", PORTFOLIO_PROFILE.email)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <ContactSection onCopy={handleCopy} />
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface-1)]/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="text-sm text-[var(--text-muted)]">
            <strong className="font-semibold text-[var(--text)]">
              {PORTFOLIO_PROFILE.name}
            </strong>{" "}
            • {PORTFOLIO_PROFILE.title} • {PORTFOLIO_PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-[var(--text-muted)]">
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded px-1 transition hover:text-[var(--accent)]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded px-1 transition hover:text-[var(--accent)]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="focus-ring rounded px-1 transition hover:text-[var(--accent)]"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onClose={() => setCommandOpen(false)}
        onCopy={handleCopy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Accessible Live Region Toast */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] px-4 py-3 font-mono text-xs text-[var(--text)] shadow-xl"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent-2)]"
          />
          <span>{toast}</span>
        </div>
      ) : null}
    </div>
  );
}
