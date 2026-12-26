import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, NAV_ITEMS } from '../data/siteData';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#121212]/78 backdrop-blur-md border-b border-[#C5A059]/25 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0A0A0A]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#inicio"
          aria-label="ALZ Comércio de Carnes - Ir para o início"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
        >
          {/* Desktop light-adapted official logo */}
          <img
            src={BRAND_ASSETS.logoLightText}
            alt="ALZ Comércio de Carnes"
            className="hidden h-10 w-auto object-contain sm:block"
          />
          {/* Mobile compact official emblem + wordmark */}
          <span className="flex items-center gap-2.5 sm:hidden">
            <img
              src={BRAND_ASSETS.emblemIcon}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 object-contain"
            />
            <span className="font-display text-xl font-bold tracking-[0.12em] text-[#F5F5F5]">
              ALZ
            </span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm ${
                  isActive
                    ? 'text-[#C5A059]'
                    : 'text-[#F5F5F5]/85 hover:text-[#D4B475]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#C5A059] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            className="btn-gold-sheen hidden sm:inline-flex items-center justify-center rounded-sm px-5 py-2.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
          >
            Solicitar Cotação
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C5A059]/30 bg-[#121212]/70 text-[#F5F5F5] transition-colors hover:border-[#C5A059] hover:text-[#C5A059] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Navegação mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#C5A059]/20 bg-[#0A0A0A]/96 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex min-h-[44px] items-center rounded-sm px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#5A1A26]/35 text-[#C5A059]'
                        : 'text-[#F5F5F5]/90 hover:bg-[#121212] hover:text-[#C5A059]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contato"
                onClick={handleNavClick}
                className="btn-gold-sheen mt-3 inline-flex min-h-[44px] items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold tracking-wide"
              >
                Solicitar Cotação
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
