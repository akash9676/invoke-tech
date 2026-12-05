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
import { useMotionMode } from '../lib/perf';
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
            {data.lines.slice(Math.max(0, end - 2), end).map((line, i) => (
              <li
                key={i}
                className={
                  'max-w-[88%] rounded-lg border px-4 py-3 text-sm ' +
                  (line.role === 'fan'
                    ? 'justify-self-end border-hairline bg-elevated'
                    : 'border-accent-emerald/30 bg-accent-emerald/5')
                }
              >
                <span className="font-mono-tech mb-1 block text-[11px] uppercase text-ink-muted">
                  {line.role === 'fan' ? 'Supporter' : 'Fan concierge'}
                </span>
                {line.text}
              </li>
            ))}
          </ol>
          <button
            type="button"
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
                type="button"
                key={item.label}
                aria-pressed={index === i}
                onClick={() => select(i)}
                className={
                  'grid min-h-9 grid-cols-[minmax(0,6rem)_minmax(1rem,1fr)_2.25rem] items-center gap-2 rounded px-2 text-left text-xs ' +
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
              <p lang={language.lang} className="mt-1 text-sm leading-relaxed text-ink-muted">
                {language.recap}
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
  const { resolved } = useMotionMode();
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
    <section id="ai-suite" aria-labelledby="ai-suite-title" className="bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <h2
          id="ai-suite-title"
          className="font-display max-w-[23ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          Custom sports AI, tailored to your goals.
        </h2>
        <p className="mt-4 leading-relaxed text-ink-muted">
          Explore what we can build with your match footage, supporter data and club systems.
        </p>
        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[minmax(13rem,0.42fr)_minmax(0,1fr)] lg:gap-12">
          <div
            role="tablist"
            aria-label="Sports AI capabilities"
            className="grid grid-cols-2 gap-1 lg:grid-cols-1"
          >
            {AI_CATALOG_MODULES.map((module, i) => {
              const Icon = icons[module.previewData.kind];
              const selected = module.id === active.id;
              return (
                <button
                  type="button"
                  key={module.id}
                  id={id + module.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={id + '-panel'}
                  tabIndex={selected ? 0 : -1}
                  onKeyDown={(event) => moveTab(event, i)}
                  onClick={() => setActive(module)}
                  className={
                    'relative flex min-h-12 items-center gap-2 rounded-lg px-3 py-3 text-left text-sm ' +
                    (selected ? 'text-ink' : 'text-ink-muted')
                  }
                >
                  {selected && (
                    <m.span
                      aria-hidden="true"
                      layoutId="ai-module-tab"
                      transition={resolved === 'lite' ? { duration: 0 } : SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg border border-accent-emerald/30 bg-accent-emerald/10"
                    />
                  )}
                  <Icon aria-hidden="true" size={17} className="relative shrink-0" />
                  <span className="relative">{module.shortTitle}</span>
                </button>
              );
            })}
          </div>
          <div
            role="tabpanel"
            tabIndex={0}
            id={id + '-panel'}
            aria-labelledby={id + active.id}
            className="min-w-0 rounded-xl border border-hairline bg-carbon p-5 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.article
                key={active.id}
                initial={resolved === 'lite' ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.18 }}
              >
                <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-[59ch] leading-relaxed text-ink-muted">{active.description}</p>
                <figure className="my-7 rounded-lg border border-hairline bg-obsidian p-4 sm:p-6">
                  <figcaption className="mb-5 text-sm font-medium">{active.previewData.title}</figcaption>
                  <ModulePreview data={active.previewData} />
                </figure>
                <dl className="mb-6 grid grid-cols-2 gap-4">
                  {active.metrics.map((stat) => (
                    <div className="flex flex-col-reverse" key={stat.label}>
                      <dt className="mt-1 text-xs text-ink-muted">{stat.label}</dt>
                      <dd className="font-display text-3xl font-semibold">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  onClick={() => onBookDemo?.(active.title)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-emerald px-4 text-sm font-semibold text-on-accent"
                >
                  Ask us to build this <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </m.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AiSuiteExplorer;
