import { useSyncExternalStore } from 'react';

export type AppRoute = '/' | '/services' | '/about' | '/contact';

const listeners = new Set<() => void>();
let cancelPendingScroll: (() => void) | undefined;
let currentRoute: AppRoute = '/';

function parseRoute(hash: string): AppRoute | undefined {
  if (hash === '' || hash === '#/') return '/';
  if (!hash.startsWith('#/')) return undefined;

  const segment = hash.slice(2).split(/[/?#]/, 1)[0];
  switch (segment) {
    case 'services':
    case 'solutions':
      return '/services';
    case 'about':
    case 'company':
      return '/about';
    case 'contact':
      return '/contact';
    default:
      return '/';
  }
}

function getRoute(): AppRoute {
  const parsed = parseRoute(window.location.hash);
  if (parsed) currentRoute = parsed;
  return currentRoute;
}

function getServerRoute(): AppRoute {
  return '/';
}

function notifyRouteChange() {
  listeners.forEach((listener) => listener());
}

function handleHashChange() {
  if (parseRoute(window.location.hash)) notifyRouteChange();
  scrollToLinkedSection();
}

function scrollToLinkedSection() {
  if (window.location.hash === '#/?section=tiers') navigate('/', 'tiers');
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener('hashchange', handleHashChange);
    scrollToLinkedSection();
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('hashchange', handleHashChange);
  };
}

function navigate(path: AppRoute, sectionId?: string) {
  cancelPendingScroll?.();
  const outgoingSection = sectionId && getRoute() !== path ? document.getElementById(sectionId) : null;
  const hash = sectionId === 'tiers' ? '#/?section=tiers' : `#${path}`;
  if (window.location.hash !== hash) {
    window.location.hash = hash;
    notifyRouteChange();
    if (sectionId === 'tiers') return;
  }

  if (!sectionId) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return;
  }

  const targetId = sectionId;
  let observer: MutationObserver | undefined;
  let expiry: number | undefined;
  const tick = window.setTimeout(() => {
    if (scrollToSection()) return;

    observer = new MutationObserver(scrollToSection);
    observer.observe(document.body, { childList: true, subtree: true });
    expiry = window.setTimeout(cleanup, 1500);
  });

  function cleanup() {
    window.clearTimeout(tick);
    window.clearTimeout(expiry);
    observer?.disconnect();
    window.removeEventListener('hashchange', cancelIfRouteChanged);
    cancelPendingScroll = undefined;
  }

  function cancelIfRouteChanged() {
    if (window.location.hash !== hash) cleanup();
  }

  function scrollToSection() {
    if (window.location.hash !== hash) {
      cleanup();
      return true;
    }

    const section = document.getElementById(targetId);
    if (!section || section === outgoingSection) return false;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: prefersReduced ? 'instant' : 'smooth', block: 'start' });
    cleanup();
    return true;
  }

  cancelPendingScroll = cleanup;
  window.addEventListener('hashchange', cancelIfRouteChanged);
}

export function useHashRoute(): {
  route: AppRoute;
  navigate: (path: AppRoute, sectionId?: string) => void;
} {
  const route = useSyncExternalStore(subscribe, getRoute, getServerRoute);
  return { route, navigate };
}
