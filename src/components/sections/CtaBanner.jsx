import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { gsap } from '../../lib/gsapConfig';
import Button from '../ui/Button';

export default function CtaBanner({ onOpenContact }) {
  const containerRef = useRef(null);
  const maskPathRef = useRef(null);
  const flightPathRef = useRef(null);
  const planeRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cta-banner-box', {
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        });

        const maskPath = maskPathRef.current;
        const flightPath = flightPathRef.current;
        const plane = planeRef.current;

        if (maskPath && flightPath && plane) {
          const length = maskPath.getTotalLength();

          gsap.set(maskPath, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.set(plane, {
            transformOrigin: '50% 50%',
          });

          const flightTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 95%',
              end: 'bottom 20%',
              scrub: 2.5,
            },
          });

          flightTl
            .to(
              maskPath,
              {
                strokeDashoffset: 0,
                ease: 'none',
                duration: 1,
              },
              0
            )
            .to(
              plane,
              {
                motionPath: {
                  path: flightPath,
                  align: flightPath,
                  alignOrigin: [0.15, 0.55],
                  autoRotate: true,
                },
                ease: 'none',
                duration: 1,
              },
              0
            );
        }
      });
    },
    { scope: containerRef }
  );

  const pathD =
    'M-40 156 C 30 92, 118 80, 146 118 C 172 152, 108 164, 114 118 C 120 66, 240 112, 396 42';

  return (
    <section
      id="contact-banner"
      ref={containerRef}
      className="relative z-10 py-8 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="cta-banner-box relative overflow-hidden rounded-3xl bg-blush border border-border-rose/70 px-7 py-10 sm:px-12 sm:py-14">
          {/* Subtle decorative blush curve in bottom-right */}
          <div
            className="pointer-events-none absolute -right-12 -bottom-20 w-72 h-72 rounded-full bg-[#ECCFD4]/60"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif font-bold text-ink-primary h2-fluid max-w-lg">
                Let&apos;s collaborate and bring your ideas to life.
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Get in touch with us today for a free consultation.
              </p>
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => onOpenContact('Free Consultation')}
                >
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Right Paper Airplane & Synchronized Scrubbed Dashed Loop */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end min-h-[175px]">
              <svg
                viewBox="0 0 480 185"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-[460px] overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <mask id="cta-trail-mask" maskUnits="userSpaceOnUse">
                    <path
                      ref={maskPathRef}
                      d={pathD}
                      stroke="#FFFFFF"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </mask>
                </defs>

                {/* Masked looping dashed flight trail */}
                <path
                  ref={flightPathRef}
                  d={pathD}
                  stroke="#8C3350"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  mask="url(#cta-trail-mask)"
                />

                {/* Burgundy Paper Airplane (oriented along +X for autoRotate) */}
                <g ref={planeRef}>
                  {/* Upper main wing */}
                  <path d="M0 10 L68 24 L14 26 Z" fill="#7A1C38" />
                  {/* Inner fold shadow */}
                  <path d="M14 26 L68 24 L18 35 Z" fill="#521024" />
                  {/* Lower wing */}
                  <path d="M18 35 L68 24 L8 46 Z" fill="#8E2444" />
                  {/* Tail crease */}
                  <path d="M14 26 L18 35 L11 38 Z" fill="#3D0B1A" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
