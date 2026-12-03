"use client";

import { useEffect, useRef } from "react";
import { vars } from "./primitives";

/**
 * Three stacked plates — hardware, firmware, software — around a single
 * cyan core: "yours". An abstract metaphor for one company owning every
 * layer, rendered with CSS 3D (no WebGL). Tilts gently with the pointer.
 */
const PLATES = [
  { label: "Hardware", z: 0, a: 0.28, grid: true },
  { label: "Firmware", z: 70, a: 0.4, grid: false },
  { label: "Software", z: 140, a: 0.55, grid: false },
];

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty("--rx", `${(-ty * 6).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${(tx * 8).toFixed(2)}deg`);
        });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="plates relative mx-auto w-[78%] max-w-[25rem] lg:w-[72%]" aria-hidden="true">
      <div className="plates-stack">
        {PLATES.map((p, i) => (
          <div
            key={p.label}
            className={`plate ${p.grid ? "plate-grid" : ""}`}
            style={vars({ z: p.z, a: p.a, i })}
          >
            <span className="plate-label text-label">
              <span className="text-cyan">0{i + 1}</span>&nbsp;&nbsp;{p.label}
            </span>
            {/* a single point of light travelling each plate's edge */}
            <span
              className="orbit-dot absolute top-0 left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_2px_rgb(0_255_255/0.8)]"
              style={vars({ i })}
            />
            {i === PLATES.length - 1 && (
              <>
                {/* the core */}
                <div className="absolute inset-[38%] rounded-[3px] border border-cyan/80 bg-cyan/10" />
                <div className="core-glow absolute inset-[44%] rounded-[2px] bg-cyan shadow-[0_0_60px_18px_rgb(0_255_255/0.55)]" />
                <span className="text-label absolute top-[64%] left-[38%] text-[0.62rem] text-cyan">Yours</span>
              </>
            )}
            {i === 0 && (
              <>
                <div className="absolute inset-[38%] rounded-[3px] border border-dashed border-cyan/30" />
              </>
            )}
          </div>
        ))}
        {/* light beam rising from the core */}
        <div
          className="beam absolute top-1/2 left-1/2 h-[26rem] w-px origin-bottom bg-gradient-to-t from-cyan via-cyan/40 to-transparent"
          style={{ transform: "translate(-50%, -100%) translateZ(140px) rotateX(-90deg)" }}
        />
      </div>
    </div>
  );
}
