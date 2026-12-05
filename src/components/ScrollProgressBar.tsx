import { m, useScroll, useSpring } from 'motion/react';
import { useSmoothMotion } from '../lib/perf';

export function ScrollProgressBar() {
  const { reduced } = useSmoothMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-accent-gold via-accent-platinum to-accent-gold"
    />
  );
}

export default ScrollProgressBar;
