"use client";

import { useEffect, useRef } from "react";

export function FuturisticBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.setProperty("--mx", `${event.clientX}px`);
      spotlightRef.current.style.setProperty("--my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04070d]"
    >
      {/* Tactical Grid */}
      <div className="bg-hud-grid absolute inset-0 opacity-75" />

      {/* Top & Bottom Orbital Ambient Glows */}
      <div className="absolute -top-56 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[140px]" />
      <div className="absolute right-[-12%] top-[28%] h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[130px]" />
      <div className="absolute -bottom-48 left-[-8%] h-[420px] w-[520px] rounded-full bg-emerald-500/8 blur-[130px]" />

      {/* Interactive Cursor Radial Field */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-80 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 25%), rgba(0, 240, 255, 0.075), transparent 65%)",
        }}
      />

      {/* Horizon Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#04070d]/90" />
    </div>
  );
}
