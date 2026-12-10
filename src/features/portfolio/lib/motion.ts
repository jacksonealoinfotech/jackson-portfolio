import type { Transition, Variants } from 'motion/react';

/** Shared motion language — keep timings consistent site-wide. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const springSoft: Transition = { type: 'spring', stiffness: 260, damping: 30, mass: 0.8 };
export const springSnappy: Transition = { type: 'spring', stiffness: 420, damping: 32 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' } as const;
