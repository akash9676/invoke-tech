import { useState } from 'react';
import { Activity, ArrowUpRight, Layers3, MessagesSquare, Server } from 'lucide-react';
import { m } from 'motion/react';
import { SERVICE_PILLARS, type KpiStat, type ServicePillarDemo } from '../data/siteContent';

export interface ServicePillarsProps {
  onExploreSolutions?: () => void;
}

function MetricStrip({ stats }: { stats: KpiStat[] }) {
  return (
    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-hairline pt-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-xs text-ink-muted">{stat.label}</dt>
          <dd className="font-mono-tech mt-1 text-base text-ink">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const choice = 'min-h-10 rounded-[var(--radius-control)] border px-3 py-2 text-left text-xs font-medium';
const selected = 'border-accent-emerald bg-accent-emerald/10 text-accent-text';
const idle = 'border-hairline-strong text-ink-muted hover:text-ink';

function PillarConsole({ demo }: { demo: ServicePillarDemo }) {
  const [index, setIndex] = useState(0);
  const [surge, setSurge] = useState(false);
  switch (demo.kind) {
    case 'chat-telemetry': {
      const channel = demo.channels[index];
      return (
        <>
          <div className="mt-6 flex items-center justify-between border-b border-hairline pb-3">
            <h4 className="font-mono-tech text-xs uppercase tracking-wider">Channel activity</h4>
            <span className="flex items-center gap-2 text-xs text-accent-text">
              <i className="pitch-pulse size-2 rounded-full bg-accent-emerald" />
              Live preview
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Fan channel">
            {demo.channels.map((item, i) => (
              <button
                key={item.channel}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={choice + ' ' + (i === index ? selected : idle)}
              >
                {item.channel}
              </button>
            ))}
          </div>
          <dl
            aria-live="polite"
            className="mt-5 grid grid-cols-2 gap-4 rounded-lg border border-hairline bg-obsidian p-5"
          >
            <div>
              <dt className="text-xs text-ink-muted">Fan sessions</dt>
              <dd className="font-mono-tech mt-1 text-3xl">{channel.sessions}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Auto-resolved</dt>
              <dd className="font-mono-tech mt-1 text-3xl text-accent-text">{channel.autoResolved}</dd>
            </div>
          </dl>
          <MetricStrip stats={demo.telemetry} />
        </>
      );
    }
    case 'pipeline': {
      const stage = demo.stages[index];
      return (
        <>
          <div role="group" aria-label="Pipeline stages" className="mt-5 grid gap-1">
            {demo.stages.map((item, i) => (
              <button
                key={item.stage}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={
                  choice + ' flex items-center justify-between gap-2 ' + (i === index ? selected : idle)
                }
              >
                <span>{item.stage}</span>
                <span className="font-mono-tech text-[10px] uppercase">{item.status}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 text-xs leading-relaxed text-ink-muted">
            <strong className="font-mono-tech text-accent-cyan">{stage.latency}</strong> · {stage.detail}
          </p>
          <div className="[&_dl]:sm:grid-cols-2">
            <MetricStrip stats={demo.throughput} />
          </div>
        </>
      );
    }
    case 'surge': {
      const readings = surge ? demo.surgeSparkline : demo.normalSparkline;
      const peak = Math.max(...demo.surgeSparkline);
      const points = readings
        .map((n, i) => `${4 + (i * 392) / (readings.length - 1)},${75 - (n / peak) * 70}`)
        .join(' ');
      return (
        <>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Traffic scenario">
            {['Normal Day', 'Matchday Kickoff Surge'].map((label, i) => (
              <button
                key={label}
                aria-pressed={surge === Boolean(i)}
                onClick={() => setSurge(Boolean(i))}
                className={choice + ' ' + (surge === Boolean(i) ? selected : idle)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid items-end gap-5 rounded-lg border border-hairline bg-obsidian p-4 sm:grid-cols-[auto_1fr]">
            <div aria-live="polite">
              <p className="font-mono-tech text-3xl text-accent-text">
                {(surge ? demo.surgeRps : demo.normalRps).toLocaleString('en-US')}
              </p>
              <p className="text-xs text-ink-muted">requests / second</p>
            </div>
            <svg
              viewBox="0 0 400 80"
              className="h-20 w-full"
              preserveAspectRatio="none"
              role="img"
              aria-label={surge ? 'Traffic rises sharply into kickoff' : 'Steady matchday traffic'}
            >
              <path d="M0 5H400M0 40H400M0 75H400" stroke="var(--border-strong)" strokeDasharray="3 5" />
              <m.polyline
                key={String(surge)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                points={points}
                fill="none"
                stroke="var(--accent-cyan)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <p className="font-mono-tech mt-2 text-xs text-ink-muted">Peak window · {demo.peakWindow}</p>
          <MetricStrip stats={demo.stats} />
        </>
      );
    }
  }
}

const icons = { 'ai-chatbots': MessagesSquare, 'ai-as-a-service': Layers3, 'it-as-a-service': Server };

export function ServicePillars({ onExploreSolutions }: ServicePillarsProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="cv-auto bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-3">Platform services</p>
            <h2
              id="services-title"
              className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
            >
              The matchday stack<span className="text-accent-text">.</span>
            </h2>
          </div>
          {onExploreSolutions && (
            <button
              onClick={onExploreSolutions}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-text"
            >
              Explore solutions <ArrowUpRight size={17} />
            </button>
          )}
        </div>
        <div className="grid gap-[var(--module-gap)] lg:grid-cols-12">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = icons[pillar.id];
            const span = pillar.demo.kind === 'pipeline' ? 'lg:col-span-4 lg:row-span-2' : 'lg:col-span-8';
            return (
              <article key={pillar.id} className={'tactical-card module-ticks min-w-0 p-5 sm:p-7 ' + span}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="eyebrow">{pillar.badge}</span>
                  <Icon size={22} strokeWidth={1.6} className="text-ink-muted" />
                </div>
                <h3 className="font-display text-[length:var(--text-display-sm)] font-semibold leading-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.tagline}</p>
                <PillarConsole demo={pillar.demo} />
                {pillar.demo.kind === 'pipeline' && (
                  <div className="mt-6 border-t border-hairline pt-4">
                    <h4 className="font-mono-tech text-xs uppercase text-ink-muted">Module capabilities</h4>
                    <ul className="mt-3 space-y-3">
                      {pillar.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-cyan"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                  <Activity size={15} className="mt-0.5 shrink-0 text-accent-text" />
                  {pillar.proof}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicePillars;
