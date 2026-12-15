import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { FAQS } from '../../data/siteContent';
import SectionHeader from '../ui/SectionHeader';

export default function FAQ() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.faq-row-outer', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-list',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  const toggleItem = (idx) => {
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      ref={containerRef}
      className="relative z-10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Columns: Sticky Header on Desktop */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              subtitle="Find answers to common questions."
            />
          </div>

          {/* Right 8 Columns: Accordion List */}
          <div className="lg:col-span-8 faq-list space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = activeIndex === idx;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id} className="faq-row-outer">
                  <div className="rounded-xl bg-surface border border-border-rose shadow-card overflow-hidden transition-colors hover:border-burgundy/30">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="w-full px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-burgundy"
                    >
                      <span className="text-sm sm:text-base font-semibold text-ink-primary">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="text-ink-primary shrink-0"
                        aria-hidden="true"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-0 text-sm text-ink-secondary leading-[1.65] border-t border-border-rose/50 mt-0 pt-3">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
