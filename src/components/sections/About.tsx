import { about } from "@/content/site";
import { Lines, SectionLabel, d, vars } from "../primitives";

/** Small drawn glyphs for the three supporting statements. */
const glyphs = [
  // Privacy by design — a boundary with a point held inside
  <g key="a">
    <rect x="4" y="4" width="40" height="40" rx="3" pathLength={1} />
    <rect x="14" y="14" width="20" height="20" rx="2" pathLength={1} style={vars({ i: 1 })} />
    <circle cx="24" cy="24" r="2.5" pathLength={1} style={vars({ i: 2 })} />
  </g>,
  // Engineered in-house — layers joined by one line
  <g key="b">
    <path d="M4 12h40M4 24h40M4 36h40" pathLength={1} />
    <path d="M24 4v40" pathLength={1} style={vars({ i: 2 })} />
  </g>,
  // British-owned IP — a mark retained within a frame
  <g key="c">
    <path d="M4 44V4h40v40z" pathLength={1} />
    <path d="M14 34 24 14l10 20" pathLength={1} style={vars({ i: 1 })} />
    <path d="M18 27h12" pathLength={1} style={vars({ i: 2 })} />
  </g>,
];

export default function About() {
  return (
    <section
      id="about"
      data-nav-theme="light"
      aria-labelledby="about-heading"
      className="on-light relative bg-off py-[var(--section-y)]"
    >
      <div className="shell">
        <div className="grid-12 gap-y-10">
          <SectionLabel index="01" className="col-span-12 lg:col-span-3">
            {about.label}
          </SectionLabel>

          <h2 id="about-heading" data-lines className="text-h2 col-span-12 lg:col-span-9">
            <Lines
              lines={[
                about.heading[0],
                <span key="2" className="lg:pl-[12%]">
                  Engineered with <span className="serif-accent">purpose.</span>
                </span>,
              ]}
            />
          </h2>
        </div>

        <div className="grid-12 mt-16 gap-y-8 md:mt-24">
          {/* Vertical meta rail */}
          <div className="col-span-12 hidden lg:col-span-3 lg:block" data-reveal>
            <dl className="text-label space-y-5 text-slate">
              <div>
                <dt className="text-slate">Incorporated</dt>
                <dd className="mt-1 text-navy">2024 · England and Wales</dd>
              </div>
              <div>
                <dt className="text-slate">Works across</dt>
                <dd className="mt-1 text-navy">Hardware · Firmware · Software</dd>
              </div>
              <div>
                <dt className="text-slate">First brand</dt>
                <dd className="mt-1 text-navy">TeraSnow</dd>
              </div>
            </dl>
          </div>

          <p
            className="text-lead col-span-12 text-navy md:col-span-6 lg:col-span-4 lg:col-start-5"
            data-reveal
          >
            <span className="float-left mr-3 mt-[0.15em] font-serif text-[3.6em] leading-[0.75] text-navy italic">
              U
            </span>
            {about.paragraphs[0].slice(1)}
          </p>
          <p
            className="text-lead col-span-12 text-slate md:col-span-6 lg:col-span-4"
            data-reveal
            style={d(120)}
          >
            {about.paragraphs[1]}
          </p>
        </div>

        {/* Three statements — a ruled band with drawn glyphs */}
        <ul className="mt-24 grid border-y border-navy/12 md:mt-32 md:grid-cols-3" aria-label="What defines us">
          {about.statements.map((s, i) => (
            <li
              key={s}
              className={`group relative flex items-center gap-6 py-8 md:flex-col md:items-start md:gap-14 md:px-8 md:py-10 ${
                i > 0 ? "border-t border-navy/12 md:border-t-0 md:border-l" : "md:pl-0"
              }`}
            >
              <svg
                viewBox="0 0 48 48"
                className="size-12 shrink-0 fill-none stroke-navy transition-colors duration-500 group-hover:stroke-cyan-ink md:size-14"
                strokeWidth="1.25"
                aria-hidden="true"
                data-draw
                style={d(i * 150)}
              >
                {glyphs[i]}
              </svg>
              <span className="text-h3 max-w-[12ch]" data-reveal style={d(i * 150 + 100)}>
                {s}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-cyan transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
