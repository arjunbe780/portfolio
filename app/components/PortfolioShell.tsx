"use client";

import { useCallback, useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { AboutSection } from "./AboutSection";
import { CommandPalette } from "./CommandPalette";
import { ContactSection } from "./ContactSection";
import { ExperienceSection } from "./ExperienceSection";
import { FuturisticBackdrop } from "./FuturisticBackdrop";
import { HeroSection } from "./HeroSection";
import { HudNavbar } from "./HudNavbar";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { TechStackSection } from "./TechStackSection";

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [high3D, setHigh3D] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = useCallback(async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label} copied: ${value}`);
    } catch {
      setToast(`${label}: ${value}`);
    }
  }, []);

  const handleToggle3D = useCallback(() => {
    const next = !high3D;
    setHigh3D(next);
    setToast(
      next
        ? "3D Perspective & WebGL Parallax: High"
        : "3D Perspective & WebGL Parallax: Subtle",
    );
  }, [high3D]);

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
    <div className="relative min-h-screen font-sans text-slate-100">
      <FuturisticBackdrop high3D={high3D} />
      <HudNavbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        high3D={high3D}
        onToggle3D={handleToggle3D}
      />

      <main>
        <HeroSection onCopy={handleCopy} high3D={high3D} />
        <AboutSection high3D={high3D} />
        <TechStackSection high3D={high3D} />
        <ProjectsSection high3D={high3D} />
        <ExperienceSection high3D={high3D} />
        <ContactSection onCopy={handleCopy} high3D={high3D} />
      </main>

      <footer className="border-t border-white/10 bg-[#03060b]/90 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="font-mono text-xs text-slate-400">
            <span className="text-cyan-400">&gt;_</span> {PORTFOLIO_PROFILE.name}{" "}
            • {PORTFOLIO_PROFILE.title} • {PORTFOLIO_PROFILE.location}
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-slate-500">
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="transition hover:text-cyan-300"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
            <span>•</span>
            <span>{PORTFOLIO_PROFILE.phone}</span>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopy={handleCopy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Clipboard & 3D FX Toast */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-400/50 bg-[#060d19]/95 px-4 py-3 font-mono text-xs text-cyan-100 shadow-[0_12px_40px_rgba(0,240,255,0.22)] backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
          <span>{toast}</span>
        </div>
      ) : null}
    </div>
  );
}
