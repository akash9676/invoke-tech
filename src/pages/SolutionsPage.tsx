import { ArrowDown, ArrowUpRight, Workflow } from 'lucide-react';
import { AiSuiteExplorer } from '../components/AiSuiteExplorer';
import { ChatbotSandbox } from '../components/ChatbotSandbox';
import { ServicePillars } from '../components/ServicePillars';
import { TierShowcase } from '../components/TierShowcase';
import { CLIENT_TIERS } from '../data/siteContent';
import type { AppRoute } from '../lib/router';

export interface SolutionsPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
  onSelectTopic: (topic: string) => void;
}

export function SolutionsPage({ navigate, onSelectTopic }: SolutionsPageProps) {
  function configure(topic: string) {
    onSelectTopic(topic);
    navigate('/', 'contact');
  }
  return (
    <>
      <header className="editorial-grid-bg bg-obsidian text-ink">
        <div className="relative mx-auto grid max-w-[var(--container-max)] items-end gap-8 px-[var(--gutter)] py-[var(--section-y)] md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="eyebrow mb-4">Solutions / Software architecture</p>
            <h1 className="font-display max-w-[16ch] text-[length:var(--text-display-xl)] font-bold leading-[0.98]">
              Sports intelligence, <span className="text-accent-text">software first.</span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
              Connect fan services, match analysis and managed IT to your existing website, video feeds and
              APIs.
            </p>
            <button
              onClick={() => navigate('/solutions', 'ai-suite')}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-emerald px-4 text-sm font-semibold text-on-accent"
            >
              Explore the modules <ArrowDown size={16} />
            </button>
          </div>
          <div className="border-l border-accent-emerald/50 pl-5">
            <Workflow size={26} className="mb-3 text-accent-cyan" />
            <h2 className="font-display text-xl font-semibold">Deployment architecture</h2>
            <ol className="font-mono-tech mt-3 space-y-2 text-sm text-ink-muted">
              <li>Existing feeds &amp; APIs</li>
              <li>Cloud AI modules</li>
              <li>Club and fan applications</li>
            </ol>
          </div>
        </div>
      </header>
      <ServicePillars />
      <AiSuiteExplorer onBookDemo={(title) => configure(title ?? 'Software-only AI modules')} />
      <section id="sandbox" className="cv-auto bg-obsidian text-ink" aria-labelledby="solution-console">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Interactive demo</p>
          <h2
            id="solution-console"
            className="font-display mb-6 text-[length:var(--text-display-lg)] font-semibold leading-none"
          >
            Try the fan concierge<span className="text-accent-text">.</span>
          </h2>
          <ChatbotSandbox compact />
        </div>
      </section>
      <TierShowcase
        onSelectTier={(id) =>
          configure(CLIENT_TIERS.find((tier) => tier.id === id)?.label ?? 'Tier configuration')
        }
      />
      <div className="bg-carbon text-ink">
        <div className="mx-auto flex max-w-[var(--container-max)] flex-wrap items-center justify-between gap-5 px-[var(--gutter)] py-10">
          <p className="font-display text-2xl">Discuss your integration with Invoke Tech.</p>
          <button
            onClick={() => navigate('/', 'contact')}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text"
          >
            Contact the team <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </>
  );
}

export default SolutionsPage;
