import { useCallback, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useMotionMode } from '../lib/perf';
import { BrandLogo } from './BrandLogo';
import { SpotlightCard } from './SpotlightCard';

export interface ContactSectionProps {
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'organisation', label: 'Club, agency, or league', type: 'text', autoComplete: 'organization' },
] as const;

const QUICK_PICKS = ['Chatbots', 'Sports AI', 'Managed IT', 'Full Partnership'] as const;

const controlClass =
  'mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-input-border bg-obsidian px-3.5 py-2 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text';

export function ContactSection({ preselectedTopic, onClearPrefill }: ContactSectionProps) {
  const { resolved } = useMotionMode();
  const lite = resolved === 'lite';
  const restoreFocus = useRef(false);
  const [notes, setNotes] = useState(preselectedTopic ?? '');
  const [previousTopic, setPreviousTopic] = useState(preselectedTopic);
  const [receipt, setReceipt] = useState<{
    name: string;
    email: string;
    organisation: string;
    project: string;
  } | null>(null);

  if (previousTopic !== preselectedTopic) {
    setPreviousTopic(preselectedTopic);
    if (preselectedTopic) {
      setNotes(preselectedTopic);
      setReceipt(null);
    }
  }

  const focusFormHeading = useCallback((heading: HTMLHeadingElement | null) => {
    if (heading && restoreFocus.current) {
      heading.focus();
      restoreFocus.current = false;
    }
  }, []);

  const focusReceipt = useCallback((heading: HTMLHeadingElement | null) => {
    heading?.focus();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const projectEl = event.currentTarget.elements.namedItem('project');
    if (projectEl instanceof HTMLTextAreaElement && !projectEl.value.trim()) {
      projectEl.setCustomValidity('Please tell us briefly what you would like to build.');
      projectEl.reportValidity();
      projectEl.setCustomValidity('');
      return;
    }

    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? '').trim();
    setReceipt({
      name: read('name'),
      email: read('email'),
      organisation: read('organisation'),
      project: read('project'),
    });
  }

  return (
    <section aria-labelledby="contact-title" className="bg-obsidian text-ink">
      <div className="mx-auto grid max-w-[var(--container-max)] items-start gap-12 px-[var(--gutter)] pb-[var(--section-y)] pt-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BrandLogo variant="mark" theme="dark" size="lg" />
          <h2
            id="contact-title"
            className="font-display mt-6 max-w-[16ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            Tell us what you want to{' '}
            <span className="font-serif-editorial text-accent-text">build.</span>
          </h2>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-ink-muted">
            Share your goals across chatbots, sports AI, or managed matchday IT — our engineers will respond with a tailored plan.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ink-muted">
            {[
              'Tailored to your existing website, media, and CRM tools',
              'Direct engineer response within one business day',
              'Supporting grassroots clubs, agencies, and premier leagues',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SpotlightCard className="bg-carbon p-6 sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            {receipt ? (
              <m.div
                key="receipt"
                initial={lite ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={lite ? undefined : { opacity: 0 }}
                transition={lite ? { duration: 0 } : { duration: 0.22 }}
                className="py-4"
              >
                <div className="flex items-center gap-3 text-accent-text">
                  <CheckCircle2 size={24} aria-hidden="true" />
                  <h3 ref={focusReceipt} tabIndex={-1} className="font-display text-2xl font-semibold text-ink">
                    Inquiry noted
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Thank you, {receipt.name || 'there'}. A summary of your inquiry for{' '}
                  <strong className="font-medium text-ink">{receipt.organisation || 'your organisation'}</strong>{' '}
                  is shown below.
                </p>

                <dl className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-hairline text-sm">
                  <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-ink-muted">Reply email</dt>
                    <dd className="text-ink">{receipt.email}</dd>
                  </div>
                  <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-ink-muted">Project brief</dt>
                    <dd className="text-ink">{receipt.project}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    restoreFocus.current = true;
                    setReceipt(null);
                  }}
                  className="mt-6 inline-flex min-h-11 items-center rounded-[var(--radius-control)] border border-hairline-strong px-4 text-sm font-semibold text-ink hover:border-accent-gold/50"
                >
                  Send another inquiry
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                onSubmit={handleSubmit}
                initial={lite ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={lite ? undefined : { opacity: 0 }}
                transition={lite ? { duration: 0 } : { duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 ref={focusFormHeading} tabIndex={-1} className="font-display text-2xl font-semibold text-ink">
                    Project inquiry
                  </h3>
                  {preselectedTopic && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotes('');
                        onClearPrefill?.();
                      }}
                      className="text-xs font-medium text-accent-text hover:underline"
                    >
                      Clear selected topic
                    </button>
                  )}
                </div>

                {FIELDS.map(({ name, label, type, autoComplete }) => (
                  <label key={name} className="block text-sm font-medium text-ink">
                    {label}
                    <input
                      name={name}
                      type={type}
                      autoComplete={autoComplete}
                      required
                      className={controlClass}
                    />
                  </label>
                ))}

                <div>
                  <span className="block text-sm font-medium text-ink">Focus areas</span>
                  <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Quick topic tags">
                    {QUICK_PICKS.map((pick) => {
                      const active = notes.includes(pick);
                      return (
                        <button
                          key={pick}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setNotes((prev) =>
                              prev.includes(pick)
                                ? prev
                                : prev.trim()
                                  ? `${prev.trim()} · ${pick}`
                                  : pick
                            )
                          }
                          className={
                            'min-h-9 rounded-full border px-3.5 text-xs font-medium ' +
                            (active
                              ? 'border-accent-gold bg-accent-gold/15 text-accent-text'
                              : 'border-hairline-strong text-ink-muted hover:text-ink')
                          }
                        >
                          {pick}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block text-sm font-medium text-ink">
                  What would you like to build?
                  <textarea
                    name="project"
                    rows={4}
                    required
                    value={notes}
                    onChange={(event) => setNotes(event.currentTarget.value)}
                    placeholder="Share your goals, timeline, and current tools..."
                    className={`${controlClass} min-h-[7rem] py-3`}
                  />
                </label>

                <button type="submit" className="btn-luxury w-full sm:w-auto">
                  Send Inquiry
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </m.form>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </section>
  );
}

export default ContactSection;
