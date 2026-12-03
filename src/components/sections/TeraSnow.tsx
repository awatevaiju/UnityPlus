import { ctaExplore, legal, site, terasnow } from "@/content/site";
import { Button, Lines, SectionLabel, d, vars } from "../primitives";

/** Deterministic pseudo-random so server and client render identically. */
function seeded(n: number) {
  let s = n * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seeded(7);
const FLAKES = Array.from({ length: 46 }, () => ({
  x: `${(rand() * 100).toFixed(2)}%`,
  y: `${(rand() * 100).toFixed(2)}%`,
  s: `${(1 + rand() * 2.6).toFixed(2)}px`,
  o: (0.25 + rand() * 0.6).toFixed(2),
  t: `${(14 + rand() * 18).toFixed(1)}s`,
  dl: `${(-rand() * 30).toFixed(1)}s`,
  sway: `${((rand() - 0.5) * 80).toFixed(0)}px`,
}));

export default function TeraSnow() {
  const img = terasnow.image;

  return (
    <section
      id="terasnow"
      data-nav-theme="dark"
      aria-labelledby="terasnow-heading"
      className="grain relative isolate overflow-hidden bg-navy-950 py-[var(--section-y)] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(ellipse_at_50%_0%,rgb(27_41_79/0.9),transparent_70%)]" />
      </div>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SectionLabel index="03" tone="dark">
            {terasnow.label}
          </SectionLabel>
          <p
            className="text-label inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-white shadow-[inset_0_0_0_1px_rgb(0_255_255/0.4)]"
            data-reveal
          >
            <span aria-hidden="true" className="pulse-dot" />
            {terasnow.availability}
          </p>
        </div>

        <h2
          id="terasnow-heading"
          data-lines
          className="mt-12 text-[clamp(3.4rem,13.5vw,15rem)] leading-[0.86] font-medium tracking-[-0.06em] md:mt-16"
        >
          <Lines
            lines={[
              <span key="m" className="text-white/55">
                Meet
              </span>,
              <span key="t">
                TeraSnow<span className="text-cyan">.</span>
              </span>,
            ]}
          />
        </h2>
      </div>

      {/* Stage */}
      <div className="shell mt-12 md:mt-16">
        <figure
          className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-navy-900 sm:aspect-[16/10] lg:aspect-[16/8]"
          data-reveal="scale"
        >
          {/* atmosphere */}
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute inset-x-0 top-[62%] h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />
            <div className="absolute inset-x-0 top-[62%] bottom-0 bg-gradient-to-b from-cyan/[0.07] to-transparent" />
            <div
              data-parallax
              style={vars({ px: 30 })}
              className="absolute top-[62%] left-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 sm:w-[80%]"
            >
              <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
              <div className="absolute inset-[12%] rounded-full border border-white/[0.08]" />
              <div className="spin-slow absolute inset-[24%] rounded-full border border-dashed border-cyan/25" />
              <div className="absolute inset-[36%] rounded-full border border-white/10" />
              <div className="drift absolute inset-[40%] rounded-full bg-[radial-gradient(circle,rgb(0_255_255/0.28),rgb(0_255_255/0.04)_55%,transparent_70%)]" />
            </div>
            {FLAKES.map((f, i) => (
              <span
                key={i}
                className="flake"
                style={vars({ x: f.x, y: f.y, s: f.s, o: f.o, t: f.t, dl: f.dl, sway: f.sway })}
              />
            ))}
          </div>

          {img ? (
            <div data-parallax style={vars({ px: -24 })} className="absolute inset-0 grid place-items-center p-[8%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="max-h-full w-auto object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.5)]"
              />
            </div>
          ) : null}

          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between md:p-10">
            <p className="text-lead max-w-[30rem] text-white">{terasnow.description}</p>
            <p className="text-label shrink-0 text-grey">Home storage &amp; networking</p>
          </figcaption>
        </figure>
      </div>

      <div className="shell mt-16 md:mt-24">
        <div className="grid-12 gap-y-12">
          <ul className="col-span-12 grid gap-x-10 sm:grid-cols-2 lg:col-span-8" aria-label="TeraSnow at a glance">
            {terasnow.points.map((p, i) => (
              <li key={p} className="relative py-7" data-reveal style={d(i * 90)}>
                <span
                  aria-hidden="true"
                  data-rule
                  style={d(i * 90)}
                  className="absolute inset-x-0 top-0 h-px bg-white/15"
                />
                <div className="flex gap-5">
                  <svg
                    viewBox="0 0 24 24"
                    className="mt-1 size-5 shrink-0 fill-none stroke-cyan"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M3 12.5 9 18 21 6" />
                  </svg>
                  <p className="text-[1.125rem] leading-snug text-white/90 md:text-[1.25rem]">{p}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="col-span-12 flex flex-col items-start justify-end gap-8 lg:col-span-4 lg:col-start-9 lg:items-end" data-reveal style={d(200)}>
            <Button href={site.terasnowUrl} external arrow="up-right" srHint="(opens terasnow.com)">
              {ctaExplore}
            </Button>
          </div>
        </div>

        <p className="mt-16 border-t border-white/10 pt-6 text-[0.95rem] text-white/75" data-reveal>
          {legal.tradingName}
        </p>
      </div>
    </section>
  );
}
