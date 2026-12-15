import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Image as ImageIcon, PenTool, Play } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import Button from '../ui/Button';

const FLOATING_BADGES = [
  {
    id: 'web',
    labelTop: 'Website',
    labelBottom: 'Development',
    icon: Globe,
    positionClass: 'top-4 right-3 sm:-right-5 sm:top-6',
    parallaxY: -30,
  },
  {
    id: 'graphics',
    labelTop: 'Graphics',
    labelBottom: 'Design',
    icon: PenTool,
    positionClass: 'bottom-16 left-2 sm:-left-8 sm:bottom-14',
    parallaxY: -50,
  },
  {
    id: 'illustration',
    labelTop: 'Illustration',
    labelBottom: 'Design',
    icon: ImageIcon,
    positionClass: 'bottom-3 right-3 sm:-right-4 sm:-bottom-4',
    parallaxY: -20,
  },
];

export default function Hero({ onScrollTo, onOpenWork }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.hero-eyebrow', {
          y: 20,
          opacity: 0,
          duration: 0.6,
        })
          .from(
            '.hero-h1-line',
            {
              yPercent: 100,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power4.out',
            },
            0.15
          )
          .from(
            '.hero-image-frame',
            {
              scale: 1.08,
              opacity: 0,
              duration: 1.1,
              ease: 'power3.out',
            },
            0.3
          )
          .from(
            '.hero-fade-up',
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
            },
            0.4
          )
          .from(
            '.hero-badge-outer',
            {
              scale: 0.85,
              y: 24,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: 'back.out(1.4)',
            },
            0.65
          );

        // Ambient continuous float on inner float wrapper (separate from parallax)
        gsap.to('.hero-badge-float', {
          y: 'random(-6, 6)',
          duration: 3.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: 0.4,
          delay: 1.2,
        });
      });

      // Desktop parallax
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          FLOATING_BADGES.forEach((badge) => {
            gsap.to(`.hero-parallax-${badge.id}`, {
              y: badge.parallaxY,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }
      );

      // Tablet reduced parallax
      mm.add(
        '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        () => {
          FLOATING_BADGES.forEach((badge) => {
            gsap.to(`.hero-parallax-${badge.id}`, {
              y: Math.round(badge.parallaxY * 0.35),
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative z-10 pt-8 sm:pt-12 pb-10 sm:pb-14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow */}
            <div className="hero-eyebrow">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-burgundy">
                Creative Digital Agency
              </span>
            </div>

            {/* Editorial H1 with clip masks (extra bottom padding prevents descender clipping on 'g') */}
            <h1 className="font-serif font-semibold text-ink-primary text-[clamp(2.85rem,5.8vw,4.65rem)] leading-[1.12] tracking-[-0.02em]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-h1-line block">Dream it.</span>
              </span>
              <span className="block overflow-hidden pb-3 -mb-2">
                <span className="hero-h1-line block">
                  We&rsquo;ll{' '}
                  <em className="italic font-semibold text-burgundy">Design</em>{' '}
                  it.
                </span>
              </span>
            </h1>

            {/* Subcopy */}
            <p className="hero-fade-up max-w-xl font-display text-xl sm:text-[23px] font-medium text-ink-secondary leading-[1.5]">
              Website Development, Graphics Design, Illustration Design and more
              &mdash; all under one roof.
            </p>

            {/* CTA Row */}
            <div className="hero-fade-up flex flex-wrap items-center gap-4 pt-1">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onScrollTo('#services')}
              >
                Explore Our Services
              </Button>

              <Button
                variant="outline"
                size="lg"
                icon={
                  <span className="w-5 h-5 rounded-full bg-burgundy text-white inline-flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                }
                onClick={() => onScrollTo('#work')}
              >
                View Our Work
              </Button>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="hero-image-frame overflow-hidden rounded-[24px] shadow-card border border-border-rose/60 bg-blush-soft aspect-[4/3.6]">
                <img
                  src={heroWorkspaceImg}
                  alt="Shreem Studio creative laptop workspace"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 3 Overlaid White Floating Badges */}
              {FLOATING_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`hero-badge-outer hero-parallax-${badge.id} absolute z-20 ${badge.positionClass}`}
                  >
                    <div className="hero-badge-float">
                      <motion.div
                        whileHover={{ y: -4, scale: 1.04 }}
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 24,
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-surface/95 backdrop-blur-sm border border-border-rose shadow-badge cursor-default"
                      >
                        <span className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-burgundy shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="leading-tight">
                          <div className="text-xs font-bold text-ink-primary">
                            {badge.labelTop}
                          </div>
                          <div className="text-[11px] font-medium text-ink-secondary">
                            {badge.labelBottom}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
