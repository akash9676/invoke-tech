import { useEffect, useRef, type ReactNode } from 'react';
import { useMotionMode } from '../lib/perf';

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}

/**
 * Pointer-tracking specular highlight & subtle 3D tilt wrapper.
 * Updates CSS custom properties directly on the DOM node inside a single rAF
 * so mouse movement triggers zero React re-renders and disables cleanly on
 * touch screens or lite/reduced-motion mode.
 */
export function SpotlightCard({ children, className = '', tilt = false }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const { resolved } = useMotionMode();
  const interactive = resolved === 'smooth';

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!interactive || event.pointerType !== 'mouse') return;
    const node = cardRef.current;
    if (!node) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      node.style.setProperty('--mx', `${x.toFixed(1)}px`);
      node.style.setProperty('--my', `${y.toFixed(1)}px`);

      if (tilt) {
        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        node.style.setProperty('--rx', `${(nx * 2.4).toFixed(2)}deg`);
        node.style.setProperty('--ry', `${(-ny * 2.4).toFixed(2)}deg`);
      }
      rafRef.current = null;
    });
  }

  function handlePointerLeave() {
    if (!interactive) return;
    const node = cardRef.current;
    if (!node) return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (tilt) {
      node.style.setProperty('--rx', '0deg');
      node.style.setProperty('--ry', '0deg');
    }
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${tilt && interactive ? 'spotlight-card--tilt' : ''} ${className}`}
    >
      <span aria-hidden="true" className="spotlight-card__glow" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default SpotlightCard;
