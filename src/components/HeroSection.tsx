import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useMotionMode } from '../lib/perf';
import type { AppRoute } from '../lib/router';
import { HeroSculpture } from './HeroSculpture';

export interface HeroSectionProps {
  onNavigate: (path: AppRoute, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const { resolved } = useMotionMode();
  const smooth = resolved === 'smooth';

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (!smooth || event.pointerType !== 'mouse') return;
    const section = sectionRef.current;
    if (!section) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const pctX = ((clientX - rect.left) / rect.width) * 100;
      const pctY = ((clientY - rect.top) / rect.height) * 100;
      const normX = (clientX - rect.left) / rect.width - 0.5;
      const normY = (clientY - rect.top) / rect.height - 0.5;

      section.style.setProperty('--hx', `${pctX.toFixed(1)}%`);
      section.style.setProperty('--hy', `${pctY.toFixed(1)}%`);
      section.style.setProperty('--px', `${(normX * 22).toFixed(1)}px`);
      section.style.setProperty('--py', `${(normY * 22).toFixed(1)}px`);
      rafRef.current = null;
    });
  }

  function handlePointerLeave() {
    const section = sectionRef.current;
    if (!section) return;
    section.style.setProperty('--px', '0px');
    section.style.setProperty('--py', '0px');
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="hero-title"
      className="hero-ambient-glow relative overflow-hidden bg-obsidian pt-16 pb-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-12 px-[var(--gutter)] lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-6">
          <p className="eyebrow mask-reveal">Invoke Tech · Sports AI &amp; Managed IT</p>

          <h1
            id="hero-title"
            className="font-display mt-5 text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-ink"
          >
            <span className="mask-clip block">
              <span className="mask-reveal mask-reveal--delay-1 block">Bespoke AI &amp; IT for</span>
            </span>
            <span className="mask-clip block">
              <span className="mask-reveal mask-reveal--delay-2 font-serif-editorial block text-[1.12em] font-normal text-accent-text">
                modern sport.
              </span>
            </span>
          </h1>

          <p className="mask-reveal mask-reveal--delay-2 mt-6 max-w-[50ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            We design and engineer custom chatbots, sports AI capabilities, and resilient matchday IT for clubs, sports agencies, and premier leagues.
          </p>

          <div className="mask-reveal mask-reveal--delay-3 mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-luxury"
            >
              Start a Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/', 'services')}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-hairline-strong px-5 text-sm font-semibold text-ink hover:border-accent-gold/50 hover:bg-elevated"
            >
              Explore Capabilities
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>

          <p className="mask-reveal mask-reveal--delay-3 mt-7 text-xs tracking-wide text-ink-muted">
            Clubs &amp; Academies · Sports Agencies · Leagues &amp; Federations
          </p>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <HeroSculpture />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
