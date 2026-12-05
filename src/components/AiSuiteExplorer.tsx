import { useId, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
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
import { SPRING_SNAPPY } from '../lib/motionPresets';

export interface AiSuiteExplorerProps {
  onBookDemo?: (moduleTitle?: string) => void;
}

const icons = {
  chat: MessagesSquare,
  timeline: Film,
  bars: ChartNoAxesColumn,
  languages: Languages,
  shortlist: Search,
  sparkline: Ticket,
};
const chip = 'rounded border border-hairline-strong bg-surface-card px-2.5 py-1 text-xs text-ink-muted';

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
          key={label}
          aria-pressed={i === index}
          onClick={() => select(i)}
          className={
            'min-h-9 rounded border px-3 text-xs ' +
            (index === i ? 'border-accent-cyan text-accent-cyan' : 'border-hairline-strong text-ink-muted')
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
            {data.lines.slice(0, end).map((line, i) => (
              <li
                key={i}
                className={
                  'max-w-[88%] rounded-lg border px-4 py-3 text-sm ' +
                  (line.role === 'fan'
                    ? 'justify-self-end border-hairline bg-elevated'
                    : 'border-accent-emerald/30 bg-accent-emerald/5')
                }
              >
                <span className="font-mono-tech mb-1 block text-[10px] uppercase text-ink-muted">
                  {line.role === 'fan' ? 'Supporter' : 'Fan concierge'}
                </span>
                {line.text}
              </li>
            ))}
          </ol>
          <button
            onClick={() => select(end === data.lines.length ? 0 : index + 1)}
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent-text"
          >
            {end === data.lines.length ? 'Replay conversation' : 'Continue conversation'}{' '}
            <ChevronRight size={14} />
          </button>
        </div>
      );
    }
    case 'timeline': {
      const event = data.events[index];
      return (
        <div>
          <p className="font-mono-tech mb-4 text-xs text-ink-muted">Match clock / {data.duration}</p>
          <PreviewControls
            name="Match minute"
            labels={data.events.map((item) => item.minute)}
            index={index}
            select={select}
          />
          <div aria-live="polite" className="mt-5 border-l-2 border-accent-cyan pl-4">
            <p className="text-sm text-accent-cyan">{event.type}</p>
            <p className="font-display my-1 text-xl">{event.label}</p>
            <p className="font-mono-tech text-sm">Δ xG {event.xgDelta}</p>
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
                key={item.label}
                aria-pressed={index === i}
                onClick={() => select(i)}
                className={
                  'grid min-h-9 grid-cols-[7rem_1fr_3rem] items-center gap-2 rounded px-2 text-left text-xs ' +
                  (i === index ? 'bg-elevated text-ink' : 'text-ink-muted')
                }
              >
                <span>{item.label}</span>
                <span className="h-2 bg-carbon">
                  <span
                    style={{ width: item.value + '%' }}
                    className={'block h-full ' + (i === index ? 'bg-accent-emerald' : 'bg-accent-cyan')}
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
          <div aria-live="polite" className="mt-5 flex items-center gap-4">
            <Languages className="text-accent-cyan" size={36} strokeWidth={1.3} />
            <div>
              <p className="font-display text-2xl">{language.language}</p>
              <p className="font-mono-tech text-xs text-ink-muted">
                {language.reach} · {language.coverage}
              </p>
            </div>
          </div>
        </div>
      );
    }
    case 'shortlist': {
      const player = data.candidates[index];
      return (
        <div>
          <PreviewControls
            name="Scout shortlist"
            labels={data.candidates.map((item) => item.name)}
            index={index}
            select={select}
          />
          <div aria-live="polite" className="mt-5 flex items-center gap-5">
            <div>
              <p className="font-mono-tech text-4xl text-accent-text">{player.fitScore}</p>
              <p className="text-xs text-ink-muted">Fit score</p>
            </div>
            <div>
              <p className="font-display text-xl">{player.trait}</p>
              <p className="text-sm text-ink-muted">{player.league}</p>
            </div>
          </div>
        </div>
      );
    }
    case 'sparkline': {
      const coords = data.points.map((point, i) => ({
        x: 8 + (i * 284) / (data.points.length - 1),
        y: 82 - point.value * 0.75,
      }));
      return (
        <div>
          <svg
            viewBox="0 0 300 88"
            aria-label="Forecast demand increases towards matchday"
            role="img"
            className="mb-3 h-24 w-full"
          >
            <path d="M8 80H292M8 44H292M8 8H292" stroke="var(--border-strong)" strokeDasharray="3 5" />
            <polyline
              points={coords.map((p) => p.x + ',' + p.y).join(' ')}
              stroke="var(--accent-cyan)"
              strokeWidth="2"
              fill="none"
            />
            <circle cx={coords[index].x} cy={coords[index].y} r="5" fill="var(--accent-emerald)" />
          </svg>
          <PreviewControls
            name="Forecast day"
            labels={data.points.map((item) => item.label)}
            index={index}
            select={select}
          />
          <p aria-live="polite" className="font-mono-tech mt-4 text-sm text-accent-text">
            {data.points[index].label} · {data.points[index].value}% demand
          </p>
        </div>
      );
    }
  }
}

export function AiSuiteExplorer({
  onBookDemo = () => document.getElementById('contact')?.scrollIntoView(),
}: AiSuiteExplorerProps) {
  const [active, setActive] = useState(AI_CATALOG_MODULES[0]);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let target: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = (current + 1) % AI_CATALOG_MODULES.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        target = (current + AI_CATALOG_MODULES.length - 1) % AI_CATALOG_MODULES.length;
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
    setActive(AI_CATALOG_MODULES[target]);
    tabRefs.current[target]?.focus();
  }
  return (
    <section id="ai-suite" aria-labelledby="ai-suite-title" className="cv-auto bg-carbon text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-4 inline-flex items-center gap-2 rounded border border-accent-cyan/40 px-3 py-1.5">
          <Braces size={14} />
          ZERO HARDWARE LOCK-IN
        </p>
        <h2
          id="ai-suite-title"
          className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
        >
          Explore the AI suite<span className="text-accent-text">.</span>
        </h2>
        <div className="mt-9 grid items-start gap-4 lg:grid-cols-[minmax(190px,0.27fr)_1fr]">
          <div
            role="tablist"
            aria-label="AI modules"
            className="grid grid-cols-2 gap-1 rounded-xl border border-hairline bg-obsidian p-2 lg:grid-cols-1"
          >
            {AI_CATALOG_MODULES.map((module, i) => {
              const Icon = icons[module.previewData.kind];
              return (
                <button
                  key={module.id}
                  id={id + module.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  role="tab"
                  aria-selected={module.id === active.id}
                  aria-controls={id + '-panel'}
                  tabIndex={module.id === active.id ? 0 : -1}
                  onKeyDown={(event) => moveTab(event, i)}
                  onClick={() => setActive(module)}
                  className={
                    'relative flex min-h-12 items-center gap-2 rounded-md px-3 py-2 text-left text-sm ' +
                    (module.id === active.id ? 'text-ink' : 'text-ink-muted')
                  }
                >
                  <Icon size={16} className="relative z-10 shrink-0" />
                  <span className="relative z-10">{module.shortTitle}</span>
                  {module.id === active.id && (
                    <m.span
                      layoutId="ai-module-tab"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-md border border-accent-emerald/40 bg-accent-emerald/10"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <m.article
              key={active.id}
              id={id + '-panel'}
              role="tabpanel"
              aria-labelledby={id + active.id}
              tabIndex={0}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="tactical-card tactical-card--static min-w-0 p-5 sm:p-8"
            >
              <p className="eyebrow">{active.badge}</p>
              <h3 className="font-display mt-2 text-3xl font-semibold leading-tight">{active.title}</h3>
              <p className="mt-3 text-base">{active.tagline}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{active.description}</p>
              <div className="mt-6 rounded-lg border border-hairline bg-obsidian p-4 sm:p-6">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                  <span className="size-2 rounded-full bg-accent-cyan" />
                  {active.previewData.title}
                </h4>
                <ModulePreview data={active.previewData} />
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-3">
                  {active.previewData.meta.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[11px] text-ink-muted">{stat.label}</dt>
                      <dd className="font-mono-tech text-xs">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="my-6 grid items-start gap-4 md:grid-cols-[1fr_auto_1fr]">
                {[
                  { label: 'Inputs', items: active.inputs },
                  { label: 'Outputs', items: active.outputs },
                ].map(({ label, items }, i) => (
                  <div key={label} className={i ? 'md:col-start-3 md:row-start-1' : ''}>
                    <h4 className="font-mono-tech mb-2 text-xs uppercase text-ink-muted">{label}</h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <li key={item} className={chip}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    {!i && <ArrowDown className="mt-3 text-accent-cyan md:hidden" size={16} />}
                  </div>
                ))}
                <ArrowRight
                  className="mt-7 hidden text-accent-cyan md:col-start-2 md:row-start-1 md:block"
                  size={18}
                />
              </div>
              <dl className="grid grid-cols-2 gap-4 border-y border-hairline py-4 sm:grid-cols-4">
                {active.metrics.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xs text-ink-muted">{stat.label}</dt>
                    <dd className="font-mono-tech mt-1 text-xl">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="my-4 text-sm leading-relaxed text-ink-muted">{active.zeroHardwareNote}</p>
              <button
                className="inline-flex items-center gap-3 rounded-lg bg-accent-emerald px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover"
                onClick={() => onBookDemo(active.title)}
              >
                Request This Module <ArrowUpRight size={16} />
              </button>
            </m.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default AiSuiteExplorer;
