import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { CLIENT_TIERS, type ClientTierId } from '../data/siteContent';
import { SPRING_SNAPPY } from '../lib/motionPresets';

import { useMotionMode } from '../lib/perf';

export interface TierShowcaseProps {
  onSelectTier?: (tierId: ClientTierId) => void;
}

export function TierShowcase({
  onSelectTier = () => document.getElementById('contact')?.scrollIntoView(),
}: TierShowcaseProps) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const { resolved } = useMotionMode();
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
    <section id="tiers" aria-labelledby="tiers-title" className="light-editorial-band bg-pure">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Ways to work together</p>
        <h2
          id="tiers-title"
          className="font-display text-[length:var(--text-display-lg)] font-semibold leading-tight"
        >
          A brief shaped around your team.
        </h2>
        <div role="tablist" aria-label="Choose your organisation" className="mt-8 grid gap-2 sm:grid-cols-3">
          {CLIENT_TIERS.map((item, i) => (
            <button
              type="button"
              key={item.id}
              id={id + item.id}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              role="tab"
              aria-selected={i === index}
              aria-controls={id + '-panel'}
              tabIndex={i === index ? 0 : -1}
              onKeyDown={(event) => navigateTabs(event, i)}
              onClick={() => setIndex(i)}
              className={
                'relative min-w-0 rounded-lg border border-hairline-strong p-4 text-left sm:p-5 ' +
                (index === i ? 'text-white' : 'text-ink')
              }
            >
              {index === i && (
                <m.span
                  aria-hidden="true"
                  layoutId="tier-tab"
                  transition={resolved === 'lite' ? { duration: 0 } : SPRING_SNAPPY}
                  className="absolute inset-0 rounded-lg bg-ink-deep"
                />
              )}
              <span className="relative block font-semibold">{item.label}</span>
              <span
                className={
                  'relative mt-1 block text-xs leading-relaxed ' +
                  (i === index ? 'text-white/85' : 'text-ink-muted')
                }
              >
                {item.engagementModel} · {item.launchTime}
              </span>
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={id + '-panel'}
          aria-labelledby={id + tier.id}
          tabIndex={0}
          className="mt-8 border-t border-hairline pt-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={tier.id}
              initial={resolved === 'lite' ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.16 }}
              className="grid gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div>
                <h3 className="font-display max-w-[21ch] text-3xl font-semibold leading-tight sm:text-4xl">
                  {tier.headline}
                </h3>
                <p className="mt-4 max-w-[48ch] leading-relaxed text-ink-muted">{tier.summary}</p>
                <button
                  type="button"
                  onClick={() => onSelectTier?.(tier.id)}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-deep px-5 text-sm font-semibold text-white"
                >
                  Start a Conversation <ArrowUpRight aria-hidden="true" size={16} />
                </button>
              </div>
              <dl className="divide-y divide-hairline">
                {tier.deliverables.map((item) => (
                  <div
                    key={item.category}
                    className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-4"
                  >
                    <dt className="font-semibold">{item.category}</dt>
                    <dd className="text-sm leading-relaxed text-ink-muted">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default TierShowcase;
