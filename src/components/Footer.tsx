import { useMotionMode, type MotionPreference } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface FooterProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const LINKS: readonly { label: string; path: AppRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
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
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] pt-14 pb-6 sm:pt-16">
        <div className="grid gap-8 pb-10 md:grid-cols-[1.5fr_1fr_1fr] lg:gap-12">
          <div>
            <BrandLogo variant="lockup" size="sm" />
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink-muted">
              Bespoke chatbots, sports AI services, and managed IT engineered for clubs, sports agencies, and leagues.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-3">Navigation</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LINKS.map(({ label: linkLabel, path }) => (
                <li key={path}>
                  <a
                    href={`#${path}`}
                    aria-current={route === path ? 'page' : undefined}
                    className="inline-flex min-h-8 items-center rounded-sm text-sm text-ink-muted hover:text-ink aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigate(path);
                    }}
                  >
                    {linkLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-3">Focus</p>
            <p className="max-w-[30ch] text-sm leading-relaxed text-ink-muted">
              Tailored software built to complement the ticketing, media, and matchday tools you already trust.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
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
