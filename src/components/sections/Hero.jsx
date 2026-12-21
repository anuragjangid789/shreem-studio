import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Play } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import HeroBrowserCarousel from './HeroBrowserCarousel';
import Button from '../ui/Button';

export default function Hero({ onScrollTo }) {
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
              scale: 0.94,
              opacity: 0,
              duration: 1.0,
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
          );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative z-10 pt-2 sm:pt-8 lg:pt-12 pb-10 sm:pb-14"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Copy Column (bottom on mobile, left on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-6">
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
            <div className="hero-fade-up flex flex-nowrap items-center gap-2.5 sm:gap-4 pt-1">
              <Button
                variant="primary"
                size="lg"
                className="whitespace-nowrap px-4 py-2.5 text-xs sm:px-7 sm:py-3.5 sm:text-sm"
                icon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                onClick={() => onScrollTo('#services')}
              >
                Explore Our Services
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="whitespace-nowrap px-4 py-2.5 text-xs sm:px-7 sm:py-3.5 sm:text-sm"
                icon={
                  <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-burgundy text-white inline-flex items-center justify-center">
                    <Play className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-current ml-0.5" />
                  </span>
                }
                onClick={() => onScrollTo('#work')}
              >
                View Our Work
              </Button>
            </div>
          </div>

          {/* Right Visual Column: Fanned Card Carousel (top on mobile, right on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative">
            <div className="hero-image-frame">
              <HeroBrowserCarousel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
