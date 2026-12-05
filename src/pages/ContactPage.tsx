import { ContactSection } from '../components/ContactSection';

export interface ContactPageProps {
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

export function ContactPage({ preselectedTopic, onClearPrefill }: ContactPageProps) {
  return (
    <>
      <header className="bg-obsidian text-ink">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] pt-14 pb-8 sm:pt-16">
          <p className="eyebrow mb-3">Contact Invoke Tech</p>
          <h1 className="font-display max-w-[18ch] text-[length:min(var(--text-display-xl),11vw)] font-semibold leading-[1.02]">
            Let&apos;s build something{' '}
            <span className="font-serif-editorial text-accent-text">built to last.</span>
          </h1>
        </div>
      </header>

      <ContactSection preselectedTopic={preselectedTopic} onClearPrefill={onClearPrefill} />
    </>
  );
}

export default ContactPage;
