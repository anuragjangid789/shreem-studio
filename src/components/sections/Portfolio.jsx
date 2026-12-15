import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Image as ImageIcon, Paintbrush } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { PORTFOLIO_ITEMS } from '../../data/siteContent';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

const PORTFOLIO_ICONS = {
  Paintbrush,
  Image: ImageIcon,
  Globe,
};

export default function Portfolio({ onOpenContact }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.portfolio-card-outer', {
          y: 45,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative z-10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title="Crafted across every medium"
          subtitle="Selected work across graphic design, custom illustration, and responsive website design."
          align="center"
        />

        {/* 3-Column Portfolio Grid */}
        <div className="portfolio-grid mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PORTFOLIO_ITEMS.map((item) => {
            const Icon = PORTFOLIO_ICONS[item.icon] || Paintbrush;

            return (
              <div key={item.id} className="portfolio-card-outer">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className="group h-full rounded-2xl bg-surface border border-border-rose shadow-card hover:border-burgundy/30 hover:shadow-card-hover transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-burgundy shrink-0 transition-transform duration-200 group-hover:scale-[1.08]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-burgundy/80">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-ink-primary text-xl leading-snug">
                      {item.category}
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-secondary leading-[1.65]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-7">
                    <Button
                      variant="outline"
                      size="md"
                      className="w-full"
                      icon={<ArrowRight className="w-4 h-4" />}
                      onClick={() => onOpenContact(item.category)}
                    >
                      Inquire About {item.category}
                    </Button>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
