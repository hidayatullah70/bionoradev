import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { WhatsAppIcon3D } from '../ui/WhatsAppIcon3D';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { MODAL_BACKDROP_VARIANTS, MODAL_PANEL_VARIANTS, MOTION_SPRING } from '../../lib/motion';

export function PortfolioModal({ project, projectName, locale, t, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="portfolio-modal-backdrop"
          variants={MODAL_BACKDROP_VARIANTS}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-4 pt-16 sm:pt-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            data-lenis-prevent
            layoutId={shouldReduceMotion ? undefined : `portfolio-card-${project.id}`}
            variants={MODAL_PANEL_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={MOTION_SPRING.layout}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-surface border border-border p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[86vh] overflow-y-auto"
          >
            <motion.button
              type="button"
              onClick={onClose}
              whileTap={{ scale: 0.96 }}
              transition={MOTION_SPRING.press}
              className="absolute top-4 right-4 p-2 rounded-full bg-surface-muted text-txt-muted hover:text-txt transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <div className="flex items-center gap-2 mb-2">
              <Badge variant="accent">
                {project.status === 'client'
                  ? t.portfolio.labels.clientBadge
                  : project.status === 'demo'
                  ? t.portfolio.labels.demoBadge
                  : t.portfolio.labels.conceptBadge}
              </Badge>
              <span className="text-xs text-txt-muted uppercase">
                {t.portfolio.filterLabels[project.category] || project.category}
              </span>
            </div>

            <h3 className="text-2xl font-heading font-semibold text-txt mb-1">
              {projectName}
            </h3>
            <p className="text-xs text-accent font-medium mb-4">
              {project.industry[locale] || project.industry.id}
            </p>

            {project.image && (
              <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] rounded-xl overflow-hidden border border-border mb-4 bg-slate-900/5 dark:bg-black/40 shadow-sm flex items-center justify-center">
                <img
                  src={project.image}
                  alt={`${projectName} Full Preview`}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div className="p-4 rounded-xl bg-surface-muted border border-border text-sm text-txt leading-relaxed mb-4">
              {project.description[locale] || project.description.id}
            </div>

            {project.url && (
              <div className="mb-5 p-3 rounded-xl bg-surface-muted/60 border border-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-txt-muted truncate">{project.url}</span>
                </div>
                <Button
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="gap-1 shrink-0 text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.portfolio.labels.visitSite}</span>
                </Button>
              </div>
            )}

            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-txt-muted block mb-2">
                {t.portfolio.labels.tech}
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-md bg-bg border border-border text-txt"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <Button
                href={buildWhatsAppUrl({
                  locale,
                  message:
                    locale === 'id'
                      ? `Halo BionoraDev, saya tertarik dengan proyek ${projectName} (${project.url || ''}) dan ingin berdiskusi untuk bisnis saya.`
                      : `Hello BionoraDev, I am interested in the ${projectName} project (${project.url || ''}) and would like to discuss a similar solution for my business.`,
                })}
                variant="gradient"
                size="md"
                className="group w-full justify-center gap-2 font-bold"
              >
                <WhatsAppIcon3D className="w-4 h-4 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" size={16} />
                <span>{locale === 'id' ? 'Diskusikan Proyek Serupa' : 'Discuss Similar Project'}</span>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
