# UnityPlus Networks Limited — corporate website

A one-page corporate site plus Privacy and Terms pages. Built with Next.js 16
(App Router, static export), TypeScript and Tailwind CSS 4. Fonts are
self-hosted. There is no animation library, no analytics and no tracking.

```bash
npm install
npm run dev                                    # http://localhost:3000
SITE_URL=https://your-domain npm run build     # static site in ./out
```

Deploy the `out/` folder to any static host or CDN.

**Before launch, read [`CONTENT-STATUS.md`](./CONTENT-STATUS.md).** Several
legal and contact facts are still awaiting confirmation.

## Structure

```
src/content/site.ts         all copy + approval status (edit content here)
src/lib/structured-data.ts  schema.org Organization (omits unconfirmed facts)
src/app/                    layout/metadata, home, privacy, terms, robots, sitemap
src/components/
  primitives.tsx            Button, SectionLabel, Lines (masked heading), Wordmark
  Nav.tsx                   transparent→blurred bar, adapts to light/dark sections, mobile menu
  MotionRuntime.tsx         one IntersectionObserver (reveals) + one rAF loop (parallax)
  HeroVisual.tsx            CSS-3D layered plates (hardware / firmware / software → "yours")
  ScrubText.tsx             scroll-lit vision statement
  CapabilityGlyph.tsx       abstract, numberless capability marks
  sections/*                Hero, About, Technology, TeraSnow, Principles, Vision, Contact
  Footer.tsx                navigation + always-visible statutory identity block
```

## Motion & accessibility

- Reveal styles apply only when JS is running (`html.js`) **and** reduced
  motion is off, so content is never hidden behind an animation.
- `prefers-reduced-motion` turns off every transition, parallax, pointer tilt
  and scroll effect.
- The statutory block is never animated.
- Skip link, visible focus rings, a focus-trapped mobile menu (Esc closes it),
  and `aria-current` on the nav.
- axe-core WCAG 2.1 AA: 0 violations on all pages at build time.
