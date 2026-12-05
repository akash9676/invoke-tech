import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Check, Clock3, ShieldCheck } from 'lucide-react';
import { m } from 'motion/react';
import { CLIENT_TIERS, type ClientTierId } from '../data/siteContent';
import { SPRING_SNAPPY } from '../lib/motionPresets';

export interface TierShowcaseProps {
  onSelectTier?: (tierId: ClientTierId) => void;
}

export function TierShowcase({
  onSelectTier = () => document.getElementById('contact')?.scrollIntoView(),
}: TierShowcaseProps) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const tier = CLIENT_TIERS[index];
  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let target: number;
    switch (event.key) {
      case 'ArrowRight':
        target = (current + 1) % CLIENT_TIERS.length;
        break;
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
    <section id="tiers" aria-labelledby="tiers-title" className="light-editorial-band cv-auto">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Deployment tiers</p>
        <h2
          id="tiers-title"
          className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
        >
          Built for your level<span className="text-accent-text">.</span>
        </h2>
        <div
          role="tablist"
          aria-label="Organization tier"
          className="mt-8 flex flex-wrap gap-1 border-b border-hairline-strong pb-2"
        >
          {CLIENT_TIERS.map((item, i) => (
            <button
              key={item.id}
              id={id + item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              aria-selected={i === index}
              aria-controls={id + '-panel'}
              tabIndex={i === index ? 0 : -1}
              onKeyDown={(event) => navigateTabs(event, i)}
              onClick={() => setIndex(i)}
              className={
                'relative rounded-lg px-3 py-3 text-left text-sm font-semibold sm:px-5 ' +
                (index === i ? 'text-white' : 'text-ink-muted')
              }
            >
              <span className="relative z-10">{item.label}</span>
              {index === i && (
                <m.span
                  layoutId="tier-tab"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-lg bg-ink-deep"
                />
              )}
            </button>
          ))}
        </div>
        <article
          role="tabpanel"
          tabIndex={0}
          id={id + '-panel'}
          aria-labelledby={id + tier.id}
          className="tactical-card tactical-card--static mt-5 grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:p-10"
        >
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-accent-text">
              Tier {String(index + 1).padStart(2, '0')} / 03
            </p>
            <h3 className="font-display mt-4 max-w-[18ch] text-[length:var(--text-display-md)] font-semibold leading-tight">
              {tier.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{tier.summary}</p>
            <div className="mt-6 border-l-2 border-accent-emerald-deep pl-4">
              <p className="font-mono-tech text-3xl font-semibold">{tier.highlightMetric.value}</p>
              <p className="text-xs text-ink-muted">{tier.highlightMetric.label}</p>
            </div>
            <button
              onClick={() => onSelectTier(tier.id)}
              className="mt-6 inline-flex items-center gap-3 rounded-lg bg-accent-emerald px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover"
            >
              Configure This Tier <ArrowUpRight size={16} />
            </button>
          </div>
          <div>
            <dl className="divide-y divide-[var(--border-subtle)] border-y border-hairline">
              {tier.deliverables.map((item) => (
                <div key={item.category} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="flex items-start gap-2 text-sm font-semibold">
                    <Check className="mt-0.5 shrink-0 text-accent-text" size={16} />
                    {item.category}
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
            <h4 className="font-mono-tech mt-5 text-xs uppercase tracking-wide text-ink-muted">
              Architecture stack
            </h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {tier.architectureStack.map((item) => (
                <li key={item} className="rounded border border-hairline-strong px-2 py-1 text-xs">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-sm">
              <Clock3 size={16} className="shrink-0 text-accent-text" />
              Launch in {tier.launchTime}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              <ShieldCheck size={16} className="shrink-0 text-accent-text" />
              {tier.sla}
            </p>
          </div>
        </article>
        <div className="mt-6 grid gap-4 border-t border-hairline-strong pt-5 sm:grid-cols-3">
          {CLIENT_TIERS.map((item) => (
            <div key={item.id} className="border-l-2 border-hairline-strong pl-3">
              <h4 className="text-sm font-semibold">{item.label}</h4>
              <p className="font-mono-tech my-1 text-sm text-accent-text">{item.startingPrice}</p>
              <p className="text-xs text-ink-muted">{item.launchTime} to launch</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TierShowcase;
