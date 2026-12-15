import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Headphones, TrendingUp, Zap } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { WHY_CHOOSE_FEATURES } from '../../data/siteContent';
import Button from '../ui/Button';

const FEATURE_ICONS = {
  Zap,
  Clock,
  Headphones,
  TrendingUp,
};

export default function WhyChooseUs({ onScrollTo }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.why-left-card', {
          x: -30,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.why-feature-outer', {
          x: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-features-grid',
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
      id="why-choose-us"
      ref={containerRef}
      className="relative z-10 py-10 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 5 Columns: Blush Highlight Card */}
          <div className="lg:col-span-5 why-left-card">
            <div className="rounded-3xl bg-blush border border-border-rose/70 p-8 sm:p-10 space-y-5">
              <h2 className="font-serif font-bold text-ink-primary h3-fluid sm:text-2xl">
                Why Choose Shreem Studio?
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-[1.65]">
                Because we design more than just websites, we design growth.
              </p>
              <div className="pt-1">
                <Button
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => onScrollTo('#work')}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: 2x2 Feature Grid */}
          <div className="lg:col-span-7 why-features-grid grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {WHY_CHOOSE_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon] || Zap;
              return (
                <div key={feature.id} className="why-feature-outer">
                  <motion.div
                    whileHover="hovered"
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-blush/50 transition-colors duration-200 cursor-default"
                  >
                    <motion.span
                      variants={{
                        hovered: {
                          rotate: [-6, 6, 0],
                          scale: 1.06,
                          transition: { duration: 0.4 },
                        },
                      }}
                      className="w-11 h-11 rounded-full bg-blush border border-border-rose/60 flex items-center justify-center text-burgundy shrink-0"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-ink-primary">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                        {feature.subtitle}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
