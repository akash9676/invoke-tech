import { useId } from 'react';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { useMotionMode } from '../lib/perf';
import type { MotionPreference } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface FooterProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const LINKS: readonly { label: string; path: AppRoute; sectionId?: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Work', path: '/work' },
  { label: 'Company', path: '/company' },
  { label: 'AI Suite', path: '/', sectionId: 'ai-suite' },
  { label: 'ROI Estimator', path: '/', sectionId: 'estimator' },
  { label: 'Book Demo', path: '/', sectionId: 'contact' },
];

const MODES: readonly { value: MotionPreference; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'smooth', label: 'Smooth' },
  { value: 'lite', label: 'Lite' },
];

export function Footer({ route, navigate }: FooterProps) {
  const { mode, setMode, hardwareSummary } = useMotionMode();
  const motionGroup = useId();
  const summaryId = `${motionGroup}-summary`;

  return (
    <footer className="border-t border-hairline bg-carbon">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] pt-12 pb-5 sm:pt-16">
        <div className="grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
          <div>
            <BrandLogo variant="lockup" size="sm" />
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-ink-muted">
              Software-only Sports AI and managed IT for every tier of the game.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-3">Explore</p>
            <ul className="grid grid-cols-2 gap-x-4" role="list">
              {LINKS.map(({ label, path, sectionId }) => (
                <li key={label}>
                  <a
                    href={`#${path}`}
                    aria-current={!sectionId && route === path ? 'page' : undefined}
                    className="inline-flex min-h-8 items-center gap-1 rounded-sm text-sm text-ink-muted hover:text-ink aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigate(path, sectionId);
                    }}
                  >
                    {label}
                    {sectionId === 'contact' && <ArrowUpRight size={13} aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <fieldset aria-describedby={summaryId}>
            <legend className="eyebrow mb-3">Performance &amp; Motion Mode</legend>
            <div className="inline-flex gap-1 rounded-[var(--radius-control)] border border-hairline bg-obsidian p-1">
              {MODES.map(({ value, label }) => (
                <label key={value} className="cursor-pointer">
                  <input
                    type="radio"
                    name={motionGroup}
                    value={value}
                    checked={mode === value}
                    onChange={() => setMode(value)}
                    className="peer sr-only"
                  />
                  <span className="font-mono-tech grid min-h-9 place-items-center rounded-[var(--radius-chip)] px-3 text-xs text-ink-muted peer-checked:bg-elevated peer-checked:text-accent-text peer-focus-visible:outline-2 peer-focus-visible:outline-accent-emerald hover:text-ink">
                    {label}
                  </span>
                </label>
              ))}
            </div>
            <p id={summaryId} className="font-mono-tech mt-3 text-xs text-ink-muted" aria-live="polite">{hardwareSummary}</p>
          </fieldset>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
          <p className="text-xs text-ink-muted">© Invoke Tech</p>
          <span className="font-mono-tech inline-flex items-center gap-2 rounded-[var(--radius-chip)] border border-hairline px-2.5 py-1.5 text-[10px] text-accent-text sm:text-xs">
            <Leaf size={14} strokeWidth={1.75} aria-hidden="true" /> Green Compute · Zero Hardware Lock-In
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
