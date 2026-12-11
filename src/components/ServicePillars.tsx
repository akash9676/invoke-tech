import { ArrowRight, ArrowUpRight, ScanLine, MessagesSquare, Server } from 'lucide-react';
import { SERVICE_PILLARS, type ServicePillar } from '../data/siteContent';

interface ServicePillarsProps {
  onExploreService: (serviceId?: ServicePillar['id']) => void;
}

const icons = {
  'ai-chatbots': MessagesSquare,
  'ai-as-a-service': ScanLine,
  'it-as-a-service': Server,
};

export function ServicePillars({ onExploreService }: ServicePillarsProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="light-editorial-band">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="services-title" className="headline text-[length:var(--text-display-lg)]">
            Our services
          </h2>
          <button type="button" onClick={() => onExploreService()} className="text-link">
            View all services <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-9 grid gap-[var(--module-gap)] md:grid-cols-3">
          {SERVICE_PILLARS.map((pillar, index) => {
            const Icon = icons[pillar.id];
            return (
              <article key={pillar.id} className="service-card">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" size={30} strokeWidth={1.7} />
                  <span className="font-mono text-xs">/ 0{index + 1}</span>
                </div>
                <h3 className="mt-10 text-[length:var(--text-display-md)] font-bold leading-tight tracking-tight">
                  <button type="button" onClick={() => onExploreService(pillar.id)}>
                    {pillar.title}
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </button>
                </h3>
                <p className="mt-3 mb-8 text-[15px] leading-relaxed text-ink-muted">{pillar.description}</p>
                <dl className="mt-auto flex flex-col-reverse border-t border-hairline pt-5">
                  <dt className="mt-2 text-sm text-ink-muted">{pillar.metric.label}</dt>
                  <dd className="headline text-4xl">{pillar.metric.value}</dd>
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
