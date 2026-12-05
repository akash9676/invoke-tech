import { ArrowUpRight } from 'lucide-react';
import { m } from 'motion/react';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';
import { BrandLogo } from './BrandLogo';

export interface ClosingCtaBandProps {
  eyebrow?: string;
  headline: string;
  highlight: string;
  description: string;
  ctaLabel?: string;
  onAction: () => void;
}

export function ClosingCtaBand({
  eyebrow = 'Start a project',
  headline,
  highlight,
  description,
  ctaLabel = 'Contact Us',
  onAction,
}: ClosingCtaBandProps) {
  const { resolved } = useMotionMode();
  const lite = resolved === 'lite';

  return (
    <section className="cv-auto border-t border-hairline bg-obsidian text-ink">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter)] py-[var(--section-y)]">
        <m.div
          initial={lite ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: lite ? 0 : 0.6, ease: EASE_OUT_EXPO }}
          className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <BrandLogo variant="mark" size="sm" />
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <h2 className="font-display max-w-[18ch] text-[length:var(--text-display-lg)] leading-[1.04] font-semibold">
              {headline}{' '}
              <span className="font-serif-editorial text-accent-text">{highlight}</span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-muted">
              {description}
            </p>
          </div>
          <div className="flex lg:justify-end">
            <button type="button" onClick={onAction} className="btn-luxury">
              {ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </m.div>
      </div>
    </section>
  );
}

export default ClosingCtaBand;
