import { useState } from 'react';
import { ArrowDown, Braces, Cable, Globe2, Leaf, Minus, Plus, ShieldCheck, Users } from 'lucide-react';
import { m } from 'motion/react';
import { ContactSection } from '../components/ContactSection';
import { SustainabilityPerfSection } from '../components/SustainabilityPerfSection';
import { COMPANY_PRINCIPLES, FAQ_ITEMS } from '../data/siteContent';
import type { AppRoute } from '../lib/router';

export interface CompanyPageProps {
  navigate: (path: AppRoute, sectionId?: string) => void;
}

const principleIcons = [Cable, Braces, Globe2, ShieldCheck, Leaf, Users];

export function CompanyPage({ navigate }: CompanyPageProps) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  return (
    <>
      <header className="editorial-grid-bg bg-obsidian text-ink">
        <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-4">Company / Engineering</p>
          <h1 className="font-display max-w-[16ch] text-[length:var(--text-display-xl)] font-bold leading-[0.98]">
            Software-First <span className="text-accent-text">Sports Intelligence.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
            Invoke Tech builds sports software that runs on what clubs already own. A volunteer with a
            smartphone and a league with a broadcast feed can use the same intelligence platform.
          </p>
          <button
            onClick={() => navigate('/company', 'principles')}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
          >
            Our engineering principles <ArrowDown size={16} />
          </button>
        </div>
      </header>
      <section id="principles" aria-labelledby="principles-title" className="light-editorial-band cv-auto">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
          <p className="eyebrow mb-3">Engineering principles</p>
          <h2
            id="principles-title"
            className="font-display mb-7 text-[length:var(--text-display-lg)] font-bold leading-none"
          >
            How we build<span className="text-accent-text">.</span>
          </h2>
          <div className="grid gap-[var(--module-gap)] sm:grid-cols-2 lg:grid-cols-12">
            {COMPANY_PRINCIPLES.map((principle, i) => {
              const Icon = principleIcons[i] ?? Braces;
              return (
                <article
                  key={principle.id}
                  className={
                    'tactical-card tactical-card--static p-6 ' +
                    (i === 0 || i === 4
                      ? 'lg:col-span-5'
                      : i === 2 || i === 5
                        ? 'lg:col-span-3'
                        : 'lg:col-span-4')
                  }
                >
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
            <p className="eyebrow mb-3">Deployment FAQ</p>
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
                  {openQuestion === i && (
                    <m.p
                      initial={{ opacity: 0, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pb-5 text-sm leading-relaxed text-ink-muted"
                    >
                      {item.answer}
                    </m.p>
                  )}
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
