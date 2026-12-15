import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  ChevronDown,
  Code2,
  Image as ImageIcon,
  Menu,
  Paintbrush,
} from 'lucide-react';
import { gsap, ScrollTrigger } from '../../lib/gsapConfig';
import { NAV_LINKS, SERVICES } from '../../data/siteContent';
import shreemLogo from '../../assets/SHREEM LOGO.png';
import Button from '../ui/Button';
import MobileDrawer from './MobileDrawer';

const SERVICE_ICONS = {
  Code2,
  Paintbrush,
  Image: ImageIcon,
  Box,
};

export default function Navbar({
  onScrollTo,
  onOpenContact,
  onOpenWork,
}) {
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // GSAP ScrollTrigger watches scrollY > 40px to compact and frost the header
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 40,
        end: 'max',
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // Close Services dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen]);

  const handleLinkClick = (link) => {
    setActiveNav(link.id);
    onScrollTo(link.href);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'h-16 bg-canvas/85 backdrop-blur-md border-b border-border-rose/80 shadow-[0_4px_20px_-10px_rgba(28,21,23,0.08)]'
            : 'h-20 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Left: Shreem Studio Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav('home');
              onScrollTo('#home');
            }}
            className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-lg pr-2"
          >
            <img
              src={shreemLogo}
              alt="Shreem Studio"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Center: Desktop Nav Links */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-nav-dropdown"
                      onClick={() => {
                        setServicesOpen((prev) => !prev);
                        setActiveNav(link.id);
                      }}
                      className={`relative py-2 inline-flex items-center gap-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded ${
                        isActive
                          ? 'text-burgundy'
                          : 'text-ink-primary hover:text-burgundy'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="activeNavUnderline"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-burgundy rounded-full"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          id="services-nav-dropdown"
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-2xl bg-surface border border-border-rose shadow-card-hover p-2.5 z-50"
                        >
                          {SERVICES.map((service) => {
                            const IconComponent =
                              SERVICE_ICONS[service.icon] || Code2;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => {
                                  setServicesOpen(false);
                                  onScrollTo('#services');
                                }}
                                className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-blush-soft transition-colors group"
                              >
                                <span className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-burgundy shrink-0 group-hover:scale-105 transition-transform">
                                  <IconComponent className="w-4 h-4" />
                                </span>
                                <div>
                                  <div className="text-sm font-semibold text-ink-primary group-hover:text-burgundy transition-colors">
                                    {service.title}
                                  </div>
                                  <div className="text-xs text-ink-secondary line-clamp-1">
                                    {service.description}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setServicesOpen(false);
                    handleLinkClick(link);
                  }}
                  className={`relative py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded ${
                    isActive
                      ? 'text-burgundy'
                      : 'text-ink-primary hover:text-burgundy'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-burgundy rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex px-5 py-2.5 text-xs font-semibold"
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => onOpenContact('General Consultation')}
            >
              Let&apos;s Talk
            </Button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-full border border-border-rose bg-surface text-ink-primary hover:text-burgundy hover:border-burgundy/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={NAV_LINKS}
        onNavigate={handleLinkClick}
        onOpenContact={onOpenContact}
      />
    </>
  );
}
