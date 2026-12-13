import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink, Eye, CheckCircle } from 'lucide-react';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { MagneticButton } from '../ui/MagneticButton';
import { PortfolioModal } from './PortfolioModal';
import { portfolioData } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Portfolio({ locale, t }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const pinSectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const isFilterChangeRef = useRef(false);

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

  useGSAP(
    () => {
      const section = pinSectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track || filteredProjects.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (getScrollDistance() <= 0) {
          setScrollProgress(1);
          setActiveIndex(0);
          ScrollTrigger.refresh();
          if (isFilterChangeRef.current) {
            isFilterChangeRef.current = false;
            const targetY = section.getBoundingClientRect().top + window.scrollY;
            if (window.__lenis) {
              window.__lenis.scrollTo(targetY, { immediate: true });
            } else {
              window.scrollTo(0, targetY);
            }
          }
          return;
        }

        const scrollTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), 400)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              setScrollProgress(p);
              const idx = Math.min(
                filteredProjects.length - 1,
                Math.floor(p * filteredProjects.length)
              );
              setActiveIndex(idx);
            },
          },
        });

        // Subtle horizontal parallax on each project mockup image
        const cards = gsap.utils.toArray('.showcase-card', track);
        cards.forEach((card) => {
          const img = card.querySelector('.showcase-parallax-img');
          if (!img) return;
          gsap.fromTo(
            img,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });

        ScrollTrigger.refresh();
        if (isFilterChangeRef.current && scrollTween.scrollTrigger) {
          isFilterChangeRef.current = false;
          const targetY = scrollTween.scrollTrigger.start;
          if (window.__lenis) {
            window.__lenis.scrollTo(targetY, { immediate: true });
          } else {
            window.scrollTo(0, targetY);
          }
        }
      });

      return () => mm.revert();
    },
    { scope: pinSectionRef, dependencies: [selectedFilter, filteredProjects.length], revertOnUpdate: true }
  );

  const handleFilterChange = (filterId) => {
    isFilterChangeRef.current = true;
    setSelectedFilter(filterId);
    setScrollProgress(0);
    setActiveIndex(0);
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(filteredProjects.length).padStart(2, '0');

  return (
    <section
      id="portfolio"
      ref={pinSectionRef}
      className="hallmark-section hallmark-section-portfolio relative py-16 sm:py-20 lg:pt-[4.5rem] lg:pb-4 lg:h-screen lg:flex lg:flex-col lg:justify-between scroll-mt-16 overflow-x-clip"
    >
      <Container className="relative z-10 w-full lg:flex-1 lg:flex lg:flex-col lg:justify-between lg:min-h-0">
        {/* Compact Header + Filter Row on Desktop */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-6 mb-8 lg:mb-2 shrink-0">
          <div className="text-center lg:text-left">
            <SectionHeading
              badge={t.portfolio.badge}
              title={t.portfolio.title}
              align="left"
              className="mb-0 mx-auto lg:mx-0 [&>div]:justify-center lg:[&>div]:justify-start [&>div]:lg:mb-1.5"
            />
            <p className="mt-3 text-sm sm:text-base text-txt-muted leading-relaxed max-w-2xl mx-auto lg:hidden">
              {t.portfolio.subtitle}
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center justify-center lg:justify-end flex-wrap lg:flex-nowrap gap-1.5 shrink-0">
            {filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  selectedFilter === tab.id
                    ? 'bg-brand-blue text-white shadow-sm border border-brand-blue font-semibold'
                    : 'bg-surface-muted text-txt-muted hover:text-txt hover:bg-surface border border-border'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Viewport (Centered vertically on desktop) */}
        <div ref={viewportRef} className="w-full overflow-visible lg:overflow-x-hidden lg:overflow-y-visible lg:my-auto py-1">
          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 lg:gap-8 will-change-transform"
          >
            {filteredProjects.map((project, index) => {
              const projectName = getProjectName(project);
              const projectNumber = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={project.id}
                  className="showcase-card group shrink-0 lg:w-[68vw] lg:max-w-[920px] rounded-2xl bg-surface border border-border hover:border-brand-blue/50 dark:hover:border-brand-cyan/50 transition-colors duration-300 p-4 sm:p-5 lg:p-4 flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-5 items-stretch shadow-sm"
                >
                  {/* Mockup Preview with Parallax Image */}
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:h-[clamp(190px,36vh,320px)] rounded-xl overflow-hidden border border-border/80 bg-surface-muted">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${projectName} Screenshot`}
                        loading="lazy"
                        className="showcase-parallax-img w-full h-full object-cover object-top scale-110 transition-transform duration-500 ease-out group-hover:scale-[1.13] will-change-transform"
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
                      <span className="text-xs font-medium text-brand-deep dark:text-brand-cyan block mb-1">
                        {project.industry[locale] || project.industry.id}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-heading font-semibold text-txt group-hover:text-brand-deep dark:group-hover:text-brand-cyan transition-colors mb-2">
                        {projectName}
                      </h3>
                      <p className="text-sm text-txt-muted leading-relaxed line-clamp-2 mb-3">
                        {project.description[locale] || project.description.id}
                      </p>

                      <div className="flex items-center gap-1.5 flex-wrap mb-2.5">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-md bg-surface-muted border border-border text-txt-muted font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center gap-2.5 flex-wrap">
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
                </article>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-txt-muted">
            {t.portfolio.labels.noProjects}
          </div>
        )}

        {/* Minimal Scroll Progress Indicator (Desktop Pinned Showcase) */}
        {filteredProjects.length > 0 && (
          <div className="hidden lg:flex items-center justify-between gap-6 pt-3 border-t border-border/60 shrink-0">
            <div className="flex items-center gap-3 text-xs font-mono text-txt-muted tabular-nums">
              <span className="font-bold text-txt">{formattedIndex}</span>
              <span>/</span>
              <span>{formattedTotal}</span>
            </div>

            <div className="flex-1 h-1 rounded-full bg-surface-muted overflow-hidden">
              <div
                className="h-full bg-brand-blue dark:bg-brand-cyan transition-[width] duration-75 ease-out rounded-full"
                style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
              />
            </div>

            <span className="text-xs text-txt-muted">
              {locale === 'id' ? 'Scroll untuk menjelajah →' : 'Scroll to explore →'}
            </span>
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
