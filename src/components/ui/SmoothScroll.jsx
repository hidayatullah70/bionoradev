import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    window.__lenis = lenis ?? null;
    return () => {
      if (window.__lenis === lenis) {
        window.__lenis = null;
      }
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{ autoRaf: false, lerp: 0.1, allowNestedScroll: true }}
      ref={lenisRef}
    >
      <ScrollTriggerSync />
    </ReactLenis>
  );
}
