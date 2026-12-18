/**
 * Centralized UI Motion Tokens & Presets for BionoraDev
 * - Standard ease-out curve for entering elements (never linear, never >= 1s)
 * - Exit animations are always faster than enter animations
 * - Stagger capped to keep long lists snappy
 * - Respects prefers-reduced-motion via MotionConfig and explicit hooks
 */

export const MOTION_EASE = {
  out: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
};

export const MOTION_DURATION = {
  instant: 0.12,
  fast: 0.15,
  enter: 0.22,
  exit: 0.15,
  rolling: 0.24,
};

export const MOTION_SPRING = {
  press: { type: 'spring', stiffness: 520, damping: 32, mass: 0.6 },
  snappy: { type: 'spring', stiffness: 420, damping: 30 },
  drawer: { type: 'spring', stiffness: 360, damping: 32, mass: 0.85 },
  layout: { type: 'spring', stiffness: 380, damping: 32 },
  cardEnter: { type: 'spring', bounce: 0.18, visualDuration: 0.24 },
};

export const MOTION_STAGGER = {
  step: 0.04, // 40ms per item
  maxDelay: 0.36, // capped at 360ms
};

export function staggerDelay(index) {
  return Math.min(Math.max(0, index) * MOTION_STAGGER.step, MOTION_STAGGER.maxDelay);
}

export const PRESS_INTERACTION = {
  whileTap: { scale: 0.96 },
  transition: MOTION_SPRING.press,
};

export function getPopoverVariants(origin = 'bottom right') {
  return {
    initial: { opacity: 0, scale: 0.92, y: 8, transformOrigin: origin },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transformOrigin: origin,
      transition: MOTION_SPRING.drawer,
    },
    exit: {
      opacity: 0,
      scale: 0.94,
      y: 6,
      transformOrigin: origin,
      transition: { duration: MOTION_DURATION.exit, ease: MOTION_EASE.exit },
    },
  };
}

export const MODAL_BACKDROP_VARIANTS = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: MOTION_DURATION.enter, ease: MOTION_EASE.out } },
  exit: { opacity: 0, transition: { duration: MOTION_DURATION.exit, ease: MOTION_EASE.exit } },
};

export const MODAL_PANEL_VARIANTS = {
  initial: { opacity: 0, scale: 0.96, y: 12 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.enter, ease: MOTION_EASE.out },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: { duration: MOTION_DURATION.exit, ease: MOTION_EASE.exit },
  },
};
