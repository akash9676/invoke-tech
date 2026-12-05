import { useSyncExternalStore } from 'react';

export type AppRoute = '/' | '/solutions' | '/work' | '/company';

const listeners = new Set<() => void>();
let cancelPendingScroll: (() => void) | undefined;
let currentRoute: AppRoute = '/';

function parseRoute(hash: string): AppRoute | undefined {
  if (hash === '' || hash === '#/') return '/';
  if (!hash.startsWith('#/')) return;

  switch (hash.slice(2).split(/[/?#]/, 1)[0]) {
    case 'solutions': return '/solutions';
    case 'work': return '/work';
    case 'company': return '/company';
  }
}

function getRoute(): AppRoute {
  currentRoute = parseRoute(window.location.hash) ?? currentRoute;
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
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener('hashchange', handleHashChange);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('hashchange', handleHashChange);
  };
}

function navigate(path: AppRoute, sectionId?: string) {
  cancelPendingScroll?.();
  const outgoingSection = sectionId && getRoute() !== path ? document.getElementById(sectionId) : null;
  const hash = `#${path}`;
  if (window.location.hash !== hash) {
    window.location.hash = hash;
    notifyRouteChange();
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

    // A route transition can delay mounting the destination past the first tick.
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

    const lite = document.documentElement.dataset.motion === 'lite';
    section.scrollIntoView({ behavior: lite ? 'instant' : 'smooth', block: 'start' });
    cleanup();
    return true;
  }

  cancelPendingScroll = cleanup;
  window.addEventListener('hashchange', cancelIfRouteChanged);
}

export function useHashRoute(): { route: AppRoute; navigate: (path: AppRoute, sectionId?: string) => void } {
  const route = useSyncExternalStore(subscribe, getRoute, getServerRoute);
  return { route, navigate };
}
