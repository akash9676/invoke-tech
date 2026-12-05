import { useId, useState } from 'react';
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
const tierNames = { grassroots: 'Grassroots', agency: 'Sports Agency', 'premier-league': 'Premier League' };
const modules = [
  { label: 'Sports Website Chatbots', perThousand: 32, minutes: 4, initial: true },
  { label: 'Zero-Hardware Video AI', perThousand: 2, minutes: 10, initial: true },
  { label: 'Sponsor Valuation AI', perThousand: 1, minutes: 12, initial: false },
  { label: 'Match Content Studio', perThousand: 2, minutes: 8, initial: false },
  { label: 'Scouting Intelligence', perThousand: 1, minutes: 10, initial: false },
  { label: 'Managed Matchday ITaaS', perThousand: 4, minutes: 5, initial: true },
];
const deploymentWindows = { grassroots: '2–3 weeks', agency: '3–4 weeks', 'premier-league': '4–6 weeks' };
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
      thousands * enabled.reduce((sum, item) => sum + item.perThousand, 0),
    ),
    estimatedHoursSaved: Math.round(
      (thousands * enabled.reduce((sum, item) => sum + item.perThousand * item.minutes, 0)) / 60,
    ),
    deploymentTimeline: enabled.length ? deploymentWindows[tier.id] : 'Select modules to scope',
  };
  function toggle(label: string) {
    setSelection((previous) =>
      previous.includes(label) ? previous.filter((item) => item !== label) : [...previous, label],
    );
  }
  return (
    <section id="estimator" aria-labelledby="estimator-title" className="cv-auto bg-carbon text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <p className="eyebrow mb-3">ROI estimator</p>
        <h2
          id="estimator-title"
          className="font-display text-[length:var(--text-display-lg)] font-bold leading-none"
        >
          Scope your deployment<span className="text-accent-text">.</span>
        </h2>
        <p className="mt-4 max-w-[60ch] text-ink-muted">
          Choose your reach and modules to estimate how much work your team could automate each month.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="tactical-card tactical-card--static grid gap-7 p-5 sm:p-8">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">Organization tier</legend>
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
                    {tierNames[item.id]}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor={rangeId} className="text-sm font-semibold">
                  Monthly website / fan reach
                </label>
                <output htmlFor={rangeId} className="font-mono-tech text-xl text-accent-text">
                  {numbers.format(monthlyFans)}
                </output>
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
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">Software modules</legend>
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
          <div className="tactical-surface border-t-2 border-t-accent-emerald p-5 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Calculator size={19} className="text-accent-text" />
              Your deployment estimate
            </h3>
            <dl aria-live="polite" className="mt-4 grid grid-cols-2 gap-5 border-y border-hairline py-5">
              <div>
                <dt className="text-sm text-ink-muted">Fan / ops queries automated per month</dt>
                <dd className="font-mono-tech mt-2 text-3xl font-semibold text-accent-text">
                  {numbers.format(estimate.estimatedQueriesAutomated)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Staff hours saved per month</dt>
                <dd className="font-mono-tech mt-2 text-3xl font-semibold">
                  {numbers.format(estimate.estimatedHoursSaved)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Hardware CapEx avoided</dt>
                <dd className="font-mono-tech mt-1 text-base">$0 hardware</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Deployment window</dt>
                <dd className="font-mono-tech mt-1 text-base">{estimate.deploymentTimeline}</dd>
              </div>
            </dl>
            <details className="mt-4 text-xs leading-relaxed text-ink-muted">
              <summary className="cursor-pointer">How this estimate is calculated</summary>
              <p className="mt-2">
                Illustrative monthly workloads per 1,000 fans, multiplied by your reach. Staff time uses the
                handling time for each selected module. Deployment windows depend on organization tier.
              </p>
              <ul className="mt-2">
                {modules.map((item) => (
                  <li key={item.label}>
                    {item.label} · {item.perThousand} queries × {item.minutes} minutes
                  </li>
                ))}
              </ul>
            </details>
            <button
              disabled={!enabled.length}
              onClick={() => onSelectEstimate(estimate)}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent-emerald px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover disabled:opacity-50"
            >
              Lock Estimate &amp; Book Demo <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoiEstimator;
