import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animates a heading/title word-by-word when scrolled into view using GSAP + ScrollTrigger.
 * Respects prefers-reduced-motion and preserves natural word wrapping and screen-reader accessibility.
 */
export function AnimatedWords({ text, as: Tag = 'h2', className = '', start = 'top 88%' }) {
  const containerRef = useRef(null);
  const words = typeof text === 'string' ? text.trim().split(/\s+/) : [];

  useGSAP(
    () => {
      if (!containerRef.current || words.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.animated-word', {
          yPercent: 110,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.06,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [text], revertOnUpdate: true }
  );

  if (words.length === 0) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <React.Fragment key={`${index}-${word}`}>
          <span className="inline-block overflow-hidden align-bottom" aria-hidden="true">
            <span className="animated-word inline-block will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}
