import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * Magnetic wrapper that subtly pulls its child toward the cursor on hover
 * using GPU-accelerated transforms. Disabled on touch devices and reduced motion.
 */
export function MagneticButton({ children, strength = 0.28, className = '' }) {
  const wrapperRef = useRef(null);
  const xToRef = useRef(null);
  const yToRef = useRef(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabledRef.current = canHover && !reducedMotion;

    if (!enabledRef.current) return;

    xToRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(el);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!enabledRef.current || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    xToRef.current?.(relX * strength);
    yToRef.current?.(relY * strength);
  };

  const handleMouseLeave = () => {
    if (!enabledRef.current) return;
    xToRef.current?.(0);
    yToRef.current?.(0);
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
