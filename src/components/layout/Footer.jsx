import { motion } from 'framer-motion';
import { Instagram, Linkedin } from 'lucide-react';
import { NAV_LINKS } from '../../data/siteContent';
import shreemLogo from '../../assets/SHREEM LOGO.png';

const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', icon: Instagram, href: '#instagram' },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: '#linkedin' },
];

export default function Footer({ onScrollTo, onOpenWork }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-footer-base text-white overflow-hidden mt-12">
      {/* Subtle organic curved top wave */}
      <div
        className="w-full overflow-hidden leading-none pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-10 text-canvas"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V14C1160 44 880 46 680 28C420 5 180 18 0 38V0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/15">
          {/* Left: Brand */}
          <div className="inline-flex flex-col items-center text-center space-y-2.5">
            <img
              src={shreemLogo}
              alt="Shreem Studio"
              className="h-12 sm:h-14 w-auto object-contain brightness-0 invert"
            />
            <p className="text-[11px] sm:text-xs text-white/80 tracking-[0.06em] whitespace-nowrap">
              Design &bull; Develop &bull; Grow
            </p>
          </div>

          {/* Center: Horizontal Nav */}
          <nav
            className="flex flex-wrap items-center gap-6 sm:gap-8"
            aria-label="Footer Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo(link.href);
                }}
                className="text-sm text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  onClick={(e) => e.preventDefault()}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>&copy; {currentYear} Shreem Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
