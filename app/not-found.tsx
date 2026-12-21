import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--text)]">
      <p className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
        404 / Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        This page took a different route.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
        The page you&apos;re looking for doesn&apos;t exist. Head back to the
        portfolio to explore projects, experience, and contact details.
      </p>
      <Link
        href="/"
        className="focus-ring mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
        style={{ background: "var(--accent-grad)" }}
      >
        <span aria-hidden="true">←</span>
        Back to Portfolio
      </Link>
    </main>
  );
}
