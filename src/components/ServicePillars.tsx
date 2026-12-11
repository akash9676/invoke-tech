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
    <section id="services" aria-labelledby="services-title">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="services-title" className="headline text-[length:var(--text-display-lg)]">
            Our services
          </h2>
          <button type="button" onClick={() => onExploreService()} className="text-link">
            View all services <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="service-list">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = icons[pillar.id];
            return (
              <article key={pillar.id} className="service-card">
                <Icon aria-hidden="true" size={28} strokeWidth={1.6} className="text-accent-text" />
                <h3 className="mt-5 text-[length:var(--text-display-md)] font-medium tracking-tight">
                  <button type="button" onClick={() => onExploreService(pillar.id)}>
                    {pillar.title}
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </button>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
