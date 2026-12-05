import { m, useScroll, useSpring } from 'motion/react';
import { useMotionMode } from '../lib/perf';

export function ScrollProgressBar() {
  const { resolved } = useMotionMode();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (resolved === 'lite') return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-accent-gold via-accent-platinum to-accent-gold"
    />
  );
}

export default ScrollProgressBar;
