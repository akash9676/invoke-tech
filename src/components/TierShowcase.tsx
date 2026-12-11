import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { CLIENT_TIERS, type ClientTierId } from '../data/siteContent';
import { EASE_LUXURY, SPRING_SMOOTH } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export interface TierShowcaseProps {
  onSelectTier?: (tierId: ClientTierId) => void;
}

export function TierShowcase({ onSelectTier }: TierShowcaseProps) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const { reduced } = useSmoothMotion();
  const tier = CLIENT_TIERS[index];

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let target: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = (current + 1) % CLIENT_TIERS.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        target = (current - 1 + CLIENT_TIERS.length) % CLIENT_TIERS.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = CLIENT_TIERS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setIndex(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <section id="tiers" aria-labelledby="tiers-title" className="cv-auto bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Partner tiers</p>
        <h2
          id="tiers-title"
          className="font-display max-w-[22ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          Built for every tier of{' '}
          <span className="text-accent-text">the game.</span>
        </h2>

        <div
          role="tablist"
          aria-label="Organization level"
          className="mt-9 grid gap-3 sm:grid-cols-3"
        >
          {CLIENT_TIERS.map((item, i) => {
            const active = i === index;
            return (
              <button
                type="button"
                key={item.id}
                id={id + item.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                aria-selected={active}
                aria-controls={id + '-panel'}
                tabIndex={active ? 0 : -1}
                onKeyDown={(event) => navigateTabs(event, i)}
                onClick={() => setIndex(i)}
                className={
                  'relative isolate min-h-14 rounded-[var(--radius-card)] border px-5 py-4 text-left transition-colors ' +
                  (active
                    ? 'border-accent-lime/45 text-ink'
                    : 'border-hairline bg-carbon/60 text-ink-muted hover:border-hairline-strong hover:text-ink')
                }
              >
                {active && (
                  reduced ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-card)] bg-elevated"
                    />
                  ) : (
                    <m.span
                      aria-hidden="true"
                      layoutId="tier-tab"
                      transition={SPRING_SMOOTH}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-card)] bg-elevated"
                    />
                  )
                )}
                <span className="block text-base font-semibold">{item.label}</span>
                <span className={'mt-1 block text-xs ' + (active ? 'text-accent-text' : 'text-ink-muted')}>
                  {item.engagementModel} · {item.launchTime}
                </span>
              </button>
            );
          })}
        </div>

        <SpotlightCard className="mt-5 bg-carbon p-6 sm:p-8 lg:p-10">
          <div
            role="tabpanel"
            tabIndex={0}
            id={id + '-panel'}
            aria-labelledby={id + tier.id}
            className="min-h-[260px]"
          >
            <AnimatePresence mode="wait">
              <m.div
                key={tier.id}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_LUXURY }}
                className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]"
              >
                <div>
                  <p className="eyebrow">{tier.audience}</p>
                  <h3 className="font-display mt-3 max-w-[19ch] text-[length:var(--text-display-md)] font-semibold leading-tight text-ink">
                    {tier.headline}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{tier.summary}</p>
                  {onSelectTier && (
                    <button
                      type="button"
                      onClick={() => onSelectTier(tier.id)}
                      className="btn-primary mt-7"
                    >
                      Discuss your build
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div>
                  <dl className="divide-y divide-[var(--border-subtle)] border-y border-hairline">
                    {tier.deliverables.map((item) => (
                      <div key={item.category} className="grid gap-1.5 py-4 sm:grid-cols-[8.5rem_1fr]">
                        <dt className="text-sm font-semibold text-ink">{item.category}</dt>
                        <dd className="text-sm leading-relaxed text-ink-muted">{item.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

export default TierShowcase;
