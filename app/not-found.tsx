import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[var(--background)] px-6 pt-28 text-center text-[var(--foreground)]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--dinfo-accent)]">
        404 / Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Wrong door, right portfolio.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.72)]">
        The route you&apos;re looking for doesn&apos;t exist. Head back to the
        main hall to explore the four doors, case studies, and my story.
      </p>
      <Link href="/" className="pill pill--dark pill--arrow focus-ring mt-8">
        <span className="pill__in">
          <span>Back to Portfolio</span>
          <span className="pill__badge" aria-hidden="true">
            →
          </span>
        </span>
      </Link>
    </div>
  );
}
