"use client";

import { useEffect, useState } from "react";
import { DOOR_CATEGORIES, PORTFOLIO_PROFILE } from "../data/portfolio";

const CURTAIN_ITEMS = [
  ...DOOR_CATEGORIES.map((d) => ({
    label: d.introLabel,
    color: d.curtainBg,
    textColor: d.curtainFg,
    dir: d.dir,
  })),
  {
    label: PORTFOLIO_PROFILE.name,
    color: "#0F172A",
    textColor: "#F1F5F9",
    dir: -1 as const,
  },
];

export function IntroCurtain() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem("portfolio_intro_seen");
    if (reduced || alreadySeen) {
      window.sessionStorage.setItem("portfolio_intro_seen", "1");
      return;
    }

    let started = false;
    const start = performance.now();
    let rafId = 0;
    let fadeTimeout = 0;
    let hideTimeout = 0;

    const tick = (now: number) => {
      if (!started) {
        started = true;
        setVisible(true);
      }
      const elapsed = now - start;
      const t = Math.min(1, elapsed / 1150);
      const eased = 1 - Math.pow(1 - t, 2.5);
      setProgress(Math.round(eased * 100));
      setRevealedCount(Math.min(CURTAIN_ITEMS.length, Math.floor(eased * 6) + 1));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem("portfolio_intro_seen", "1");
        fadeTimeout = window.setTimeout(() => {
          setFading(true);
          hideTimeout = window.setTimeout(() => setVisible(false), 450);
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(hideTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[140] flex flex-col justify-between overflow-hidden bg-[#0B0E14] p-[clamp(1.25rem,4vw,3rem)] text-[#F1F5F9] transition-opacity duration-500 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center justify-between text-[0.8125rem] font-medium text-[#E8E4E0]/70">
        <span>
          <b className="font-semibold text-[#E8E4E0]">{PORTFOLIO_PROFILE.name}</b>{" "}
          · Portfolio
        </span>
        <span className="hidden sm:inline">
          React · React Native · Angular · TypeScript
        </span>
      </div>

      {/* Stacked Editorial Pills */}
      <div className="relative mx-auto my-auto h-[min(54vh,25rem)] w-[min(78vw,25rem)]">
        {CURTAIN_ITEMS.map((item, idx) => {
          const shown = idx < revealedCount;
          const offsetY = idx * 14;
          const offsetX = item.dir * (idx % 2 === 0 ? 6 : 8);
          return (
            <div
              key={item.label}
              className="absolute left-0 flex w-full items-start rounded-full pl-[14%] pt-[5.2%] text-[max(12px,calc(min(78vw,25rem)*0.04))] font-medium tracking-[0.02em] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)]"
              style={{
                top: `${offsetY}%`,
                height: "36%",
                backgroundColor: item.color,
                color: item.textColor,
                opacity: shown ? 1 : 0,
                transform: shown
                  ? `translate3d(${offsetX}px, 0, 0) scale(1)`
                  : `translate3d(${item.dir * 38}px, 16px, 0) scale(0.96)`,
                transition:
                  "opacity 0.45s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <span className="opacity-90">{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="tnum text-[clamp(3.25rem,8vw,6.5rem)] font-bold leading-[0.85] tracking-[-0.05em] text-[#F1F5F9]">
          <small className="mb-[0.75rem] block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
            Building interfaces that scale
          </small>
          {String(progress).padStart(3, "0")}
        </div>
        <div className="mb-2 h-[2px] w-[min(30vw,14rem)] overflow-hidden rounded-[2px] bg-white/15">
          <div
            className="h-full origin-left"
            style={{
              transform: `scaleX(${progress / 100})`,
              background: "linear-gradient(90deg, #1D4ED8, #38BDF8, #34D399)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
