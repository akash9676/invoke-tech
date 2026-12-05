import { ArrowDown, ArrowUpRight, Check, Layers3, MessagesSquare, Server } from 'lucide-react';
import { m } from 'motion/react';
import { AiSuiteExplorer } from '../components/AiSuiteExplorer';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { SpotlightCard } from '../components/SpotlightCard';
import { SERVICE_PILLARS, type ServicePillar } from '../data/siteContent';
import { EASE_LUXURY, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import type { AppRoute } from '../lib/router';

export interface ServicesPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
  onSelectTopic: (topic: string) => void;
}

const icons: Record<ServicePillar['id'], typeof MessagesSquare> = {
  'ai-chatbots': MessagesSquare,
  'ai-as-a-service': Layers3,
  'it-as-a-service': Server,
};

export function ServicesPage({ navigate, onSelectTopic }: ServicesPageProps) {
  const { reduced } = useSmoothMotion();

  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">Services &amp; Capabilities</p>
          <h1 className="font-display max-w-[19ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[1.02]">
            Custom chatbots, sports AI &amp;{' '}
            <span className="font-serif-editorial text-accent-text">managed IT.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Every engagement is architected around your club, sports agency, or league systems — from conversational assistants to match analysis and resilient matchday cloud infrastructure.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => navigate('/services', `service-${pillar.id}`)}
                className="btn-outline-luxury"
              >
                {pillar.title}
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </header>

      <section aria-labelledby="service-blueprints-title" className="light-editorial-band cv-auto">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Service architecture</p>
          <h2
            id="service-blueprints-title"
            className="font-display mb-10 max-w-[20ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            Built around your{' '}
            <span className="font-serif-editorial text-accent-text">matchday stack.</span>
          </h2>

          <div className="grid gap-6">
            {SERVICE_PILLARS.map((pillar, index) => {
              const Icon = icons[pillar.id];
              return (
                <m.div
                  key={pillar.id}
                  id={`service-${pillar.id}`}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: reduced ? 0 : 0.52,
                    delay: reduced ? 0 : index * 0.06,
                    ease: EASE_LUXURY,
                  }}
                >
                  <SpotlightCard className="p-6 sm:p-8 lg:p-10">
                    <article className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                      <div>
                        <div className="flex items-center gap-3">
                          <Icon aria-hidden="true" size={22} strokeWidth={1.6} className="text-accent-text" />
                          <span className="font-mono-tech text-xs font-medium text-ink-muted">
                            0{index + 1} · {pillar.metric.value} {pillar.metric.label.toLowerCase()}
                          </span>
                        </div>

                        <h3 className="font-display mt-5 text-[length:var(--text-display-md)] font-semibold leading-tight text-ink">
                          {pillar.title}
                        </h3>
                        <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted">
                          {pillar.deepDive.overview}
                        </p>

                        <button
                          type="button"
                          onClick={() => onSelectTopic(pillar.title)}
                          className="btn-luxury mt-7"
                        >
                          Discuss {pillar.title}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex flex-col justify-between gap-6">
                        <div>
                          <p className="eyebrow mb-3">What we deliver</p>
                          <ul className="space-y-3 border-t border-hairline pt-4">
                            {pillar.deepDive.capabilities.map((capability) => (
                              <li key={capability} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                                <span>{capability}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-hairline pt-4">
                          <p className="mb-2.5 text-xs font-medium text-ink-muted">Typical system integrations</p>
                          <ul className="flex flex-wrap gap-2">
                            {pillar.deepDive.integrations.map((integration) => (
                              <li
                                key={integration}
                                className="rounded-full border border-hairline bg-stone/80 px-3 py-1 text-xs font-medium text-ink"
                              >
                                {integration}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      <AiSuiteExplorer onRequestBuild={(topic) => onSelectTopic(topic ?? 'Custom Sports AI')} />

      <ClosingCtaBand
        tone="light"
        headline="Have a specific workflow in"
        highlight="mind?"
        description="Tell our engineers which systems you run today and what you want to automate or scale across your organization."
        ctaLabel="Contact Us"
        onAction={() => navigate('/contact')}
      />
    </>
  );
}

export default ServicesPage;
