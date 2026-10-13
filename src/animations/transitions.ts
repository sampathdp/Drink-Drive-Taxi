import type { Transition, Variants } from "motion/react";

/** Route transition (template.tsx) — subtle 350ms fade/lift. */
export const pageTransition: { variants: Variants; transition: Transition } = {
  variants: {
    initial: { opacity: 0, y: 14 },
    enter: { opacity: 1, y: 0 },
  },
  transition: { duration: 0.35, ease: [0.165, 0.85, 0.45, 1] },
};

/** Mobile drawer — reference slides in from the left over 0.3s. */
export const drawer: Variants = {
  closed: { x: "-100%" },
  open: { x: 0 },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

/** Fleet filter grid items */
export const cardPop: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.165, 0.85, 0.45, 1] },
  }),
  exit: { opacity: 0, y: -16, scale: 0.97, transition: { duration: 0.25 } },
};

export const ease = [0.165, 0.85, 0.45, 1] as const;
