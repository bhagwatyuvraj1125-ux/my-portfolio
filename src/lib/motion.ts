import type { Transition, Variants } from 'framer-motion';

/**
 * Restrained Swiss engineering motion presets.
 * Subtle opacity/translate transitions using compositor-only properties.
 */
export const ENGINEERING_EASE = [0.22, 1, 0.36, 1] as const;

export const MICRO_TRANSITION: Transition = {
  duration: 0.16,
  ease: ENGINEERING_EASE,
};

export const SECTION_TRANSITION: Transition = {
  duration: 0.32,
  ease: ENGINEERING_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SECTION_TRANSITION,
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.28, ease: ENGINEERING_EASE },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: ENGINEERING_EASE },
  },
};
