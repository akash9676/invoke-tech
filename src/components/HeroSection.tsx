import type { AppRoute } from '../lib/router';
import { ChatbotSandbox } from './ChatbotSandbox';

export interface HeroSectionProps {
  onNavigate: (path: AppRoute, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="bg-obsidian pt-16 pb-20 lg:py-24" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--gutter)] lg:grid-cols-12 lg:gap-12">
        <div className="hero-enter min-w-0 lg:col-span-6">
          <p className="text-sm font-medium text-ink-muted">Invoke Tech · Sports AI &amp; IT Services</p>
          <h1 id="hero-title" className="font-display mt-5 text-[clamp(2.5rem,5vw,4.125rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-ink">
            Bespoke AI &amp; IT for{' '}
            <span className="block text-accent-text">modern sports.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            We design, build, and manage custom fan chatbots, sports AI systems, and matchday IT infrastructure for clubs, agencies, and leagues.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/', 'contact')}
              className="min-h-11 rounded-[var(--radius-control)] bg-accent-emerald px-5 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/', 'services')}
              className="min-h-11 rounded-[var(--radius-control)] border border-hairline-strong px-5 text-sm font-semibold text-ink hover:bg-elevated"
            >
              What We Build
            </button>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Partnering with grassroots clubs, sports agencies, and premier leagues.
          </p>
        </div>

        <ChatbotSandbox className="lg:col-span-6" />
      </div>
    </section>
  );
}

export default HeroSection;
