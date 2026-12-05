import { useId, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  ChartNoAxesColumn,
  ChevronRight,
  Film,
  Languages,
  MessagesSquare,
  Search,
  Ticket,
} from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { AI_CATALOG_MODULES, type AiPreviewData } from '../data/siteContent';
import { EASE_LUXURY, SPRING_SMOOTH } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export interface AiSuiteExplorerProps {
  onRequestBuild?: (moduleTitle?: string) => void;
}

const icons = {
  chat: MessagesSquare,
  timeline: Film,
  bars: ChartNoAxesColumn,
  languages: Languages,
  shortlist: Search,
  sparkline: Ticket,
};

function PreviewControls({
  labels,
  index,
  select,
  name,
}: {
  labels: string[];
  index: number;
  select: (i: number) => void;
  name: string;
}) {
  return (
    <div role="group" aria-label={name} className="flex flex-wrap gap-2">
      {labels.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={i === index}
          onClick={() => select(i)}
          className={
            'min-h-9 rounded-md border px-3 text-xs font-medium transition-colors ' +
            (index === i
              ? 'border-accent-gold bg-accent-gold/10 text-accent-text'
              : 'border-hairline-strong text-ink-muted hover:text-ink')
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ModulePreview({ data }: { data: AiPreviewData }) {
  const [index, select] = useState(0);

  switch (data.kind) {
    case 'chat': {
      const end = Math.min(2 + index * 2, data.lines.length);
      return (
        <div>
          <ol className="grid gap-3" aria-live="polite">
            {data.lines.slice(Math.max(0, end - 2), end).map((line, i) => (
              <li
                key={i}
                className={
                  'max-w-[90%] rounded-lg border px-4 py-3 text-sm ' +
                  (line.role === 'user'
                    ? 'justify-self-end border-hairline-strong bg-carbon text-ink'
                    : 'border-accent-gold/30 bg-accent-gold/5 text-ink')
                }
              >
                <span className="font-mono-tech mb-1 block text-[11px] uppercase text-ink-muted">
                  {line.role === 'user' ? 'Client visitor' : 'Invoke assistant'}
                </span>
                {line.text}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => select(end === data.lines.length ? 0 : index + 1)}
            className="mt-4 inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-accent-text"
          >
            {end === data.lines.length ? 'Replay exchange' : 'Continue exchange'}
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      );
    }

    case 'timeline': {
      const event = data.events[index];
      return (
        <div>
          <p className="font-mono-tech mb-4 text-xs text-ink-muted">Match clock · {data.duration}</p>
          <PreviewControls
            name="Match minute"
            labels={data.events.map((item) => item.minute)}
            index={index}
            select={select}
          />
          <div aria-live="polite" className="mt-5 border-l-2 border-accent-gold pl-4">
            <p className="text-xs font-medium tracking-wide text-accent-text uppercase">{event.type}</p>
            <p className="font-display my-1 text-xl font-semibold text-ink">{event.label}</p>
            <p className="font-mono-tech text-sm text-ink-muted">Δ xG {event.xgDelta}</p>
          </div>
        </div>
      );
    }

    case 'bars':
      return (
        <div>
          <div className="grid gap-2" role="group" aria-label="Exposure by placement">
            {data.series.map((item, i) => (
              <button
                type="button"
                key={item.label}
                aria-pressed={index === i}
                onClick={() => select(i)}
                className={
                  'grid min-h-10 grid-cols-[minmax(0,7.5rem)_minmax(1rem,1fr)_2.75rem] items-center gap-3 rounded-md px-2.5 text-left text-xs ' +
                  (i === index ? 'bg-carbon text-ink' : 'text-ink-muted hover:text-ink')
                }
              >
                <span className="truncate">{item.label}</span>
                <span className="h-2 overflow-hidden rounded-full bg-obsidian">
                  <span
                    style={{ width: item.value + '%' }}
                    className={
                      'block h-full rounded-full ' +
                      (i === index ? 'bg-accent-gold' : 'bg-accent-platinum/70')
                    }
                  />
                </span>
                <span className="font-mono-tech text-right">{item.display}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 text-sm text-accent-text">
            {data.series[index].label} · {data.series[index].value}
            {data.unit}
          </p>
        </div>
      );

    case 'languages': {
      const language = data.languages[index];
      return (
        <div>
          <PreviewControls
            name="Recap language"
            labels={data.languages.map((item) => item.code)}
            index={index}
            select={select}
          />
          <div aria-live="polite" className="mt-5 flex items-start gap-4">
            <Languages className="mt-0.5 shrink-0 text-accent-text" size={28} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-accent-text">{language.language}</p>
              <p lang={language.lang} className="font-display mt-1 text-lg leading-snug text-ink">
                {language.recap}
              </p>
            </div>
          </div>
        </div>
      );
    }

    case 'shortlist':
      return (
        <ol className="grid gap-2.5">
          {data.candidates.map((candidate, i) => (
            <li key={candidate.name}>
              <button
                type="button"
                aria-pressed={index === i}
                onClick={() => select(i)}
                className={
                  'flex w-full items-center justify-between gap-4 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ' +
                  (i === index
                    ? 'border-accent-gold/60 bg-accent-gold/10 text-ink'
                    : 'border-hairline bg-carbon/50 text-ink-muted hover:text-ink')
                }
              >
                <span className="min-w-0">
                  <span className="block font-medium text-ink">{candidate.name}</span>
                  <span className="text-xs text-ink-muted">
                    {candidate.league} · {candidate.trait}
                  </span>
                </span>
                <span className="font-mono-tech shrink-0 text-sm font-semibold text-accent-text">
                  {candidate.fitScore}
                </span>
              </button>
            </li>
          ))}
        </ol>
      );

    case 'sparkline': {
      const point = data.points[index];
      const coordinates = data.points
        .map((item, i) => i * 52 + 12 + ',' + (82 - item.value * 0.72))
        .join(' ');
      return (
        <div>
          <svg viewBox="0 0 240 92" className="mb-4 h-24 w-full text-accent-text" aria-hidden="true">
            <path d="M8 82H232" stroke="currentColor" opacity=".18" />
            <polyline points={coordinates} fill="none" stroke="currentColor" strokeWidth="2.2" />
            {data.points.map((item, i) => (
              <circle
                key={item.label}
                cx={i * 52 + 12}
                cy={82 - item.value * 0.72}
                r={i === index ? 5 : 3}
                fill={i === index ? '#F4F3EF' : 'currentColor'}
              />
            ))}
          </svg>
          <PreviewControls
            name="Lead window"
            labels={data.points.map((item) => item.label)}
            index={index}
            select={select}
          />
          <p aria-live="polite" className="mt-3 text-sm text-accent-text">
            {point.label} · {point.value}% demand index
          </p>
        </div>
      );
    }
  }
}

export function AiSuiteExplorer({ onRequestBuild }: AiSuiteExplorerProps) {
  const [index, setIndex] = useState(0);
  const { reduced } = useSmoothMotion();
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeModule = AI_CATALOG_MODULES[index];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let target: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = (current + 1) % AI_CATALOG_MODULES.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        target = (current - 1 + AI_CATALOG_MODULES.length) % AI_CATALOG_MODULES.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = AI_CATALOG_MODULES.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setIndex(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <section id="ai-suite" aria-labelledby="ai-suite-title" className="cv-auto bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">AI capability explorer</p>
        <h2
          id="ai-suite-title"
          className="font-display max-w-[22ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          Custom sports AI,{' '}
          <span className="font-serif-editorial text-accent-text">built around your goals.</span>
        </h2>
        <p className="mt-3 max-w-[58ch] leading-relaxed text-ink-muted">
          Explore the AI modules we integrate directly with your existing websites, match footage, and commercial workflows.
        </p>

        <div className="mt-10 grid items-start gap-[var(--module-gap)] lg:grid-cols-[0.38fr_0.62fr]">
          <div role="tablist" aria-label="Sports AI capabilities" className="grid gap-1.5">
            {AI_CATALOG_MODULES.map((item, i) => {
              const Icon = icons[item.previewData.kind];
              const active = i === index;
              return (
                <button
                  type="button"
                  key={item.id}
                  id={`${id}-${item.id}`}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${id}-panel`}
                  tabIndex={active ? 0 : -1}
                  onKeyDown={(event) => handleKeyDown(event, i)}
                  onClick={() => setIndex(i)}
                  className={
                    'relative isolate flex min-h-12 items-center gap-3.5 rounded-[var(--radius-control)] px-4 py-3 text-left text-sm font-medium transition-colors ' +
                    (active
                      ? 'text-ink'
                      : 'text-ink-muted hover:text-ink')
                  }
                >
                  {active && (
                    reduced ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-control)] border border-accent-gold/35 bg-elevated"
                      />
                    ) : (
                      <m.span
                        aria-hidden="true"
                        layoutId="ai-module-tab"
                        transition={SPRING_SMOOTH}
                        className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-control)] border border-accent-gold/35 bg-elevated"
                      />
                    )
                  )}
                  <Icon
                    size={17}
                    aria-hidden="true"
                    className={active ? 'shrink-0 text-accent-text' : 'shrink-0 text-ink-muted'}
                  />
                  <span>{item.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <SpotlightCard className="min-h-[460px] bg-carbon p-6 sm:p-8 lg:p-10">
            <div
              role="tabpanel"
              tabIndex={0}
              id={`${id}-panel`}
              aria-labelledby={`${id}-${activeModule.id}`}
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={activeModule.id}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_LUXURY }}
                >
                  <p className="eyebrow">{activeModule.integrationNote}</p>
                  <h3 className="font-display mt-3 text-[length:var(--text-display-md)] font-semibold leading-tight text-ink">
                    {activeModule.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] leading-relaxed text-ink-muted">
                    {activeModule.description}
                  </p>

                  <div className="my-7 flex min-h-[220px] flex-col justify-center rounded-xl border border-hairline bg-obsidian/70 p-5 sm:p-6">
                    <ModulePreview key={activeModule.id} data={activeModule.previewData} />
                  </div>

                  <dl className="grid grid-cols-2 gap-6 border-t border-hairline pt-5">
                    {activeModule.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-ink-muted">{metric.label}</dt>
                        <dd className="font-display mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {onRequestBuild && (
                    <button
                      type="button"
                      onClick={() => onRequestBuild(activeModule.title)}
                      className="btn-luxury mt-7"
                    >
                      Ask us to build this
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  )}
                </m.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

export default AiSuiteExplorer;
