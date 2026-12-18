import React, { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Eye, CheckCircle, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { MagneticButton } from '../ui/MagneticButton';
import { RollingNumber } from '../ui/RollingNumber';
import { PortfolioModal } from './PortfolioModal';
import { portfolioData } from '../../data/portfolio';
import { MOTION_SPRING } from '../../lib/motion';

const AUTO_SLIDE_MS = 4500;

export function Portfolio({ locale, t }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const getProjectName = (project) =>
    typeof project?.name === 'object'
      ? project.name[locale] || project.name.id
      : project?.name;

  const filters = [
    { id: 'all', label: t.portfolio.filterLabels.all },
    { id: 'landing-page', label: t.portfolio.filterLabels['landing-page'] },
    { id: 'website', label: t.portfolio.filterLabels.website },
    { id: 'web-app', label: t.portfolio.filterLabels['web-app'] },
    { id: 'dashboard', label: t.portfolio.filterLabels.dashboard },
  ];

  const filteredProjects =
    selectedFilter === 'all'
      ? portfolioData
      : portfolioData.filter(
          (item) => item.category === selectedFilter || item.categories?.includes(selectedFilter)
        );

  const totalSlides = filteredProjects.length;
  const safeIndex = totalSlides > 0 ? Math.min(activeIndex, totalSlides - 1) : 0;

  const nextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-slide timer (pauses on hover, drag, modal open, or reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (totalSlides <= 1 || isHovered || isDragging || isPaused || activeModalProject || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [totalSlides, isHovered, isDragging, isPaused, activeModalProject, nextSlide]);

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId);
    setActiveIndex(0);
  };

  const handleDragEnd = (_, info) => {
    setIsDragging(false);
    if (totalSlides <= 1) return;
    if (info.offset.x < -50 || info.velocity.x < -300) {
      nextSlide();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      prevSlide();
    }
  };

  const formattedIndex = String(safeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <section
      id="portfolio"
      className="hallmark-section hallmark-section-portfolio relative py-16 sm:py-24 scroll-mt-16 overflow-x-clip"
    >
      <Container className="relative z-10 w-full">
        {/* Header + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-6 mb-8 sm:mb-10">
          <div className="text-center lg:text-left">
            <SectionHeading
              badge={t.portfolio.badge}
              title={t.portfolio.title}
              align="left"
              className="mb-0 mx-auto lg:mx-0 [&>div]:justify-center lg:[&>div]:justify-start [&>div]:lg:mb-2"
            />
            <p className="mt-2.5 text-sm sm:text-base text-txt-muted leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.portfolio.subtitle}
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center justify-center lg:justify-end flex-wrap gap-1.5 sm:gap-2 shrink-0">
            {filters.map((tab) => {
              const isSelected = selectedFilter === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  whileTap={{ scale: 0.96 }}
                  transition={MOTION_SPRING.press}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                    isSelected
                      ? 'text-white font-semibold'
                      : 'bg-surface-muted text-txt-muted hover:text-txt hover:bg-surface border border-border'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={MOTION_SPRING.layout}
                      className="absolute inset-0 rounded-lg bg-brand-blue shadow-sm -z-10"
                    />
                  )}
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Auto-Sliding Interactive Carousel */}
        {totalSlides > 0 ? (
          <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex cursor-grab active:cursor-grabbing touch-pan-y"
                animate={{ x: `-${safeIndex * 100}%` }}
                transition={MOTION_SPRING.drawer}
                drag={totalSlides > 1 && !shouldReduceMotion ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={handleDragEnd}
              >
                {filteredProjects.map((project, index) => {
                  const projectName = getProjectName(project);
                  const projectNumber = String(index + 1).padStart(2, '0');
                  const isModalActive = activeModalProject?.id === project.id;

                  return (
                    <div key={project.id} className="w-full shrink-0 px-0.5">
                      <motion.article
                        layoutId={
                          shouldReduceMotion || isModalActive
                            ? undefined
                            : `portfolio-card-${project.id}`
                        }
                        className="group rounded-2xl bg-surface border border-border hover:border-brand-blue/50 dark:hover:border-brand-cyan/50 transition-colors duration-300 p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch shadow-sm"
                      >
                        {/* Mockup Preview */}
                        <div className="lg:col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden border border-border/80 bg-slate-900/5 dark:bg-black/40 flex items-center justify-center select-none">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={`${projectName} Screenshot`}
                              loading="lazy"
                              draggable={false}
                              className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${project.gradient}`} />
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/40 pointer-events-none" />

                          {/* Top Row: Number, Category & Status */}
                          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-xs font-bold">
                                {projectNumber}
                              </span>
                              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/20 text-white">
                                {t.portfolio.filterLabels[project.category] || project.category}
                              </span>
                            </div>

                            {project.status === 'concept' ? (
                              <Badge variant="cyan">{t.portfolio.labels.conceptBadge}</Badge>
                            ) : project.status === 'demo' ? (
                              <Badge variant="blue">{t.portfolio.labels.demoBadge}</Badge>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 backdrop-blur-md">
                                <CheckCircle className="w-3 h-3 text-emerald-400" />
                                <span>{t.portfolio.labels.clientBadge}</span>
                              </span>
                            )}
                          </div>

                          {/* Bottom Domain Indicator */}
                          {project.domain && (
                            <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-1.5 text-[11px] text-slate-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                              <span className="truncate drop-shadow">{project.domain}</span>
                            </div>
                          )}
                        </div>

                        {/* Card Details & Magnetic Actions */}
                        <div className="lg:col-span-5 flex flex-col justify-between min-w-0">
                          <div>
                            <span className="text-xs font-medium text-brand-deep dark:text-brand-cyan block mb-1.5">
                              {project.industry[locale] || project.industry.id}
                            </span>
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-semibold text-txt group-hover:text-brand-deep dark:group-hover:text-brand-cyan transition-colors mb-3">
                              {projectName}
                            </h3>
                            <p className="text-sm text-txt-muted leading-relaxed line-clamp-3 mb-4">
                              {project.description[locale] || project.description.id}
                            </p>

                            <div className="flex items-center gap-1.5 flex-wrap mb-5">
                              {project.technologies.slice(0, 5).map((tech, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] px-2.5 py-0.5 rounded-md bg-surface-muted border border-border text-txt-muted font-medium"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-border flex items-center gap-2.5 flex-wrap">
                            <MagneticButton>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setActiveModalProject(project)}
                                className="gap-1.5 text-xs font-semibold text-txt-muted hover:text-txt border border-border"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{t.portfolio.labels.viewProject}</span>
                              </Button>
                            </MagneticButton>

                            {project.url && (
                              <MagneticButton>
                                <Button
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  variant="outline"
                                  size="sm"
                                  className="gap-1.5 text-xs font-semibold text-brand-deep dark:text-brand-cyan hover:border-brand-blue dark:hover:border-brand-cyan"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>{t.portfolio.labels.visitSite}</span>
                                </Button>
                              </MagneticButton>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Bottom Controls: Counter, Selectable Dots, Prev/Next & Pause */}
            {totalSlides > 1 && (
              <div className="mt-5 flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-2.5 text-xs font-mono text-txt-muted tabular-nums">
                  <RollingNumber value={formattedIndex} className="font-bold text-txt" />
                  <span>/</span>
                  <RollingNumber value={formattedTotal} />
                </div>

                {/* Clickable Dot Indicators per Portfolio */}
                <div className="flex items-center justify-center gap-1.5 flex-wrap" role="tablist" aria-label="Portfolio slides">
                  {filteredProjects.map((item, idx) => {
                    const isCurrent = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={getProjectName(item)}
                        title={getProjectName(item)}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                          isCurrent
                            ? 'w-7 bg-brand-blue dark:bg-brand-cyan'
                            : 'w-2.5 bg-border hover:bg-txt-muted/60'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Prev / Pause / Next Buttons */}
                <div className="flex items-center gap-1.5">
                  <motion.button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    whileTap={{ scale: 0.96 }}
                    transition={MOTION_SPRING.press}
                    aria-label={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
                    title={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
                    className="p-2 rounded-lg border border-border bg-surface-muted text-txt-muted hover:text-txt hover:border-brand-blue/50 transition-colors"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={prevSlide}
                    whileTap={{ scale: 0.96 }}
                    transition={MOTION_SPRING.press}
                    aria-label={locale === 'id' ? 'Proyek sebelumnya' : 'Previous project'}
                    className="p-2 rounded-lg border border-border bg-surface-muted text-txt-muted hover:text-txt hover:border-brand-blue/50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={nextSlide}
                    whileTap={{ scale: 0.96 }}
                    transition={MOTION_SPRING.press}
                    aria-label={locale === 'id' ? 'Proyek berikutnya' : 'Next project'}
                    className="p-2 rounded-lg border border-border bg-surface-muted text-txt-muted hover:text-txt hover:border-brand-blue/50 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 text-txt-muted">
            {t.portfolio.labels.noProjects}
          </div>
        )}
      </Container>

      <PortfolioModal
        project={activeModalProject}
        projectName={activeModalProject ? getProjectName(activeModalProject) : ''}
        locale={locale}
        t={t}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
