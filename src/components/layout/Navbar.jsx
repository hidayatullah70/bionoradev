import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  Monitor,
  Globe,
  Sparkles,
  Cpu,
  Briefcase,
  Workflow,
  Tag,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import { scrollToSection, cn } from '../../lib/utils';
import { MOTION_SPRING } from '../../lib/motion';

export function Navbar({ theme, toggleTheme, locale, toggleLocale, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Synchronize effective dark/light mode state reactively
  useEffect(() => {
    const checkDark = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [theme]);

  const navLinks = [
    { label: t.nav.services, id: 'services', icon: Sparkles },
    { label: t.nav.solutions, id: 'solutions', icon: Cpu },
    { label: t.nav.portfolio, id: 'portfolio', icon: Briefcase },
    { label: t.nav.process, id: 'process', icon: Workflow },
    { label: t.nav.pricing, id: 'pricing', icon: Tag },
    { label: t.nav.why, id: 'why', icon: ShieldCheck },
    { label: t.nav.faq, id: 'faq', icon: HelpCircle },
  ];

  // ScrollSpy to track active section and scroll state (rAF-throttled)
  useEffect(() => {
    const sectionIds = ['services', 'solutions', 'portfolio', 'process', 'pricing', 'why', 'faq'];
    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setScrolled((prev) => {
        const next = scrollY > 50;
        return prev === next ? prev : next;
      });

      if (scrollY < 200) {
        setActiveSection((prev) => (prev === '' ? prev : ''));
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          const foundId = sectionIds[i];
          setActiveSection((prev) => (prev === foundId ? prev : foundId));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (id, e) => {
    e?.currentTarget?.blur();
    scrollToSection(id, () => {
      setActiveSection(id);
    });
  };

  return (
    <header
      className={cn(
        "hallmark-navbar fixed left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-300 ease-in-out w-full",
        "top-3 sm:top-4 px-0"
      )}
    >
      {/* Floating Pill Navbar (starts wide capsule, shrinks noticeably on scroll) */}
      <nav
        aria-label="Main Navigation"
        className={cn(
          "pointer-events-auto flex items-center justify-between gap-2 sm:gap-2.5 transition-all duration-300 ease-in-out border backdrop-blur-md",
          "bg-white/90 border-slate-200/85 shadow-[0_12px_36px_-6px_rgba(11,18,32,0.12)] ring-1 ring-black/5",
          "dark:bg-[#071328]/90 dark:border-white/15 dark:shadow-[0_12px_36px_-6px_rgba(0,0,0,0.7)] dark:ring-1 dark:ring-white/5",
          scrolled
            ? "is-scrolled w-[88%] max-w-sm lg:w-fit lg:max-w-[calc(100vw-2rem)] rounded-2xl lg:rounded-full px-3 sm:px-3.5 py-1.5"
            : "w-[96%] max-w-6xl lg:w-[min(1200px,calc(100vw-2rem))] rounded-2xl lg:rounded-full px-4 sm:px-6 py-2 sm:py-2.5"
        )}
      >
        {/* Brand Logo with Dynamic Theme Detection */}
        {(() => {
          const currentLogoSrc = isDarkMode
            ? "/assets/logo/logoTransDarkMode.png"
            : "/assets/logo/logoTransLightMode.png";

          const currentCapsuleClass = isDarkMode
            ? (activeSection === ''
                ? "bg-brand-blue/20 border-brand-blue/40 shadow-sm shadow-brand-blue/20"
                : "bg-white/5 border-white/10 hover:border-brand-blue/40 hover:bg-brand-blue/15")
            : (activeSection === ''
                ? "bg-blue-50/90 border-brand-blue/40 shadow-sm shadow-brand-blue/10"
                : "bg-slate-100/90 border-slate-200/90 shadow-sm hover:bg-white hover:border-brand-blue/40");

          return (
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setActiveSection('');
              }}
              whileTap={{ scale: 0.96 }}
              transition={MOTION_SPRING.press}
              className={cn(
                "flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 transition-all duration-300 border shrink-0 min-w-0 shadow-sm",
                currentCapsuleClass
              )}
              aria-label="BionoraDev Home"
            >
              <img
                key={currentLogoSrc}
                src={currentLogoSrc}
                alt="BionoraDev Logo"
                width="130"
                height="35"
                className={cn(
                  "w-auto max-w-[110px] sm:max-w-[130px] md:max-w-[145px] object-contain shrink-0 group-hover:scale-[1.02] transition-all duration-200",
                  scrolled ? "h-5 sm:h-6" : "h-6 sm:h-7 md:h-8"
                )}
              />
            </motion.a>
          );
        })()}

        {/* Desktop Navigation Links (.nav-menu specification) */}
        <div className="nav-menu hidden lg:flex items-center">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <motion.button
                key={link.id}
                onClick={(e) => handleNavClick(link.id, e)}
                aria-current={isActive ? 'page' : undefined}
                whileTap={{ scale: 0.96 }}
                transition={MOTION_SPRING.press}
                className={cn(
                  "group flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
                  isActive && "active"
                )}
              >
                {Icon && (
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 shrink-0 transition-colors duration-300",
                      isActive
                        ? "text-brand-deep dark:text-brand-cyan"
                        : "text-slate-500 group-hover:text-brand-deep dark:text-slate-400 dark:group-hover:text-brand-cyan"
                    )}
                  />
                )}
                <span>{link.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Vertical Divider before Controls (Desktop Only) */}
        <div className="hidden lg:block h-5 w-px bg-slate-300/80 dark:bg-white/15 mx-0.5 sm:mx-1 shrink-0" aria-hidden="true" />

        {/* Desktop Controls (Language, Theme) */}
        <div className="hidden lg:flex items-center gap-1.5">
          {/* Language Switcher Pill */}
          <motion.button
            onClick={toggleLocale}
            whileTap={{ scale: 0.96 }}
            transition={MOTION_SPRING.press}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/90 dark:bg-white/5 hover:border-brand-blue/40 hover:bg-brand-blue/10 hover:text-brand-deep dark:hover:border-brand-blue dark:hover:bg-brand-blue/20 dark:hover:text-white text-slate-700 dark:text-txt transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue group"
            aria-label={t.nav.langToggle}
            title={t.nav.langToggle}
          >
            <Globe className="w-3.5 h-3.5 text-brand-blue group-hover:text-brand-deep dark:text-accent dark:group-hover:text-brand-cyan transition-colors" />
            <span className="uppercase">{locale}</span>
          </motion.button>

          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.96 }}
            transition={MOTION_SPRING.press}
            className="p-2 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/90 dark:bg-white/5 hover:border-brand-blue/40 hover:bg-brand-blue/10 hover:text-brand-deep dark:hover:border-brand-blue dark:hover:bg-brand-blue/20 text-slate-700 dark:text-txt transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label={t.nav.themeToggle}
            title={`Theme: ${theme}`}
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-brand-cyan" />
            ) : theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Monitor className="w-4 h-4 text-brand-blue dark:text-accent" />
            )}
          </motion.button>
        </div>

        {/* Mobile Controls (< lg): Compact Pill Utilities (Main nav is in BottomTabBar) */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          {/* Quick Language Toggle */}
          <motion.button
            onClick={toggleLocale}
            whileTap={{ scale: 0.96 }}
            transition={MOTION_SPRING.press}
            className="min-h-[38px] min-w-[38px] px-2.5 py-1 text-xs font-bold rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/90 dark:bg-white/5 text-slate-700 dark:text-txt uppercase hover:border-brand-blue/40 hover:bg-brand-blue/10 hover:text-brand-deep dark:hover:border-brand-blue dark:hover:bg-brand-blue/20 dark:hover:text-white transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label={t.nav.langToggle}
            title={t.nav.langToggle}
          >
            {locale}
          </motion.button>

          {/* Quick Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.96 }}
            transition={MOTION_SPRING.press}
            className="min-h-[38px] min-w-[38px] p-2 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/90 dark:bg-white/5 text-slate-700 dark:text-txt hover:border-brand-blue/40 hover:bg-brand-blue/10 hover:text-brand-deep dark:hover:border-brand-blue dark:hover:bg-brand-blue/20 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label={t.nav.themeToggle}
            title={`Theme: ${theme}`}
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-brand-cyan" />
            ) : theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Monitor className="w-4 h-4 text-brand-blue dark:text-accent" />
            )}
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
