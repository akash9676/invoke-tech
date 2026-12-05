import { SUSTAINABILITY_COMPARISON } from '../data/siteContent';

export function SustainabilityPerfSection() {
  const comparison = SUSTAINABILITY_COMPARISON;
  return (
    <section id="sustainability" aria-labelledby="sustainability-title" className="bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <h2
          id="sustainability-title"
          className="font-display max-w-[24ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          {comparison.headline}
        </h2>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-muted">{comparison.subheadline}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {(['traditional', 'invoke'] as const).map((key) => (
            <article
              key={key}
              className={
                'min-w-0 rounded-xl border p-5 sm:p-8 ' +
                (key === 'invoke' ? 'border-accent-emerald/30 bg-carbon' : 'border-hairline')
              }
            >
              <h3 className="font-display text-xl font-semibold">
                {key === 'invoke' ? comparison.invokeLabel : comparison.traditionalLabel}
              </h3>
              <dl className="mt-5 divide-y divide-hairline">
                {comparison.metrics.map((metric) => (
                  <div key={metric.label} className="grid gap-1 py-3">
                    <dt className="text-sm text-ink-muted">{metric.label}</dt>
                    <dd className="text-base font-medium">{metric[key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-[85ch] text-xs leading-relaxed text-ink-muted">{comparison.footnote}</p>
      </div>
    </section>
  );
}

export default SustainabilityPerfSection;
