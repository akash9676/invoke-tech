import { useEffect, useId, useState } from 'react';
import { ArrowUpRight, Calculator } from 'lucide-react';
import { CLIENT_TIERS, type ClientTierId } from '../data/siteContent';

export interface EstimateSelection {
  tierId: ClientTierId;
  tierLabel: string;
  monthlyFans: number;
  selectedModules: string[];
  estimatedQueriesAutomated: number;
  estimatedHoursSaved: number;
  deploymentTimeline: string;
}

export interface RoiEstimatorProps {
  onSelectEstimate: (estimate: EstimateSelection) => void;
}

const reachSteps = [5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 1500000, 2000000, 2500000];
const modules = [
  { label: 'Fan chatbots', perThousand: 32, minutes: 4, initial: true },
  { label: 'Match video analysis', perThousand: 2, minutes: 10, initial: true },
  { label: 'Sponsor Valuation AI', perThousand: 1, minutes: 12, initial: false },
  { label: 'Match Content Studio', perThousand: 2, minutes: 8, initial: false },
  { label: 'Scouting Intelligence', perThousand: 1, minutes: 10, initial: false },
  { label: 'Managed matchday IT', perThousand: 4, minutes: 5, initial: true },
];
const deploymentWindows = { grassroots: '5–10 days', agency: '2–4 weeks', 'premier-league': '4–6 weeks' };
const numbers = new Intl.NumberFormat('en-US');

export function RoiEstimator({ onSelectEstimate }: RoiEstimatorProps) {
  const [tier, setTier] = useState(CLIENT_TIERS[0]);
  const [reachIndex, setReachIndex] = useState(2);
  const [selection, setSelection] = useState(() =>
    modules.filter((item) => item.initial).map((item) => item.label),
  );
  const rangeId = useId();
  const monthlyFans = reachSteps[reachIndex];
  const enabled = modules.filter((item) => selection.includes(item.label));
  const thousands = monthlyFans / 1000;
  const estimate: EstimateSelection = {
    tierId: tier.id,
    tierLabel: tier.label,
    monthlyFans,
    selectedModules: enabled.map((item) => item.label),
    estimatedQueriesAutomated: Math.round(
      thousands * (enabled.find((item) => item.label === 'Fan chatbots')?.perThousand ?? 0),
    ),
    estimatedHoursSaved: Math.round(
      (thousands * enabled.reduce((sum, item) => sum + item.perThousand * item.minutes, 0)) / 60,
    ),
    deploymentTimeline: enabled.length ? deploymentWindows[tier.id] : 'Choose a service',
  };
  const [announcement, setAnnouncement] = useState('');
  const summary =
    estimate.estimatedQueriesAutomated.toLocaleString('en-GB') +
    ' inquiries automated, ' +
    estimate.estimatedHoursSaved.toLocaleString('en-GB') +
    ' hours saved per month. Build timeline: ' +
    estimate.deploymentTimeline +
    '.';
  useEffect(() => {
    const timer = window.setTimeout(() => setAnnouncement(summary), 650);
    return () => window.clearTimeout(timer);
  }, [summary]);

  function toggle(label: string) {
    setSelection((previous) =>
      previous.includes(label) ? previous.filter((item) => item !== label) : [...previous, label],
    );
  }
  return (
    <section id="estimator" aria-labelledby="estimator-title" className="cv-auto bg-carbon text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <h2
          id="estimator-title"
          className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
        >
          Project Scope &amp; Impact Estimator
        </h2>
        <p className="mt-4 max-w-[60ch] text-ink-muted">
          Choose your services and audience size to estimate monthly team capacity and a first build timeline.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid min-w-0 gap-7 rounded-xl border border-hairline bg-obsidian p-5 sm:p-8">
            <fieldset className="min-w-0">
              <legend className="mb-3 text-sm font-semibold">Your organisation</legend>
              <div className="flex flex-wrap gap-2">
                {CLIENT_TIERS.map((item) => (
                  <label
                    key={item.id}
                    className={
                      'flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm ' +
                      (item.id === tier.id
                        ? 'border-accent-emerald bg-accent-emerald/5'
                        : 'border-hairline-strong')
                    }
                  >
                    <input
                      type="radio"
                      name={rangeId + '-tier'}
                      checked={tier.id === item.id}
                      onChange={() => setTier(item)}
                      className="accent-[var(--accent-emerald)]"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor={rangeId} className="text-sm font-semibold">
                  Monthly supporter reach
                </label>
                <span className="font-mono-tech text-xl text-accent-text">{numbers.format(monthlyFans)}</span>
              </div>
              <input
                id={rangeId}
                type="range"
                min={0}
                max={reachSteps.length - 1}
                step={1}
                value={reachIndex}
                aria-valuetext={numbers.format(monthlyFans) + ' fans per month'}
                onChange={(event) => setReachIndex(event.currentTarget.valueAsNumber)}
                className="mt-3 h-6 w-full cursor-pointer accent-[var(--accent-emerald)]"
              />
              <div className="font-mono-tech flex justify-between text-xs text-ink-muted">
                <span>5,000</span>
                <span>2,500,000</span>
              </div>
            </div>
            <fieldset className="min-w-0">
              <legend className="mb-3 text-sm font-semibold">Project services</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {modules.map((item) => (
                  <label
                    key={item.label}
                    className={
                      'flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm ' +
                      (selection.includes(item.label)
                        ? 'border-accent-emerald/50 bg-accent-emerald/5'
                        : 'border-hairline-strong text-ink-muted')
                    }
                  >
                    <input
                      type="checkbox"
                      checked={selection.includes(item.label)}
                      onChange={() => toggle(item.label)}
                      className="accent-[var(--accent-emerald)]"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="min-w-0 rounded-xl border border-hairline bg-obsidian p-5 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Calculator size={19} className="text-accent-text" />
              Estimated project impact
            </h3>
            <dl className="mt-4 grid min-w-0 gap-x-4 gap-y-6 border-y border-hairline py-5 sm:grid-cols-2">
              {[
                ['Projected Monthly Inquiries Automated', numbers.format(estimate.estimatedQueriesAutomated)],
                ['Estimated Team Hours Saved / mo', numbers.format(estimate.estimatedHoursSaved)],
                ['Typical Build Timeline', estimate.deploymentTimeline],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-sm text-ink-muted">{label}</dt>
                  <dd className="font-display mt-2 text-2xl font-semibold sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p aria-live="polite" aria-atomic="true" className="sr-only">
              {announcement}
            </p>
            <details className="mt-4 text-xs leading-relaxed text-ink-muted">
              <summary className="cursor-pointer">How this estimate is calculated</summary>
              <p className="mt-2">
                The model scales example monthly workloads per 1,000 fans. Fan chatbots contribute inquiries.
                All selected services contribute time savings. Build timelines depend on integrations and team
                size.
              </p>
              <ul className="mt-2">
                {modules.map((item) => (
                  <li key={item.label}>
                    {item.label} · {item.perThousand} tasks × {item.minutes} minutes
                  </li>
                ))}
              </ul>
            </details>
            <button
              type="button"
              disabled={!enabled.length}
              onClick={() => onSelectEstimate(estimate)}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent-emerald px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover disabled:opacity-50"
            >
              Discuss This Scope <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoiEstimator;
