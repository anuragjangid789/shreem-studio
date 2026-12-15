import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import shreemLogo from '../../assets/SHREEM LOGO.png';
import Button from '../ui/Button';

export default function MobileDrawer({
  isOpen,
  onClose,
  links,
  onNavigate,
  onOpenContact,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink-primary/40 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-canvas border-l border-border-rose shadow-2xl p-6 flex flex-col justify-between lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-border-rose">
                <img
                  src={shreemLogo}
                  alt="Shreem Studio"
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full text-ink-secondary hover:text-burgundy hover:bg-blush/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2">
                {links.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index + 0.08, duration: 0.28 }}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link);
                      onClose();
                    }}
                    className="px-4 py-3 rounded-xl text-base font-medium text-ink-primary hover:bg-blush/55 hover:text-burgundy transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-border-rose">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  onClose();
                  onOpenContact('General Consultation');
                }}
              >
                Let&apos;s Talk
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
