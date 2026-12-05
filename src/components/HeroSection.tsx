import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { m } from 'motion/react';
import { HERO_CONTENT } from '../data/siteContent';
import { FADE_UP, STAGGER } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { ChatbotSandbox } from './ChatbotSandbox';
import { TacticalPitchVisual } from './TacticalPitchVisual';

export interface HeroSectionProps {
  onNavigate: (path: AppRoute, sectionId?: string) => void;
}

const headline = HERO_CONTENT.headline.split('. ')[0];
const firstSpace = headline.indexOf(' ');

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { resolved } = useMotionMode();

  function openConsole() {
    onNavigate('/', 'live-console');
    document.getElementById('live-console')?.focus({ preventScroll: true });
  }

  return (
    <section className="editorial-grid-bg pitch-glow-bg pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-[clamp(56px,6.5vw,96px)]">
      <div className="mx-auto grid max-w-[var(--container-max)] items-start gap-6 px-[var(--gutter)] lg:grid-cols-12 lg:gap-x-8 lg:gap-y-5">
        <m.div
          variants={STAGGER}
          initial={resolved === 'lite' ? false : 'hidden'}
          animate="show"
          className="min-w-0 lg:col-span-6"
        >
          <m.p variants={FADE_UP} className="eyebrow mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-accent-emerald/20 bg-carbon/75 px-3 py-2 tracking-[0.12em] sm:mb-5">
            <span className="pitch-pulse size-1.5 shrink-0 bg-accent-emerald" aria-hidden="true" />
            {HERO_CONTENT.badge}
          </m.p>

          <m.h1 variants={STAGGER} className="font-display text-[length:min(var(--text-display-xl),12vw)] leading-[0.96] font-bold tracking-[-0.03em] text-ink lg:text-[length:min(var(--text-display-xl),6vw,5rem)]">
            <m.span variants={FADE_UP} className="block">{headline.slice(0, firstSpace)}{' '}</m.span>
            <m.span variants={FADE_UP} className="block text-accent-text">{headline.slice(firstSpace + 1)}.</m.span>
          </m.h1>

          <m.p variants={FADE_UP} className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:mt-5 sm:text-[length:var(--text-body-lg)]">
            Run fan chatbots, sports AI and managed matchday IT on your existing website, video feeds and ticketing systems. Zero proprietary hardware or lock-in.
          </m.p>

          <m.div variants={FADE_UP} className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
            <button
              type="button"
              onClick={openConsole}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] bg-accent-emerald px-4 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover"
            >
              Try Live AI Console <ArrowDown size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/', 'ai-suite')}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-hairline-strong bg-obsidian/50 px-4 text-sm font-semibold text-ink hover:border-accent-emerald/40"
            >
              Explore Zero-Hardware Suite <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </m.div>

          <m.dl variants={FADE_UP} className="mt-6 grid grid-cols-2 gap-3 border-t border-hairline pt-4 sm:grid-cols-4 sm:gap-2">
            {HERO_CONTENT.kpis.map(({ label, value }) => (
              <div key={label} className="flex min-w-0 flex-col-reverse gap-1">
                <dt className="text-[11px] leading-tight text-ink-muted">{label}</dt>
                <dd className={`font-mono-tech text-lg leading-tight font-semibold tracking-tight ${value === '-68%' ? 'text-accent-amber' : 'text-ink'}`}>
                  {value}
                </dd>
              </div>
            ))}
          </m.dl>
        </m.div>

        <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <ChatbotSandbox />
        </div>

        <div className="min-w-0 lg:col-span-6 lg:col-start-1 lg:row-start-2">
          <TacticalPitchVisual />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
