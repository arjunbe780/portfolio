"use client";

import { useEffect, useRef, useState } from "react";
import { EDUCATION_DATA, STORY_CHAPTERS } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const RING_COUNT = 16;
const RING_SPACING = 340;
const FOCAL = 520;
const BASE_R = 620;
const TICKS = 60;

const STARS = Array.from({ length: 70 }, (_, i) => ({
  a: ((i * 137.5) % 360) * (Math.PI / 180),
  r: 120 + ((i * 97) % 760),
  z: (i * 211) % (RING_COUNT * RING_SPACING),
  s: 0.6 + (i % 7) * 0.2,
}));

export function StorySection() {
  const { isDark, reducedMotion } = usePortfolio();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [railBox, setRailBox] = useState({ top: 0, height: 400 });

  useEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    const list = listRef.current;
    const canvas = canvasRef.current;
    if (!sec || !stage || !list) return;

    let startOffset = 0;
    let endOffset = 0;
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let rafId = 0;

    const measure = () => {
      const items = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
      if (!items.length) return;
      const firstChild = items[0].firstElementChild as HTMLElement | null;
      const lastChild = items[items.length - 1].firstElementChild as HTMLElement | null;
      startOffset = list.offsetTop + items[0].offsetTop + (firstChild?.offsetTop ?? 0) + 8;
      endOffset =
        list.offsetTop +
        items[items.length - 1].offsetTop +
        (lastChild?.offsetTop ?? 0) +
        8;

      const lastItem = items[items.length - 1];
      const listBottom =
        list.offsetTop +
        lastItem.offsetTop +
        lastItem.offsetHeight -
        parseFloat(getComputedStyle(lastItem).paddingBottom);
      setRailBox({ top: startOffset, height: Math.max(200, listBottom - startOffset) });

      if (canvas) {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = canvas.clientWidth;
        ch = canvas.clientHeight;
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
      }
    };

    const drawDial = (p: number) => {
      if (!canvas || !cw || !ch) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const rgb = isDark ? "232,228,224" : "26,24,24";
      const cx = cw * 0.5;
      const cy = ch * 0.52;
      const scale = Math.min(cw, ch) / 960;
      const maxZ = RING_COUNT * RING_SPACING;
      const zTravel = reducedMotion ? 0 : p * maxZ * 1.4;
      const rot = reducedMotion ? 0 : p * Math.PI * 1.5;

      for (let i = 0; i < RING_COUNT; i++) {
        const z = (((i * RING_SPACING - zTravel) % maxZ) + maxZ) % maxZ + 60;
        const proj = (FOCAL / z) * scale;
        const alpha =
          Math.min(1, Math.max(0, (z - 260) / 1100)) * Math.max(0, 1 - z / maxZ);
        if (alpha <= 0.01) continue;

        const rad = BASE_R * proj;
        const angleBase = rot + i * 0.21;

        ctx.strokeStyle = `rgba(${rgb},${(alpha * 0.12).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 1.2 * proj);
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        const majorStep = TICKS / 12;
        for (const isMajor of [false, true]) {
          const tickLen = (isMajor ? 46 : 18) * proj;
          ctx.beginPath();
          for (let t = 0; t < TICKS; t++) {
            if ((t % majorStep === 0) !== isMajor) continue;
            const ang = angleBase + (t / TICKS) * Math.PI * 2;
            const cos = Math.cos(ang);
            const sin = Math.sin(ang);
            ctx.moveTo(cx + cos * (rad - tickLen), cy + sin * (rad - tickLen));
            ctx.lineTo(cx + cos * rad, cy + sin * rad);
          }
          ctx.strokeStyle = `rgba(${rgb},${(alpha * (isMajor ? 0.3 : 0.14)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (isMajor ? 3 : 1.4) * proj);
          ctx.stroke();
        }

        const handAng = angleBase * 3 + i;
        if (rad < Math.min(cw, ch) * 0.45) {
          ctx.strokeStyle = `rgba(${rgb},${(alpha * 0.16).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, 2 * proj);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(handAng) * rad * 0.55, cy + Math.sin(handAng) * rad * 0.55);
          ctx.stroke();
        }
      }

      for (const st of STARS) {
        const z = (((st.z - zTravel * 1.1) % maxZ) + maxZ) % maxZ + 40;
        const proj = (FOCAL / z) * scale;
        const alpha =
          Math.min(1, Math.max(0, (z - 300) / 900)) * Math.max(0, 1 - z / maxZ);
        const ang = st.a + rot * 0.3;
        ctx.fillStyle = `rgba(${rgb},${(alpha * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(
          cx + Math.cos(ang) * st.r * proj,
          cy + Math.sin(ang) * st.r * proj,
          Math.max(0.4, st.s * proj * 2.2),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    };

    const update = () => {
      rafId = 0;
      const rect = stage.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;
      const p = Math.min(
        1,
        Math.max(0, (Math.min(endOffset, Math.max(startOffset, mid - rect.top)) - startOffset) / Math.max(1, endOffset - startOffset)),
      );
      setProgress(p);

      let active = 0;
      for (let i = 0; i < STORY_CHAPTERS.length; i++) {
        const el = itemRefs.current[i];
        if (el && rect.top + list.offsetTop + el.offsetTop < mid + 40) {
          active = i;
        }
      }
      setActiveIdx(active);
      drawDial(p);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    document.fonts?.ready.then(() => {
      measure();
      onScroll();
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [isDark, reducedMotion]);

  const currentChapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];
  const yearDigits = currentChapter.year.split("");

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="storyTitle"
      data-ch={activeIdx}
      className={`story relative z-[1] overflow-clip border-b border-t border-[var(--line)] ${
        activeIdx === 0 ? "is-now" : ""
      }`}
      style={{
        backgroundColor: isDark ? "#0E131B" : "#EEF1EC",
        backgroundImage: isDark
          ? "radial-gradient(rgba(148,163,184,0.08) 1px, transparent 1.4px)"
          : "repeating-linear-gradient(42deg, rgba(15,20,25,0.022) 0 1px, transparent 1px 12px), linear-gradient(176deg, #F8FAFC 0%, #F4F5F2 54%, #EAEFEB 100%)",
        backgroundSize: isDark ? "1.6rem 1.6rem" : undefined,
      }}
    >
      {/* Ambient Shifting Color Glows */}
      <div
        aria-hidden="true"
        className="story__amb pointer-events-none sticky top-0 z-0 -mb-[100svh] block h-[100svh] overflow-hidden"
      >
        {STORY_CHAPTERS.map((ch, idx) => {
          const [c1, c2] = isDark ? ch.accentColorsDark : ch.accentColorsLight;
          const mult = isDark ? 1.1 : 2.3;
          return (
            <i
              key={ch.id}
              className={`absolute -inset-[8%] transition-opacity duration-[1200ms] ${
                activeIdx === idx ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: isDark
                  ? `radial-gradient(46% 54% at 24% 44%, rgba(${c1}, ${0.34 * mult}), transparent 74%), radial-gradient(42% 48% at 80% 74%, rgba(${c2}, ${0.26 * mult}), transparent 74%)`
                  : `radial-gradient(46% 54% at 0% 14%, rgba(${c1}, ${0.34 * mult}), transparent 74%), radial-gradient(42% 48% at 100% 86%, rgba(${c2}, ${0.26 * mult}), transparent 74%)`,
              }}
            />
          );
        })}
        {!isDark && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(54% 66% at 50% 50%, rgba(252,250,248,0.9) 0%, rgba(252,250,248,0.66) 46%, transparent 80%)",
            }}
          />
        )}
      </div>

      {/* Main Split Stage */}
      <div className="story__pin shell relative py-0 pb-10 md:pb-16 md:pt-28">
        <div
          ref={stageRef}
          className="story__stage relative z-[1] grid w-full grid-cols-1 items-start gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14"
        >
          {/* Sticky Left Clock & Rolling Odometer Year */}
          <div className="story__clock sticky top-0 z-[3] -mx-5 flex flex-col items-start justify-start border-b border-[var(--line)] bg-[#EEF1EC] px-5 pb-[0.9rem] pt-[calc(4.4rem+1rem)] shadow-[0_10px_16px_-12px_rgba(15,20,25,0.2)] md:mx-0 md:-mt-28 md:h-[100svh] md:justify-center md:border-b-0 md:bg-transparent md:px-0 md:pb-0 md:pt-12 md:shadow-none [html[data-mode='dark']_&]:max-md:bg-[#0E131B]">
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="story__bg pointer-events-none -left-[40%] -right-[40%] top-0 -z-[1] hidden h-full w-[180%] md:absolute md:block"
              style={{
                WebkitMask: "radial-gradient(closest-side, #000 55%, transparent)",
                mask: "radial-gradient(closest-side, #000 55%, transparent)",
              }}
            />

            <p className="eyebrow hidden items-center gap-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--dinfo-accent)] md:inline-flex">
              <span className="h-[0.4rem] w-[0.4rem] rounded-full bg-[var(--dinfo-accent)]" />
              <span>Career Progression</span>
            </p>

            <h2
              id="storyTitle"
              className="story__h mt-0 text-[1.6rem] font-bold leading-[0.98] tracking-[-0.035em] md:mt-[0.6rem] md:text-[2.4rem] lg:text-[3.4rem]"
            >
              Engineering Timeline.
            </h2>

            {/* Rolling Odometer Year */}
            <div
              aria-label={currentChapter.year}
              className="story__yr tnum -ml-[0.04em] mt-[0.35rem] flex text-[clamp(3.4rem,17vw,4.5rem)] font-bold leading-none tracking-[-0.06em] text-[var(--foreground)] md:mt-6 md:text-[clamp(5.2rem,10.5vw,9.5rem)]"
            >
              {yearDigits.map((ch, idx) => {
                const digitIdx = DIGITS.indexOf(ch);
                return (
                  <span
                    key={idx}
                    className="relative inline-block h-[1em] w-[0.62em] overflow-hidden"
                  >
                    <span
                      className="flex flex-col transition-transform duration-700"
                      style={{
                        transform: `translateY(-${digitIdx * 10}%)`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      {DIGITS.map((d) => (
                        <span
                          key={d}
                          className="flex h-[1em] items-center justify-start leading-none"
                        >
                          {d}
                        </span>
                      ))}
                    </span>
                  </span>
                );
              })}
            </div>

            <p className="mt-2 hidden max-w-[34ch] text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.68)] md:block">
              {currentChapter.when} · {currentChapter.organization}
            </p>

            {/* Quick-Jump Year Pills */}
            <div className="mt-4 hidden flex-wrap gap-1.5 md:flex">
              {STORY_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() =>
                    itemRefs.current[idx]?.scrollIntoView({
                      behavior: reducedMotion ? "auto" : "smooth",
                      block: "center",
                    })
                  }
                  className={`focus-ring rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    idx === activeIdx
                      ? "border-[var(--foreground)] bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                      : "border-[var(--line)] bg-[var(--panel)]/80 text-[rgba(var(--fg-rgb),0.68)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {ch.year}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Progress Rail + Chapters */}
          <div className="story__rail relative pb-6 pt-4 md:py-[18vh]">
            {/* Vertical Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[0.55rem] w-[1.1rem]"
              style={{ top: `${railBox.top}px`, height: `${railBox.height}px` }}
            >
              <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[rgba(var(--fg-rgb),0.14)]" />
              <span
                className="absolute left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-[var(--foreground)] transition-[height] duration-150"
                style={{ height: `${Math.round(progress * 100)}%` }}
              />
              <span
                className={`story__dot sticky top-[calc(50svh-0.55rem)] z-[2] mx-auto block h-[1.1rem] w-[1.1rem] rounded-full transition-colors duration-300 ${
                  activeIdx === 0
                    ? "bg-[#7FB069] shadow-[0_0_0_0.45rem_rgba(127,176,105,0.18)]"
                    : "bg-[var(--foreground)] shadow-[0_0_0_0.4rem_rgba(var(--fg-rgb),0.08)]"
                }`}
              />
            </div>

            <ol
              ref={listRef}
              className="story__list relative m-0 list-none pl-[2.1rem] md:pl-[2.75rem]"
            >
              {STORY_CHAPTERS.map((ch, idx) => (
                <li
                  key={ch.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`ch relative py-7 transition-opacity duration-500 md:py-12 ${
                    idx === activeIdx ? "on opacity-100" : "opacity-[0.52]"
                  }`}
                >
                  <div className="mb-[0.7rem] font-mono text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[rgba(var(--fg-rgb),0.72)]">
                    {ch.when}
                  </div>
                  <h3 className="mb-[0.35rem] text-[1.45rem] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[1.9rem] xl:text-[2.15rem]">
                    {ch.title}
                  </h3>
                  <div className="mb-4 text-[0.9375rem] font-medium text-[rgba(var(--fg-rgb),0.76)] md:text-[1.0625rem]">
                    {ch.organization}
                  </div>
                  <ul className="flex max-w-[48ch] flex-col gap-[0.55rem]">
                    {ch.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-[1.1rem] text-[0.9375rem] leading-[1.55] text-[rgba(var(--fg-rgb),0.84)] md:text-[1rem]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.72em] h-[1.5px] w-[0.45rem] bg-[rgba(var(--fg-rgb),0.45)]"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            {/* Compact Education & Languages Card */}
            <div className="mt-4 pl-[2.1rem] md:pl-[2.75rem]">
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)]/85 p-5 sm:p-6">
                <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--dinfo-accent)]">
                  Education &amp; Languages
                </p>
                <h3 className="mt-2 text-base font-semibold text-[var(--foreground)]">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="mt-0.5 text-sm text-[rgba(var(--fg-rgb),0.72)]">
                  {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EDUCATION_DATA.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface)]/65 px-3 py-1 text-xs font-medium text-[rgba(var(--fg-rgb),0.85)]"
                    >
                      {lang.name} · {lang.level}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
