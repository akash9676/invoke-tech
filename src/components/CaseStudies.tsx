import { useId, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { CASE_STUDIES, type CaseStudy, type CaseStudyCategory } from '../data/siteContent';
import { SPRING_SNAPPY } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';

export interface CaseStudiesProps {
  compact?: boolean;
  onViewAll?: () => void;
}

const filters: ('All' | CaseStudyCategory)[] = ['All', 'Chatbots', 'AIaaS', 'ITaaS'];

function CaseCard({ study }: { study: CaseStudy }) {
  const [expanded, setExpanded] = useState(false);
  const { resolved } = useMotionMode();
  const id = useId();
  return (
    <article className="flex min-w-0 flex-col border-t border-hairline-strong pt-5">
      <p className="text-sm font-medium text-ink-muted">{study.clientArchetype}</p>
      <dl className="my-7 flex flex-col-reverse">
        <dt className="mt-1 text-xs text-ink-muted">{study.metric.label}</dt>
        <dd className="font-display text-5xl font-semibold tracking-tight text-accent-text">
          {study.metric.value}
        </dd>
      </dl>
      <h3 className="font-display max-w-[23ch] text-2xl font-semibold leading-tight">{study.title}</h3>
      <p className="mb-4 mt-3 max-w-[50ch] leading-relaxed text-ink-muted">{study.summary}</p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold"
      >
        {expanded ? 'Close brief' : 'Read brief'}{' '}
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
              <p className="mt-2 border-l-2 border-accent-emerald/55 pl-4 text-sm leading-relaxed text-ink-muted">
                {study.brief}
              </p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function CaseStudies({ compact = false, onViewAll }: CaseStudiesProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const { resolved } = useMotionMode();
  const studies = compact
    ? CASE_STUDIES.slice(0, 3)
    : CASE_STUDIES.filter((study) => filter === 'All' || study.category === filter);
  return (
    <section
      id="work"
      aria-labelledby="case-title"
      className={compact ? 'bg-carbon text-ink' : 'light-editorial-band bg-pure'}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Selected outcomes</p>
        <h2
          id="case-title"
          className="font-display text-[length:var(--text-display-lg)] font-semibold leading-tight"
        >
          From the touchline to the ticket office.
        </h2>
        <p className="mt-3 leading-relaxed text-ink-muted">
          Representative briefs and illustrative outcomes for sports organisations.
        </p>
        {!compact && (
          <div role="group" aria-label="Filter case studies" className="mt-6 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={
                  'relative min-h-10 rounded-full border border-hairline-strong px-4 text-sm ' +
                  (filter === item ? 'text-white' : 'text-ink-muted')
                }
              >
                {filter === item && (
                  <m.span
                    aria-hidden="true"
                    layoutId="case-filter"
                    transition={resolved === 'lite' ? { duration: 0 } : SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-ink-deep"
                  />
                )}
                <span className="relative">{item}</span>
              </button>
            ))}
          </div>
        )}
        <div className={'mt-8 grid gap-8 lg:gap-10 ' + (compact ? 'lg:grid-cols-3' : 'md:grid-cols-2')}>
          {studies.map((study) => (
            <CaseCard key={study.id} study={study} />
          ))}
        </div>
        {compact && (
          <button
            type="button"
            onClick={() => onViewAll?.()}
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text"
          >
            View all outcomes <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

export default CaseStudies;
