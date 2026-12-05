# Invoke Tech

Bespoke **Sports AI Services**, **Custom Sports Website Chatbots**, and **Managed Matchday IT Infrastructure** built for grassroots clubs, sports agencies, and premier leagues.

- **Live Preview (GitHub Pages):** https://akash9676.github.io/invoke-tech-preview/
- **Private Source Repository:** https://github.com/akash9676/invoke-tech

## What Invoke Tech Builds

- **Custom Sports Chatbots:** 24/7 supporter and ticketing assistants integrated into existing club websites, messaging channels, and CRM systems.
- **Sports AI as a Service:** Tailored AI capabilities covering video tactical tagging, sponsor valuation and broadcast exposure tracking, automated matchday editorial content, scouting search, and ticketing demand intelligence.
- **Managed Sports IT as a Service:** Resilient cloud hosting, ticketing spike protection, identity & access workflows, and live matchday engineering support.

## Brand Identity

Custom geometric SVG assets are located in `public/` and rendered in-app via [`src/components/BrandLogo.tsx`](src/components/BrandLogo.tsx):

- [`public/favicon.svg`](public/favicon.svg) — Rounded obsidian browser icon mark
- [`public/logo-mark.svg`](public/logo-mark.svg) — Standalone Invoke Tech chevron mark
- [`public/logo-lockup.svg`](public/logo-lockup.svg) — Horizontal Invoke Tech wordmark lockup

## Architecture & Performance

- **Framework:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- **Animation:** [`motion`](https://motion.dev/) (`LazyMotion` strict mode with async `motionFeatures` chunk, `m.*` compositor-only animations, `AnimatePresence`, and `<MotionConfig reducedMotion>`)
- **Adaptive Motion Mode:** Automatically respects `prefers-reduced-motion`, Save-Data, and low-core/low-memory devices (`src/lib/perf.ts`), plus an accessible `Motion: Auto / Smooth / Reduced` toggle in the footer.
- **Code Splitting:** Separate `react` vendor chunk, `icons` chunk, async `motionFeatures` chunk, and lazy-loaded `/solutions`, `/work`, and `/company` subpages.

## Local Development & Deployment

```powershell
pnpm install
pnpm dev
pnpm run build
pnpm run deploy:preview
```

`pnpm run deploy:preview` runs [`scripts/publish-preview.ps1`](scripts/publish-preview.ps1) to build `dist/` and force-push only compiled static files (`.nojekyll` + `dist/`) to the public preview repository (`akash9676/invoke-tech-preview`), keeping this source repository private.
