import { useState } from 'react';
import { ArrowDown, Braces, Cable, Globe2, Leaf, Minus, Plus, ShieldCheck, Users } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { ContactSection } from '../components/ContactSection';
import { SustainabilityPerfSection } from '../components/SustainabilityPerfSection';
import { COMPANY_PRINCIPLES, FAQ_ITEMS } from '../data/siteContent';
import type { AppRoute } from '../lib/router';

import { useMotionMode } from '../lib/perf';

export interface CompanyPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const principleIcons = [Cable, Braces, Globe2, ShieldCheck, Leaf, Users];

export function CompanyPage({ navigate }: CompanyPageProps) {
  const { resolved } = useMotionMode();
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">Our company</p>
          <h1 className="font-display max-w-[16ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[0.98]">
            Engineering for <span className="text-accent-text">the people behind sport.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
            Invoke Tech works with clubs, agencies and leagues to build fan services, match analysis and
            reliable matchday IT.
          </p>
          <button
            type="button"
            onClick={() => navigate('/company', 'principles')}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
          >
            Our engineering principles <ArrowDown size={16} />
          </button>
        </div>
      </header>
      <section id="principles" aria-labelledby="principles-title" className="light-editorial-band cv-auto">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Our principles</p>
          <h2
            id="principles-title"
            className="font-display mb-7 text-[length:var(--text-display-lg)] font-bold leading-none"
          >
            How we build<span className="text-accent-text">.</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_PRINCIPLES.map((principle, i) => {
              const Icon = principleIcons[i] ?? Braces;
              return (
                <article key={principle.id} className="min-w-0 border-t border-hairline-strong py-5">
                  <Icon size={24} className="text-accent-text" />
                  <h3 className="font-display mb-2 mt-5 text-2xl font-semibold leading-tight">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{principle.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <SustainabilityPerfSection />
      <section id="faq" aria-labelledby="faq-title" className="cv-auto bg-carbon text-ink">
        <div className="mx-auto grid max-w-[var(--container-max)] gap-8 px-[var(--gutter)] py-[var(--section-y)] md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow mb-3">Working with us</p>
            <h2
              id="faq-title"
              className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
            >
              Common questions<span className="text-accent-text">.</span>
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
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
                  >
                    {item.question}
                    {openQuestion === i ? (
                      <Minus className="shrink-0 text-accent-text" size={17} />
                    ) : (
                      <Plus className="shrink-0 text-ink-muted" size={17} />
                    )}
                  </button>
                </h3>
                <div id={'faq-answer-' + i}>
                  <AnimatePresence initial={false}>
                    {openQuestion === i && (
                      <m.p
                        initial={resolved === 'lite' ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.18 }}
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
      <ContactSection />
    </>
  );
}

export default CompanyPage;
