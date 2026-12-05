import { useId, useState } from 'react';
import { ArrowRight, Layers3, MessagesSquare, Minus, Plus, Server } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { SERVICE_PILLARS, type ServicePillar, type ServicePillarDemo } from '../data/siteContent';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export interface ServicePillarsProps {
  onLearnMore?: () => void;
}

const icons = {
  'ai-chatbots': MessagesSquare,
  'ai-as-a-service': Layers3,
  'it-as-a-service': Server,
};

function Example({ demo }: { demo: ServicePillarDemo }) {
  const [index, setIndex] = useState(0);
  const items =
    demo.kind === 'channels' ? demo.channels : demo.kind === 'pipeline' ? demo.stages : demo.scenarios;
  return (
    <div className="mt-5 border-t border-hairline pt-4">
      <div role="group" aria-label="Example options" className="flex flex-wrap gap-1.5">
        {items.map((item, i) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="min-h-9 rounded-md border border-hairline px-2.5 text-xs font-medium text-ink-muted aria-pressed:border-ink-deep aria-pressed:bg-ink-deep aria-pressed:text-pure"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-3 text-sm leading-relaxed text-ink-muted">
        {demo.kind === 'channels' && (
          <p>{demo.channels[index].resolution} of routine inquiries resolved in this channel.</p>
        )}
        {demo.kind === 'pipeline' && <p>{demo.stages[index].detail}</p>}
        {demo.kind === 'surge' && (
          <>
            <svg viewBox="0 0 180 65" className="my-2 h-16 w-full text-accent-text" aria-hidden="true">
              <path d="M0 62H180" stroke="currentColor" opacity=".22" />
              <polyline
                points={demo.scenarios[index].points
                  .map((value, i) => i * 19 + 3 + ',' + (62 - value * 0.65))
                  .join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <p>{demo.scenarios[index].requests} requests per second during simulated load.</p>
          </>
        )}
      </div>
    </div>
  );
}

function PillarCard({ pillar, index }: { pillar: ServicePillar; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { resolved } = useMotionMode();
  const lite = resolved === 'lite';
  const id = useId();
  const Icon = icons[pillar.id];

  return (
    <m.div
      initial={lite ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: lite ? 0 : 0.55, delay: lite ? 0 : index * 0.08, ease: EASE_OUT_EXPO }}
      className="flex min-w-0"
    >
      <SpotlightCard tilt className="w-full p-6 sm:p-8">
        <article className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-2">
            <Icon aria-hidden="true" size={24} strokeWidth={1.6} className="text-accent-text" />
            <span className="font-mono-tech text-[11px] tracking-widest text-ink-muted">
              0{index + 1}
            </span>
          </div>

          <h3 className="font-display mt-7 text-2xl font-semibold leading-tight text-ink">
            {pillar.title}
          </h3>
          <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-ink-muted">
            {pillar.description}
          </p>

          <dl className="mt-auto flex flex-col-reverse pt-8">
            <dt className="mt-1 text-sm text-ink-muted">{pillar.metric.label}</dt>
            <dd className="font-display text-4xl font-semibold tracking-tight text-ink">
              {pillar.metric.value}
            </dd>
          </dl>

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
            className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accent-text"
          >
            {expanded ? 'Close preview' : 'Preview capability'}
            {expanded ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
          </button>

          <div id={id}>
            <AnimatePresence initial={false}>
              {expanded && (
                <m.div
                  initial={lite ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={lite ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT_EXPO }}
                >
                  <Example demo={pillar.demo} />
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </article>
      </SpotlightCard>
    </m.div>
  );
}

export function ServicePillars({ onLearnMore }: ServicePillarsProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="light-editorial-band cv-auto">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Core disciplines</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="services-title"
            className="font-display max-w-[20ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            What we engineer for{' '}
            <span className="font-serif-editorial text-accent-text">modern sport.</span>
          </h2>
          {onLearnMore && (
            <button
              type="button"
              onClick={onLearnMore}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink hover:text-accent-text"
            >
              About our approach <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-10 grid gap-[var(--module-gap)] lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar, index) => (
            <PillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicePillars;
