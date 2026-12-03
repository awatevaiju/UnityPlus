import { ctaExplore, hero, legal, site } from "@/content/site";
import HeroVisual from "../HeroVisual";
import { Button, d } from "../primitives";

export default function Hero() {
  return (
    <section
      id="top"
      data-nav-theme="dark"
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-900 text-white"
    >
      {/* Layered background: hairline grid, glows, horizon */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="shell h-full">
          <div className="hairline-grid h-full text-white/[0.045]" />
        </div>
        <div className="drift absolute -top-[20%] right-[-10%] size-[70vw] max-w-[62rem] rounded-full bg-[radial-gradient(circle,rgb(0_255_255/0.16),transparent_62%)]" />
        <div className="absolute bottom-[-30%] left-[-20%] size-[60vw] rounded-full bg-[radial-gradient(circle,rgb(42_58_102/0.7),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy-900" />
      </div>

      <div className="shell relative flex flex-1 flex-col pt-[calc(var(--nav-h)+2.5rem)] pb-8 md:pt-[calc(var(--nav-h)+4rem)]">
        <p className="enter text-label flex items-center gap-3 text-grey" style={d(150)}>
          <span aria-hidden="true" className="pulse-dot" />
          {hero.eyebrow}
        </p>

        <div className="relative mt-8 grid flex-1 items-center gap-y-8 lg:mt-4 lg:grid-cols-12">
          <h1
            id="hero-heading"
            className="text-display relative z-10 lg:col-span-9 lg:col-start-1 lg:row-start-1"
          >
            <span className="enter-line">
              <span style={d(200)}>{hero.headline[0]}</span>
            </span>
            <span className="enter-line">
              <span style={d(320)} className="serif-accent pr-[0.06em] text-cyan">
                {hero.headline[1]}
              </span>
            </span>
            <span className="enter-line">
              <span style={d(440)}>{hero.headline[2]}</span>
            </span>
          </h1>

          <div
            className="enter relative mt-6 w-[88%] justify-self-center sm:w-[64%] md:mt-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-0 lg:w-full"
            style={d(500)}
          >
            <div data-parallax style={{ "--px": -50 } as React.CSSProperties}>
              <HeroVisual />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:items-end">
          <p className="enter text-lead max-w-[34rem] text-white/80 lg:col-span-6" style={d(700)}>
            {hero.statement}
          </p>
          <div className="enter flex flex-wrap gap-3 lg:col-span-6 lg:justify-end" style={d(820)}>
            <Button href={site.terasnowUrl} external arrow="up-right" srHint="(opens terasnow.com)">
              {ctaExplore}
            </Button>
            <Button href="#contact" variant="ghost-dark" arrow="none">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="enter text-label mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-grey" style={d(950)}>
          <span>{legal.name.value}</span>
          <span className="hidden sm:inline">{legal.jurisdiction.value}</span>
          <span>Incorporated {legal.incorporated.value}</span>
          <a href="#about" className="u-link hidden items-center gap-2 text-white/80 md:inline-flex">
            Scroll <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
