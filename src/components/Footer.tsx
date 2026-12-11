import { NAV_ITEMS, type AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface FooterProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const LINKS = [...NAV_ITEMS, { label: 'Contact', path: '/contact' }] as const;

export function Footer({ route, navigate }: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-carbon">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] pt-14 pb-6 sm:pt-16">
        <div className="grid gap-8 pb-10 md:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div>
            <BrandLogo variant="lockup" size="sm" />
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink-muted">
              Custom chatbots, sports AI, and managed IT for clubs, agencies, and leagues.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-3">Explore</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LINKS.map(({ label, path }) => (
                <li key={path}>
                  <a
                    href={`#${path}`}
                    aria-current={route === path ? 'page' : undefined}
                    className="inline-flex min-h-8 items-center rounded-sm text-sm text-ink-muted transition-colors hover:text-ink aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigate(path);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <p className="text-xs text-ink-muted">© Invoke Tech</p>
          <p className="text-xs text-ink-muted">Sports AI &amp; managed IT</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
