import { m } from 'motion/react';
import { ENGAGEMENT_STEPS } from '../data/siteContent';
import { EASE_LUXURY, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export function EngagementProcess() {
  const { reduced } = useSmoothMotion();

  return (
    <section aria-labelledby="process-title" className="cv-auto bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">Delivery model</p>
        <h2
          id="process-title"
          className="font-display max-w-[20ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
        >
          How we work{' '}
          <span className="font-serif-editorial text-accent-text">together.</span>
        </h2>
        <p className="mt-4 max-w-[56ch] leading-relaxed text-ink-muted">
          A straightforward consultancy process from initial scoping to live matchday support.
        </p>

        <div className="mt-10 grid gap-[var(--module-gap)] lg:grid-cols-3">
          {ENGAGEMENT_STEPS.map((item, index) => (
            <m.div
              key={item.step}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: reduced ? 0 : 0.54,
                delay: reduced ? 0 : index * 0.08,
                ease: EASE_LUXURY,
              }}
              className="flex min-w-0"
            >
              <SpotlightCard tilt className="w-full bg-carbon p-6 sm:p-8">
                <article className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium text-accent-text">
                      STEP {item.step}
                    </span>
                    <span className="rounded-full border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-semibold leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>

                  <p className="mt-auto border-t border-hairline pt-4 text-xs font-medium text-accent-text">
                    {item.outcome}
                  </p>
                </article>
              </SpotlightCard>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EngagementProcess;
