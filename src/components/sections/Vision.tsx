import { vision } from "@/content/site";
import ScrubText from "../ScrubText";
import { Lines, SectionLabel, vars } from "../primitives";

export default function Vision() {
  return (
    <section
      id="vision"
      data-nav-theme="dark"
      aria-labelledby="vision-heading"
      className="grain relative isolate overflow-hidden bg-navy py-[calc(var(--section-y)*1.15)] text-white"
    >
      {/* Concentric geometry, centred */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
        <div data-parallax style={vars({ px: -40 })} className="relative aspect-square w-[150vw] max-w-[90rem] md:w-[95vw]">
          {[0, 10, 20, 30, 40].map((inset, i) => (
            <div
              key={inset}
              className="absolute rounded-full border border-white/[0.06]"
              style={{ inset: `${inset}%` }}
            >
              {i === 2 && (
                <div className="spin-slow absolute inset-0">
                  <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_18px_4px_rgb(0_255_255/0.6)]" />
                </div>
              )}
            </div>
          ))}
          <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(circle,rgb(0_255_255/0.12),transparent_70%)]" />
        </div>
      </div>

      <div className="shell">
        <SectionLabel index="05" tone="dark" className="justify-center">
          {vision.label}
        </SectionLabel>

        <h2
          id="vision-heading"
          data-lines
          className="mx-auto mt-12 max-w-[16ch] text-center text-[clamp(2.6rem,7.4vw,8rem)] leading-[0.95] font-medium tracking-[-0.05em]"
        >
          <Lines
            lines={[
              "Technology that keeps",
              <span key="y">
                what’s yours, <span className="serif-accent text-cyan">yours.</span>
              </span>,
            ]}
          />
        </h2>

        <div className="mx-auto mt-16 max-w-[44rem] text-center md:mt-24">
          <span aria-hidden="true" className="mx-auto mb-10 block h-16 w-px bg-gradient-to-b from-transparent to-cyan" />
          <ScrubText
            text={vision.statement}
            className="text-[clamp(1.4rem,2.6vw,2.4rem)] leading-[1.25] tracking-[-0.025em]"
          />
        </div>
      </div>
    </section>
  );
}
