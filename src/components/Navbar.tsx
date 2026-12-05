import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  { label: 'Services', path: '/solutions' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/company' },
];

export function Navbar({ route, navigate }: NavbarProps) {
  const { resolved } = useMotionMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);
  const lite = resolved === 'lite';

  useLayoutEffect(() => {
    const drawer = drawerRef.current;
    if (!menuOpen || !drawer) return;
    if (!drawer.open) drawer.showModal();

    const desktop = window.matchMedia('(min-width: 48rem)');
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    desktop.addEventListener('change', handleViewportChange);
    return () => desktop.removeEventListener('change', handleViewportChange);
  }, [menuOpen]);

  function finishClosing() {
    if (menuOpen) return;
    drawerRef.current?.close();
    const trigger = menuButton.current;
    (trigger?.getClientRects().length ? trigger : contactButton.current)?.focus({ preventScroll: true });
  }

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="mx-auto flex min-h-16 max-w-[var(--container-max)] items-center justify-between gap-2 px-[var(--gutter)] md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
        <a
          href="#/"
          aria-label="Invoke Tech home"
          className="inline-flex w-fit shrink-0 rounded-sm"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate('/');
          }}
        >
          <BrandLogo variant="lockup" size="sm" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ path, label }) => (
            <a
              key={path}
              href={`#${path}`}
              aria-current={route === path ? 'page' : undefined}
              className={`relative isolate flex min-h-10 items-center rounded-full px-3 text-sm font-medium text-ink-muted hover:text-ink aria-[current=page]:text-ink lg:px-4 ${lite && route === path ? 'bg-elevated' : ''}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigate(path);
              }}
            >
              {route === path && !lite && (
                <m.span
                  aria-hidden="true"
                  layoutId="nav-active-pill"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-hairline bg-elevated"
                />
              )}
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2">
          <button
            ref={contactButton}
            type="button"
            className="min-h-11 rounded-[var(--radius-control)] bg-accent-emerald px-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover sm:px-4"
            onClick={() => navigate('/', 'contact')}
          >
            Contact Us
          </button>
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 place-items-center rounded-[var(--radius-control)] text-ink hover:bg-elevated md:hidden"
            aria-controls={drawerId}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-x-0 top-16 bottom-auto m-0 max-h-[calc(100dvh-4rem)] w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-obsidian/55"
        onCancel={(event) => {
          event.preventDefault();
          setMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <AnimatePresence onExitComplete={finishClosing}>
          {menuOpen && (
            <m.div
              key="mobile-navigation"
              initial={lite ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={lite ? undefined : { opacity: 0, y: -8 }}
              transition={SPRING_SOFT}
              className="border-b border-hairline bg-carbon px-[var(--gutter)] pt-2 pb-4"
            >
              <button
                type="button"
                aria-label="Close navigation"
                className="ml-auto grid size-11 place-items-center rounded-[var(--radius-control)] text-ink hover:bg-elevated"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
              <nav className="grid gap-1" aria-label="Main navigation">
                {NAV_ITEMS.map(({ path, label }) => (
                  <a
                    key={path}
                    href={`#${path}`}
                    aria-current={route === path ? 'page' : undefined}
                    className="flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-sm font-medium text-ink-muted hover:bg-elevated hover:text-ink aria-[current=page]:bg-elevated aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      setMenuOpen(false);
                      navigate(path);
                    }}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}

export default Navbar;
