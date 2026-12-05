import { useId, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { CLIENT_TIERS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import type { EstimateSelection } from './RoiEstimator';

export interface ContactSectionProps {
  prefilledEstimate?: EstimateSelection | null;
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'organization', label: 'Organization name', type: 'text', autoComplete: 'organization' },
] as const;
type RequiredField = (typeof fields)[number]['name'] | 'tier';
type Errors = Partial<Record<RequiredField, string>>;
const control =
  'mt-2 min-h-11 w-full rounded-lg border border-hairline-strong bg-obsidian px-3 py-2 text-sm text-ink aria-invalid:border-amber-400';

function BookingForm({ prefilledEstimate, preselectedTopic, onClearPrefill }: ContactSectionProps) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [receipt, setReceipt] = useState<{
    name: string;
    email: string;
    organization: string;
    tier: string;
    notes: string;
  } | null>(null);
  const context = JSON.stringify([prefilledEstimate, preselectedTopic]);
  const [dismissedContext, setDismissedContext] = useState<string | null>(null);
  const estimate = dismissedContext === context ? null : prefilledEstimate;
  const topic = dismissedContext === context ? null : preselectedTopic;
  const defaultTier = estimate?.tierId ?? CLIENT_TIERS.find((tier) => topic?.includes(tier.label))?.id ?? '';
  const defaultNotes = [topic, estimate?.selectedModules.join(', ')].filter(Boolean).join('\n');
  const [overrides, setOverrides] = useState<{ tier?: string; notes?: string }>({});
  const [previousContext, setPreviousContext] = useState(context);
  if (previousContext !== context) {
    setPreviousContext(context);
    setDismissedContext(null);
    if (prefilledEstimate || preselectedTopic) {
      setOverrides({});
      setErrors({});
      setReceipt(null);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    const name = read('name');
    const email = read('email');
    const organization = read('organization');
    const tier = CLIENT_TIERS.find((item) => item.id === read('tier'));
    const invalid: Errors = {};
    if (!name) invalid.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      invalid.email = 'Enter a work email such as name@club.org.';
    if (!organization) invalid.organization = 'Enter your organization name.';
    if (!tier) invalid.tier = 'Choose an organization tier.';
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first || !tier) {
      form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    setReceipt({ name, email, organization, tier: tier.label, notes: read('notes') });
  }
  function clearPrefill() {
    setDismissedContext(context);
    onClearPrefill?.();
  }
  const errorFor = (field: RequiredField) =>
    errors[field] && (
      <span id={id + field + '-error'} className="mt-1 block text-xs text-accent-amber">
        {errors[field]}
      </span>
    );
  return (
    <div className="tactical-surface min-w-0 p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {receipt ? (
          <m.div
            key="receipt"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            ref={(node) => {
              node?.focus();
            }}
            tabIndex={-1}
          >
            <CheckCircle2 className="text-accent-text" size={32} />
            <h3 className="font-display mt-4 text-3xl font-semibold">Your inquiry receipt</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {receipt.name}, your demo brief for {receipt.organization} is ready. This preview generated the
              receipt locally.
            </p>
            <dl className="my-5 grid gap-3 border-y border-hairline py-4 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">Work email</dt>
                <dd className="break-words">{receipt.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Organization tier</dt>
                <dd>{receipt.tier}</dd>
              </div>
              {receipt.notes && (
                <div>
                  <dt className="text-xs text-ink-muted">Focus / notes</dt>
                  <dd className="whitespace-pre-line break-words">{receipt.notes}</dd>
                </div>
              )}
              {estimate && (
                <div>
                  <dt className="text-xs text-ink-muted">Locked estimate</dt>
                  <dd>
                    {estimate.estimatedQueriesAutomated.toLocaleString('en-US')} queries / month ·{' '}
                    {estimate.estimatedHoursSaved.toLocaleString('en-US')} hours saved ·{' '}
                    {estimate.deploymentTimeline}
                  </dd>
                </div>
              )}
            </dl>
            <button
              onClick={() => {
                setReceipt(null);
                setOverrides({});
                clearPrefill();
              }}
              className="min-h-11 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
            >
              Submit another inquiry
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3 className="font-display mb-5 text-2xl font-semibold">Book a demo</h3>
            {(estimate || topic) && (
              <div className="mb-5 rounded-lg border border-accent-emerald/40 bg-accent-emerald/5 p-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <strong className="flex items-center gap-2 text-accent-text">
                    <Check size={16} />
                    {estimate ? 'Estimate attached' : 'Selected focus'}
                  </strong>
                  <button type="button" onClick={clearPrefill} className="text-xs text-ink-muted underline">
                    Clear
                  </button>
                </div>
                {topic && <p className="mt-2">{topic}</p>}
                {estimate && (
                  <div className="mt-2 space-y-1">
                    <p>
                      {estimate.tierLabel} · {estimate.monthlyFans.toLocaleString('en-US')} fans / month
                    </p>
                    <p>{estimate.selectedModules.join(', ')}</p>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {estimate.estimatedQueriesAutomated.toLocaleString('en-US')} queries automated / month ·{' '}
                      {estimate.estimatedHoursSaved.toLocaleString('en-US')} hours saved / month ·{' '}
                      {estimate.deploymentTimeline}
                    </p>
                  </div>
                )}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.name} className="block text-sm">
                  {field.label}
                  <input
                    required
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    className={control}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? id + field.name + '-error' : undefined}
                  />
                  {errorFor(field.name)}
                </label>
              ))}
              <label className="block text-sm">
                Organization tier
                <select
                  required
                  name="tier"
                  value={overrides.tier ?? defaultTier}
                  onChange={(event) => setOverrides({ ...overrides, tier: event.target.value })}
                  className={control}
                  aria-invalid={Boolean(errors.tier)}
                  aria-describedby={errors.tier ? id + 'tier-error' : undefined}
                >
                  <option value="">Select a tier</option>
                  {CLIENT_TIERS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
                {errorFor('tier')}
              </label>
              <label className="block text-sm sm:col-span-2">
                Selected focus / notes <span className="text-xs text-ink-muted">(optional)</span>
                <textarea
                  name="notes"
                  value={overrides.notes ?? defaultNotes}
                  onChange={(event) => setOverrides({ ...overrides, notes: event.target.value })}
                  rows={3}
                  className={control + ' resize-y'}
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-3 rounded-lg bg-accent-emerald px-5 py-3 text-sm font-semibold text-on-accent hover:bg-accent-emerald-hover"
            >
              Prepare demo inquiry <ArrowUpRight size={17} />
            </button>
            <p className="mt-3 text-xs text-ink-muted">Preview form · generates a local receipt.</p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactSection(props: ContactSectionProps) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="cv-auto bg-obsidian text-ink">
      <div className="mx-auto grid max-w-[var(--container-max)] items-start gap-8 px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <BrandLogo variant="mark" size="lg" />
          <p className="eyebrow mb-3 mt-7">Talk to Invoke Tech</p>
          <h2
            id="contact-title"
            className="font-display max-w-[15ch] text-[length:var(--text-display-lg)] font-bold leading-none"
          >
            Plan your next matchday<span className="text-accent-text">.</span>
          </h2>
          <p className="mt-5 max-w-[44ch] leading-relaxed text-ink-muted">
            Tell us about your organization, the systems you run today and where your team needs support.
          </p>
        </div>
        <BookingForm {...props} />
      </div>
    </section>
  );
}

export default ContactSection;
