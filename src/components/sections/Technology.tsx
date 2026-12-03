"use client";

import { useEffect, useRef, useState } from "react";
import { technology } from "@/content/site";
import CapabilityGlyph from "../CapabilityGlyph";
import { Lines, SectionLabel, d } from "../primitives";

/**
 * Desktop: a sticky "viewing window" on the left shows the glyph of whichever
 * capability is active; the list on the right activates on scroll, hover or
 * keyboard focus. Mobile/tablet: glyphs sit inline with each capability.
 */
export default function Technology() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const caps = technology.capabilities;

  return (
    <section
      id="technology"
      data-nav-theme="light"
      aria-labelledby="technology-heading"
      className="on-light relative bg-white py-[var(--section-y)]"
    >
      <div className="shell">
        <div className="grid-12 gap-y-8">
          <SectionLabel index="02" className="col-span-12 lg:col-span-3">
            {technology.label}
          </SectionLabel>
          <h2 id="technology-heading" data-lines className="text-h2 col-span-12 lg:col-span-9">
            <Lines
              lines={[
                "Technology designed",
                <span key="b">
                  around <span className="serif-accent">what matters.</span>
                </span>,
              ]}
            />
          </h2>
          <p className="text-lead col-span-12 max-w-[36rem] text-slate md:col-span-8 lg:col-span-5 lg:col-start-4" data-reveal>
            {technology.intro}
          </p>
        </div>

        <div className="grid-12 mt-20 md:mt-28">
          {/* Sticky viewing window (desktop) */}
          <div className="col-span-5 hidden lg:block" aria-hidden="true">
            <div className="sticky top-[calc(var(--nav-h)+3rem)]">
              <div className="relative aspect-square overflow-hidden rounded-[4px] bg-navy-900 text-white">
                <div className="absolute inset-0 text-white/[0.06] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:10%_10%]" />
                <div className="absolute top-1/2 left-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(0_255_255/0.14),transparent_65%)]" />
                {caps.map((c, i) => (
                  <div
                    key={c.id}
                    className={`absolute inset-[14%] transition-[opacity,transform,filter] duration-[900ms] ease-[var(--ease-out-expo)] ${
                      active === i ? "scale-100 opacity-100 blur-0" : "scale-90 opacity-0 blur-sm"
                    }`}
                  >
                    <div data-draw className={active === i ? "is-in size-full" : "size-full"}>
                      <CapabilityGlyph
                        id={c.id}
                        className="size-full stroke-white/70 [stroke-width:1] [&_.glyph-accent]:stroke-cyan [&_.glyph-fill]:fill-cyan"
                      />
                    </div>
                  </div>
                ))}
                <div className="text-label absolute inset-x-6 bottom-5 flex justify-between text-grey">
                  <span className="text-white">{caps[active].short}</span>
                  <span>
                    {String(active + 1).padStart(2, "0")} / {String(caps.length).padStart(2, "0")}
                  </span>
                </div>
                {/* progress ticks */}
                <div className="absolute inset-x-6 top-5 flex gap-1.5">
                  {caps.map((c, i) => (
                    <span
                      key={c.id}
                      className={`h-px flex-1 transition-colors duration-700 ${i <= active ? "bg-cyan" : "bg-white/15"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Capability list */}
          <ol className="col-span-12 lg:col-span-6 lg:col-start-7">
            {caps.map((c, i) => (
              <li
                key={c.id}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                data-index={i}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={-1}
                className="group relative border-t border-navy/12 py-10 outline-none last:border-b md:py-14 lg:flex lg:min-h-[58vh] lg:flex-col lg:justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[-1px] left-0 h-[2px] bg-cyan transition-[width] duration-[900ms] ease-[var(--ease-out-expo)] ${
                    active === i ? "w-full" : "w-0"
                  }`}
                />
                <div className="flex items-start gap-6">
                  <div
                    className="size-16 shrink-0 rounded-[3px] bg-navy-900 p-2.5 md:size-20 lg:hidden"
                    data-draw
                    style={d(100)}
                  >
                    <CapabilityGlyph
                      id={c.id}
                      className="size-full stroke-white/80 [stroke-width:2] [&_.glyph-accent]:stroke-cyan [&_.glyph-fill]:fill-cyan"
                    />
                  </div>
                  <div className="min-w-0" data-reveal>
                    <h3
                      className={`text-h3 transition-colors duration-500 lg:text-[clamp(2rem,3.2vw,3.25rem)] ${
                        active === i ? "text-navy" : "lg:text-navy/55"
                      }`}
                    >
                      {c.title}
                    </h3>
                    <p className="text-lead mt-5 max-w-[30rem] text-slate">
                      {c.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
