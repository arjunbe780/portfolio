"use client";

import { useEffect, useState } from "react";
import { usePortfolio } from "./PortfolioProvider";

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop() {
  const { reducedMotion, portalChromeHidden, isDark } = usePortfolio();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [invertOnFooter, setInvertOnFooter] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const bot = document.querySelector(".sf__bot");
      const nearFooterBot = bot
        ? bot.getBoundingClientRect().top < window.innerHeight - 8
        : false;
      setVisible(y > window.innerHeight * 0.9 && !nearFooterBot);
      setProgress(total > 0 ? Math.min(1, y / total) : 0);

      const sf = document.querySelector(".sf");
      const overDarkFooter = sf
        ? sf.getBoundingClientRect().top < window.innerHeight - 44
        : false;
      setInvertOnFooter(isDark || overDarkFooter);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
      }
      aria-label="Back to top"
      className={`focus-ring fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 sm:bottom-6 sm:right-6 md:h-[3.25rem] md:w-[3.25rem] ${
        invertOnFooter
          ? "bg-[#F1F5F9] text-[#0B0E14] ring-1 ring-[#0B0E14]/15"
          : "bg-[#0F1419] text-[#F1F5F9] ring-1 ring-[#F1F5F9]/15"
      } ${
        visible && !portalChromeHidden
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-90 opacity-0"
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.85"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <svg
        className="h-[1.15rem] w-[1.15rem]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </svg>
    </button>
  );
}
