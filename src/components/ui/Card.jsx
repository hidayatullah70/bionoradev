import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { MOTION_EASE, MOTION_DURATION, MOTION_SPRING, staggerDelay } from '../../lib/motion';

export function Card({ children, className, hover = true, glow = false, delay = 0, index, ...props }) {
  const resolvedDelay = typeof index === 'number' ? staggerDelay(index) : Math.min(delay, 0.36);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: MOTION_DURATION.enter,
        ease: MOTION_EASE.out,
        delay: resolvedDelay,
      }}
      whileHover={
        hover
          ? {
              y: -3,
              transition: MOTION_SPRING.snappy,
            }
          : undefined
      }
      whileTap={hover ? { scale: 0.96, transition: MOTION_SPRING.press } : undefined}
      className={cn(
        "rounded-2xl bg-surface border border-border p-6 sm:p-8 transition-colors duration-150",
        hover && "hover:border-slate-300 dark:hover:border-white/20 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
