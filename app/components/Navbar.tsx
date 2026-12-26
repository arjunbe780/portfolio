"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DOOR_CATEGORIES, PORTFOLIO_PROFILE } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { useISTTime } from "./useISTTime";

interface NavItem {
  label: string;
  path: string;
  index: string;
  doorIndex?: number;
  homeTarget?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/", index: "01" },
  { label: "FinTech", path: "/work/fintech-web", index: "02", doorIndex: 0 },
  { label: "Mobile", path: "/work/mobile-systems", index: "03", doorIndex: 1 },
  { label: "APIs", path: "/work/apis-payments", index: "04", doorIndex: 2 },
  { label: "Delivery", path: "/work/ui-delivery", index: "05", doorIndex: 3 },
  { label: "Projects", path: "/#projects", index: "06", homeTarget: "projects" },
  { label: "My story", path: "/#about", index: "07", homeTarget: "story" },
  { label: "Contact", path: "/#contact", index: "08", homeTarget: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { timeString, dateString } = useISTTime(PORTFOLIO_PROFILE.timezone);

  const {
    activeHomeSection,
    portalChromeHidden,
    reducedMotion,
    isDark,
    toggleMode,
    openHireModal,
    openCommandPalette,
    requestEnterDoor,
    triggerSingleDoorPortal,
    triggerReturnToDoor,
  } = usePortfolio();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const currentDoor = DOOR_CATEGORIES.find((d) => d.route === pathname);

  const handleNavigate = (e: React.MouseEvent | null, item: NavItem) => {
    setMenuOpen(false);

    if (item.path === "/" && pathname === "/") {
      e?.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }

    if (item.homeTarget && pathname === "/") {
      e?.preventDefault();
      const targetId = item.homeTarget === "story" ? "about" : item.homeTarget;
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }

    if (currentDoor && item.path === "/") {
      e?.preventDefault();
      triggerReturnToDoor(currentDoor.index, () => router.push("/#works"));
      return;
    }

    if (item.doorIndex !== undefined) {
      const door = DOOR_CATEGORIES[item.doorIndex];
      if (!door) return;
      if (pathname === door.route) {
        e?.preventDefault();
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }
      e?.preventDefault();
      if (pathname === "/") {
        requestEnterDoor(door.index);
      } else {
        triggerSingleDoorPortal(door, () => router.push(door.route));
      }
      return;
    }

    if (item.homeTarget && pathname !== "/") {
      e?.preventDefault();
      const targetHash = item.homeTarget === "story" ? "about" : item.homeTarget;
      router.push(`/#${targetHash}`);
    }
  };

  return (
    <>
      <header
        className={`hdr pointer-events-none fixed inset-x-0 top-0 z-50 text-[var(--foreground)] transition-all duration-300 ${
          stuck ? "stuck" : ""
        } ${portalChromeHidden ? "opacity-0" : "opacity-100"}`}
      >
        <div
          className={`hdr__in shell pointer-events-auto flex items-center justify-between gap-4 transition-[padding] duration-300 ${
            stuck ? "py-3" : "py-4"
          }`}
        >
          {/* Desktop Floating Chip Navigation */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 items-center rounded-[var(--radius-control)] border border-[var(--chip-line)] bg-[var(--chip-bg)] px-[1.35rem] py-[0.5rem] backdrop-blur-md transition-colors duration-200 min-[1200px]:flex"
          >
            <ul className="flex items-center gap-[1.3rem] whitespace-nowrap text-[0.95rem]">
              {NAV_ITEMS.map((item) => {
                const isHomeActive =
                  pathname === "/" &&
                  item.path === "/" &&
                  activeHomeSection !== "story" &&
                  activeHomeSection !== "projects" &&
                  activeHomeSection !== "contact";
                const isSectionActive =
                  pathname === "/" &&
                  item.homeTarget !== undefined &&
                  activeHomeSection === item.homeTarget;
                const isRouteActive = pathname === item.path;
                const active = isHomeActive || isSectionActive || isRouteActive;

                return (
                  <li key={item.index}>
                    <Link
                      href={item.path}
                      onClick={(e) => handleNavigate(e, item)}
                      className={`focus-ring inline-block rounded px-0.5 py-1 transition-opacity duration-200 ${
                        active
                          ? "font-medium opacity-100 underline decoration-[1.5px] underline-offset-[0.35em]"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Chip Controls (Mobile Menu + Live Clock + Theme + CmdK) */}
          <div className="hdr__right flex flex-1 items-center justify-between gap-2.5 min-[1200px]:flex-none min-[1200px]:justify-end">
            <button
              type="button"
              id="menuBtn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="navm"
              aria-label="Open navigation menu"
              className="menu-btn chip focus-ring -order-1 transition-colors hover:bg-[var(--chip-bg-h)] min-[1200px]:hidden"
            >
              <span className="flex items-center gap-2 px-[1.05rem] py-[0.55rem] text-[0.875rem] font-medium uppercase tracking-[0.05em]">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 5h16M4 12h16M4 19h16" />
                </svg>
                <span className="hidden sm:inline">Menu</span>
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Open command palette"
                title="Quick Jump (⌘K)"
                className="chip focus-ring hidden items-center gap-1.5 px-3 py-[0.55rem] font-mono text-[0.75rem] font-medium text-[rgba(var(--fg-rgb),0.75)] transition-colors hover:bg-[var(--chip-bg-h)] hover:text-[var(--foreground)] sm:inline-flex"
              >
                <span>⌘K</span>
              </button>

              <button
                type="button"
                onClick={toggleMode}
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                title={`Theme: ${isDark ? "Dark" : "Light"} (or pull the cord)`}
                className="chip focus-ring inline-flex items-center gap-1.5 px-2.5 py-[0.55rem] text-[0.8125rem] font-medium text-[rgba(var(--fg-rgb),0.8)] transition-colors hover:bg-[var(--chip-bg-h)] hover:text-[var(--foreground)]"
              >
                {isDark ? (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              <div className="clock chip flex flex-none items-center gap-2 whitespace-nowrap px-[0.8rem] py-[0.5rem] text-[0.8125rem] text-[rgba(var(--fg-rgb),0.7)] md:gap-3 md:px-[0.9rem] md:py-[0.55rem] md:text-[0.875rem]">
                <span className="text-[rgba(var(--fg-rgb),0.66)]">Local time</span>
                <span className="clock__time tnum min-w-[3.7rem] font-medium text-[var(--foreground)]">
                  {timeString || "ist"}
                </span>
                {dateString && (
                  <>
                    <span
                      className="hidden text-[rgba(var(--fg-rgb),0.3)] md:inline"
                      aria-hidden="true"
                    >
                      •
                    </span>
                    <span className="hidden font-medium md:inline">{dateString}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="navm"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[115] flex flex-col bg-[#1A1818] text-white"
        >
          <div className="shell flex items-center justify-between py-5 sm:py-6">
            <div className="flex items-center gap-2 text-[1.375rem] font-semibold tracking-[-0.01em]">
              <span>{PORTFOLIO_PROFILE.firstName}</span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-[0.875rem] border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.05em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
            >
              <svg
                className="h-3.5 w-3.5"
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
          </div>

          <nav aria-label="Menu" className="shell flex flex-1 flex-col justify-center overflow-y-auto">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.index}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(null, item)}
                    className="group flex w-full items-baseline gap-4 py-2 text-left text-[2rem] font-semibold tracking-[-0.02em] sm:text-[3.25rem]"
                  >
                    <small className="font-mono text-sm font-normal text-white/35 transition-colors group-hover:text-[#C4B0B0] sm:text-base">
                      {item.index}
                    </small>
                    <span className="text-white/75 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shell flex flex-col gap-3 border-t border-white/10 py-6 text-xs uppercase tracking-[0.025em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <span>Local time — {timeString || "IST"}</span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openHireModal();
              }}
              className="text-left uppercase tracking-[0.04em] text-white/80 hover:text-white hover:underline"
            >
              Hire me →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
