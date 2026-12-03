import { principles } from "@/content/site";
import { Lines, SectionLabel, d, vars } from "../primitives";

/** Line marks for each principle — drawn on reveal, nudged on hover. */
const marks: Record<string, React.ReactNode> = {
  ip: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="2" pathLength={1} />
      <path d="M20 44V20h24v24z" pathLength={1} style={vars({ i: 1 })} />
      <circle cx="32" cy="32" r="3" pathLength={1} style={vars({ i: 2 })} className="mark-accent" />
    </>
  ),
  privacy: (
    <>
      <path d="M32 6 56 16v14c0 14-10 24-24 28C18 54 8 44 8 30V16z" pathLength={1} />
      <path d="M22 32h20" pathLength={1} style={vars({ i: 1 })} className="mark-accent" />
    </>
  ),
  inhouse: (
    <>
      <path d="M6 18h52M6 32h52M6 46h52" pathLength={1} />
      <circle cx="20" cy="18" r="3" pathLength={1} style={vars({ i: 1 })} />
      <circle cx="32" cy="32" r="3" pathLength={1} style={vars({ i: 2 })} />
      <circle cx="44" cy="46" r="3" pathLength={1} style={vars({ i: 3 })} className="mark-accent" />
    </>
  ),
  accountable: (
    <>
      <circle cx="32" cy="32" r="26" pathLength={1} />
      <path d="M32 6v52" pathLength={1} style={vars({ i: 1 })} />
      <circle cx="32" cy="32" r="6" pathLength={1} style={vars({ i: 2 })} className="mark-accent" />
    </>
  ),
};

export default function Principles() {
  return (
    <section
      id="approach"
      data-nav-theme="light"
      aria-labelledby="approach-heading"
      className="on-light relative overflow-hidden bg-off py-[var(--section-y)]"
    >
      {/* oversized outline word as a quiet backdrop */}
      <p
        aria-hidden="true"
        data-parallax
        style={vars({ px: 60 })}
        className="pointer-events-none absolute top-[8%] right-[-4vw] text-[26vw] leading-none font-semibold tracking-[-0.06em] select-none bg-gradient-to-b from-navy/[0.06] to-transparent bg-clip-text text-transparent"
      >
        Built
      </p>

      <div className="shell relative">
        <div className="grid-12 gap-y-8">
          <SectionLabel index="04" className="col-span-12 lg:col-span-3">
            {principles.label}
          </SectionLabel>
          <h2 id="approach-heading" data-lines className="text-h2 col-span-12 lg:col-span-8">
            <Lines
              lines={[
                "Built on principles",
                <span key="b">
                  that <span className="serif-accent">matter.</span>
                </span>,
              ]}
            />
          </h2>
        </div>

        {/* Staircase composition: each principle steps down and across */}
        <ol className="mt-20 grid lg:[--step:4.5rem] gap-x-8 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {principles.items.map((p, i) => (
            <li
              key={p.id}
              className="group relative pt-8 pb-12 sm:pb-16 lg:pb-0"
              style={{ marginTop: `calc(${i} * var(--step, 0rem))` }}
            >
              <span aria-hidden="true" data-rule style={d(i * 140)} className="absolute inset-x-0 top-0 h-px bg-navy/20" />
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-10 bg-cyan transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full"
              />
              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                data-draw
                style={d(i * 140 + 150)}
                className="size-14 fill-none stroke-navy transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:rotate-[-4deg] [&_.mark-accent]:stroke-cyan-ink"
                strokeWidth="1.4"
              >
                {marks[p.id]}
              </svg>
              <h3
                className="mt-10 max-w-[14ch] text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.08] font-medium tracking-[-0.03em]"
                data-reveal
                style={d(i * 140 + 200)}
              >
                {p.title}
              </h3>
              <p className="mt-4 max-w-[28ch] text-[1.05rem] leading-relaxed text-slate" data-reveal style={d(i * 140 + 280)}>
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
