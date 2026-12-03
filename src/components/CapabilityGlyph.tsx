import { vars } from "./primitives";

/**
 * Abstract, numberless identifiers for each capability. Purely illustrative —
 * they intentionally depict no real architecture, component or protocol.
 */
export default function CapabilityGlyph({ id, className = "" }: { id: string; className?: string }) {
  const common = {
    viewBox: "0 0 200 200",
    fill: "none",
    className,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "embedded":
      // nested plates joined by traces
      return (
        <svg {...common}>
          <rect x="30" y="30" width="140" height="140" rx="6" pathLength={1} />
          <rect x="62" y="62" width="76" height="76" rx="4" pathLength={1} style={vars({ i: 1 })} />
          <rect x="88" y="88" width="24" height="24" rx="2" pathLength={1} style={vars({ i: 2 })} className="glyph-accent" />
          <path
            d="M100 30v32M100 138v32M30 100h32M138 100h32M62 62 30 30M138 62l32-32M62 138l-32 32M138 138l32 32"
            pathLength={1}
            style={vars({ i: 3 })}
          />
        </svg>
      );
    case "storage":
      // stacked layers, held within a frame
      return (
        <svg {...common}>
          <path d="M30 60 100 28l70 32-70 32z" pathLength={1} />
          <path d="M30 92l70 32 70-32" pathLength={1} style={vars({ i: 1 })} />
          <path d="M30 124l70 32 70-32" pathLength={1} style={vars({ i: 2 })} />
          <path d="M30 60v64M170 60v64M100 92v64" pathLength={1} style={vars({ i: 3 })} />
          <circle cx="100" cy="60" r="5" pathLength={1} style={vars({ i: 4 })} className="glyph-accent" />
        </svg>
      );
    case "networking":
      // a household of nodes around a quiet centre
      return (
        <svg {...common}>
          <circle cx="100" cy="100" r="70" pathLength={1} />
          <circle cx="100" cy="100" r="12" pathLength={1} style={vars({ i: 1 })} className="glyph-accent" />
          {[0, 60, 120, 180, 240, 300].map((deg, k) => {
            const r = (deg * Math.PI) / 180;
            const x = 100 + Math.cos(r) * 70;
            const y = 100 + Math.sin(r) * 70;
            return (
              <g key={deg}>
                <line x1="100" y1="100" x2={x.toFixed(1)} y2={y.toFixed(1)} pathLength={1} style={vars({ i: 2 + k * 0.4 })} />
                <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="6" pathLength={1} style={vars({ i: 3 + k * 0.4 })} />
              </g>
            );
          })}
        </svg>
      );
    case "ai":
    default:
      // a field of points, some recognised — inside a boundary
      return (
        <svg {...common}>
          <rect x="30" y="30" width="140" height="140" rx="6" pathLength={1} />
          {Array.from({ length: 36 }).map((_, k) => {
            const cx = 50 + (k % 6) * 20;
            const cy = 50 + Math.floor(k / 6) * 20;
            const lit = [7, 8, 14, 15, 16, 21, 27, 28].includes(k);
            return (
              <circle
                key={k}
                cx={cx}
                cy={cy}
                r={lit ? 3.5 : 1.6}
                pathLength={1}
                style={vars({ i: 1 + (k % 6) * 0.25 })}
                className={lit ? "glyph-accent glyph-fill" : ""}
              />
            );
          })}
          <path d="M70 70h40v20h20v40H90v-20H70z" pathLength={1} style={vars({ i: 3 })} className="glyph-accent" />
        </svg>
      );
  }
}
