import { useId, useState } from 'react';
import { ArrowRight, Layers3, MessagesSquare, Minus, Plus, Server } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { SERVICE_PILLARS, type ServicePillar, type ServicePillarDemo } from '../data/siteContent';
import { useMotionMode } from '../lib/perf';

export interface ServicePillarsProps {
  onExploreSolutions?: () => void;
}

const icons = { 'ai-chatbots': MessagesSquare, 'ai-as-a-service': Layers3, 'it-as-a-service': Server };

function Example({ demo }: { demo: ServicePillarDemo }) {
  const [index, setIndex] = useState(0);
  const items =
    demo.kind === 'channels' ? demo.channels : demo.kind === 'pipeline' ? demo.stages : demo.scenarios;
  return (
    <div className="mt-4 border-t border-hairline pt-4">
      <div role="group" aria-label="Example options" className="flex flex-wrap gap-1">
        {items.map((item, i) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="min-h-9 rounded px-2 text-xs text-ink-muted aria-pressed:bg-ink-deep aria-pressed:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-3 text-sm leading-relaxed text-ink-muted">
        {demo.kind === 'channels' && (
          <p>{demo.channels[index].resolution} of sample inquiries resolved in this channel.</p>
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
            <p>{demo.scenarios[index].requests} requests per second in this example.</p>
          </>
        )}
      </div>
    </div>
  );
}

function PillarCard({ pillar }: { pillar: ServicePillar }) {
  const [expanded, setExpanded] = useState(false);
  const { resolved } = useMotionMode();
  const id = useId();
  const Icon = icons[pillar.id];
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-hairline-strong bg-pure p-6 sm:p-8">
      <Icon aria-hidden="true" size={27} strokeWidth={1.5} className="text-accent-text" />
      <h3 className="font-display mt-7 text-2xl font-semibold leading-tight">{pillar.title}</h3>
      <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-ink-muted">{pillar.description}</p>
      <dl className="mt-auto flex flex-col-reverse pt-8">
        <dt className="mt-1 text-sm text-ink-muted">{pillar.metric.label}</dt>
        <dd className="font-display text-4xl font-semibold tracking-tight">{pillar.metric.value}</dd>
      </dl>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accent-text"
      >
        {expanded ? 'Close example' : 'See live example'}
        {expanded ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {expanded && (
            <m.div
              initial={resolved === 'lite' ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.2 }}
            >
              <Example demo={pillar.demo} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function ServicePillars({ onExploreSolutions }: ServicePillarsProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="light-editorial-band bg-pure">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Our services</p>
        <h2
          id="services-title"
          className="font-display max-w-[20ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          What we build for sport.
        </h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => onExploreSolutions?.()}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text"
        >
          Explore all capabilities <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default ServicePillars;
