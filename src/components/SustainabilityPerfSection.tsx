import { Activity, Cpu, Leaf } from 'lucide-react';
import { SUSTAINABILITY_COMPARISON } from '../data/siteContent';
import { useMotionMode, type MotionPreference } from '../lib/perf';

const modes: { value: MotionPreference; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'smooth', label: 'Smooth' },
  { value: 'lite', label: 'Lite' },
];

export function SustainabilityPerfSection() {
  const { mode, resolved, setMode, hardwareSummary } = useMotionMode();
  const comparison = SUSTAINABILITY_COMPARISON;
  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-title"
      className="editorial-grid-bg cv-auto bg-obsidian text-ink"
    >
      <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Sustainability &amp; engineering</p>
        <h2
          id="sustainability-title"
          className="font-display max-w-[19ch] text-[length:var(--text-display-lg)] font-bold leading-none"
        >
          {comparison.headline}
        </h2>
        <p className="mt-4 max-w-[64ch] leading-relaxed text-ink-muted">{comparison.subheadline}</p>
        <div className="mt-8 grid gap-[var(--module-gap)] md:grid-cols-2">
          {(['traditional', 'invoke'] as const).map((key) => (
            <article
              key={key}
              className={
                'tactical-card tactical-card--static p-5 sm:p-7 ' +
                (key === 'invoke' ? 'border-t-2 border-t-accent-emerald' : '')
              }
            >
              {key === 'invoke' ? (
                <Leaf size={24} className="text-accent-text" />
              ) : (
                <Cpu size={24} className="text-ink-muted" />
              )}
              <h3 className="font-display mt-3 min-h-[2.4em] max-w-[23ch] text-2xl font-semibold leading-tight">
                {key === 'invoke'
                  ? 'Invoke Tech Zero-Hardware + Zero-Bloat'
                  : 'Traditional Hardware + Bloated Web'}
              </h3>
              <dl className="mt-4 divide-y divide-[var(--border-subtle)]">
                {comparison.metrics.map((metric) => (
                  <div key={metric.label} className="py-3">
                    <dt className="text-xs text-ink-muted">{metric.label}</dt>
                    <dd className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono-tech text-lg">{metric[key]}</span>
                      {key === 'invoke' && (
                        <span className="font-mono-tech text-xs text-accent-text">{metric.improvement}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-3 max-w-4xl text-xs leading-relaxed text-ink-muted">{comparison.footnote}</p>
        <div className="tactical-surface mt-6 flex flex-wrap items-center justify-between gap-5 p-5 sm:p-7">
          <div>
            <h3 className="flex items-center gap-2 font-semibold">
              <Activity size={18} className="text-accent-cyan" />
              Live Client Performance Telemetry
            </h3>
            <p className="font-mono-tech mt-2 text-xs leading-relaxed text-ink-muted">{hardwareSummary}</p>
            <p aria-live="polite" className="mt-2 text-sm text-accent-text">
              Active rendering mode · {resolved === 'lite' ? 'Lite' : 'Smooth'}
            </p>
          </div>
          <div
            role="group"
            aria-label="Client motion preference"
            className="flex rounded-lg border border-hairline-strong bg-obsidian p-1"
          >
            {modes.map((item) => (
              <button
                key={item.value}
                aria-pressed={mode === item.value}
                onClick={() => setMode(item.value)}
                className={
                  'min-h-10 rounded-md px-4 text-sm ' +
                  (mode === item.value ? 'bg-accent-emerald font-semibold text-on-accent' : 'text-ink-muted')
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SustainabilityPerfSection;
