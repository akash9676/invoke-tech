import { ArrowRight, ArrowUpRight, Layers3, MessagesSquare, Server } from 'lucide-react';
import { m } from 'motion/react';
import { SERVICE_PILLARS, type ServicePillar } from '../data/siteContent';
import { EASE_LUXURY, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export interface ServicePillarsProps {
  onExploreService: (serviceId?: ServicePillar['id']) => void;
}

const icons = {
  'ai-chatbots': MessagesSquare,
  'ai-as-a-service': Layers3,
  'it-as-a-service': Server,
};

export function ServicePillars({ onExploreService }: ServicePillarsProps) {
  const { reduced } = useSmoothMotion();

  return (
    <section id="services" aria-labelledby="services-title" className="light-editorial-band cv-auto">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Services overview</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="services-title"
            className="font-display max-w-[20ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            What we engineer for{' '}
            <span className="font-serif-editorial text-accent-text">modern sport.</span>
          </h2>
          <button
            type="button"
            onClick={() => onExploreService()}
            className="btn-outline-luxury"
          >
            View all services
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-[var(--module-gap)] lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar, index) => {
            const Icon = icons[pillar.id];
            return (
              <m.div
                key={pillar.id}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: reduced ? 0 : 0.54,
                  delay: reduced ? 0 : index * 0.08,
                  ease: EASE_LUXURY,
                }}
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

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${pillar.title} highlights`}>
                      {pillar.highlights.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-hairline bg-stone/70 px-2.5 py-1 text-xs font-medium text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-auto flex flex-col-reverse border-t border-hairline pt-6">
                      <dt className="mt-1 text-sm text-ink-muted">{pillar.metric.label}</dt>
                      <dd className="font-display text-4xl font-semibold tracking-tight text-ink">
                        {pillar.metric.value}
                      </dd>
                    </dl>

                    <button
                      type="button"
                      onClick={() => onExploreService(pillar.id)}
                      className="mt-5 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-semibold text-accent-text hover:underline"
                    >
                      Explore details
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </article>
                </SpotlightCard>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicePillars;
