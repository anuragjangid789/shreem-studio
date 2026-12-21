import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, Code2, Image as ImageIcon, Paintbrush } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { SERVICES } from '../../data/siteContent';
import Button from '../ui/Button';

const SERVICE_ICONS = {
  Code2,
  Paintbrush,
  Image: ImageIcon,
  Box,
};

export default function Services({ onOpenContact }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.services-intro-item', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.service-card-outer', {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: { amount: 0.35, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('.services-sparkle', {
          rotation: 90,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative z-10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Intro Block */}
          <div className="lg:col-span-5 space-y-5">
            <div className="services-intro-item flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                Our Services
              </span>
              <span className="h-px w-12 bg-burgundy/45" aria-hidden="true" />
            </div>

            <h2 className="services-intro-item font-serif font-bold text-ink-primary h2-fluid">
              From design to development, we cover{' '}
              <em className="italic font-semibold text-burgundy">it all.</em>
            </h2>

            <p className="services-intro-item text-base text-ink-secondary leading-[1.65] max-w-md">
              Creative solutions to grow your brand in the digital world.
            </p>

            <div className="services-intro-item pt-1">
              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onOpenContact('Custom Service Inquiry')}
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Right 7 Columns: 2x2 Card Grid */}
          <div className="lg:col-span-7 services-grid grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Code2;
              return (
                <div key={service.id} className="service-card-outer">
                  <motion.button
                    type="button"
                    onClick={() => {
                      if (service.href) {
                        window.open(service.href, '_blank', 'noopener,noreferrer');
                      } else {
                        onOpenContact(service.title);
                      }
                    }}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="group w-full h-full text-left p-6 sm:p-7 rounded-2xl bg-surface border border-border-rose shadow-card hover:border-burgundy/30 hover:shadow-card-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                  >
                    <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-burgundy mb-5 transition-transform duration-200 group-hover:scale-[1.08]">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif font-bold text-ink-primary text-lg sm:text-xl leading-snug">
                        {service.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-ink-secondary group-hover:text-burgundy transition-all duration-200 group-hover:translate-x-1.5 shrink-0" />
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
