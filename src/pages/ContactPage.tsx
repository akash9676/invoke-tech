import { ContactSection } from '../components/ContactSection';

export interface ContactPageProps {
  preselectedTopic?: string | null;
  onClearPrefill?: () => void;
}

export function ContactPage({ preselectedTopic, onClearPrefill }: ContactPageProps) {
  return <ContactSection preselectedTopic={preselectedTopic} onClearPrefill={onClearPrefill} />;
}

export default ContactPage;
