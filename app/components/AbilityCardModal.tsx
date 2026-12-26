"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function AbilityCardModal({ onClose }: { onClose: () => void }) {
  const { reducedMotion } = usePortfolio();
  const [flipped, setFlipped] = useState(false);
  const [closing, setClosing] = useState(false);
  const [phase, setPhase] = useState<"loading" | "ready">(
    reducedMotion ? "ready" : "loading",
  );
  const [loadPct, setLoadPct] = useState(reducedMotion ? 100 : 0);
  const [isDragging, setIsDragging] = useState(false);

  const cardWrapRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tiltRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, dragging: false, sx: 0, sy: 0, baseRy: 0 });
  const [tiltStyle, setTiltStyle] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const requestClose = () => {
    if (closing) return;
    if (reducedMotion) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(onClose, 220);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        requestClose();
      } else if (e.key === " " || e.key === "Enter") {
        if (document.activeElement === cardWrapRef.current) {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reducedMotion || phase === "ready") return;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 480);
      const eased = 1 - Math.pow(1 - t, 2);
      setLoadPct(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setPhase("ready"), 80);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, phase]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || phase !== "ready") return;
    const el = cardWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (tiltRef.current.dragging) {
      const dx = e.clientX - tiltRef.current.sx;
      const dy = e.clientY - tiltRef.current.sy;
      setTiltStyle({
        rx: Math.max(-18, Math.min(18, -dy * 0.14)),
        ry: Math.max(-28, Math.min(28, tiltRef.current.baseRy + dx * 0.18)),
        gx: nx * 100,
        gy: ny * 100,
      });
    } else if (e.pointerType === "mouse") {
      setTiltStyle({
        rx: (0.5 - ny) * 14,
        ry: (nx - 0.5) * 16,
        gx: nx * 100,
        gy: ny * 100,
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "ready") return;
    tiltRef.current.dragging = true;
    setIsDragging(true);
    tiltRef.current.sx = e.clientX;
    tiltRef.current.sy = e.clientY;
    tiltRef.current.baseRy = tiltStyle.ry;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltRef.current.dragging) return;
    const moved = Math.hypot(
      e.clientX - tiltRef.current.sx,
      e.clientY - tiltRef.current.sy,
    );
    tiltRef.current.dragging = false;
    setIsDragging(false);
    if (moved < 8) {
      setFlipped((prev) => !prev);
    }
  };

  const handlePointerLeave = () => {
    tiltRef.current.dragging = false;
    setIsDragging(false);
    setTiltStyle({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const { abilityCard } = PORTFOLIO_PROFILE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${PORTFOLIO_PROFILE.name} Ability Card`}
      onClick={requestClose}
      className={`fixed inset-0 z-[112] flex select-none items-center justify-center overflow-hidden bg-[#0b0909]/88 px-4 backdrop-blur-md transition-opacity duration-200 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          requestClose();
        }}
        aria-label="Close ability card"
        className="focus-ring absolute right-4 top-4 z-[4] inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-[#141212]/80 px-4 text-[0.8125rem] font-semibold text-[#F3EEEC] backdrop-blur-md transition-colors hover:bg-[#282424] sm:right-6 sm:top-6"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
        <span>Close</span>
      </button>

      <div
        className="relative z-[2] grid place-items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative w-[min(86vw,calc(78svh*0.716),29rem)]"
          style={{ aspectRatio: "0.716 / 1", perspective: "1300px" }}
        >
          {/* Loading Foil Reveal */}
          {phase !== "ready" && (
            <div className="pointer-events-none absolute inset-0 z-10 grid place-content-center justify-items-center gap-4 rounded-[4.2%/3%] border border-white/10 bg-[#0B0E14] text-[#F1F5F9] shadow-2xl">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.32em]">
                {PORTFOLIO_PROFILE.name}
              </p>
              <div className="relative h-[2px] w-[clamp(180px,42vw,240px)] overflow-hidden rounded bg-white/15">
                <div
                  className="h-full origin-left"
                  style={{
                    transform: `scaleX(${loadPct / 100})`,
                    background:
                      "linear-gradient(90deg, #1D4ED8, #38BDF8 60%, #34D399)",
                  }}
                />
              </div>
              <p className="flex w-[clamp(180px,42vw,240px)] justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#94A3B8]">
                <span>Loading pass</span>
                <b className="font-semibold text-[#38BDF8]">{loadPct}%</b>
              </p>
            </div>
          )}

          {/* 3D Flippable Metallic Card */}
          <div
            ref={cardWrapRef}
            tabIndex={0}
            role="button"
            aria-label="Flip ability card"
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            className="focus-ring relative h-full w-full cursor-pointer select-none touch-none rounded-[4.2%/3%]"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tiltStyle.rx}deg) rotateY(${
                tiltStyle.ry + (flipped ? 180 : 0)
              }deg)`,
              transition: isDragging
                ? "none"
                : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Front Face (Brushed Obsidian & Cobalt/Emerald Developer Pass) */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[4.2%/3%] p-[5.2%] text-[#F1F5F9] shadow-[0_34px_70px_-26px_rgba(0,0,0,0.9),0_4px_14px_-6px_rgba(0,0,0,0.55)]"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(145deg, #0F172A 0%, #1E293B 42%, #0F172A 72%, #132A2E 100%)",
              }}
            >
              {/* Specular Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  background: `radial-gradient(circle 220px at ${tiltStyle.gx}% ${tiltStyle.gy}%, rgba(56,189,248,0.35), transparent 70%)`,
                }}
              />

              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2.4%] border-[2px] border-[#38BDF8]/40 p-[5%]">
                {/* Header Plate */}
                <div className="relative mx-auto w-[88%] rounded-full border border-[#38BDF8]/40 bg-[#0B0E14]/80 px-4 py-[2.4%] text-center shadow-inner">
                  <div className="text-[clamp(1.05rem,2.4vw,1.5rem)] font-bold tracking-[-0.02em] text-white">
                    {PORTFOLIO_PROFILE.name}
                  </div>
                </div>

                {/* Architectural Emblem Stage */}
                <div className="relative mx-auto mt-[3%] flex w-[94%] flex-col justify-between overflow-hidden rounded-[3%] border border-[#34D399]/35 bg-[#070A10] p-4 text-[#F1F5F9] shadow-[inset_0_0_24px_rgba(0,0,0,0.65)] sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#38BDF8]">
                      ENGINEERING PASS
                    </span>
                    <span className="rounded-full border border-[#34D399]/40 bg-[#34D399]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#34D399]">
                      4.5+ YRS
                    </span>
                  </div>

                  <div className="my-3 flex items-baseline justify-between gap-2 border-y border-white/10 py-3">
                    <div>
                      <div className="text-lg font-bold tracking-tight text-white sm:text-xl">
                        {PORTFOLIO_PROFILE.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[10.5px] text-[#94A3B8]">
                        {PORTFOLIO_PROFILE.stackHeadline}
                      </div>
                    </div>
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#38BDF8]/45 bg-[#0F172A] font-mono text-sm font-bold text-[#34D399]">
                      AE
                    </div>
                  </div>

                  {/* Skill Dot Meters */}
                  <div className="space-y-2">
                    {abilityCard.stats.map((st) => (
                      <div
                        key={st.label}
                        className="flex items-center justify-between gap-2 text-[11px]"
                      >
                        <span className="truncate font-medium text-[#E2E8F0]">
                          {st.label}
                        </span>
                        <div className="flex items-center gap-1" aria-label={`${st.score}%`}>
                          {Array.from({ length: 10 }).map((_, dIdx) => (
                            <span
                              key={dIdx}
                              className={`h-1.5 w-1.5 rounded-full ${
                                dIdx < st.dots
                                  ? "bg-[#38BDF8]"
                                  : "bg-white/15"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Meta */}
                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#0B0E14]/75 px-3 py-2 text-center text-[#F1F5F9]">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-[#94A3B8]">
                      Based
                    </div>
                    <div className="text-[11px] font-bold">{abilityCard.based}</div>
                  </div>
                  <div className="border-x border-white/10">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-[#94A3B8]">
                      Track
                    </div>
                    <div className="text-[11px] font-bold">{abilityCard.works}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-[#94A3B8]">
                      Replies
                    </div>
                    <div className="text-[11px] font-bold">{abilityCard.replies}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[4.2%/3%] border border-[#38BDF8]/40 bg-[#0B0E14] p-[6.5%] text-[#F1F5F9] shadow-[0_34px_70px_-26px_rgba(0,0,0,0.9)]"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  VERIFIED DOSSIER · BACK
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {PORTFOLIO_PROFILE.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#34D399]">
                  {abilityCard.backHeadline}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#CBD5E1] sm:text-[13px]">
                  {abilityCard.backSummary}
                </p>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Core Arsenal
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {abilityCard.backTools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#BAE6FD]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-1 border-t border-white/10 pt-3 font-mono text-[10.5px] text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between">
                <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                <span className="shrink-0 text-[#34D399]">Tap to flip back</span>
              </div>
            </div>
          </div>
        </div>

        <p
          className={`font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.14em] text-[#E8E4E0]/65 transition-opacity duration-500 ${
            phase === "ready" ? "opacity-100" : "opacity-0"
          }`}
        >
          Move to tilt · Drag to rotate · Tap to flip
        </p>
      </div>
    </div>
  );
}
