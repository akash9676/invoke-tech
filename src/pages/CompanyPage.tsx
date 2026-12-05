import { useState } from 'react';
import { ArrowDown, Braces, Cable, Globe2, Minus, Plus, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { EngagementProcess } from '../components/EngagementProcess';
import { SpotlightCard } from '../components/SpotlightCard';
import { COMPANY_PRINCIPLES, FAQ_ITEMS } from '../data/siteContent';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';
import type { AppRoute } from '../lib/router';

export interface CompanyPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const principleIcons = [Cable, Braces, Users, Sparkles, ShieldCheck, Globe2];

export function CompanyPage({ navigate }: CompanyPageProps) {
  const { resolved } = useMotionMode();
  const lite = resolved === 'lite';
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">About Invoke Tech</p>
          <h1 className="font-display max-w-[18ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[1.02]">
            Engineering for the{' '}
            <span className="font-serif-editorial text-accent-text">people behind sport.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            We partner with clubs, agencies, and leagues to build custom chatbots, sports AI tools, and reliable matchday IT tailored to their workflows.
          </p>
          <button
            type="button"
            onClick={() => navigate('/about', 'principles')}
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-hairline-strong px-5 text-sm font-semibold text-ink hover:border-accent-gold/50 hover:bg-elevated"
          >
            Our principles
            <ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      <section id="principles" aria-labelledby="principles-title" className="light-editorial-band cv-auto">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Our principles</p>
          <h2
            id="principles-title"
            className="font-display mb-10 text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            How we{' '}
            <span className="font-serif-editorial text-accent-text">build.</span>
          </h2>

          <div className="grid gap-[var(--module-gap)] sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_PRINCIPLES.map((principle, i) => {
              const Icon = principleIcons[i] ?? Braces;
              return (
                <m.div
                  key={principle.id}
                  initial={lite ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: lite ? 0 : 0.5, delay: lite ? 0 : i * 0.05, ease: EASE_OUT_EXPO }}
                  className="flex min-w-0"
                >
                  <SpotlightCard tilt className="w-full p-6 sm:p-7">
                    <article className="flex h-full flex-col">
                      <Icon size={22} aria-hidden="true" className="text-accent-text" />
                      <h3 className="font-display mb-2.5 mt-5 text-xl font-semibold leading-snug text-ink">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{principle.description}</p>
                    </article>
                  </SpotlightCard>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      <EngagementProcess />

      <section id="faq" aria-labelledby="faq-title" className="light-editorial-band cv-auto">
        <div className="mx-auto grid max-w-[var(--container-max)] gap-10 px-[var(--gutter)] py-[var(--section-y)] md:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="eyebrow mb-3">Working with us</p>
            <h2
              id="faq-title"
              className="font-display text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
            >
              Common{' '}
              <span className="font-serif-editorial text-accent-text">questions.</span>
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-hairline">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={openQuestion === i}
                    aria-controls={'faq-answer-' + i}
                    onClick={() => setOpenQuestion(openQuestion === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-ink"
                  >
                    <span>{item.question}</span>
                    {openQuestion === i ? (
                      <Minus className="shrink-0 text-accent-text" size={17} aria-hidden="true" />
                    ) : (
                      <Plus className="shrink-0 text-ink-muted" size={17} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div id={'faq-answer-' + i}>
                  <AnimatePresence initial={false}>
                    {openQuestion === i && (
                      <m.p
                        initial={lite ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={lite ? undefined : { opacity: 0, y: -4 }}
                        transition={lite ? { duration: 0 } : { duration: 0.18, ease: EASE_OUT_EXPO }}
                        className="text-sm leading-relaxed text-ink-muted"
                      >
                        <span className="block pb-5">{item.answer}</span>
                      </m.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand
        headline="Have a project in"
        highlight="mind?"
        description="Speak directly with our engineering team about building custom chatbots, AI tools, or matchday IT for your organisation."
        ctaLabel="Contact Us"
        onAction={() => navigate('/contact')}
      />
    </>
  );
}

export default CompanyPage;
