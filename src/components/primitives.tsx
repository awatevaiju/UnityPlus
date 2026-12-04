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

/* ── Logo ─────────────────────────────────────────────────────────────────
 * Official UnityPlus Networks lockup. Two renditions are stacked so the nav
 * can cross-fade between them as it moves over light and dark sections:
 *   tone="dark"  → for dark backgrounds (white lettering)
 *   tone="light" → for light backgrounds (original dark lettering)
 * Decorative here: every usage sits inside a link that carries an aria-label.
 */

const LOGO_RATIO = "962 / 213";

export function Wordmark({ className = "h-9", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const img = "absolute inset-0 h-full w-full transition-opacity duration-500";
  return (
    <span className={`relative inline-block align-middle ${className}`} style={{ aspectRatio: LOGO_RATIO }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/unityplus-logo-light.png"
        alt=""
        aria-hidden="true"
        width={962}
        height={213}
        decoding="async"
        className={`${img} ${tone === "dark" ? "opacity-100" : "opacity-0"}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/unityplus-logo-dark.png"
        alt=""
        aria-hidden="true"
        width={962}
        height={213}
        decoding="async"
        className={`${img} ${tone === "light" ? "opacity-100" : "opacity-0"}`}
      />
    </span>
  );
}
