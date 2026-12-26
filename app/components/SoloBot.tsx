"use client";

import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "./PortfolioProvider";

type BotTask = "coding" | "scanning" | "building" | "waving";

const TASK_SEQUENCE: {
  id: BotTask;
  status: string;
  badge: string;
}[] = [
  { id: "coding", status: "Writing React modules", badge: "DEV" },
  { id: "scanning", status: "Tracing REST payloads", badge: "SCAN" },
  { id: "building", status: "Shipping UI build", badge: "SHIP" },
  { id: "waving", status: "Ready for next build!", badge: "IDLE" },
];

export function SoloBot() {
  const { reducedMotion } = usePortfolio();
  const botRef = useRef<HTMLButtonElement>(null);

  const [taskIdx, setTaskIdx] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [hopping, setHopping] = useState(false);

  const current = TASK_SEQUENCE[taskIdx];

  // Auto-cycle bot activities every 4.2s
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setTaskIdx((prev) => (prev + 1) % TASK_SEQUENCE.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // Natural eye blink every ~3.8s
  useEffect(() => {
    if (reducedMotion) return;
    let blinkTimeout = 0;
    const id = window.setInterval(() => {
      setBlinking(true);
      blinkTimeout = window.setTimeout(() => setBlinking(false), 150);
    }, 3800);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(blinkTimeout);
    };
  }, [reducedMotion]);

  // Pointer eye tracking (desktop fine pointer only)
  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.45;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.6;
      const scale = Math.min(1, dist / 240) * maxOffset;
      targetX = (dx / dist) * scale;
      targetY = (dy / dist) * scale;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setEyeOffset({ x: targetX, y: targetY });
        });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  const handleClick = () => {
    setTaskIdx((prev) => (prev + 1) % TASK_SEQUENCE.length);
    if (!reducedMotion) {
      setHopping(true);
      window.setTimeout(() => setHopping(false), 420);
    }
  };

  return (
    <div className="mb-3 flex items-center justify-between gap-3 rounded-[1.15rem] border border-[var(--line)] bg-[var(--background)]/80 px-4 py-2.5 backdrop-blur-sm">
      <button
        ref={botRef}
        type="button"
        onClick={handleClick}
        aria-label={`Autonomous assistant bot: ${current.status}. Click to switch task.`}
        title="Click bot to switch task"
        className="focus-ring group flex items-center gap-3.5 text-left"
      >
        {/* Animated Solo Engineering Robot SVG */}
        <div
          className={`relative h-[4.25rem] w-[4.5rem] shrink-0 transition-transform duration-300 ${
            hopping ? "-translate-y-2 scale-105" : "group-hover:-translate-y-0.5"
          }`}
        >
          <svg
            viewBox="0 0 120 112"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Hover Shadow Pad */}
            <ellipse
              cx="60"
              cy="104"
              rx="22"
              ry="4"
              fill="rgba(var(--fg-rgb), 0.16)"
              className={reducedMotion ? "" : "bot-shadow"}
            />

            {/* Floating Robot Body Group */}
            <g className={reducedMotion ? "" : "bot-float"}>
              {/* Antenna */}
              <line
                x1="60"
                y1="22"
                x2="60"
                y2="9"
                stroke="var(--foreground)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle
                cx="60"
                cy="7"
                r="4"
                fill={
                  current.id === "scanning"
                    ? "#38BDF8"
                    : current.id === "building"
                      ? "#F59E0B"
                      : "#34D399"
                }
                className={reducedMotion ? "" : "bot-beacon"}
              />

              {/* Head Shell */}
              <rect
                x="30"
                y="22"
                width="60"
                height="38"
                rx="13"
                fill="var(--panel)"
                stroke="var(--foreground)"
                strokeWidth="2.4"
              />

              {/* Ear Pods */}
              <rect
                x="24"
                y="34"
                width="6"
                height="14"
                rx="3"
                fill="var(--accent)"
              />
              <rect
                x="90"
                y="34"
                width="6"
                height="14"
                rx="3"
                fill="var(--accent)"
              />

              {/* Dark Visor Screen */}
              <rect
                x="37"
                y="29"
                width="46"
                height="24"
                rx="8"
                fill="#0B0E14"
              />

              {/* Eyes inside Visor */}
              {current.id === "waving" ? (
                <g
                  stroke="#34D399"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                >
                  <path d="M45 43 Q49.5 37 54 43" />
                  <path d="M66 43 Q70.5 37 75 43" />
                </g>
              ) : (
                <g
                  transform={`translate(${eyeOffset.x.toFixed(2)}, ${eyeOffset.y.toFixed(2)})`}
                >
                  <rect
                    x="45"
                    y={blinking ? "40.5" : "36"}
                    width="8"
                    height={blinking ? "2" : "10"}
                    rx="3.5"
                    fill={current.id === "building" ? "#34D399" : "#38BDF8"}
                  />
                  <rect
                    x="67"
                    y={blinking ? "40.5" : "36"}
                    width="8"
                    height={blinking ? "2" : "10"}
                    rx="3.5"
                    fill={current.id === "building" ? "#34D399" : "#38BDF8"}
                  />
                </g>
              )}

              {/* Neck Joint */}
              <rect
                x="53"
                y="60"
                width="14"
                height="5"
                rx="2"
                fill="var(--muted)"
              />

              {/* Torso */}
              <rect
                x="36"
                y="65"
                width="48"
                height="27"
                rx="10"
                fill="var(--panel)"
                stroke="var(--foreground)"
                strokeWidth="2.4"
              />

              {/* Chest Core Indicator */}
              <rect
                x="49"
                y="72"
                width="22"
                height="12"
                rx="5"
                fill="#0B0E14"
              />
              <circle
                cx="55.5"
                cy="78"
                r="2.2"
                fill="#38BDF8"
                className={reducedMotion ? "" : "bot-pulse-a"}
              />
              <circle
                cx="64.5"
                cy="78"
                r="2.2"
                fill="#34D399"
                className={reducedMotion ? "" : "bot-pulse-b"}
              />

              {/* Thruster Base */}
              <path
                d="M46 92 L74 92 L69 97 L51 97 Z"
                fill="var(--foreground)"
              />
              <ellipse
                cx="60"
                cy="99"
                rx="8"
                ry="2.5"
                fill="#38BDF8"
                opacity="0.7"
                className={reducedMotion ? "" : "bot-thruster"}
              />

              {/* Left Arm */}
              <g
                className={
                  reducedMotion
                    ? ""
                    : current.id === "coding"
                      ? "bot-arm-type-l"
                      : current.id === "building"
                        ? "bot-arm-build"
                        : "bot-arm-idle-l"
                }
                style={{ transformOrigin: "34px 72px" }}
              >
                <path
                  d="M36 71 C24 71 21 80 25 86"
                  fill="none"
                  stroke="var(--foreground)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <circle cx="25" cy="87" r="3.4" fill="var(--accent)" />
              </g>

              {/* Right Arm */}
              <g
                className={
                  reducedMotion
                    ? ""
                    : current.id === "coding"
                      ? "bot-arm-type-r"
                      : current.id === "waving"
                        ? "bot-arm-wave"
                        : current.id === "scanning"
                          ? "bot-arm-scan"
                          : "bot-arm-idle-r"
                }
                style={{ transformOrigin: "86px 72px" }}
              >
                <path
                  d={
                    current.id === "waving"
                      ? "M84 71 C96 67 103 56 101 47"
                      : "M84 71 C96 71 99 80 95 86"
                  }
                  fill="none"
                  stroke="var(--foreground)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <circle
                  cx={current.id === "waving" ? "101" : "95"}
                  cy={current.id === "waving" ? "46" : "87"}
                  r="3.4"
                  fill={current.id === "waving" ? "#34D399" : "var(--accent)"}
                />
              </g>

              {/* Task-Specific Mini Props */}
              {current.id === "coding" && (
                <g>
                  {/* Floating Mini Holo-Laptop */}
                  <rect
                    x="14"
                    y="87"
                    width="24"
                    height="3.5"
                    rx="1.5"
                    fill="var(--foreground)"
                  />
                  <rect
                    x="17"
                    y="75"
                    width="18"
                    height="12"
                    rx="2"
                    fill="#0B0E14"
                    stroke="#38BDF8"
                    strokeWidth="1.2"
                  />
                  <text
                    x="26"
                    y="83"
                    textAnchor="middle"
                    fill="#34D399"
                    fontSize="6.5"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {"</>"}
                  </text>
                  {!reducedMotion && (
                    <circle
                      cx="26"
                      cy="70"
                      r="1.8"
                      fill="#38BDF8"
                      className="bot-spark-up"
                    />
                  )}
                </g>
              )}

              {current.id === "scanning" && (
                <g>
                  {/* Laser Scan Cone + Target Node */}
                  <polygon
                    points="95,87 84,104 108,104"
                    fill="rgba(56, 189, 248, 0.22)"
                    className={reducedMotion ? "" : "bot-scan-beam"}
                  />
                  <rect
                    x="91"
                    y="98"
                    width="10"
                    height="7"
                    rx="1.5"
                    fill="#0B0E14"
                    stroke="#38BDF8"
                    strokeWidth="1.3"
                  />
                </g>
              )}

              {current.id === "building" && (
                <g>
                  {/* Assembled Module Block + Sparks */}
                  <rect
                    x="13"
                    y="89"
                    width="14"
                    height="11"
                    rx="2.5"
                    fill="#0B0E14"
                    stroke="#34D399"
                    strokeWidth="1.5"
                  />
                  {!reducedMotion && (
                    <>
                      <circle
                        cx="18"
                        cy="84"
                        r="1.8"
                        fill="#F59E0B"
                        className="bot-spark-left"
                      />
                      <circle
                        cx="24"
                        cy="82"
                        r="1.6"
                        fill="#34D399"
                        className="bot-spark-up"
                      />
                    </>
                  )}
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* Live Task Status Readout */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[var(--accent-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--dinfo-accent)]">
              AE-BOT · {current.badge}
            </span>
            <span className="font-mono text-[10px] text-[rgba(var(--fg-rgb),0.5)]">
              tap to cycle
            </span>
          </div>
          <p className="mt-1 truncate text-xs font-semibold text-[var(--foreground)] sm:text-[13px]">
            {current.status}
          </p>
        </div>
      </button>

      {/* Tiny Step Dots */}
      <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
        {TASK_SEQUENCE.map((t, idx) => (
          <span
            key={t.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === taskIdx
                ? "w-4 bg-[var(--accent-2)]"
                : "w-1.5 bg-[rgba(var(--fg-rgb),0.18)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
