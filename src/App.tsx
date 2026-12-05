import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { ClosingCtaBand } from './components/ClosingCtaBand';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicePillars } from './components/ServicePillars';
import { TierShowcase } from './components/TierShowcase';
import { CLIENT_TIERS, type ServicePillar } from './data/siteContent';
import { EASE_LUXURY } from './lib/motionPresets';
import { useSmoothMotion } from './lib/perf';
import { useHashRoute, type AppRoute } from './lib/router';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const CompanyPage = lazy(() => import('./pages/CompanyPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Invoke Tech — Bespoke Sports AI, Chatbots & Managed IT',
  '/services': 'Services — Invoke Tech',
  '/about': 'About — Invoke Tech',
  '/contact': 'Contact — Invoke Tech',
};

function PageLoader() {
  return (
    <div
      className="mx-auto flex min-h-[55vh] max-w-[var(--container-max)] items-center justify-center px-[var(--gutter)] py-24"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 rounded-full border border-hairline bg-carbon px-4 py-2 font-mono text-xs text-ink-muted">
        <span className="size-2 rounded-full bg-accent-gold" aria-hidden="true" />
        Loading page...
      </div>
    </div>
  );
}

export default function App() {
  const { route, navigate } = useHashRoute();
  const { reduced } = useSmoothMotion();
  const mainRef = useRef<HTMLElement>(null);
  const previousRoute = useRef<AppRoute>(route);
  const [preselectedTopic, setPreselectedTopic] = useState<string | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      const frame = window.requestAnimationFrame(() => {
        if (window.scrollY < 48) {
          mainRef.current?.focus({ preventScroll: true });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [route]);

  const handleExploreService = useCallback(
    (serviceId?: ServicePillar['id']) => {
      navigate('/services', serviceId ? `service-${serviceId}` : undefined);
    },
    [navigate]
  );

  const handleSelectTopic = useCallback(
    (topic: string) => {
      setPreselectedTopic(topic);
      navigate('/contact');
    },
    [navigate]
  );

  const handleSelectTier = useCallback(
    (tierId: 'grassroots' | 'agency' | 'premier-league') => {
      const tier = CLIENT_TIERS.find((item) => item.id === tierId);
      handleSelectTopic(tier ? `${tier.label} build` : tierId);
    },
    [handleSelectTopic]
  );

  const handleClearPrefill = useCallback(() => {
    setPreselectedTopic(null);
  }, []);

  const routeTransition = reduced
    ? { duration: 0.01 }
    : { duration: 0.26, ease: EASE_LUXURY };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-obsidian text-ink antialiased selection:bg-accent-gold/25 selection:text-ink">
          <a
            href="#main-content"
            onClick={(event) => {
              event.preventDefault();
              mainRef.current?.focus({ preventScroll: true });
              mainRef.current?.scrollIntoView({
                behavior: reduced ? 'auto' : 'smooth',
              });
            }}
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-control)] focus:bg-cta-bg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cta-ink"
          >
            Skip to main content
          </a>

          <ScrollProgressBar />
          <Navbar route={route} navigate={navigate} />

          <main ref={mainRef} id="main-content" tabIndex={-1} className="min-w-0 outline-none">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={route}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={routeTransition}
              >
                {route === '/' && (
                  <>
                    <HeroSection onNavigate={navigate} />
                    <MarqueeStrip />
                    <ServicePillars onExploreService={handleExploreService} />
                    <TierShowcase onSelectTier={handleSelectTier} />
                    <ClosingCtaBand
                      tone="light"
                      headline="Ready to discuss your next"
                      highlight="season?"
                      description="Explore our Services page in detail or start a conversation on our dedicated Contact page."
                      ctaLabel="Go to Contact"
                      onAction={() => navigate('/contact')}
                    />
                  </>
                )}

                {route === '/services' && (
                  <Suspense fallback={<PageLoader />}>
                    <ServicesPage navigate={navigate} onSelectTopic={handleSelectTopic} />
                  </Suspense>
                )}

                {route === '/about' && (
                  <Suspense fallback={<PageLoader />}>
                    <CompanyPage navigate={navigate} />
                  </Suspense>
                )}

                {route === '/contact' && (
                  <Suspense fallback={<PageLoader />}>
                    <ContactPage
                      preselectedTopic={preselectedTopic}
                      onClearPrefill={handleClearPrefill}
                    />
                  </Suspense>
                )}
              </m.div>
            </AnimatePresence>
          </main>

          <Footer route={route} navigate={navigate} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
