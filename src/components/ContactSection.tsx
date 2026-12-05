import { useCallback, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2 } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { useMotionMode } from '../lib/perf';
import { BrandLogo } from './BrandLogo';
import type { EstimateSelection } from './RoiEstimator';

export interface ContactSectionProps {
  prefilledEstimate?: EstimateSelection | null;
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

const fields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'organisation', label: 'Club, agency, or league', type: 'text', autoComplete: 'organization' },
] as const;
const quickPicks = ['Fan Chatbot', 'Sports AI', 'Managed IT', 'Full Suite'];
const control =
  'mt-2 min-h-11 w-full rounded-md border border-[#707c87] bg-pure px-3 py-2 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text';

function InquiryForm({ prefilledEstimate, preselectedTopic, onClearPrefill }: ContactSectionProps) {
  const { resolved } = useMotionMode();
  const restoreFocus = useRef(false);
  const scope = [preselectedTopic, prefilledEstimate?.selectedModules.join(', ')].filter(Boolean).join(' · ');
  const [notes, setNotes] = useState(scope);
  const [receipt, setReceipt] = useState<{
    name: string;
    email: string;
    organisation: string;
    project: string;
    scope: string;
  } | null>(null);
  const [showPrefill, setShowPrefill] = useState(true);
  const context = JSON.stringify([preselectedTopic, prefilledEstimate]);
  const [previousContext, setPreviousContext] = useState(context);
  if (previousContext !== context) {
    setPreviousContext(context);
    setShowPrefill(true);
    if (prefilledEstimate || preselectedTopic) {
      setNotes(scope);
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

  function clearPrefill() {
    setShowPrefill(false);
    if (notes === scope) setNotes('');
    onClearPrefill?.();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const project = event.currentTarget.elements.namedItem('project');
    if (project instanceof HTMLTextAreaElement && !project.value.trim()) {
      project.setCustomValidity('Describe your project.');
      project.reportValidity();
      project.setCustomValidity('');
      return;
    }
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    setReceipt({
      name: read('name'),
      email: read('email'),
      organisation: read('organisation'),
      project: read('project'),
      scope: showPrefill ? estimateSummary : '',
    });
  }

  const estimateSummary = prefilledEstimate
    ? [
        prefilledEstimate.tierLabel,
        prefilledEstimate.monthlyFans.toLocaleString('en-GB') + ' fans per month',
        prefilledEstimate.selectedModules.join(', '),
        prefilledEstimate.estimatedQueriesAutomated.toLocaleString('en-GB') +
          ' inquiries automated per month',
        prefilledEstimate.estimatedHoursSaved.toLocaleString('en-GB') + ' team hours saved per month',
        prefilledEstimate.deploymentTimeline,
      ].join(' · ')
    : (preselectedTopic ?? '');

  return (
    <div className="min-w-0 rounded-xl border border-hairline-strong bg-pure p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {receipt ? (
          <m.div
            key="receipt"
            initial={resolved === 'lite' ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.18 }}
          >
            <CheckCircle2 size={30} aria-hidden="true" className="text-accent-text" />
            <h3 ref={focusReceipt} tabIndex={-1} className="font-display mt-4 text-2xl font-semibold">
              Your inquiry receipt
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              {receipt.name}, your project brief for {receipt.organisation} is ready. This preview generated
              your receipt locally.
            </p>
            <dl className="my-5 grid gap-4 border-y border-hairline py-5 text-sm">
              <div>
                <dt className="font-semibold">Work email</dt>
                <dd className="mt-1 break-words">{receipt.email}</dd>
              </div>
              <div>
                <dt className="font-semibold">Project brief</dt>
                <dd className="mt-1 whitespace-pre-line break-words">{receipt.project}</dd>
              </div>
              {receipt.scope && (
                <div>
                  <dt className="font-semibold">Selected scope</dt>
                  <dd className="mt-1 break-words">{receipt.scope}</dd>
                </div>
              )}
            </dl>
            <button
              type="button"
              onClick={() => {
                restoreFocus.current = true;
                setReceipt(null);
                clearPrefill();
                setNotes('');
              }}
              className="min-h-11 rounded-lg border border-hairline-strong px-4 text-sm font-semibold"
            >
              Send another inquiry
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            onSubmit={submit}
            initial={resolved === 'lite' ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={resolved === 'lite' ? { duration: 0 } : { duration: 0.18 }}
          >
            <h3 ref={focusFormHeading} tabIndex={-1} className="font-display mb-6 text-2xl font-semibold">
              Your project inquiry
            </h3>
            {showPrefill && estimateSummary && (
              <div className="mb-5 rounded-lg border border-hairline-strong bg-accent-emerald/5 p-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-accent-text">
                    {prefilledEstimate ? 'Your project estimate' : 'Your selected focus'}
                  </strong>
                  <button type="button" onClick={clearPrefill} className="min-h-8 text-xs underline">
                    Clear
                  </button>
                </div>
                <p className="mt-1 leading-relaxed">{estimateSummary}</p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label
                  key={field.name}
                  className={
                    'min-w-0 text-sm font-medium ' + (field.name === 'organisation' ? 'sm:col-span-2' : '')
                  }
                >
                  {field.label}
                  <input
                    required
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    pattern={field.type === 'text' ? '.*\\S.*' : undefined}
                    className={control}
                  />
                </label>
              ))}
              <label className="min-w-0 text-sm font-medium sm:col-span-2">
                What would you like to build?
                <textarea
                  required
                  rows={3}
                  name="project"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className={control + ' resize-y'}
                />
              </label>
            </div>
            <div role="group" aria-label="Add a project focus" className="mt-3 flex flex-wrap gap-2">
              {quickPicks.map((pick) => (
                <button
                  type="button"
                  key={pick}
                  onClick={() => setNotes((value) => (value.trim() ? value.trimEnd() + '\n' + pick : pick))}
                  disabled={notes.split('\n').includes(pick)}
                  className="min-h-8 rounded-full border border-hairline-strong px-3 text-xs disabled:bg-accent-emerald/10"
                >
                  {pick}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-deep px-5 text-sm font-semibold text-white"
            >
              Send Inquiry <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <p className="mt-3 text-xs text-ink-muted">Preview form · generates a local receipt only.</p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactSection(props: ContactSectionProps) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="light-editorial-band bg-pure">
      <div className="mx-auto grid max-w-[var(--container-max)] items-start gap-9 px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-2 lg:gap-16">
        <div>
          <BrandLogo variant="mark" theme="light" size="md" />
          <h2
            id="contact-title"
            className="font-display mt-7 max-w-[15ch] text-[length:var(--text-display-lg)] font-semibold leading-[1.04]"
          >
            Tell us what you want to build.
          </h2>
          <p className="mt-5 max-w-[48ch] leading-relaxed text-ink-muted">
            Share your goals — whether it’s a club fan chatbot, custom sports AI, or managed matchday IT — and
            our engineering team will respond with a tailored plan.
          </p>
          <ul className="mt-7 space-y-3 text-sm">
            {[
              'Built around your existing tools',
              'Response within 1 business day',
              'Tailored for clubs, agencies & leagues',
            ].map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Check size={16} aria-hidden="true" className="shrink-0 text-accent-text" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <InquiryForm {...props} />
      </div>
    </section>
  );
}

export default ContactSection;
