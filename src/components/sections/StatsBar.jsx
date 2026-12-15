import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { BadgeCheck, HeartHandshake, Layers } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import { STATS } from '../../data/siteContent';

const STAT_ICONS = {
  Layers,
  HeartHandshake,
  BadgeCheck,
};

export default function StatsBar() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stats-container', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        });

        STATS.forEach((stat) => {
          const el = containerRef.current?.querySelector(
            `[data-stat-id="${stat.id}"]`
          );
          if (!el) return;

          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: stat.value,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(proxy.val)}${stat.suffix}`;
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Agency Metrics"
      className="relative z-10 py-6 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="stats-container rounded-2xl bg-blush border border-border-rose shadow-card px-6 py-7 sm:py-9">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-rose">
            {STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.icon] || Layers;
              return (
                <div
                  key={stat.id}
                  className="py-4 md:py-1 first:pt-0 last:pb-0 md:px-6"
                >
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="group flex items-center justify-center gap-4 cursor-default"
                  >
                    <span className="w-12 h-12 rounded-full bg-surface border border-border-rose shadow-sm flex items-center justify-center text-burgundy shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <div
                        data-stat-id={stat.id}
                        className="font-sans text-3xl sm:text-[32px] font-bold tabular-nums text-ink-primary leading-none tracking-tight"
                      >
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="mt-1.5 font-sans text-xs sm:text-[13px] text-ink-secondary font-semibold uppercase tracking-[0.06em]">
                        {stat.label}
                      </div>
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
