import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { CatalogSection } from './components/CatalogSection';
import { TraceabilitySection } from './components/TraceabilitySection';
import { PartnersMarquee } from './components/PartnersMarquee';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatbotWidget } from './components/ChatbotWidget';
import type { CatalogCut } from './data/siteData';
import { formatCatalogQuoteMessage } from './utils/whatsapp';

export default function App() {
  const [selectedContactSubject, setSelectedContactSubject] = useState('');
  const [prefilledQuoteMessage, setPrefilledQuoteMessage] = useState('');
  const [quotedCutCount, setQuotedCutCount] = useState(0);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleCatalogQuote = (cuts: CatalogCut[]) => {
    setSelectedContactSubject('Compra B2B / Cotação');
    setPrefilledQuoteMessage(formatCatalogQuoteMessage(cuts));
    setQuotedCutCount(cuts.length);
  };

  const handleClearQuoteContext = () => {
    setPrefilledQuoteMessage('');
    setQuotedCutCount(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
        <Preloader />
        <Header />

        <main>
          <HeroCarousel />
          <AboutSection />
          <ServicesSection onSelectSubject={setSelectedContactSubject} />
          <CatalogSection onRequestQuote={handleCatalogQuote} />
          <TraceabilitySection />
          <PartnersMarquee />
          <ContactSection
            selectedSubject={selectedContactSubject}
            prefilledMessage={prefilledQuoteMessage}
            quotedCutCount={quotedCutCount}
            onClearQuoteContext={handleClearQuoteContext}
          />
        </main>

        <Footer />
        <ChatbotWidget />
      </div>
    </MotionConfig>
  );
}
