import { useMotionMode, type MotionPreference } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface FooterProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const LINKS: readonly { label: string; path: AppRoute; sectionId?: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/solutions' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/company' },
  { label: 'Contact Us', path: '/', sectionId: 'contact' },
];

const MOTION_MODES: Record<MotionPreference, { label: string; next: MotionPreference }> = {
  auto: { label: 'Auto', next: 'smooth' },
  smooth: { label: 'Smooth', next: 'lite' },
  lite: { label: 'Reduced', next: 'auto' },
};

export function Footer({ route, navigate }: FooterProps) {
  const { mode, setMode } = useMotionMode();
  const { label, next } = MOTION_MODES[mode];

  return (
    <footer className="border-t border-hairline bg-carbon">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] pt-12 pb-4 sm:pt-16">
        <div className="grid gap-8 pb-10 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-12">
          <div>
            <BrandLogo variant="lockup" size="sm" />
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink-muted">
              Custom sports AI, fan chatbots, and managed IT engineered for clubs, agencies, and leagues.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {LINKS.map(({ label: linkLabel, path, sectionId }) => (
                <li key={linkLabel}>
                  <a
                    href={sectionId && route === path ? `#${sectionId}` : `#${path}`}
                    aria-current={!sectionId && route === path ? 'page' : undefined}
                    className="inline-flex min-h-8 items-center rounded-sm text-sm text-ink-muted hover:text-ink aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigate(path, sectionId);
                    }}
                  >
                    {linkLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="max-w-[30ch] text-sm leading-relaxed text-ink-muted">
            We build for efficient cloud use and fast matchday experiences.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
          <p className="text-xs text-ink-muted">© Invoke Tech</p>
          <button
            type="button"
            onClick={() => setMode(next)}
            aria-label={`Motion: ${label}. Switch to ${MOTION_MODES[next].label}`}
            className="min-h-8 rounded-sm text-xs font-medium text-ink-muted hover:text-ink"
          >
            Motion: {label}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
