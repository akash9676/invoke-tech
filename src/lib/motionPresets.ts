export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export const SPRING_SMOOTH = {
  type: 'spring',
  stiffness: 170,
  damping: 28,
  mass: 1,
} as const;

export const TRANSITION_SMOOTH = {
  duration: 0.42,
  ease: EASE_LUXURY,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
  margin: '0px 0px -6% 0px',
} as const;

export const FADE_SMOOTH = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: EASE_LUXURY },
  },
} as const;
