import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, MOTION_DURATION } from '../../lib/motion';

/**
 * Animates numeric/text metric changes with a crisp vertical digit roll.
 * Automatically falls back to instant/fade swap when prefers-reduced-motion is active.
 */
export function RollingNumber({ value, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const displayValue = String(value ?? '');

  return (
    <span className={`inline-flex overflow-hidden align-baseline tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={displayValue}
          initial={shouldReduceMotion ? { opacity: 0 } : { y: '65%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { y: '-65%', opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? MOTION_DURATION.instant : MOTION_DURATION.rolling,
            ease: MOTION_EASE.out,
          }}
          className="inline-block will-change-transform"
        >
          {displayValue}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
