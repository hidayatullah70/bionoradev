import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MOTION_SPRING, MOTION_DURATION, MOTION_EASE } from '../../lib/motion';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  onClick,
  target,
  rel,
  type = 'button',
  status = 'idle', // 'idle' | 'loading' | 'success'
  successLabel = 'Terkirim',
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const variants = {
    primary: "bg-brand-blue hover:bg-brand-deep text-white rounded-xl shadow-sm hover:shadow",
    gradient: "bg-brand-blue hover:bg-brand-deep dark:bg-brand-blue dark:hover:bg-brand-deep text-white rounded-xl shadow-sm hover:shadow",
    secondary: "bg-surface-muted/90 hover:bg-surface border border-border hover:border-slate-300 dark:hover:border-white/20 text-txt rounded-xl",
    outline: "bg-transparent border border-border hover:border-brand-blue text-txt hover:bg-surface-muted rounded-xl",
    ghost: "bg-transparent hover:bg-surface-muted text-txt-muted hover:text-txt rounded-xl",
    link: "bg-transparent text-accent hover:underline p-0 h-auto font-sans font-medium",
  };

  const sizes = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-sm sm:text-base px-5 py-2.5 sm:px-6 sm:py-3 gap-2.5",
  };

  const combinedClasses = cn(
    baseStyles,
    variants[variant] || variants.primary,
    variant !== 'link' && sizes[size],
    className
  );

  const content =
    status === 'idle' ? (
      children
    ) : (
      <AnimatePresence mode="wait" initial={false}>
        {status === 'loading' ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
            className="inline-flex items-center gap-2"
          >
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          </motion.span>
        ) : (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
            className="inline-flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{successLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    );

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//') || href.startsWith('https://wa.me');
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        target={target || (isExternal ? '_blank' : undefined)}
        rel={rel || (isExternal ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        transition={MOTION_SPRING.press}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      transition={MOTION_SPRING.press}
      {...props}
    >
      {content}
    </motion.button>
  );
}
