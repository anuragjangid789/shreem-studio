import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { SHOWREEL_ITEMS } from '../../data/siteContent';
import Button from '../ui/Button';

export default function WorkModal({ isOpen, onClose, onStartSimilar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const activeItem = SHOWREEL_ITEMS[selectedIdx] || SHOWREEL_ITEMS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink-primary/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-surface border border-border-rose shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-burgundy">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Agency Showreel</span>
                </div>
                <h3
                  id="work-modal-title"
                  className="mt-1 font-serif font-bold text-2xl text-ink-primary"
                >
                  Selected Digital Experiences
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close showreel modal"
                className="p-2 rounded-full text-ink-secondary hover:text-burgundy hover:bg-blush/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Project Selector Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SHOWREEL_ITEMS.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                      active
                        ? 'text-white'
                        : 'bg-blush-soft text-ink-secondary hover:text-ink-primary border border-border-rose'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="showreelTab"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-burgundy"
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Project Preview */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className={`mt-5 rounded-2xl ${activeItem.accent} border border-border-rose p-6 sm:p-7 space-y-4`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                    {activeItem.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface text-xs font-bold text-ink-primary border border-border-rose">
                    {activeItem.metric}
                  </span>
                </div>

                <h4 className="font-serif font-bold text-xl sm:text-2xl text-ink-primary">
                  {activeItem.title}
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {activeItem.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-ink-secondary">
                Want results like these for your brand?
              </span>
              <Button
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onClose();
                  onStartSimilar(activeItem.category);
                }}
              >
                Start a Similar Project
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
