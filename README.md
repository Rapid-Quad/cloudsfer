# Cloudsfer Homepage Redesign (Next.js)

A from-scratch redesign of the Cloudsfer homepage, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion for animation.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Structure

- `src/app/page.tsx` — assembles the homepage from section components
- `src/components/` — Header, Hero, TrustBar, MigrationPicker, Features, Solutions, StatsTestimonials, Faq, FinalCta, Footer
- `src/app/globals.css` — theme tokens, gradient/marquee animation keyframes

## Notes

- Copy is adapted from the current Cloudsfer site; swap in real client logos in `TrustBar.tsx` (currently text placeholders) and real photography/testimonial headshots where relevant.
- All animations use Framer Motion (`whileInView`, hover, and scroll-triggered counters) — no extra JS animation libraries needed.
- ESLint config was stripped from this scaffold to keep the install lean; add back `eslint` + `eslint-config-next` if you want linting.
- Type-checked with `tsc --noEmit` — passes clean.
