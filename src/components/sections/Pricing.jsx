import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { PRICING_PLANS } from '../../data/siteContent';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

export default function Pricing({ onOpenContact }) {
  const containerRef = useRef(null);
  const [billing, setBilling] = useState('monthly');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pricing-card-outer', {
          y: 45,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pricing-grid',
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
      id="pricing"
      ref={containerRef}
      className="relative z-10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Plans"
          title="Plans for every budget"
          subtitle="Flexible plans for startups, businesses and growing brands."
          align="center"
        />

        {/* Monthly / Annual Billing Toggle */}
        <div className="mt-7 flex justify-center">
          <div
            className="inline-flex items-center p-1 rounded-full bg-blush border border-border-rose"
            role="group"
            aria-label="Billing frequency"
          >
            {['monthly', 'annual'].map((cycle) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBilling(cycle)}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                    active ? 'text-white' : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billingToggle"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-burgundy"
                    />
                  )}
                  <span className="relative z-10 capitalize">
                    {cycle}
                    {cycle === 'annual' && (
                      <span className="ml-1 text-[10px] opacity-85">
                        (-20%)
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="pricing-grid mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price =
              billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;

            return (
              <div
                key={plan.id}
                className={`pricing-card-outer ${
                  plan.featured ? 'lg:-translate-y-2' : ''
                }`}
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`relative h-full rounded-2xl bg-surface p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-200 ${
                    plan.featured
                      ? 'border-2 border-burgundy shadow-featured'
                      : 'border border-border-rose shadow-card hover:border-burgundy/30 hover:shadow-card-hover'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-burgundy text-white text-xs font-semibold tracking-wide shadow-sm whitespace-nowrap">
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <h3 className="text-lg font-bold text-ink-primary">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${plan.id}-${billing}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight"
                        >
                          ${price}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-xs sm:text-sm text-ink-secondary font-medium">
                        /month
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 pt-2">
                    <Button
                      variant={plan.variant}
                      size="md"
                      className="w-full"
                      icon={<ArrowRight className="w-4 h-4" />}
                      onClick={() =>
                        onOpenContact(
                          `${plan.name} Plan (${
                            billing === 'monthly' ? 'Monthly' : 'Annual'
                          })`
                        )
                      }
                    >
                      {plan.ctaLabel}
                    </Button>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
