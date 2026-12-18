import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Cpu,
  Briefcase,
  Tag,
  MoreHorizontal,
  Workflow,
  ShieldCheck,
  HelpCircle,
  X,
} from 'lucide-react';
import { scrollToSection, cn } from '../../lib/utils';
import { MOTION_SPRING, getPopoverVariants } from '../../lib/motion';

const SECTION_IDS = ['services', 'solutions', 'portfolio', 'process', 'pricing', 'why', 'faq'];
const MORE_SECTION_IDS = ['process', 'why', 'faq'];

export function BottomTabBar({ locale, t }) {
  const [activeSection, setActiveSection] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 200) {
        setActiveSection('');
        return;
      }
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const primaryTabs = [
    { id: 'services', label: t.nav.services, icon: Sparkles },
    { id: 'solutions', label: t.nav.solutions, icon: Cpu },
    { id: 'portfolio', label: t.nav.portfolio, icon: Briefcase },
    { id: 'pricing', label: t.nav.pricing, icon: Tag },
  ];

  const secondaryLinks = [
    { id: 'process', label: t.nav.process, icon: Workflow },
    { id: 'why', label: t.nav.why, icon: ShieldCheck },
    { id: 'faq', label: t.nav.faq, icon: HelpCircle },
  ];

  const isMoreActive = MORE_SECTION_IDS.includes(activeSection);

  const handleTabClick = (id) => {
    scrollToSection(id, () => {
      setActiveSection(id);
      setMoreOpen(false);
    });
  };

  return (
    <div
      ref={containerRef}
      className="lg:hidden fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] pointer-events-none"
    >
      {/* Popover menu for secondary sections (Process, Why Us, FAQ) */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            key="bottom-more-popover"
            role="menu"
            aria-label={locale === 'id' ? 'Menu Tambahan' : 'More Sections'}
            {...getPopoverVariants('bottom right')}
            className="pointer-events-auto max-w-md mx-auto mb-1.5 px-1.5 py-1 rounded-full border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#071328]/95 backdrop-blur-xl shadow-2xl grid grid-cols-3 gap-1"
          >
            {secondaryLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleTabClick(item.id)}
                  whileTap={{ scale: 0.96 }}
                  transition={MOTION_SPRING.press}
                  className={cn(
                    "min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-colors",
                    isActive
                      ? "bg-blue-600 text-white shadow-sm dark:bg-brand-blue dark:text-white"
                      : "text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate max-w-full leading-tight">{item.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pill Bottom Tab Bar */}
      <nav
        aria-label={locale === 'id' ? 'Navigasi Bawah' : 'Bottom Navigation'}
        className="pointer-events-auto max-w-md mx-auto rounded-full border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#071328]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(11,18,32,0.14)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.75)] px-1.5 py-1 flex items-center justify-between gap-1"
      >
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              whileTap={{ scale: 0.96 }}
              transition={MOTION_SPRING.press}
              className={cn(
                "relative flex-1 min-w-0 min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
                isActive
                  ? "text-white"
                  : "text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-brand-cyan"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-tab-pill"
                  transition={MOTION_SPRING.layout}
                  className="absolute inset-0 rounded-full bg-blue-600 dark:bg-brand-blue shadow-sm -z-10"
                />
              )}
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full leading-tight">{tab.label}</span>
            </motion.button>
          );
        })}

        {/* More Tab */}
        <motion.button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          aria-haspopup="menu"
          whileTap={{ scale: 0.96 }}
          transition={MOTION_SPRING.press}
          className={cn(
            "flex-1 min-w-0 min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
            moreOpen || isMoreActive
              ? "bg-blue-50 text-blue-600 border border-blue-200 dark:bg-brand-blue/20 dark:text-brand-cyan dark:border-brand-cyan/40"
              : "text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-brand-cyan"
          )}
        >
          {moreOpen ? <X className="w-4 h-4 shrink-0" /> : <MoreHorizontal className="w-4 h-4 shrink-0" />}
          <span className="truncate max-w-full leading-tight">
            {locale === 'id' ? 'Lainnya' : 'More'}
          </span>
        </motion.button>
      </nav>
    </div>
  );
}
