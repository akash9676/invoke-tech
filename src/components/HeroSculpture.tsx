import { BrandLogo } from './BrandLogo';

const DISCIPLINE_NODES = [
  { label: 'Chatbots', depth: '0.85', position: 'top-3 left-2 sm:top-6 sm:left-4' },
  { label: 'Sponsor Valuation', depth: '-0.7', position: 'top-10 right-0 sm:top-12 sm:right-2' },
  { label: 'Scouting & Video AI', depth: '-0.9', position: 'bottom-8 left-0 sm:bottom-10 sm:left-2' },
  { label: 'Managed IT', depth: '0.75', position: 'bottom-2 right-2 sm:bottom-5 sm:right-6' },
] as const;

/**
 * Minimal architectural sculpture representing sports precision and AI/IT orchestration.
 * Responds to pointer movement across HeroSection via parent CSS variables (--px, --py)
 * with zero React re-renders or main-thread layout reads.
 */
export function HeroSculpture() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center select-none"
      aria-label="Invoke Tech architectural emblem surrounded by Chatbots, Sponsor Valuation, Scouting and Video AI, and Managed IT"
    >
      {/* Layer 1: Subtle background stadium rings (slowest parallax + whisper-slow orbit) */}
      <div
        className="parallax-layer pointer-events-none absolute inset-0"
        style={{ '--depth': '0.35' } as React.CSSProperties}
        aria-hidden="true"
      >
        <svg viewBox="0 0 420 420" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="sculpture-ring-gold" x1="40" y1="40" x2="380" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D4B16A" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#CBD2E0" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#D4B16A" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Outer precision dial */}
          <g className="orbit-slow">
            <circle cx="210" cy="210" r="196" stroke="url(#sculpture-ring-gold)" strokeWidth="1" strokeDasharray="3 9" />
            <circle cx="210" cy="210" r="168" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle cx="210" cy="14" r="3.5" fill="#D4B16A" />
            <circle cx="406" cy="210" r="2.5" fill="#CBD2E0" fillOpacity="0.7" />
          </g>

          {/* Inner counter-rotating orbital ellipse */}
          <g className="orbit-reverse">
            <ellipse
              cx="210"
              cy="210"
              rx="148"
              ry="92"
              transform="rotate(-24 210 210)"
              stroke="rgba(212, 177, 106, 0.28)"
              strokeWidth="1"
            />
            <ellipse
              cx="210"
              cy="210"
              rx="148"
              ry="92"
              transform="rotate(36 210 210)"
              stroke="rgba(203, 210, 224, 0.14)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </g>

          {/* Architectural crosshair */}
          <line x1="210" y1="36" x2="210" y2="62" stroke="rgba(212,177,106,0.35)" strokeWidth="1" />
          <line x1="210" y1="358" x2="210" y2="384" stroke="rgba(212,177,106,0.35)" strokeWidth="1" />
          <line x1="36" y1="210" x2="62" y2="210" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <line x1="358" y1="210" x2="384" y2="210" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        </svg>
      </div>

      {/* Layer 2: Central Obsidian & Champagne Gold crest */}
      <div
        className="parallax-layer relative z-10 grid size-32 place-items-center rounded-full border border-accent-gold/30 bg-carbon shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:size-36"
        style={{ '--depth': '0.55' } as React.CSSProperties}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full border border-hairline"
        />
        <BrandLogo variant="mark" theme="dark" size="lg" animated />
      </div>

      {/* Layer 3: Four floating discipline callouts on crisp parallax planes */}
      {DISCIPLINE_NODES.map(({ label, depth, position }) => (
        <div
          key={label}
          className={`parallax-layer absolute z-20 ${position}`}
          style={{ '--depth': depth } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-carbon/90 px-3.5 py-1.5 text-xs font-medium tracking-tight text-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-gold" />
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default HeroSculpture;
