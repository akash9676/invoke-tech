import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CaseStudies } from '../components/CaseStudies';
import { RoiEstimator, type EstimateSelection } from '../components/RoiEstimator';
import type { AppRoute } from '../lib/router';

export interface WorkPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
  onSelectEstimate: (estimate: EstimateSelection) => void;
}

export function WorkPage({ navigate, onSelectEstimate }: WorkPageProps) {
  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">Our work</p>
          <h1 className="font-display max-w-[17ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[0.98]">
            Matchday operations <span className="text-accent-text">in practice.</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-muted">
            Explore how a club handles a ticket drop, an agency values sponsor exposure and an academy turns
            phone footage into tactical clips.
          </p>
          <button
            type="button"
            onClick={() => navigate('/work', 'work')}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
          >
            Explore the outcomes <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </header>
      <CaseStudies />
      <RoiEstimator onSelectEstimate={onSelectEstimate} />
      <section className="cv-auto bg-obsidian text-ink">
        <div className="mx-auto flex max-w-[var(--container-max)] flex-wrap items-center justify-between gap-6 px-[var(--gutter)] py-16">
          <h2 className="font-display text-[length:var(--text-display-md)] font-semibold leading-tight">
            What would make a difference on your next matchday?
          </h2>
          <button
            type="button"
            onClick={() => navigate('/', 'contact')}
            className="inline-flex items-center gap-3 rounded-lg bg-accent-emerald px-5 py-3 text-sm font-semibold text-on-accent"
          >
            Start a Project <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}

export default WorkPage;
