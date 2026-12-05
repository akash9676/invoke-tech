# Invoke Tech

Bespoke **Chatbots**, **Sports AI Services**, and **Managed Matchday IT** tailored for grassroots clubs, sports agencies, and premier leagues.

- **Live Website (GitHub Pages):** https://akash9676.github.io/invoke-tech/
- **Repository:** https://github.com/akash9676/invoke-tech

## Structure & Pages

- **Home (`#/`):** Architectural pointer-reactive Hero (`HeroSculpture`), Core Disciplines (`Chatbots`, `AI as a Service`, `IT as a Service`), interactive 6-module AI Capability Explorer (`Chatbots`, `Video & Tactical Analysis`, `Sponsor Valuation`, `Match Content`, `Scouting`, `Ticketing`), Partner Tiers (`Clubs & Academies`, `Sports Agencies`, `Leagues & Federations`), and closing CTA.
- **About (`#/about`):** Engineering principles, 3-step delivery model (`How We Work Together`), and common questions.
- **Contact (`#/contact`):** Dedicated consultation and custom build inquiry page.

## Brand Identity

Custom geometric SVG assets in Champagne Gold & Brushed Platinum are stored in `public/` and rendered via [`src/components/BrandLogo.tsx`](src/components/BrandLogo.tsx):

- [`public/favicon.svg`](public/favicon.svg)
- [`public/logo-mark.svg`](public/logo-mark.svg)
- [`public/logo-lockup.svg`](public/logo-lockup.svg)

## Architecture & Performance

- **Framework:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- **Animation:** [`motion`](https://motion.dev/) (`LazyMotion` strict mode with async `motionFeatures` chunk, `m.*` compositor-only animations, scroll progress indicator, `AnimatePresence`, and `<MotionConfig reducedMotion>`) plus rAF-throttled CSS custom-property pointer spotlights & micro-3D tilt (`SpotlightCard`, `HeroSculpture`).
- **Adaptive Motion Mode:** Automatically respects `prefers-reduced-motion`, Save-Data, and low-core/low-memory devices (`src/lib/perf.ts`), plus an accessible `Motion: Auto / Smooth / Reduced` toggle in the footer.

## Local Development & Deployment

```powershell
pnpm install
pnpm dev
pnpm run build
```

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build and deploy `dist/` directly to GitHub Pages.
