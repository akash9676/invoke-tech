import { useId, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { CASE_STUDIES, type CaseStudy, type CaseStudyCategory } from '../data/siteContent';
import { SPRING_SNAPPY } from '../lib/motionPresets';

export interface CaseStudiesProps {
  compact?: boolean;
  onViewAll?: () => void;
}

const filters: ('All' | CaseStudyCategory)[] = ['All', 'Chatbots', 'AIaaS', 'ITaaS'];

function CaseCard({ study }: { study: CaseStudy }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  return (
    <article className="tactical-card tactical-card--static flex min-w-0 flex-col p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono-tech rounded bg-ink-deep px-2 py-1 text-[10px] uppercase tracking-wide text-white">
          {study.category}
        </span>
        <span className="rounded border border-hairline-strong px-2 py-1 text-[11px] text-ink-muted">
          {study.clientArchetype}
        </span>
      </div>
      <h3 className="font-display mt-5 max-w-[24ch] text-[length:var(--text-display-sm)] font-semibold leading-tight">
        {study.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{study.challenge}</p>
      <dl className="my-5 grid grid-cols-2 gap-4 border-y border-hairline py-5">
        {study.kpis.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-xs text-ink-muted">{stat.label}</dt>
            <dd className="font-mono-tech text-2xl font-semibold text-accent-text sm:text-3xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <button
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded(!expanded)}
        className="mt-auto flex min-h-11 items-center justify-between gap-3 text-left text-sm font-semibold"
      >
        Architecture &amp; Deployment Details {expanded ? <Minus size={17} /> : <Plus size={17} />}
      </button>
      <div id={detailsId}>
        <AnimatePresence initial={false}>
          {expanded && (
            <m.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="pt-3"
            >
              <p className="text-sm leading-relaxed text-ink-muted">{study.solution}</p>
              <ul className="my-4 flex flex-wrap gap-1.5">
                {study.stack.map((item) => (
                  <li key={item} className="rounded border border-hairline-strong px-2 py-1 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
              <blockquote className="border-l-2 border-accent-emerald-deep pl-3 text-sm italic leading-relaxed">
                {study.quote}
              </blockquote>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function CaseStudies({ compact = false, onViewAll }: CaseStudiesProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const results = CASE_STUDIES.filter((study) => filter === 'All' || study.category === filter);
  const studies = compact ? results.slice(0, 2) : results;
  return (
    <section id="work" aria-labelledby="case-title" className="light-editorial-band cv-auto">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Work &amp; impact</p>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2
            id="case-title"
            className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
          >
            Inside the deployment<span className="text-accent-text">.</span>
          </h2>
          {onViewAll && (
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-text"
            >
              View all work <ArrowUpRight size={16} />
            </button>
          )}
        </div>
        <p className="mt-4 max-w-2xl text-ink-muted">
          Representative client scenarios across fan services, commercial teams and matchday operations.
        </p>
        <div role="group" aria-label="Filter case studies" className="my-6 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={
                'relative min-h-10 rounded-full border border-hairline-strong px-4 text-sm ' +
                (filter === item ? 'text-white' : 'text-ink-muted')
              }
            >
              <span className="relative z-10">{item}</span>
              {filter === item && (
                <m.span
                  layoutId="case-filter"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-ink-deep"
                />
              )}
            </button>
          ))}
        </div>
        <div className="grid items-start gap-[var(--module-gap)] md:grid-cols-2">
          {studies.map((study) => (
            <CaseCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
