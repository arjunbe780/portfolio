import React from "react";

export function CornerReticles({
  color = "cyan",
  size = "sm",
}: {
  color?: "cyan" | "violet" | "emerald";
  size?: "sm" | "md";
}) {
  const borderColor =
    color === "violet"
      ? "border-violet-400/60"
      : color === "emerald"
        ? "border-emerald-400/60"
        : "border-cyan-400/60";
  const dim = size === "md" ? "h-3.5 w-3.5" : "h-2.5 w-2.5";

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 ${dim} border-t border-l ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 ${dim} border-t border-r ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 ${dim} border-b border-l ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 ${dim} border-r border-b ${borderColor}`}
      />
    </>
  );
}

export function SectionHeader({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-950/30 px-3.5 py-1 font-mono text-[11px] tracking-[0.22em] text-cyan-300 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
        {code}
      </div>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="max-w-xl text-sm leading-relaxed text-slate-400 md:text-right">
            {subtitle}
          </p>
        ) : null}
      </div>
      <div className="h-px w-full bg-gradient-to-r from-cyan-400/40 via-violet-500/25 to-transparent" />
    </div>
  );
}

export function StatusPulse({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/35 px-3 py-1 font-mono text-[11px] tracking-wider text-emerald-300">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
      </span>
      {label}
    </span>
  );
}
