import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Card({ children, className, hover = true, glow = false, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        bounce: 0.2,
        visualDuration: 0.45,
        delay: Math.min(delay, 0.3),
      }}
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.01,
              transition: { type: 'spring', stiffness: 400, damping: 28 },
            }
          : undefined
      }
      whileTap={hover ? { scale: 0.995 } : undefined}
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
