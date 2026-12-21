import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import hero1 from '../../assets/hero 1.webp';
import hero2 from '../../assets/hero 2.webp';
import hero3 from '../../assets/hero 3.webp';
import hero4 from '../../assets/hero 4.webp';
import hero5 from '../../assets/hero 5.webp';
import hero6 from '../../assets/hero 6.webp';
import hero7 from '../../assets/hero 7.webp';
import hero8 from '../../assets/hero 8.webp';
import hero9 from '../../assets/hero 9.webp';

const HERO_SLIDES = [
  { id: 1, src: hero1, alt: 'Shreem Studio showcase project 1' },
  { id: 2, src: hero2, alt: 'Shreem Studio showcase project 2' },
  { id: 3, src: hero3, alt: 'Shreem Studio showcase project 3' },
  { id: 4, src: hero4, alt: 'Shreem Studio showcase project 4' },
  { id: 5, src: hero5, alt: 'Shreem Studio showcase project 5' },
  { id: 6, src: hero6, alt: 'Shreem Studio showcase project 6' },
  { id: 7, src: hero7, alt: 'Shreem Studio showcase project 7' },
  { id: 8, src: hero8, alt: 'Shreem Studio showcase project 8' },
  { id: 9, src: hero9, alt: 'Shreem Studio showcase project 9' },
];

const SLIDE_INTERVAL_MS = 2800;

function getCircularOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export default function HeroBrowserCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePanEnd = (_, info) => {
    setIsPaused(false);
    const swipeThreshold = 35;
    const velocityThreshold = 250;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    } else if (
      info.offset.x > swipeThreshold ||
      info.velocity.x > velocityThreshold
    ) {
      setActiveIndex(
        (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
      );
    }
  };

  return (
    <motion.div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPanStart={() => setIsPaused(true)}
      onPanEnd={handlePanEnd}
      className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center select-none overflow-visible touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {HERO_SLIDES.map((slide, idx) => {
        const offset = getCircularOffset(idx, activeIndex, HERO_SLIDES.length);
        const absOffset = Math.abs(offset);
        const isVisible = absOffset <= 2;
        const isFarHidden = absOffset >= 4;

        const x =
          offset === 0
            ? 0
            : offset * (absOffset === 1 ? 96 : 82);
        const y = absOffset === 0 ? 0 : absOffset === 1 ? 18 : 46;
        const rotate = offset * 12;
        const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.91 : 0.8;
        const opacity = !isVisible
          ? 0
          : absOffset === 0
            ? 1
            : absOffset === 1
              ? 0.95
              : 0.55;
        const zIndex = isVisible ? 30 - absOffset * 10 : 0;

        return (
          <motion.div
            key={slide.id}
            onClick={() => setActiveIndex(idx)}
            initial={false}
            animate={{
              x,
              y,
              rotate,
              scale,
              opacity,
              zIndex,
            }}
            transition={
              isFarHidden
                ? { duration: 0 }
                : {
                    x: { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 },
                    y: { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 },
                    rotate: { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 },
                    scale: { type: 'spring', stiffness: 140, damping: 22 },
                    opacity: { duration: 0.45, ease: 'easeOut' },
                  }
            }
            style={{
              transformOrigin: '50% 85%',
              pointerEvents: isVisible ? 'auto' : 'none',
            }}
            className="absolute w-[190px] sm:w-[230px] aspect-[3/4.35] rounded-2xl overflow-hidden shadow-card-hover border border-border-rose/70 bg-surface cursor-pointer"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
              draggable={false}
            />
            {absOffset === 2 && (
              <div
                className={`pointer-events-none absolute inset-0 ${
                  offset < 0
                    ? 'bg-gradient-to-r from-canvas/85 via-canvas/35 to-transparent'
                    : 'bg-gradient-to-l from-canvas/85 via-canvas/35 to-transparent'
                }`}
                aria-hidden="true"
              />
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
