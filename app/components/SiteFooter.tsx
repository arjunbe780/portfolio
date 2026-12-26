"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DOOR_CATEGORIES, PORTFOLIO_PROFILE } from "../data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { useISTTime } from "./useISTTime";

export function SiteFooter() {
  const pathname = usePathname();
  const router = useRouter();
  const { timeString, yearString } = useISTTime(PORTFOLIO_PROFILE.timezone);
  const {
    reducedMotion,
    openHireModal,
    openResumeModal,
    openAbilityCard,
    requestEnterDoor,
    triggerSingleDoorPortal,
  } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const handleDoorLink = (e: React.MouseEvent, doorIndex: number) => {
    const door = DOOR_CATEGORIES[doorIndex];
    if (!door) return;
    if (pathname === door.route) {
      e.preventDefault();
      scrollToTop();
      return;
    }
    e.preventDefault();
    if (pathname === "/") {
      requestEnterDoor(door.index);
    } else {
      triggerSingleDoorPortal(door, () => router.push(door.route));
    }
  };

  const handleWorksScroll = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      document
        .getElementById("works")
        ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <footer className="sf relative z-[2] overflow-hidden rounded-t-[2rem] bg-[#0B0E14] px-5 pb-8 pt-[5.5rem] text-[#F1F5F9] sm:px-8 lg:px-[5.5rem] lg:pb-8 lg:pt-28">
      <div className="mx-auto max-w-[var(--container-shell)]">
        <div className="inline-flex items-center gap-[0.6rem] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[#94A3B8]">
          <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_0_4px_rgba(52,211,153,0.18)]" />
          <span>{PORTFOLIO_PROFILE.availabilityFooter}</span>
        </div>

        <h2
          id="sfTitle"
          className="mb-5 mt-[1.4rem] text-[clamp(2.55rem,6.8vw,5.75rem)] font-semibold leading-[0.96] tracking-[-0.035em]"
        >
          Ready to ship your next product?
          <span className="block text-[#34D399]">
            Let&apos;s build it cleanly.
          </span>
        </h2>

        <p className="max-w-[50ch] text-[1.0625rem] leading-[1.6] text-[#CBD5E1]">
          I&apos;m open to Frontend (React.js / Angular), React Native, and
          frontend-heavy full-stack roles or freelance builds. Tell me what you
          need and I&apos;ll reply within {PORTFOLIO_PROFILE.replySla}.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openHireModal}
            className="focus-ring inline-flex h-14 items-center gap-[0.8rem] rounded-full bg-[#F1F5F9] pl-6 pr-[0.55rem] text-base font-semibold text-[#0B0E14] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>Start a conversation</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0B0E14] text-[#34D399]">
              <svg
                className="h-[1.05rem] w-[1.05rem]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </button>

          <Link
            href="/#works"
            onClick={handleWorksScroll}
            className="focus-ring inline-flex h-14 items-center rounded-full border border-[#E8E4E0]/20 px-6 text-base font-medium text-[#E8E4E0] transition-colors hover:bg-[#E8E4E0]/[0.07]"
          >
            See my work
          </Link>

          <button
            type="button"
            onClick={openResumeModal}
            className="focus-ring inline-flex h-14 items-center rounded-full border border-[#E8E4E0]/20 px-6 text-base font-medium text-[#E8E4E0] transition-colors hover:bg-[#E8E4E0]/[0.07]"
          >
            Résumé / PDF
          </button>
        </div>

        {/* 3-Column Directory */}
        <div className="sf__cols relative mt-20 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-[#E8E4E0]/[0.12] pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <h3 className="mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[#E8E4E0]/[0.66]">
              Work
            </h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-x-6 gap-y-2.5">
              {DOOR_CATEGORIES.map((door) => (
                <li key={door.id}>
                  <Link
                    href={door.route}
                    onClick={(e) => handleDoorLink(e, door.index)}
                    className="text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                  >
                    {door.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[#E8E4E0]/[0.66]">
              Navigate
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/"
                  className="text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                >
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                >
                  My story
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openAbilityCard}
                  className="text-left text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                >
                  Developer pass
                </button>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-[0.9375rem] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[#E8E4E0]/[0.66]">
              Status
            </h3>
            <ul className="flex flex-col gap-2.5 text-[0.9375rem] text-[#E8E4E0]/85">
              <li>{PORTFOLIO_PROFILE.availabilityFooter}</li>
              <li>{PORTFOLIO_PROFILE.remoteStatus}</li>
              <li className="tnum">Local time {timeString || "ist"}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Socials */}
        <div className="sf__bot mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E4E0]/[0.08] pt-7 text-[0.8125rem] text-[#E8E4E0]/[0.68]">
          <p>
            © {yearString} {PORTFOLIO_PROFILE.name}. Frontend &amp; React Native
            Developer.
          </p>

          <div className="flex items-center gap-5">
            {PORTFOLIO_PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E8E4E0]/35 underline-offset-[0.2em] hover:text-[#E8E4E0]"
              >
                {s.label}
              </a>
            ))}
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="underline decoration-[#E8E4E0]/35 underline-offset-[0.2em] hover:text-[#E8E4E0]"
            >
              Email
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#E8E4E0]"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
