# Invoke Tech: Design System (Stage 1 → Stage 2 handoff)

**Audience:** Stage 2 frontend engineers (`gpt-6.2-sol`, `gpt-6.2-astra`).
**Source of truth:** [`src/styles/tokens.css`](../src/styles/tokens.css) · [`src/components/BrandLogo.tsx`](../src/components/BrandLogo.tsx) · `public/favicon.svg`, `public/logo-mark.svg`, `public/logo-lockup.svg`.

**Brand idea:** *Stadium-grade precision, zero bloat.* We combine four references:

| Reference | What we take |
| --- | --- |
| **Sportradar** | Dark "stadium telemetry" canvas, modular live-stat framing, mono data labels, enterprise restraint |
| **Hudl** | Clear tier progression (Grassroots → Agencies & Rights Holders → Leagues & Federations), crisp tactical clarity |
| **SPORTFIVE** | Big editorial display type, hard dark/light contrast rhythm, commercial confidence |
| **Sports Interactive** | "The Module" grid architecture, dual accent energy (emerald + cyan), Sustainable / Green Compute ethos |

> **Hard bans:** no purple or indigo, no "AI gradient" (violet→pink→blue) washes, no blurred glow blobs, no stock 3D renders, no hardware imagery (we are software-first with zero hardware lock-in).

---

## 1. Color tokens

| Token (CSS var) | Tailwind utility | Value | Use |
| --- | --- | --- | --- |
| `--bg-obsidian` | `bg-obsidian` | `#07090D` | Page canvas, hero |
| `--bg-carbon` | `bg-carbon` | `#0D1117` | Alternate dark sections, footer, `.tactical-surface` |
| `--bg-elevated` | `bg-elevated` | `#121821` | Cards / modules |
| `--border-subtle` | `border-hairline` | `rgba(255,255,255,.09)` | All 1px hairlines |
| `--border-strong` | `border-hairline-strong` | `rgba(255,255,255,.16)` | Inputs, active tabs |
| `--bg-light` | `bg-alabaster` | `#F4F6F8` | Light editorial bands |
| `--bg-pure` | `bg-pure` | `#FFFFFF` | Cards on light bands |
| `--ink-deep` / `--ink-slate` | `text-ink-deep` / `text-ink-slate` | `#0A0E15` / `#475569` | Fixed ink for light surfaces |
| `--ink-primary` | `text-ink` | `#F3F6FA` (dark) → `#0A0E15` (light band) | Headings, body |
| `--ink-muted` | `text-ink-muted` | `#94A3B8` → `#475569` | Secondary copy |
| `--ink-subtle` | `text-ink-subtle` | `#64748B` | Meta, captions, disabled |
| `--accent-emerald` | `bg-accent-emerald` | `#00E599` (hover `#19F0A8`) | **Primary brand**: CTAs, active state, live dots |
| `--accent-cyan` | `text-accent-cyan` | `#38BDF8` | **Telemetry**: eyebrows, data lines, chart series 2 |
| `--accent-amber` | `text-accent-amber` | `#F59E0B` | **Highlight metric only** (≤1 per viewport) |
| `--accent-text` | `text-accent-text` | `#00E599` → `#047857` on light | Accent *as text* (inline links, metric deltas) |
| `--on-accent` | `text-on-accent` | `#04130D` | Text/icons on emerald buttons |

**Semantic re-scoping:** `.light-editorial-band` redefines `--ink-*`, `--border-*`, `--surface-*`, `--accent-text`, and `--grid-*`. Use semantic utilities (`text-ink`, `text-ink-muted`, `border-hairline`, `bg-surface-card`) and the same component switches theme automatically. Only use fixed tokens (`text-ink-deep`) when you need a surface that ignores its context.

**Accent ratio per viewport:** about 80% neutrals, 15% emerald, 5% cyan, amber only as a single spark. Emerald is never body text on light backgrounds (use `--accent-text`).

**Primary button:** `bg-accent-emerald text-on-accent hover:bg-accent-emerald-hover rounded-[var(--radius-control)] font-semibold`. Secondary: transparent, `border border-hairline-strong text-ink`.

---

## 2. Typography

Fonts are already loaded in `index.html`. Tailwind's `font-sans` is Inter, `font-mono` is JetBrains Mono, and `font-display` is Space Grotesk. The brand classes `.font-display` and `.font-mono-tech` add tuned tracking and numeric features.

| Role | Family | Size token | Weight / tracking / leading |
| --- | --- | --- | --- |
| Display XL (hero H1) | Space Grotesk | `--text-display-xl` (44→88px) | 700 · `-0.03em` · 0.95 |
| Display LG (section H2) | Space Grotesk | `--text-display-lg` (36→64px) | 700 · `-0.03em` · 1.0 |
| Display MD | Space Grotesk | `--text-display-md` (28→44px) | 600 · `-0.015em` · 1.1 |
| Display SM (module title) | Space Grotesk | `--text-display-sm` (22→28px) | 600 · `-0.015em` · 1.2 |
| Body LG (lede) | Inter | `--text-body-lg` 18px | 400 · 0 · 1.6 · `text-ink-muted` |
| Body | Inter | 16px | 400 · 1.6 |
| Body SM / UI | Inter | 14px | 500 · 1.5 |
| Eyebrow (`.eyebrow`) | JetBrains Mono | 11px | 500 · `0.16em` · UPPERCASE · cyan |
| Metric (`.font-mono-tech`) | JetBrains Mono | `--text-metric` (32→52px) | 600 · tabular, slashed zero |

Usage: `style={{ fontSize: 'var(--text-display-xl)' }}` or `text-[length:var(--text-display-xl)]`.
**SPORTFIVE rhythm:** one massive headline per section, a short muted lede (≤ 2 lines, `max-w-[60ch]`), then modules. Keep headlines short (≤ 7 words). Use a 2-tone headline for emphasis: wrap the key phrase in `text-accent-text`.

---

## 3. Layout & section cadence

- Container: `max-w-[var(--container-max)]` (1240px), `px-[var(--gutter)]`, section padding `py-[var(--section-y)]`.
- 12-column grid, gap `var(--module-gap)` (12→16px). The 64px tactical grid (`--grid-unit`) is the visual "pitch".
- Alternate **dark → dark → LIGHT** so light bands land like editorial spreads. Never place two light bands next to each other.

| # | Section | Surface | Classes |
| --- | --- | --- | --- |
| 1 | Header (sticky) | translucent | `.glass-header` |
| 2 | Hero + live chatbot preview | obsidian | `.editorial-grid-bg .pitch-glow-bg` |
| 3 | Trusted-by / leagues ticker | carbon | `.marquee` |
| 4 | Services bento (Chatbots · ITaaS · AIaaS) | obsidian | The Module grid |
| 5 | **Tier progression** (Grassroots → Agencies → Leagues) | **light** | `.light-editorial-band` |
| 6 | Live telemetry / platform architecture | carbon | `.tactical-surface` + `.signal-flow` |
| 7 | **Case studies** | **light** | `.light-editorial-band` |
| 8 | Green compute / zero-bloat | obsidian | `.editorial-grid-bg` |
| 9 | CTA | obsidian | Emerald CTA, logo mark `lg` |
| 10 | Footer | carbon | Lockup `sm`, hairline top border |

Put `.cv-auto` on below-the-fold sections (5 onwards) so the browser skips their rendering until they are near the viewport.

---

## 4. "The Module": bento card spec

```
┌─ .tactical-card ─────────────────────────────┐  radius 12 · 1px hairline · bg-elevated
│ ┌╴(.module-ticks optional corner tick)       │  padding 24 (20 < 640px)
│ EYEBROW · MONO · CYAN          [icon 20px]   │  lucide icon, stroke 1.75, text-ink-muted
│ Module title in Space Grotesk                │  display-sm
│ Body copy in Inter, muted, max 3 lines.      │  body-sm/body, text-ink-muted
│                                              │
│ ──────────────────────────── hairline ────── │  border-t border-hairline, pt-4
│ 99.98% UPTIME        ● LIVE     ↗ 3.2× CTR   │  .font-mono-tech 12px; pitch-pulse dot
└──────────────────────────────────────────────┘
```

| Module | Desktop span (12-col) | Tablet (6-col) | Use |
| --- | --- | --- | --- |
| Feature | `col-span-8 row-span-2` | 6 | Flagship: Sports Website Chatbots demo |
| Tall | `col-span-4 row-span-2` | 3 | ITaaS / AIaaS pillar |
| Standard | `col-span-4` | 3 | Capability |
| Wide | `col-span-6` | 6 | Metric strip / integrations |

- Mobile: everything `col-span-full`, in DOM order.
- Hover: built-in `translateY(-2px)` plus an emerald edge that fades in via opacity. Never add `hover:shadow-*`, `hover:scale-*` on large modules, or border-width changes.
- Use `.tactical-card--static` for non-interactive modules. `.tactical-surface` (radius 20, carbon) is the static outer shell for chat windows, tables, and architecture diagrams. It has no hover.
- Tier cards (Hudl progression) sit on the light band as `.tactical-card` on white, with a mono step index `01 / 02 / 03`, and the recommended tier marked by a 2px emerald top rule (a static pseudo-element or `border-t-2 border-accent-emerald-deep`).
- Telemetry framing (Sportradar): metrics are mono and tabular, labels are uppercase mono 11px, and deltas use `text-accent-text`. Use amber only for the one hero stat.

---

## 5. Logo system

| Asset | Use |
| --- | --- |
| `public/favicon.svg` | Browser tab / PWA. Obsidian rounded tile, readable at 16px |
| `public/logo-mark.svg` | Transparent mark for OG images, docs, and external use |
| `public/logo-lockup.svg` | Horizontal lockup (dark backgrounds). The wordmark is outlined paths, so it needs no fonts |
| `<BrandLogo />` | **Use this in the app** (inline, instant, themeable) |

```tsx
import { BrandLogo } from './components/BrandLogo';

<BrandLogo variant="lockup" size="sm" animated />          // header (28px tall)
<BrandLogo variant="mark" size="lg" />                      // CTA / hero accent (64px)
<BrandLogo variant="lockup" theme="light" size="md" />     // on .light-editorial-band
```

- The mark is a slanted kinetic **I** plus three ascending chevron-bars (the *invoke signal*), all on a shared 1:4 forward slant. The stem is solid emerald. The bars run on an emerald→cyan gradient.
- Clear space is at least 0.5× the mark height on every side. Minimum sizes: mark 16px, lockup 96px wide.
- Do not recolor, rotate, outline, add shadows, or place the dark lockup on light surfaces (use `theme="light"`).
- Gradient IDs come from `useId()`, so any number of instances can share a page. `animated` adds a CSS signal shimmer (opacity) and a hover lift (transform), and is disabled in lite / reduced motion.

---

## 6. Motion (`motion/react`)

**Setup (once, in `App.tsx`):** `LazyMotion` in `strict` mode with features loaded asynchronously from the existing `src/lib/motionFeatures.ts` (exports `domMax`, which `layoutId` needs). Inside `strict` mode, use **only `m.*`** components. Importing `motion.*` throws.

```tsx
import { LazyMotion, MotionConfig, m, AnimatePresence } from 'motion/react';

const loadFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

<LazyMotion features={loadFeatures} strict>
  <MotionConfig reducedMotion={isLite ? 'always' : 'user'}>{/* app */}</MotionConfig>
</LazyMotion>
```

**Shared presets** (put them in e.g. `src/lib/motion.ts`):

```ts
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;          // mirrors --ease-out-expo
export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 } as const; // tabs, toggles, layoutId
export const SPRING_SOFT   = { type: 'spring', stiffness: 220, damping: 30 } as const;            // panels, chat bubbles
export const VIEWPORT_ONCE = { once: true, amount: 0.25, margin: '0px 0px -10% 0px' } as const;

export const FADE_UP = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
} as const;
export const STAGGER = { show: { transition: { staggerChildren: 0.06 } } } as const;
```

**Patterns:**
- Section reveal: `<m.div variants={FADE_UP} initial="hidden" whileInView="show" viewport={VIEWPORT_ONCE}>`. Animate only once and keep `y` at 24px or less.
- Tier / service tabs: an active pill `<m.span layoutId="tier-pill" transition={SPRING_SNAPPY} />`. Use `layoutId` **only on small elements** (pills, underlines, indicators), never on whole sections or grids.
- Chat messages: wrap in `<AnimatePresence initial={false}>`; each bubble is `m.div` with `initial={{ opacity: 0, y: 8 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0 }}`, and `SPRING_SOFT`.
- Typing indicator: three dots using opacity only, or the `.caret-blink` caret.

**Lite mode (`data-motion="lite"` on `<html>`):** App sets it when *any* of these is true: `prefers-reduced-motion: reduce`, `navigator.hardwareConcurrency <= 4`, `navigator.deviceMemory <= 4`, or `navigator.connection?.saveData`. Offer a user toggle in the footer. The CSS kill-switch in `tokens.css` handles CSS. JS motion is handled by `MotionConfig reducedMotion="always"`, and you should skip mounting decorative-only animated components.

---

## 7. Potato-PC performance rules (non-negotiable)

1. **Compositor-only:** animate only `transform` and `opacity` (plus `stroke-dashoffset` on *small* SVG paths via `.signal-flow`). **Never** animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, `filter`, `backdrop-filter`, `background-position`, or border widths.
2. **No glow blobs:** no `blur(80px)` divs and no `filter: blur` decoration. Ambient light comes from static `radial-gradient` only (`.pitch-glow-bg`).
3. **One `backdrop-filter` on the page:** the header. It becomes solid `rgba(7,9,13,.96)` in lite / reduced motion.
4. **Continuous animations are CSS:** `.marquee-track` (`translate3d(-50%,0,0)`), `.pitch-pulse`, `.signal-flow`, `.caret-blink`. No JS `requestAnimationFrame` loops, no Motion `repeat: Infinity` on large elements.
5. **Marquee markup:** `.marquee > .marquee-track > .marquee-group` followed by an identical `.marquee-group` with `data-marquee-clone aria-hidden="true"`. In lite mode the clone is hidden and the row wraps statically. Tune with `--marquee-duration` / `--marquee-gap`.
6. **`will-change`** only on elements that always animate (the marquee track already has it). Never put it on cards or sections.
7. **Images:** SVG or inline icons (lucide), with `loading="lazy"` and explicit `width`/`height` on any raster. No background videos, Lottie, or canvas particles.
8. **Rendering:** `.cv-auto` on below-the-fold sections, and `@media (hover: hover)` guards on hover effects (already built into the classes).
9. **Accessibility rides on the same switches:** honor `prefers-reduced-motion`, keep `:focus-visible` (emerald 2px ring), and keep body text contrast at 4.5:1 or above (`text-ink-muted` passes on all surfaces).

---

## 8. Utility class index (`tokens.css`)

| Class | Purpose |
| --- | --- |
| `.font-display` / `.font-mono-tech` / `.eyebrow` / `.tabular` | Typography roles |
| `.editorial-grid-bg` (+ `.pitch-glow-bg`) | 64px tactical grid with radial fade; set `--grid-fade` to match the section bg |
| `.tactical-surface` | Static carbon shell, radius 20 |
| `.tactical-card` (+ `--static`, `.module-ticks`) | Bento module with compositor-only hover |
| `.light-editorial-band` | `#F4F6F8` band that re-scopes semantic tokens to dark ink |
| `.glass-header` | Translucent header with `blur(12px)`, solid in lite |
| `.marquee` / `.marquee-track` / `.marquee-group` | Seamless ticker |
| `.pitch-pulse` | Live dot with expanding ring (inherits the dot's background color) |
| `.signal-flow` | Dashed data-flow on small SVG strokes |
| `.caret-blink` | Chat typing caret |
| `.cv-auto` | `content-visibility: auto` for offscreen sections |
| `.brand-logo*` | Internal to `<BrandLogo />` |
