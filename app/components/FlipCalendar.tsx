"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

const SKILLS = PORTFOLIO_PROFILE.skillsCalendar;
const HOLD_MS = 1700;
const FLIP_MS = 1250;

export function FlipCalendar() {
  const { reducedMotion } = usePortfolio();
  const rootRef = useRef<HTMLSpanElement>(null);
  const stackRef = useRef<HTMLSpanElement>(null);
  const leafRef = useRef<HTMLSpanElement>(null);
  const frontRef = useRef<HTMLSpanElement>(null);
  const underRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  const [index, setIndex] = useState(0);
  const [ringCount, setRingCount] = useState(11);

  const currentLabel = SKILLS[index];
  const nextIndex = (index + 1) % SKILLS.length;
  const nextLabel = SKILLS[nextIndex];

  useEffect(() => {
    const root = rootRef.current;
    const stack = stackRef.current;
    const measure = measureRef.current;
    if (!root || !stack || !measure) return;

    const recalc = () => {
      root.style.fontSize = "";
      const fs = parseFloat(getComputedStyle(root).fontSize) || 16;
      let maxW = 0;
      for (const label of SKILLS) {
        measure.textContent = label;
        maxW = Math.max(maxW, measure.getBoundingClientRect().width);
      }
      const emW = maxW / fs + 0.86;
      stack.style.setProperty("--cal-w", `${emW.toFixed(3)}em`);
      root.style.setProperty("--cal-w", `${emW.toFixed(3)}em`);

      const h1 = root.closest("h1");
      if (h1) {
        const avail = h1.getBoundingClientRect().width - fs * 0.25;
        const needed = emW * fs;
        if (needed > avail && avail > 0) {
          root.style.fontSize = `${((fs * avail) / needed).toFixed(2)}px`;
        }
      }
      setRingCount(Math.max(5, Math.round((emW - 0.64) / 0.7) + 1));
    };

    recalc();
    document.fonts?.ready.then(recalc);
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  useEffect(() => {
    let timerId = 0;
    let anim: Animation | null = null;
    let cancelled = false;

    const scheduleNext = () => {
      if (cancelled) return;
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        if (document.hidden) {
          scheduleNext();
          return;
        }
        const leaf = leafRef.current;
        const front = frontRef.current;
        const under = underRef.current;
        if (reducedMotion || !leaf || !front || !under) {
          setIndex((prev) => (prev + 1) % SKILLS.length);
          scheduleNext();
          return;
        }

        const frontShade = front.querySelector(".cal__shade");
        const underShade = under.querySelector(".cal__shade");
        const rear = leaf.querySelector(".cal__rear");

        front.animate(
          [
            { opacity: 1 },
            { opacity: 1, offset: 0.285 },
            { opacity: 0, offset: 0.295 },
            { opacity: 0 },
          ],
          { duration: FLIP_MS, easing: "linear", fill: "forwards" },
        );

        rear?.animate(
          [
            { filter: "brightness(1)" },
            { filter: "brightness(1.02)", offset: 0.29 },
            { filter: "brightness(0.96)", offset: 0.45 },
            { filter: "brightness(0.9)" },
          ],
          { duration: FLIP_MS, easing: "linear", fill: "forwards" },
        );

        frontShade?.animate(
          [
            { opacity: 0 },
            { opacity: 0.45, offset: 0.2 },
            { opacity: 0, offset: 0.275 },
            { opacity: 0 },
          ],
          { duration: FLIP_MS, easing: "linear", fill: "forwards" },
        );

        underShade?.animate([{ opacity: 0.7 }, { opacity: 0 }], {
          duration: FLIP_MS * 0.9,
          easing: "cubic-bezier(0.3, 0.6, 0.4, 1)",
          fill: "forwards",
        });

        anim = leaf.animate(
          [
            { transform: "translateZ(0.004em) rotateX(0deg)" },
            { transform: "translateZ(0.004em) rotateX(352deg)" },
          ],
          { duration: FLIP_MS, easing: "cubic-bezier(0.5, 0.05, 0.2, 1)", fill: "forwards" },
        );

        anim.onfinish = () => {
          if (cancelled) return;
          flushSync(() => {
            setIndex((prev) => (prev + 1) % SKILLS.length);
          });
          leaf.getAnimations({ subtree: true }).forEach((a) => a.cancel());
          frontShade?.getAnimations().forEach((a) => a.cancel());
          underShade?.getAnimations().forEach((a) => a.cancel());
          scheduleNext();
        };
      }, HOLD_MS);
    };

    scheduleNext();
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      anim?.cancel();
    };
  }, [reducedMotion]);

  const rings = Array.from({ length: ringCount });

  return (
    <span
      ref={rootRef}
      id="cal"
      className="relative mt-[0.35em] inline-block align-baseline text-[0.76em] sm:text-[0.82em]"
    >
      {/* Hidden sizer */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 whitespace-nowrap font-bold leading-none tracking-[-0.035em]"
      />

      <span
        ref={stackRef}
        className="relative inline-block h-[1.48em] w-[var(--cal-w,11em)] select-none"
        style={{ perspective: "6em", perspectiveOrigin: "50% 45%" }}
      >
        {/* Desk Base Plate */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-0.1em] top-[0.04em] rounded-[0.22em]"
          style={{
            background: "linear-gradient(180deg, #dcd8cf 0%, #c8c2b7 100%)",
            boxShadow:
              "0 0.2em 0.36em -0.14em rgba(0,0,0,0.34), inset 0 -0.04em 0 rgba(0,0,0,0.16)",
          }}
        />

        {/* Stack of Upcoming & Current Cards */}
        <span
          className="relative block h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Under Card (Next) */}
          <span
            ref={underRef}
            aria-hidden="true"
            className="absolute inset-0 rounded-[0.2em]"
            style={{
              background: "linear-gradient(180deg, #fdfcf9 0%, #f3f1ec 100%)",
              boxShadow: "inset 0 -0.015em 0 rgba(0,0,0,0.06)",
            }}
          >
            <span
              aria-hidden="true"
              className="absolute left-[0.32em] right-[0.32em] top-[0.09em] flex h-[0.07em] justify-between"
            >
              {rings.map((_, i) => (
                <i
                  key={i}
                  className="block h-[0.075em] w-[0.075em] rounded-full bg-[#1b1b1b]"
                />
              ))}
            </span>
            <span className="absolute inset-0 flex items-center whitespace-nowrap px-[0.4em] pt-[0.2em] font-bold leading-none tracking-[-0.035em] text-[#0a0a0a]">
              {nextLabel}
            </span>
            <span className="tnum absolute bottom-[0.2em] right-[0.42em] text-[0.15em] font-medium tracking-[0.08em] text-[#0a0a0a]/40">
              {String(nextIndex + 1).padStart(2, "0")} /{" "}
              {String(SKILLS.length).padStart(2, "0")}
            </span>
            <span
              className="cal__shade pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,.08) 70%, rgba(0,0,0,0) 100%)",
              }}
            />
          </span>

          {/* Flipping Top Leaf (Current) */}
          <span
            ref={leafRef}
            className="absolute inset-0"
            style={{
              transformOrigin: "50% 0",
              transformStyle: "preserve-3d",
              transform: "translateZ(0.004em)",
            }}
          >
            <span
              ref={frontRef}
              className="absolute inset-0 rounded-[0.2em]"
              style={{
                background: "linear-gradient(180deg, #fdfcf9 0%, #f3f1ec 100%)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                boxShadow: "inset 0 -0.015em 0 rgba(0,0,0,0.06)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute left-[0.32em] right-[0.32em] top-[0.09em] flex h-[0.07em] justify-between"
              >
                {rings.map((_, i) => (
                  <i
                    key={i}
                    className="block h-[0.075em] w-[0.075em] rounded-full bg-[#1b1b1b]"
                  />
                ))}
              </span>
              <span className="absolute inset-0 flex items-center whitespace-nowrap px-[0.4em] pt-[0.2em] font-bold leading-none tracking-[-0.035em] text-[#0a0a0a]">
                {currentLabel}
              </span>
              <span className="tnum absolute bottom-[0.2em] right-[0.42em] text-[0.15em] font-medium tracking-[0.08em] text-[#0a0a0a]/40">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(SKILLS.length).padStart(2, "0")}
              </span>
              <span
                className="cal__shade pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,.08) 70%, rgba(0,0,0,0) 100%)",
                }}
              />
            </span>
            <span
              aria-hidden="true"
              className="cal__rear absolute inset-0 rounded-[0.2em]"
              style={{
                background: "linear-gradient(0deg, #e9e6df 0%, #d9d5cc 100%)",
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            />
          </span>
        </span>

        {/* Spiral Wire Rings */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[0.27em] left-[0.32em] right-[0.32em] flex h-[0.42em] justify-between"
          style={{ transform: "translateZ(0.05em)" }}
        >
          {rings.map((_, i) => (
            <i key={i} className="relative block h-[0.42em] w-[0.075em]">
              <span
                className="absolute -left-[0.065em] -right-[0.065em] bottom-0 top-0 rounded-[0.2em]"
                style={{
                  borderWidth: "0.04em",
                  borderStyle: "solid",
                  borderLeftColor: "#ededed",
                  borderTopColor: "#f6f6f6",
                  borderRightColor: "#6f6f6f",
                  borderBottomColor: "#8a8a8a",
                  filter: "drop-shadow(0.01em 0.025em 0.015em rgba(0,0,0,0.35))",
                }}
              />
            </i>
          ))}
        </span>
      </span>
    </span>
  );
}
