import { PORTFOLIO_PROFILE } from "../data/portfolio";
import { RevealSection } from "./RevealSection";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <RevealSection>
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            01 / About
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Engineering Snapshot
          </h2>
        </div>

        {/* 5-Tile Bento Grid */}
        <div className="grid gap-4 md:grid-cols-6">
          {/* Tile 1: Short Bio */}
          <div className="surface-card p-6 sm:p-7 md:col-span-4">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
              Profile
            </p>
            <p className="mt-3 text-base leading-[1.65] text-[var(--text)]">
              {PORTFOLIO_PROFILE.bioShort}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Specialized in modular component design, state management,
              Razorpay integrations, live field-staff tracking, and debugging
              Node.js, Python, and Laravel REST APIs.
            </p>
          </div>

          {/* Tile 2: Experience Stats with Context */}
          <div className="surface-card flex flex-col justify-between p-6 md:col-span-2">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
                Track Record
              </p>
              <div className="mt-3 text-4xl font-bold tracking-tight text-grad">
                {PORTFOLIO_PROFILE.experienceYears}
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--text)]">
                Software Engineering
              </p>
            </div>
            <p className="mt-4 border-t border-[var(--border)] pt-3 text-sm text-[var(--text-muted)]">
              7 shipped apps · 4 industries
            </p>
          </div>

          {/* Tile 3: Currently */}
          <div className="surface-card p-6 md:col-span-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-2)] uppercase">
                Currently
              </p>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-2)]"
              />
            </div>
            <h3 className="mt-2.5 text-base font-semibold text-[var(--text)]">
              {PORTFOLIO_PROFILE.nowRole}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.nowDetail}
            </p>
          </div>

          {/* Tile 4: Core Stack Chips */}
          <div className="surface-card p-6 md:col-span-2">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
              Core Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "React.js",
                "React Native",
                "Angular",
                "TypeScript",
                "Redux",
                "Node.js",
                "Python",
                "Razorpay",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Tile 5: Location & Target Roles */}
          <div className="surface-card flex flex-col justify-between p-6 md:col-span-2">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-subtle)] uppercase">
                Location &amp; Mode
              </p>
              <p className="mt-2.5 text-base font-semibold text-[var(--text)]">
                {PORTFOLIO_PROFILE.location}
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {PORTFOLIO_PROFILE.workModes}
              </p>
            </div>
            <p className="mt-4 border-t border-[var(--border)] pt-3 font-mono text-xs text-[var(--text-muted)]">
              Frontend • React Native • Full-Stack
            </p>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
