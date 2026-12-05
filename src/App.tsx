import { Suspense, lazy, useCallback, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { AiSuiteExplorer } from './components/AiSuiteExplorer';
import { CaseStudies } from './components/CaseStudies';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { RoiEstimator, type EstimateSelection } from './components/RoiEstimator';
import { ServicePillars } from './components/ServicePillars';
import { SustainabilityPerfSection } from './components/SustainabilityPerfSection';
import { TierShowcase } from './components/TierShowcase';
import { CLIENT_TIERS } from './data/siteContent';
import { EASE_OUT_EXPO } from './lib/motionPresets';
import { useMotionMode } from './lib/perf';
import { useHashRoute } from './lib/router';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const CompanyPage = lazy(() => import('./pages/CompanyPage'));

function PageLoader() {
  return (
    <div
      className="mx-auto flex min-h-[55vh] max-w-[var(--container-max)] items-center justify-center px-[var(--gutter)] py-24"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 rounded-full border border-hairline bg-carbon px-4 py-2 text-xs font-mono-tech text-ink-muted">
        <span className="pitch-pulse size-2 bg-accent-emerald" aria-hidden="true" />
        Loading view...
      </div>
    </div>
  );
}

export default function App() {
  const { route, navigate } = useHashRoute();
  const { resolved } = useMotionMode();
  const [prefilledEstimate, setPrefilledEstimate] = useState<EstimateSelection | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | null>(null);

  const handleSelectEstimate = useCallback(
    (estimate: EstimateSelection) => {
      setPrefilledEstimate(estimate);
      setPreselectedTopic(null);
      navigate('/', 'contact');
    },
    [navigate]
  );

  const handleSelectTopic = useCallback(
    (topic: string) => {
      setPreselectedTopic(topic);
      setPrefilledEstimate(null);
      navigate('/', 'contact');
    },
    [navigate]
  );

  const handleSelectTier = useCallback(
    (tierId: 'grassroots' | 'agency' | 'premier-league') => {
      const tier = CLIENT_TIERS.find((item) => item.id === tierId);
      handleSelectTopic(tier ? `${tier.label} tier stack` : tierId);
    },
    [handleSelectTopic]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefilledEstimate(null);
    setPreselectedTopic(null);
  }, []);

  const routeTransition =
    resolved === 'lite'
      ? { duration: 0.01 }
      : { duration: 0.24, ease: EASE_OUT_EXPO };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion={resolved === 'lite' ? 'always' : 'user'}>
        <div className="min-h-screen bg-obsidian text-ink antialiased selection:bg-accent-emerald/25 selection:text-ink">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-control)] focus:bg-accent-emerald focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent"
          >
            Skip to main content
          </a>

          <Navbar route={route} navigate={navigate} />

          <main id="main-content" className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={route}
                initial={resolved === 'lite' ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={resolved === 'lite' ? undefined : { opacity: 0 }}
                transition={routeTransition}
              >
                {route === '/' && (
                  <>
                    <HeroSection onNavigate={navigate} />
                    <MarqueeStrip />
                    <ServicePillars onExploreSolutions={() => navigate('/solutions')} />
                    <AiSuiteExplorer
                      onBookDemo={(moduleTitle) =>
                        handleSelectTopic(moduleTitle ?? 'Software-only AI suite')
                      }
                    />
                    <TierShowcase onSelectTier={handleSelectTier} />
                    <SustainabilityPerfSection />
                    <CaseStudies compact onViewAll={() => navigate('/work')} />
                    <RoiEstimator onSelectEstimate={handleSelectEstimate} />
                    <ContactSection
                      prefilledEstimate={prefilledEstimate}
                      preselectedTopic={preselectedTopic}
                      onClearPrefill={handleClearPrefill}
                    />
                  </>
                )}

                {route === '/solutions' && (
                  <Suspense fallback={<PageLoader />}>
                    <SolutionsPage navigate={navigate} onSelectTopic={handleSelectTopic} />
                  </Suspense>
                )}

                {route === '/work' && (
                  <Suspense fallback={<PageLoader />}>
                    <WorkPage navigate={navigate} onSelectEstimate={handleSelectEstimate} />
                  </Suspense>
                )}

                {route === '/company' && (
                  <Suspense fallback={<PageLoader />}>
                    <CompanyPage navigate={navigate} />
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
