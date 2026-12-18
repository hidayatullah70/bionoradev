import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle, HelpCircle } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { faqData } from '../../data/faq';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon3D } from '../ui/WhatsAppIcon3D';
import { useReveal } from '../../hooks/useReveal';
import { MOTION_EASE, MOTION_DURATION, MOTION_SPRING, staggerDelay } from '../../lib/motion';

export function FAQ({ locale, t }) {
  const [openId, setOpenId] = useState('faq-1');
  const revealRef = useReveal();

  const toggleAccordion = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsAppUrl = buildWhatsAppUrl({
    locale,
    message: locale === 'id'
      ? "Halo BionoraDev, saya punya pertanyaan terkait pembuatan website yang belum ada di FAQ."
      : "Hello BionoraDev, I have a specific question not covered in the FAQ.",
  });

  return (
    <section id="faq" className="hallmark-section hallmark-section-faq py-20 sm:py-28 relative scroll-mt-16 overflow-hidden">
      <Container className="max-w-4xl">
        <SectionHeading
          badge={t.faq.badge}
          title={t.faq.title}
          subtitle={t.faq.subtitle}
        />

        {/* Accordion Container */}
        <div ref={revealRef} className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openId === item.id;
            const qText = item.question[locale] || item.question.id;
            const aText = item.answer[locale] || item.answer.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: MOTION_DURATION.enter,
                  ease: MOTION_EASE.out,
                  delay: staggerDelay(idx),
                }}
                className="rounded-2xl bg-surface border border-border overflow-hidden transition-colors duration-200"
              >
                <motion.button
                  onClick={() => toggleAccordion(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  whileTap={{ scale: 0.99 }}
                  transition={MOTION_SPRING.press}
                  className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors hover:bg-surface-muted/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="text-sm sm:text-base font-semibold text-txt">
                    {qText}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
                    className={`p-1 rounded-md bg-surface-muted text-txt-muted shrink-0 ${
                      isOpen ? 'text-brand-deep dark:text-brand-cyan' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-answer-${item.id}`}
                      role="region"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: MOTION_DURATION.enter, ease: MOTION_EASE.out },
                      }}
                      exit={{
                        opacity: 0,
                        y: -4,
                        transition: { duration: MOTION_DURATION.exit, ease: MOTION_EASE.exit },
                      }}
                      className="px-6 pb-6 pt-2 text-xs sm:text-sm text-txt-muted leading-relaxed border-t border-border/50"
                    >
                      {aText}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Bottom Helper / WhatsApp CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-surface-muted/60 border border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-heading font-semibold text-txt">
              {t.faq.moreQuestions}
            </h4>
            <p className="text-xs text-txt-muted mt-0.5">
              {locale === 'id' ? 'Tim kami siap berdiskusi langsung dan memberikan solusi terbaik.' : 'Our team is ready to discuss your specific requirements directly.'}
            </p>
          </div>

          <Button
            href={whatsAppUrl}
            variant="outline"
            size="sm"
            className="gap-2 shrink-0 group"
          >
            <WhatsAppIcon3D className="w-4 h-4 group-hover:scale-110 transition-transform" size={16} />
            <span>{t.faq.askWhatsapp}</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
