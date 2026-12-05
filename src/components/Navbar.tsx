import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { EASE_LUXURY, SPRING_SMOOTH } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export interface NavbarProps {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const NAV_ITEMS: readonly { label: string; path: AppRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
];

export function Navbar({ route, navigate }: NavbarProps) {
  const { reduced } = useSmoothMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);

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
          <BrandLogo variant="lockup" size="sm" animated />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ path, label }) => (
            <a
              key={path}
              href={`#${path}`}
              aria-current={route === path ? 'page' : undefined}
              className={`relative isolate flex min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink-muted transition-colors hover:text-ink aria-[current=page]:text-ink ${reduced && route === path ? 'border border-accent-gold/30 bg-elevated' : ''}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigate(path);
              }}
            >
              {route === path && !reduced && (
                <m.span
                  aria-hidden="true"
                  layoutId="nav-active-pill"
                  transition={SPRING_SMOOTH}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-accent-gold/30 bg-elevated"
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
            aria-current={route === '/contact' ? 'page' : undefined}
            className="btn-luxury hidden min-h-10 md:inline-flex"
            onClick={() => navigate('/contact')}
          >
            Contact Us
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-[var(--radius-control)] border border-hairline text-ink hover:border-accent-gold/40 md:hidden"
            aria-controls={drawerId}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id={drawerId}
        aria-label="Site navigation"
        onCancel={(event) => {
          event.preventDefault();
          setMenuOpen(false);
          if (reduced) finishClosing();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMenuOpen(false);
            if (reduced) finishClosing();
          }
        }}
        className="fixed inset-x-0 top-16 m-0 max-h-[calc(100dvh-4rem)] w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 text-ink backdrop:bg-transparent md:hidden"
      >
        <AnimatePresence onExitComplete={finishClosing}>
          {menuOpen && (
            <m.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_LUXURY }}
              className="border-b border-hairline bg-carbon px-[var(--gutter)] py-4"
            >
              <nav className="grid gap-1" aria-label="Mobile navigation">
                {NAV_ITEMS.map(({ path, label }) => (
                  <a
                    key={path}
                    href={`#${path}`}
                    aria-current={route === path ? 'page' : undefined}
                    className="flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-base font-medium text-ink-muted hover:bg-elevated hover:text-ink aria-[current=page]:bg-elevated aria-[current=page]:text-accent-text"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      setMenuOpen(false);
                      navigate(path);
                      if (reduced) finishClosing();
                    }}
                  >
                    {label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                className="btn-luxury mt-3 w-full"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/contact');
                  if (reduced) finishClosing();
                }}
              >
                Contact Us
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}

export default Navbar;
