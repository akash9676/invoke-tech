import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AiSuiteExplorer } from '../components/AiSuiteExplorer';
import { ChatbotSandbox } from '../components/ChatbotSandbox';
import { ServicePillars } from '../components/ServicePillars';
import { TacticalPitchVisual } from '../components/TacticalPitchVisual';
import { TierShowcase } from '../components/TierShowcase';
import { CLIENT_TIERS } from '../data/siteContent';
import type { PersonaId } from '../data/chatbotEngine';
import type { AppRoute } from '../lib/router';

export interface SolutionsPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
  onSelectTopic: (topic: string) => void;
}

export function SolutionsPage({ navigate, onSelectTopic }: SolutionsPageProps) {
  const [externalPrompt, setExternalPrompt] = useState<{
    personaId: PersonaId;
    prompt: string;
    nonce: number;
  } | null>(null);
  function tryModule(personaId: PersonaId, prompt: string) {
    setExternalPrompt((previous) => ({ personaId, prompt, nonce: (previous?.nonce ?? 0) + 1 }));
    navigate('/solutions', 'solution-example');
  }
  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">Solutions</p>
          <h1 className="font-display max-w-[18ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[0.98]">
            Sports AI for the way <span className="text-accent-text">your team works.</span>
          </h1>
          <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-ink-muted">
            We connect fan services, match analysis and managed IT to the website and systems you already run.
          </p>
          <button
            type="button"
            onClick={() => navigate('/solutions', 'services')}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
          >
            Explore our services <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </header>
      <ServicePillars onExploreSolutions={() => navigate('/solutions', 'ai-suite')} />
      <section id="sandbox" className="bg-carbon text-ink" aria-labelledby="solution-console">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Architecture &amp; live examples</p>
          <h2
            id="solution-console"
            className="font-display max-w-[24ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            See how your systems connect.
          </h2>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-ink-muted">
            Choose a service on the pitch to try a question from a supporter, agent or club team.
          </p>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <TacticalPitchVisual onTryModule={tryModule} />
            <div id="solution-example" className="min-w-0">
              <ChatbotSandbox compact externalPrompt={externalPrompt} />
            </div>
          </div>
        </div>
      </section>
      <AiSuiteExplorer onBookDemo={(title) => onSelectTopic(title ?? 'Custom sports AI')} />
      <TierShowcase
        onSelectTier={(id) =>
          onSelectTopic(CLIENT_TIERS.find((item) => item.id === id)?.label ?? 'Custom engagement')
        }
      />
    </>
  );
}

export default SolutionsPage;
