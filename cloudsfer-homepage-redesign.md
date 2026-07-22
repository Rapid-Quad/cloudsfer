> **Note on filenames:** the accompanying project also includes its own `README.md` inside `cloudsfer-home.zip`. That one is a short setup guide. This document is broader — it covers the redesign rationale for the client alongside the technical details.

---

# Cloudsfer Homepage Redesign

Prepared for: Cloudsfer
Scope: Homepage only (cloudsfer.com/)
Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion

## Why this redesign

The current homepage is built on WordPress/Elementor and stacks 17 sections, several of which repeat the same trust signals (business count, years in operation, logo walls) in three separate places. The page works, but it reads as a generic SaaS template: dense, static, and without any motion to guide attention or signal a modern product.

The rebuild keeps everything that's working — the 20+ integrations, the migration-path selector, the FAQ, the testimonials — but consolidates repetition, adds motion where it earns its keep, and gives the page a clearer path from headline to trial signup.

## What changed, section by section

**Hero.** Previously a static headline over a plain background. Rebuilt with an animated gradient background, a rotating sub-tagline (Cloud Migration / Server Migration / Data Restoration / Cloud Backup), and two clear calls to action instead of one buried behind a popup.

**Trust bar.** The old page had three separate "trusted by" moments scattered down the page. Consolidated into one scrolling logo marquee near the top, right after the hero, so credibility is established once and early.

**Migration path picker.** This was the most distinctive part of the original site — a source/target cloud selector — and it's kept, but restyled as a cleaner, card-based interactive widget with an animated arrow between the two dropdowns, making it feel more like a live product demo.

**Why Cloudsfer (feature cards).** Same four pillars (User-Friendly, Secure, Automatic, Scalable), rebuilt as animated cards that reveal on scroll and lift slightly on hover.

**Solutions (Backup / Migration / Transfer).** Simplified from the original's mixed text-and-icon layout into three consistent cards with hover states and a shared visual language.

**Stats + testimonials.** The original site separated its stats ("16 years," "20M+ users," "5,000+ businesses") from its testimonial carousel, spread across different sections. Merged into a single section with animated count-up numbers and a rotating testimonial quote, so trust-building happens in one focused moment rather than three.

**FAQ.** Same content (trimmed to the highest-value questions), rebuilt as an animated accordion instead of a static list.

**Final CTA.** Kept as a closing conversion moment, restyled to match the new visual system with a gradient background and subtle motion.

**Dropped or deferred:** the "what can go wrong" risk list and the separate "Most Popular Migration Tools" card grid were folded into surrounding copy rather than kept as standalone sections, to reduce total page length. These can be added back if the client wants them restored.

## Design direction

Dark navy hero transitioning into a light content area, one indigo/blue accent color pulled loosely from Cloudsfer's existing brand palette, generous whitespace, and confident type sizing. Motion is used specifically for: scroll-triggered reveals, hover feedback on cards, animated counters, a looping logo marquee, and a rotating hero tagline — not motion for its own sake.

## Tech stack and structure

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** for styling
- **Framer Motion** for all animation (scroll reveals, hover states, counters, marquee, rotating text)
- No other runtime dependencies — icons are inline SVG rather than an icon library, to keep the install lean

```
src/
  app/
    layout.tsx        — fonts, metadata
    page.tsx           — assembles all sections
    globals.css        — theme tokens, marquee/blob keyframes
  components/
    Header.tsx
    Hero.tsx
    TrustBar.tsx
    MigrationPicker.tsx
    Features.tsx
    Solutions.tsx
    StatsTestimonials.tsx
    Faq.tsx
    FinalCta.tsx
    Footer.tsx
```

## Setup

```bash
unzip cloudsfer-home.zip -d cloudsfer-home
cd cloudsfer-home
npm install
npm run dev
```

Open `http://localhost:3000`.

Type-checked with `tsc --noEmit` (passes clean). A full `next build` wasn't completable inside the build sandbox due to a native-binary environment issue unrelated to the code — this should not occur on a normal machine or CI runner, but worth running `npm run build` locally as a first check before deploying.

## Before shipping to production

- Swap the placeholder text logos in `TrustBar.tsx` for the client's real partner/integration logos.
- Replace testimonial content in `StatsTestimonials.tsx` with verified, up-to-date quotes and headshots if desired.
- Confirm copy with the client, especially numbers (years in business, users migrated, business count) — carried over from the current site as-is.
- Wire the "Start Free Trial" and "Talk to an Expert" links to their real destinations (currently placeholder anchors).
- Decide whether the dropped sections (risk list, popular-migration-tools grid) should be restored elsewhere on the page or moved to a secondary page.
