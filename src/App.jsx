import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenisScroll } from './hooks/useLenisScroll';
import AmbientRings from './components/ui/AmbientRings';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import StatsBar from './components/sections/StatsBar';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Portfolio from './components/sections/Portfolio';
import FAQ from './components/sections/FAQ';
import CtaBanner from './components/sections/CtaBanner';
import WorkModal from './components/modals/WorkModal';

const WHATSAPP_NUMBER = '918000293326';

export default function App() {
  const lenisRef = useLenisScroll();
  const [workModalOpen, setWorkModalOpen] = useState(false);

  const handleScrollTo = useCallback(
    (target) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72 });
      } else {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenisRef]
  );

  const openWhatsApp = useCallback((subject = '') => {
    const isGeneric =
      !subject ||
      subject === 'General Consultation' ||
      subject === 'Free Consultation' ||
      subject === 'Custom Service Inquiry';

    const message = isGeneric
      ? "Hi Shreem Studio! I'd like to discuss a project and get a consultation."
      : `Hi Shreem Studio! I'm interested in ${subject} and would love to discuss my project.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink-primary overflow-x-clip">
        <AmbientRings />

        <Navbar
          onScrollTo={handleScrollTo}
          onOpenContact={openWhatsApp}
          onOpenWork={() => setWorkModalOpen(true)}
        />

        <main>
          <Hero
            onScrollTo={handleScrollTo}
            onOpenWork={() => setWorkModalOpen(true)}
          />
          <StatsBar />
          <Services onOpenContact={openWhatsApp} />
          <WhyChooseUs onScrollTo={handleScrollTo} />
          <Portfolio onOpenContact={openWhatsApp} />
          <FAQ />
          <CtaBanner onOpenContact={openWhatsApp} />
        </main>

        <Footer
          onScrollTo={handleScrollTo}
          onOpenWork={() => setWorkModalOpen(true)}
        />

        <WorkModal
          isOpen={workModalOpen}
          onClose={() => setWorkModalOpen(false)}
          onStartSimilar={(category) => openWhatsApp(category)}
        />
      </div>
    </MotionConfig>
  );
}
