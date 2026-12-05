import { useId, useRef, useState } from 'react';
import { ArrowUpRight, Gauge, Menu, X } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface NavbarProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const NAV_ITEMS: readonly { label: string; path: AppRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Work', path: '/work' },
  { label: 'Company', path: '/company' },
];

const demoClasses = 'min-h-10 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-accent-emerald px-4 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover';

export function Navbar({ route, navigate }: NavbarProps) {
  const { resolved, setMode } = useMotionMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const nextMode = resolved === 'smooth' ? 'lite' : 'smooth';
  const modeLabel = resolved === 'smooth' ? 'Smooth' : 'Lite';

  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  function goTo(path: AppRoute, sectionId?: string) {
    if (menuOpen) closeMenu();
    navigate(path, sectionId);
  }

  const modeControl = (
    <button
      type="button"
      className="font-mono-tech inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-hairline px-3 text-xs text-ink-muted hover:border-hairline-strong hover:text-ink"
      aria-label={`Motion mode: ${modeLabel}. Switch to ${nextMode} mode`}
      onClick={() => setMode(nextMode)}
    >
      <Gauge size={15} strokeWidth={1.75} aria-hidden="true" />
      {modeLabel}
    </button>
  );

  return (
    <header
      className="glass-header sticky top-0 z-50"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) closeMenu();
      }}
    >
      <div className="mx-auto flex min-h-16 max-w-[var(--container-max)] items-center justify-between gap-4 px-[var(--gutter)]">
        <a
          href="#/"
          aria-label="Invoke Tech home"
          className="inline-flex shrink-0 rounded-sm"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            goTo('/');
          }}
        >
          <BrandLogo variant="lockup" size="sm" animated />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ path, label }) => (
            <a
              key={path}
              href={`#${path}`}
              aria-current={route === path ? 'page' : undefined}
              className="relative isolate flex min-h-10 items-center rounded-full px-3 text-sm font-medium text-ink-muted hover:text-ink aria-[current=page]:text-ink lg:px-4"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                goTo(path);
              }}
            >
              {route === path && (
                <m.span
                  layoutId="nav-active-pill"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-hairline bg-elevated"
                />
              )}
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {modeControl}
          <button type="button" className={`hidden md:inline-flex ${demoClasses}`} onClick={() => goTo('/', 'contact')}>
            Book Live Demo <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="grid size-10 place-items-center rounded-[var(--radius-control)] border border-hairline text-ink md:hidden"
            aria-controls={drawerId}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={drawerId} inert={!menuOpen} className="absolute inset-x-0 top-full md:hidden">
        <AnimatePresence initial={false}>
          {menuOpen && (
            <m.nav
              key="mobile-navigation"
              aria-label="Mobile navigation"
              initial={resolved === 'lite' ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={resolved === 'lite' ? undefined : { opacity: 0, y: -8 }}
              transition={SPRING_SOFT}
              className="grid gap-1 border-b border-hairline bg-obsidian px-[var(--gutter)] pt-3 pb-4"
            >
              {NAV_ITEMS.map(({ path, label }) => (
                <button
                  key={path}
                  type="button"
                  aria-current={route === path ? 'page' : undefined}
                  onClick={() => goTo(path)}
                  className="min-h-11 rounded-[var(--radius-control)] border border-transparent px-3 text-left text-sm font-medium text-ink-muted hover:text-ink aria-[current=page]:border-hairline aria-[current=page]:bg-elevated aria-[current=page]:text-accent-text"
                >
                  {label}
                </button>
              ))}
              <button type="button" className={`mt-2 inline-flex ${demoClasses}`} onClick={() => goTo('/', 'contact')}>
                Book Live Demo <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </m.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
