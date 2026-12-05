import type { Transition, Variants } from 'motion/react';

export const expressiveSpring: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

export const gentleSpring: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: expressiveSpring,
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

export const cardItemVariant: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.965 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: expressiveSpring,
  },
};
