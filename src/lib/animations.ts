import type { Variants } from 'framer-motion';

// ── Tab transition (direction-aware slide) ───────────────────────────────────
export function tabVariants(direction: number): Variants {
  return {
    initial: {
      opacity: 0,
      x: direction > 0 ? 24 : -24,
      filter: 'blur(2px)',
    },
    animate: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: {
      opacity: 0,
      x: direction > 0 ? -24 : 24,
      filter: 'blur(2px)',
      transition: { duration: 0.14, ease: [0.55, 0, 1, 0.45] },
    },
  };
}

// ── Staggered children fade-in ────────────────────────────────────────────────
export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

export const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 10, filter: 'blur(2px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ── Terminal line reveal ──────────────────────────────────────────────────────
export const termLineVariants: Variants = {
  hidden:  { opacity: 0, x: -10 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.15, ease: 'easeOut' },
  },
};

// ── Slide-up panel (terminal, dropdowns) ─────────────────────────────────────
export const slideUpVariants: Variants = {
  hidden:  { opacity: 0, y: 8, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0, y: 8, scale: 0.97,
    transition: { duration: 0.1, ease: 'easeIn' },
  },
};
