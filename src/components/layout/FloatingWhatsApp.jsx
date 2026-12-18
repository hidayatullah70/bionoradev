import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiWhatsapp } from 'react-icons/si';
import { Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { siteConfig } from '../../config/siteConfig';
import { cn } from '../../lib/utils';
import { MOTION_SPRING, MOTION_DURATION, MOTION_EASE, getPopoverVariants } from '../../lib/motion';

export function FloatingWhatsApp({ locale = 'id' }) {
  const [showWidget, setShowWidget] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const toastTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setShowWidget(scrollY > 40);
      setShowBackToTop(scrollY > 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const consultationMessage =
    siteConfig.defaults?.whatsappMessage?.[locale] ||
    siteConfig.defaults?.whatsappMessage?.id ||
    'Halo BionoraDev, saya ingin berdiskusi mengenai kebutuhan website untuk bisnis saya.';

  const whatsAppUrl = buildWhatsAppUrl({ locale, message: consultationMessage });

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(consultationMessage).catch(() => {});
      setCopiedToast(true);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = setTimeout(() => {
        setCopiedToast(false);
      }, 2500);
    }
  };

  return (
    <aside
      aria-label={locale === 'id' ? 'Aksi Cepat WhatsApp BionoraDev' : 'BionoraDev WhatsApp Quick Actions'}
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] right-3 sm:bottom-[calc(6rem+env(safe-area-inset-bottom,0px))] sm:right-5 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3 select-none pointer-events-none"
    >
      {/* 1. Tombol Logo WhatsApp Langsung */}
      <div
        className={cn(
          "relative flex flex-col items-end transition-all duration-300 ease-out transform pointer-events-auto",
          showWidget
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-90 pointer-events-none"
        )}
      >
        <AnimatePresence>
          {copiedToast && (
            <motion.div
              key="wa-copied-toast"
              aria-live="polite"
              {...getPopoverVariants('bottom right')}
              className="absolute -top-10 right-0 px-3.5 py-1.5 rounded-full bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 text-xs font-semibold shadow-xl border border-emerald-400/50 backdrop-blur-md pointer-events-none whitespace-nowrap z-50 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{locale === 'id' ? 'Teks konsultasi tersalin!' : 'Consultation text copied!'}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppClick}
          whileTap={{ scale: 0.96 }}
          transition={MOTION_SPRING.press}
          aria-label={locale === 'id' ? 'Hubungi via WhatsApp' : 'Contact via WhatsApp'}
          title={locale === 'id' ? 'Hubungi via WhatsApp' : 'Contact via WhatsApp'}
          className="group relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50"
        >
          <div
            className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-white dark:border-white/80 transition-transform duration-200 group-hover:scale-110 overflow-hidden shadow-[0_4px_16px_rgba(37,211,102,0.45)] dark:shadow-[0_0_20px_rgba(37,211,102,0.65)]"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #4ade80 0%, #25D366 38%, #16a34a 65%, #065f46 100%)',
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-1.5 top-0.5 h-3.5 sm:h-4 rounded-full pointer-events-none opacity-85"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.3) 60%, transparent 100%)',
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-2 bottom-0.5 h-2 rounded-full pointer-events-none opacity-40"
              style={{
                background:
                  'radial-gradient(ellipse at bottom, rgba(255, 255, 255, 0.75) 0%, transparent 80%)',
              }}
            />
            <AnimatePresence mode="wait" initial={false}>
              {copiedToast ? (
                <motion.span
                  key="wa-check"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
                  className="relative z-10"
                >
                  <Check className="w-5 h-5 text-white drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.35)]" />
                </motion.span>
              ) : (
                <motion.span
                  key="wa-icon"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
                  className="relative z-10"
                >
                  <SiWhatsapp className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-white drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:rotate-[-6deg]" />
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.a>
      </div>

      {/* 2. Tombol Back To Top dengan Circular Scroll Progress Ring */}
      <div
        className={cn(
          "transition-all duration-300 ease-out transform",
          showBackToTop
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-75 pointer-events-none h-0 overflow-hidden"
        )}
      >
        <button
          type="button"
          onClick={scrollToTop}
          tabIndex={showBackToTop ? 0 : -1}
          aria-hidden={!showBackToTop}
          className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full cursor-pointer shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/50"
          aria-label={locale === 'id' ? `Kembali ke atas (${Math.round(scrollProgress)}%)` : `Back to top (${Math.round(scrollProgress)}%)`}
          title={locale === 'id' ? `Kembali ke atas (${Math.round(scrollProgress)}%)` : `Back to top (${Math.round(scrollProgress)}%)`}
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none z-10 overflow-visible"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21.5"
              fill="none"
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-700/80"
              strokeWidth="2.5"
            />
            <circle
              cx="24"
              cy="24"
              r="21.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeDasharray={135.09}
              strokeDashoffset={135.09 - (scrollProgress / 100) * 135.09}
              strokeLinecap="round"
              className="text-[#0066FF] dark:text-[#00E5FF] dark:drop-shadow-[0_0_6px_#00E5FF] transition-[stroke-dashoffset] duration-75 ease-out"
            />
          </svg>

          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#0B1220] flex items-center justify-center shadow-md dark:shadow-[0_2px_12px_rgba(0,0,0,0.5)] border border-slate-200/80 dark:border-white/10 group-hover:bg-slate-50 dark:group-hover:bg-[#131F33] transition-colors">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-slate-800 dark:text-white group-hover:text-[#0066FF] dark:group-hover:text-[#00E5FF] transition-all duration-200 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </div>
        </button>
      </div>
    </aside>
  );
}

export default FloatingWhatsApp;
