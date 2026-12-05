import { useReducedMotion } from 'motion/react';

/**
 * Always uses the unified Smooth luxury motion profile.
 * Respects OS-level `prefers-reduced-motion` accessibility automatically.
 */
export function useSmoothMotion(): { reduced: boolean } {
  const reduced = Boolean(useReducedMotion());
  return { reduced };
}
