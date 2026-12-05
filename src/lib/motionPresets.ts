export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 } as const;
export const SPRING_SOFT = { type: 'spring', stiffness: 220, damping: 30 } as const;
export const VIEWPORT_ONCE = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } as const;

export const FADE_UP = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT_EXPO } },
} as const;

export const STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
} as const;
