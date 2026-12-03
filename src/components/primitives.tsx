import type { CSSProperties, ReactNode } from "react";

type Style = CSSProperties & Record<`--${string}`, string | number>;

/* ── Icons ───────────────────────────────────────────────────────────────── */

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} width="100%" height="100%">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} width="100%" height="100%">
      <path d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/* ── Button ──────────────────────────────────────────────────────────────── */

type ButtonVariant = "primary" | "ghost-dark" | "dark";

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = "right",
  className = "",
  srHint,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  arrow?: "right" | "up-right" | "none";
  className?: string;
  /** Extra context for screen readers, e.g. "(opens terasnow.com)". */
  srHint?: string;
}) {
  const Icon = arrow === "up-right" ? ArrowUpRight : ArrowRight;
  return (
    <a
      href={href}
      className={`btn btn-${variant} ${className}`}
      {...(external ? { rel: "noopener" } : {})}
    >
      <span>{children}</span>
      {srHint ? <span className="sr-only"> {srHint}</span> : null}
      {arrow !== "none" ? (
        <span className="btn-arrow">
          <Icon />
          <Icon />
        </span>
      ) : null}
    </a>
  );
}

/* ── Section label: mono index + name, with a short drawn rule ───────────── */

export function SectionLabel({
  index,
  children,
  tone = "light",
  className = "",
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const muted = tone === "dark" ? "text-grey" : "text-slate";
  const strong = tone === "dark" ? "text-white" : "text-navy";
  return (
    <p className={`text-label flex items-center gap-3 ${className}`} data-reveal>
      <span className={muted}>({index})</span>
      <span aria-hidden="true" className="inline-block h-px w-8 bg-cyan" />
      <span className={strong}>{children}</span>
    </p>
  );
}

/* ── Line-masked heading text ────────────────────────────────────────────── */

/**
 * Renders each entry as its own masked line that slides up on reveal.
 * Pass ReactNodes to style parts of a line (e.g. the serif accent).
 */
export function Lines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="line" style={{ "--i": i, "--d": `${delay}ms` } as Style}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}

export const d = (ms: number): Style => ({ "--d": `${ms}ms` });
export const vars = (v: Record<string, string | number>): Style => {
  const out: Style = {};
  for (const [k, val] of Object.entries(v)) out[`--${k}`] = val;
  return out;
};

/* ── Wordmark (typographic placeholder until an official logo is supplied) ─ */

export function Wordmark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-white" : "text-navy";
  return (
    <span className={`inline-flex items-center gap-2.5 ${text} ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.15em] w-[1.15em] shrink-0">
        <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 6.5v11M6.5 12h11" stroke="#00ffff" strokeWidth="2.2" />
      </svg>
      <span className="font-semibold tracking-[-0.035em]">
        UnityPlus<span className="sr-only"> Networks Limited</span>
      </span>
    </span>
  );
}
