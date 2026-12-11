import { useCallback, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Download } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { EASE_LUXURY } from '../lib/motionPresets';
import { useSmoothMotion } from '../lib/perf';
import { SpotlightCard } from './SpotlightCard';

export interface ContactSectionProps {
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'organization', label: 'Club, agency, or league', type: 'text', autoComplete: 'organization' },
] as const;

const QUICK_PICKS = ['Chatbots', 'Sports AI', 'Managed IT', 'Full Partnership'] as const;

const controlClass =
  'mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-input-border bg-obsidian px-3.5 py-2 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text';

export function ContactSection({ preselectedTopic, onClearPrefill }: ContactSectionProps) {
  const { reduced } = useSmoothMotion();
  const restoreFocus = useRef(false);
  const [notes, setNotes] = useState(preselectedTopic ?? '');
  const [previousTopic, setPreviousTopic] = useState(preselectedTopic);
  const [receipt, setReceipt] = useState<{
    name: string;
    email: string;
    organization: string;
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
      organization: read('organization'),
      project: read('project'),
    });
  }

  return (
    <section aria-labelledby="contact-title" className="bg-obsidian text-ink">
      <div className="mx-auto grid max-w-[var(--container-max)] items-start gap-12 px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow mb-5">Contact Invoke Tech</p>
          <h1 id="contact-title" className="font-display text-[length:min(var(--text-display-xl),13vw)]">
            Start a <span className="text-accent-text">project.</span>
          </h1>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-ink-muted">
            Create a brief for your team to share with Invoke Tech. Your details stay in this browser until you share the file yourself.
          </p>
          <ul className="mt-8 hidden space-y-3 text-sm text-ink-muted lg:block">
            {[
              'Which sport and organization do you represent?',
              'What tools does your team use today?',
              'What would you like to change before your next event?',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SpotlightCard className="min-w-0 bg-carbon p-5 sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            {receipt ? (
              <m.div
                key="receipt"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_LUXURY }}
                className="py-4 wrap-anywhere"
              >
                <div className="flex items-center gap-3 text-accent-text">
                  <Check size={24} aria-hidden="true" />
                  <h3 ref={focusReceipt} tabIndex={-1} className="font-display text-2xl font-semibold text-ink">
                    Your brief is ready
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Thank you, {receipt.name || 'there'}. A summary of your inquiry for{' '}
                  <strong className="font-medium text-ink">{receipt.organization || 'your organization'}</strong>{' '}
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

                <a
                  download="invoke-tech-brief.txt"
                  href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                    [receipt.name, receipt.organization, receipt.email, '', receipt.project].join('\n')
                  )}`}
                  className="btn-primary mt-6 mr-3"
                >
                  Download brief <Download size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    restoreFocus.current = true;
                    setNotes('');
                    onClearPrefill?.();
                    setReceipt(null);
                  }}
                  className="btn-outline mt-6"
                >
                  Start another brief
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                onSubmit={handleSubmit}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_LUXURY }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 ref={focusFormHeading} tabIndex={-1} className="font-display text-2xl font-semibold text-ink">
                    Project details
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
                      const active = notes.split(' · ').includes(pick);
                      return (
                        <button
                          key={pick}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setNotes((prev) =>
                              active
                                ? prev.split(' · ').filter((part) => part !== pick).join(' · ')
                                : [prev.trim(), pick].filter(Boolean).join(' · ')
                            )
                          }
                          className={
                            'min-h-9 rounded-full border px-3.5 text-xs font-medium transition-colors ' +
                            (active
                              ? 'border-accent-lime bg-accent-lime/15 text-accent-text'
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

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Create project brief
                  <ArrowRight size={15} aria-hidden="true" />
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
