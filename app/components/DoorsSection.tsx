"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { DOOR_CATEGORIES, DoorCategory } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

const WALL_NOISE_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.45 0 0 0 0 0.42 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

interface DoorLeafProps {
  door: DoorCategory;
  isDark: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  isOpen: boolean;
  reducedMotion: boolean;
  onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseMove: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
  onClick: () => void;
}

function DoorUnit({
  door,
  isDark,
  isHovered,
  isDimmed,
  isOpen,
  reducedMotion,
  onMouseEnter,
  onMouseMove,
  onMouseLeave,
  onFocus,
  onBlur,
  onClick,
}: DoorLeafProps) {
  const angle = isOpen ? 80 : isHovered ? 18 : 0;
  const leafBg = isDark ? door.doorColorDark : door.doorColorLight;

  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onClick={onClick}
      aria-label={`Enter ${door.title}`}
      className={`doorway focus-ring relative block w-full transition-all duration-300 ${
        isHovered ? "cursor-pointer sm:cursor-none" : "cursor-pointer"
      } ${isDimmed ? "opacity-[0.08] saturate-[0.25]" : ""}`}
      style={{
        aspectRatio: "1 / 2.25",
        borderRadius: "50cqi 50cqi 0 0",
      }}
    >
      {/* Architectural Arch Casing */}
      <span
        aria-hidden="true"
        className="casing absolute inset-0 transition-shadow duration-500"
        style={{
          borderRadius: "50cqi 50cqi 0 0",
          background: isDark
            ? "linear-gradient(90deg, rgba(0,0,0,0.25), rgba(255,255,255,0.04) 3cqi, transparent 6cqi, transparent calc(100% - 6cqi), rgba(0,0,0,0.3)), linear-gradient(180deg, rgba(255,255,255,0.05), transparent 30%), var(--casing)"
            : "linear-gradient(90deg, rgba(0,0,0,0.07), rgba(255,255,255,0.18) 3cqi, transparent 6cqi, transparent calc(100% - 6cqi), rgba(0,0,0,0.05) calc(100% - 3cqi), rgba(0,0,0,0.12)), linear-gradient(180deg, rgba(255,255,255,0.35), transparent 30%), var(--casing)",
          boxShadow: isHovered
            ? "0 0 0 1px rgba(0,0,0,0.06), 2cqi 5cqi 9cqi var(--lift), -1cqi 2cqi 5cqi rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.55)"
            : isDark
              ? "inset 0 0 0 1.1cqi rgba(255,255,255,0.05), inset 0 0 0 1.5cqi rgba(0,0,0,0.25), inset 0 0 0 3.6cqi rgba(255,255,255,0.03), inset 0 0 0 4.1cqi rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.4), 1.5cqi 2.5cqi 5cqi rgba(0,0,0,0.6)"
              : "inset 0 0 0 1.1cqi rgba(255,255,255,0.28), inset 0 0 0 1.5cqi rgba(0,0,0,0.07), inset 0 0 0 3.6cqi rgba(255,255,255,0.12), inset 0 0 0 4.1cqi rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.06), 1.5cqi 2.5cqi 4.5cqi rgba(26,24,24,0.2), -0.5cqi 1cqi 3cqi rgba(26,24,24,0.08)",
        }}
      >
        <span
          className="absolute bottom-0 left-[4.6cqi] right-[4.6cqi] top-[4.6cqi]"
          style={{
            borderRadius: "45.4cqi 45.4cqi 0 0",
            borderTopWidth: "0.45cqi",
            borderLeftWidth: "0.45cqi",
            borderRightWidth: "0.45cqi",
            borderBottomWidth: 0,
            borderStyle: "solid",
            borderColor: isDark
              ? "rgba(255,255,255,0.05)"
              : "rgba(0,0,0,0.07)",
          }}
        />
      </span>

      {/* Doorway Opening & Rotating Leaf */}
      <span
        className="opening absolute bottom-0 left-[7.5cqi] right-[7.5cqi] top-[7.5cqi] overflow-hidden"
        style={{
          borderRadius: "42.5cqi 42.5cqi 0 0",
          perspective: "160cqi",
          perspectiveOrigin: "50% 42%",
        }}
      >
        {/* Dark Interior */}
        <span
          className="room absolute inset-0 overflow-hidden"
          style={{
            borderRadius: "42.5cqi 42.5cqi 0 0",
            background: "var(--room)",
            boxShadow:
              "inset 2cqi 0 4cqi var(--room-sh), inset 0 2cqi 4cqi var(--room-sh)",
          }}
        />

        {/* Door Leaf */}
        <span
          className="door absolute inset-0"
          style={{
            transformOrigin: "0 50%",
            transformStyle: "preserve-3d",
            transform: `rotateY(${angle}deg)`,
            transition: reducedMotion
              ? "none"
              : "transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s var(--e-soft)",
            borderRadius: "42.5cqi 42.5cqi 0 0",
            background: `linear-gradient(100deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 30%, rgba(0,0,0,0.18) 100%), ${leafBg}`,
            boxShadow:
              isHovered || isOpen
                ? "inset 0 0 0 0.35cqi rgba(0,0,0,0.2), inset -2.5cqi 0 3cqi rgba(0,0,0,0.18), 4cqi 0 7cqi rgba(0,0,0,0.45)"
                : "inset 0 0 0 0.3cqi rgba(0,0,0,0.28), inset 0.6cqi 0 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Fluted Inset Panel */}
          <span
            className="door__flute absolute bottom-[9cqi] left-[8cqi] right-[8cqi] top-[8cqi]"
            style={{
              borderRadius: "34.5cqi 34.5cqi 1.2cqi 1.2cqi",
              background:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.075) 0, rgba(255,255,255,0.02) 1cqi, rgba(0,0,0,0.13) 2.1cqi, rgba(255,255,255,0.075) 2.8cqi)",
              boxShadow:
                "inset 0 0 0 0.3cqi rgba(0,0,0,0.16), inset 1cqi 1.2cqi 2cqi rgba(0,0,0,0.28), inset -0.6cqi -0.6cqi 1cqi rgba(255,255,255,0.07)",
            }}
          />

          {/* Brushed Titanium Nameplate */}
          <span
            className="plate absolute left-1/2 top-[31%] z-[1] w-[60cqi] -translate-x-1/2 -translate-y-1/2 rounded-[0.9cqi] px-[4cqi] py-[2.6cqi] text-center text-[5.2cqi] font-semibold uppercase leading-[1.15] tracking-[0.09em] text-[#0f172a]"
            style={{
              textShadow:
                "0 0.28cqi 0 rgba(255,255,255,0.65), 0 -0.15cqi 0 rgba(0,0,0,0.2)",
              background:
                "linear-gradient(160deg, #f1f5f9 0%, #cbd5e1 28%, #e2e8f0 48%, #94a3b8 72%, #cbd5e1 100%)",
              boxShadow:
                "0 0.5cqi 1cqi rgba(0,0,0,0.4), inset 0 0.3cqi 0 rgba(255,255,255,0.8), inset 0 -0.3cqi 0 rgba(15,23,42,0.35)",
            }}
          >
            <span className="block">{door.plateLines[0]}</span>
            <span className="block">{door.plateLines[1]}</span>
          </span>

          {/* Brushed Steel Lever Handle & Keyhole */}
          <span
            className="handle absolute right-[7cqi] top-[59%] z-[1] h-[9.4cqi] w-[9.4cqi] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 36% 30%, #f8fafc 0, #cbd5e1 18%, #64748b 52%, #334155 80%, #0f172a 100%)",
              boxShadow:
                "0 0.8cqi 1.4cqi rgba(0,0,0,0.42), inset 0 0.2cqi 0.3cqi rgba(255,255,255,0.7)",
            }}
          >
            <span
              className="handle__lever absolute right-[3.6cqi] top-[2.75cqi] h-[3.9cqi] w-[23cqi] rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, #f1f5f9 0%, #94a3b8 52%, #475569 100%)",
                boxShadow: "0 0.5cqi 0.9cqi rgba(0,0,0,0.38)",
              }}
            />
            <span
              className="handle__lock absolute left-1/2 top-[calc(100%+6.5cqi)] -ml-[2.7cqi] h-[10.5cqi] w-[5.4cqi] rounded-[2.7cqi]"
              style={{
                background:
                  "linear-gradient(180deg, #e2e8f0 0%, #64748b 65%, #334155 100%)",
                boxShadow:
                  "inset 0 0.2cqi 0.4cqi rgba(255,255,255,0.55), 0 0.4cqi 0.8cqi rgba(0,0,0,0.4)",
              }}
            />
          </span>
        </span>
      </span>
    </button>
  );
}

export function DoorsSection() {
  const router = useRouter();
  const {
    isDark,
    reducedMotion,
    setPortalCurtainOpacity,
    setPortalChromeHidden,
    returningDoorIndex,
    setReturningDoorIndex,
    requestedEnterDoorIndex,
    clearRequestedEnterDoor,
    scheduleCurtainClear,
  } = usePortfolio();

  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const unitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timersRef = useRef<number[]>([]);
  const touchStartRef = useRef<{ x: number; y: number; idx: number } | null>(null);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pressedIdx, setPressedIdx] = useState<number | null>(null);
  const [enteringIdx, setEnteringIdx] = useState<number | null>(null);
  const [returningOpenIdx, setReturningOpenIdx] = useState<number | null>(null);
  const [mobileFocusIdx, setMobileFocusIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const [infoRect, setInfoRect] = useState({ left: 0, top: 0, width: 352 });
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, []);

  // Return zoom animation when coming back from a door page
  useLayoutEffect(() => {
    if (returningDoorIndex === null) return;
    const wall = wallRef.current;
    const unit = unitRefs.current[returningDoorIndex];
    const sec = sectionRef.current;
    if (!wall || !unit || !sec || reducedMotion) {
      setZoomScale(1);
      setPortalCurtainOpacity(0);
      setPortalChromeHidden(false);
      setReturningDoorIndex(null);
      return;
    }

    sec.scrollIntoView({ behavior: "auto", block: "start" });
    setReturningOpenIdx(returningDoorIndex);
    setPortalChromeHidden(true);

    const wRect = wall.getBoundingClientRect();
    const uRect = unit.getBoundingClientRect();
    const ox = uRect.left - wRect.left + uRect.width * 0.64;
    const oy = uRect.top - wRect.top + uRect.height * 0.52;
    setZoomOrigin(`${ox}px ${oy}px`);
    setZoomScale(7.2);

    const t1 = window.setTimeout(() => {
      setPortalCurtainOpacity(0);
      setZoomScale(1);
    }, 60);
    const t2 = window.setTimeout(() => {
      setPortalChromeHidden(false);
      setReturningOpenIdx(null);
      setReturningDoorIndex(null);
    }, 820);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [
    returningDoorIndex,
    reducedMotion,
    setPortalCurtainOpacity,
    setPortalChromeHidden,
    setReturningDoorIndex,
  ]);

  // Measure floating dinfo spec panel next to hovered door
  useEffect(() => {
    if (hoveredIdx === null || window.innerWidth < 640) return;
    const wall = wallRef.current;
    const unit = unitRefs.current[hoveredIdx];
    if (!wall || !unit) return;
    const visibleUnits = unitRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    const pos = visibleUnits.indexOf(unit);
    if (pos < 0) return;

    const wRect = wall.getBoundingClientRect();
    const uRect = unit.getBoundingClientRect();
    const onLeft = pos < 2 && Boolean(visibleUnits[pos + 2]);
    const refA = onLeft
      ? visibleUnits[pos + 1]
      : visibleUnits[pos - 2] || visibleUnits[pos - 1];
    const refB = onLeft ? visibleUnits[pos + 2] : visibleUnits[pos - 1];
    if (!refA || !refB) return;

    const rA = refA.getBoundingClientRect();
    const rB = refB.getBoundingClientRect();
    const minL = Math.min(rA.left, rB.left);
    const maxR = Math.max(rA.right, rB.right);
    const w = Math.min(maxR - minL, 352);

    setInfoRect({
      width: w,
      left: minL - wRect.left + (maxR - minL - w) / 2,
      top: uRect.top - wRect.top + uRect.height * 0.5 - 125,
    });
  }, [hoveredIdx]);

  // Mobile responsive state & scroll-scrubbed horizontal door focus
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    const onScroll = () => {
      if (window.innerWidth >= 640 || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const span = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / span));
      setMobileFocusIdx(Math.min(3, Math.round(p * 3)));
    };
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const enterDoor = (door: DoorCategory) => {
    if (enteringIdx !== null || returningDoorIndex !== null) return;
    setPressedIdx(door.index);
    setHoveredIdx(null);
    setCursor((prev) => ({ ...prev, visible: false }));

    if (reducedMotion) {
      router.push(door.route);
      return;
    }

    const wall = wallRef.current;
    const unit = unitRefs.current[door.index];

    const tStart = window.setTimeout(() => {
      setPressedIdx(null);
      setEnteringIdx(door.index);

      const tZoom = window.setTimeout(() => {
        setPortalChromeHidden(true);
        if (wall && unit) {
          const wRect = wall.getBoundingClientRect();
          const uRect = unit.getBoundingClientRect();
          const ox = uRect.left - wRect.left + uRect.width * 0.64;
          const oy = uRect.top - wRect.top + uRect.height * 0.52;
          setZoomOrigin(`${ox}px ${oy}px`);
          setZoomScale(7.2);
        }
      }, 420);

      const tFade = window.setTimeout(() => setPortalCurtainOpacity(1), 860);
      const tRoute = window.setTimeout(() => {
        scheduleCurtainClear(140);
        router.push(door.route);
        setZoomScale(1);
        setEnteringIdx(null);
        setPortalChromeHidden(false);
      }, 1180);

      timersRef.current.push(tZoom, tFade, tRoute);
    }, 140);

    timersRef.current.push(tStart);
  };

  // Support navbar clicking a door while on home page
  const enterDoorRef = useRef(enterDoor);
  useEffect(() => {
    enterDoorRef.current = enterDoor;
  });

  useEffect(() => {
    if (requestedEnterDoorIndex === null) return;
    const door = DOOR_CATEGORIES[requestedEnterDoorIndex];
    const sec = sectionRef.current;
    if (!door || !sec) {
      clearRequestedEnterDoor();
      return;
    }
    if (reducedMotion) {
      clearRequestedEnterDoor();
      enterDoorRef.current(door);
      return;
    }
    const mobile = window.innerWidth < 640;
    const span = Math.max(1, sec.offsetHeight - window.innerHeight);
    const secTop = window.scrollY + sec.getBoundingClientRect().top;
    const targetY = mobile ? secTop + (door.index / 3) * span : secTop;
    const dist = Math.abs(window.scrollY - targetY);
    if (dist > 20) window.scrollTo({ top: targetY, behavior: "smooth" });

    const t = window.setTimeout(
      () => {
        if (mobile) setMobileFocusIdx(door.index);
        clearRequestedEnterDoor();
        enterDoorRef.current(door);
      },
      dist > 20 ? 480 : 60,
    );

    return () => window.clearTimeout(t);
  }, [requestedEnterDoorIndex, reducedMotion, clearRequestedEnterDoor]);

  const portalActive = enteringIdx !== null || returningDoorIndex !== null;
  const activeDoor: DoorCategory | null = portalActive
    ? null
    : isMobile
      ? DOOR_CATEGORIES[mobileFocusIdx]
      : hoveredIdx !== null
        ? DOOR_CATEGORIES[hoveredIdx]
        : null;

  return (
    <section
      ref={sectionRef}
      id="works"
      aria-labelledby="doorsTitle"
      className={`doors relative -mt-8 overflow-hidden pt-[calc(2rem+5.25rem)] max-sm:h-[calc(100svh+3*55svh)] max-sm:overflow-clip max-sm:pt-0 ${
        portalActive ? "z-[40]" : "z-[1]"
      }`}
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, transparent 22%, transparent 78%, rgba(0,0,0,0.07) 100%), linear-gradient(180deg, var(--wall-hi) 0%, var(--wall) 55%)",
      }}
      onTouchStart={(e) => {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          idx: mobileFocusIdx,
        };
      }}
      onTouchEnd={(e) => {
        if (window.innerWidth >= 640 || !touchStartRef.current) return;
        const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
        const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
        if (Math.abs(dx) >= 40 && Math.abs(dx) >= Math.abs(dy) * 1.2) {
          setMobileFocusIdx(
            Math.min(3, Math.max(0, touchStartRef.current.idx + (dx < 0 ? 1 : -1))),
          );
        }
        touchStartRef.current = null;
      }}
    >
      {/* Subtle Wall Plaster Noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: WALL_NOISE_BG }}
      />

      <div className="doors__pin max-sm:sticky max-sm:top-0 max-sm:flex max-sm:h-[100svh] max-sm:flex-col max-sm:justify-start max-sm:overflow-clip max-sm:pt-[4.75rem]">
        <div
          ref={wallRef}
          className="doors__wall shell relative flex flex-col items-center gap-4 sm:gap-[3.6rem]"
          style={{
            transformOrigin: zoomOrigin,
            transform: `scale(${zoomScale})`,
            transition: reducedMotion
              ? "none"
              : "transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="max-sm:order-1 flex flex-col items-start sm:items-center text-left sm:text-center">
            <h2
              id="doorsTitle"
              className="paint relative z-[3] m-0 max-w-[14ch] py-[0.06em] text-[2.15rem] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--paint)] sm:max-w-none sm:text-[3.75rem] lg:text-[4.5rem]"
            >
              Four Engineering Pillars
            </h2>
            <p className="mt-2 max-w-[44ch] text-xs leading-relaxed text-[rgba(var(--fg-rgb),0.68)] sm:text-sm">
              Select a door to inspect that discipline&apos;s architecture, or continue scrolling to view every shipped build.
            </p>
          </div>

          {/* 4 Doors Row + Baseboard */}
          <div
            className="doors__row relative z-[2] grid w-full grid-cols-4 items-end gap-[1.5rem] transition-transform duration-500 max-sm:order-3 max-sm:flex max-sm:gap-8 max-sm:px-[calc(50%-26vw)] lg:gap-[3rem]"
            style={{
              transform: isMobile
                ? `translate3d(-${mobileFocusIdx * 58}vw, 0, 0)`
                : undefined,
            }}
          >
            {/* Molded Baseboard */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-[50vw] bottom-0 -z-[1] h-6"
              style={{
                background: isDark
                  ? "linear-gradient(180deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0.3) 2px, transparent 4px, transparent 7px, rgba(0,0,0,0.25) 8px, transparent 11px, rgba(0,0,0,0.3) 100%), var(--base)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.55) 0, rgba(255,255,255,0.55) 1px, rgba(0,0,0,0.06) 2px, transparent 4px, transparent 7px, rgba(0,0,0,0.05) 8px, rgba(255,255,255,0.25) 9px, transparent 11px, rgba(0,0,0,0.08) 100%), var(--base)",
                boxShadow: isDark
                  ? "0 -1px 0 rgba(0,0,0,0.4), 0 -0.5rem 0.9rem -0.45rem rgba(0,0,0,0.5)"
                  : "0 -1px 0 rgba(0,0,0,0.07), 0 -0.5rem 0.9rem -0.45rem rgba(0,0,0,0.16)",
              }}
            />

            {DOOR_CATEGORIES.map((door) => {
              const isDoorHovered = hoveredIdx === door.index && !portalActive;
              const isDimmed =
                hoveredIdx !== null && hoveredIdx !== door.index && !portalActive;
              const isOpen =
                enteringIdx === door.index || returningOpenIdx === door.index;

              return (
                <div
                  key={door.id}
                  ref={(el) => {
                    unitRefs.current[door.index] = el;
                  }}
                  className={`unit relative w-full justify-self-center transition-transform duration-200 max-sm:w-[52vw] max-sm:flex-none sm:max-w-[min(17.5rem,calc((100svh-19.5rem)/2.25))] ${
                    pressedIdx === door.index ? "scale-[0.985]" : ""
                  }`}
                  style={{ containerType: "inline-size" }}
                >
                  {/* Overhead Warm Lamp Glow Cone */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-x-[35%] -top-[18%] -z-[1] h-[62%] transition-opacity duration-500 max-sm:hidden ${
                      isDimmed ? "opacity-0" : "opacity-100"
                    }`}
                    style={{
                      background:
                        "radial-gradient(50% 50% at 50% 30%, var(--lamp), transparent 100%)",
                    }}
                  />

                  <DoorUnit
                    door={door}
                    isDark={isDark}
                    isHovered={isDoorHovered}
                    isDimmed={isDimmed}
                    isOpen={isOpen}
                    reducedMotion={reducedMotion}
                    onMouseEnter={(e) => {
                      if (window.innerWidth >= 640 && !portalActive) {
                        setHoveredIdx(door.index);
                        setCursor({ x: e.clientX, y: e.clientY, visible: true });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (window.innerWidth >= 640 && !portalActive) {
                        setCursor({ x: e.clientX, y: e.clientY, visible: true });
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.innerWidth >= 640) {
                        setHoveredIdx((prev) => (prev === door.index ? null : prev));
                        setCursor((prev) => ({ ...prev, visible: false }));
                      }
                    }}
                    onFocus={() => {
                      if (window.innerWidth >= 640 && !portalActive) {
                        setHoveredIdx(door.index);
                      }
                    }}
                    onBlur={() => {
                      if (window.innerWidth >= 640) {
                        setHoveredIdx(null);
                      }
                    }}
                    onClick={() => enterDoor(door)}
                  />
                </div>
              );
            })}
          </div>

          {/* Mobile Carousel Dots */}
          <div className="doors__dots mt-1 flex gap-1.5 max-sm:order-4 sm:hidden">
            {DOOR_CATEGORIES.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-label={`Focus door ${d.index + 1}: ${d.title}`}
                onClick={() => setMobileFocusIdx(d.index)}
                className={`h-[0.4rem] rounded-full transition-all duration-300 ${
                  mobileFocusIdx === d.index
                    ? "w-[1.3rem] bg-[var(--foreground)]"
                    : "w-[0.4rem] bg-[rgba(var(--fg-rgb),0.2)]"
                }`}
              />
            ))}
          </div>

          {/* Floating Door Spec Overlay (Desktop beside hovered door, Mobile above active door) */}
          <div
            className={`relative z-[3] w-full max-sm:order-2 max-sm:min-h-[4.5rem] max-sm:border-b max-sm:pb-3 sm:contents ${
              isMobile && !activeDoor
                ? "max-sm:border-transparent"
                : "max-sm:border-[rgba(var(--fg-rgb),0.1)]"
            }`}
          >
            {activeDoor && (
              <div
                key={activeDoor.id}
                className="dinfo pointer-events-none z-[3] w-full text-left transition-opacity duration-200 sm:absolute sm:w-auto"
                style={
                  isMobile
                    ? undefined
                    : {
                        left: `${infoRect.left}px`,
                        top: `${infoRect.top}px`,
                        width: `${infoRect.width}px`,
                      }
                }
              >
                <h3 className="m-0 mb-[0.35rem] text-[1.4rem] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--foreground)] sm:mb-[0.45rem] sm:text-[2rem] xl:text-[2.25rem]">
                  {activeDoor.title}
                </h3>
                <div className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-[var(--dinfo-accent)] sm:mb-[1.15rem] sm:text-[0.8125rem]">
                  {activeDoor.tagline}
                </div>
                <ul className="hidden flex-col gap-2 text-[0.875rem] leading-[1.35] text-[var(--foreground)] sm:flex sm:text-[1rem] xl:text-[1.0625rem]">
                  {activeDoor.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-[0.7rem]">
                      <span className="flex h-[1.05rem] w-[1.05rem] flex-none items-center justify-center rounded-full bg-[var(--dinfo-accent)] text-[var(--background)]">
                        <svg
                          className="h-[0.65rem] w-[0.65rem]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Custom Hover Cursor Pill */}
      {cursor.visible && !portalActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[90] whitespace-nowrap rounded-full bg-[var(--btn-bg)] px-4 py-[0.6rem] text-[0.8125rem] font-medium tracking-[0.01em] text-[var(--btn-fg)] shadow-[0_0.5rem_1.5rem_-0.5rem_rgba(0,0,0,0.45)]"
          style={{
            transform: `translate3d(${cursor.x + 14}px, ${cursor.y + 14}px, 0)`,
          }}
        >
          Click to enter
        </div>
      )}
    </section>
  );
}
