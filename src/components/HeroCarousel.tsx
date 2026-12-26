import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const SLIDE_INTERVAL_MS = 7500;

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }
      if (window.scrollY > window.innerHeight * 0.7) return;
      if (event.key === 'ArrowRight') nextSlide();
      if (event.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="inicio"
      aria-label="Destaques ALZ Comércio de Carnes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[680px] h-screen w-full items-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Background slides with crossfade and slow Ken Burns zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 1.0, ease: 'easeInOut' }}
          className="absolute inset-0 z-0"
        >
          <ResilientImage
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            loading="eager"
            style={{ objectPosition: activeSlide.objectPosition }}
            className={`h-full w-full object-cover ${
              prefersReducedMotion ? '' : 'animate-ken-burns'
            }`}
          />
          {/* Balanced luxury gradient scrim ~30% lighter for vivid photography and crisp typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/72 via-[#0A0A0A]/42 to-[#0A0A0A]/8"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-[#0A0A0A]/28"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle burgundy ambient vignette accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 z-10 h-96 w-96 rounded-full bg-[#5A1A26]/20 blur-[120px]"
      />

      {/* Foreground Slide Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pt-20 pb-24 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-5 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
                {activeSlide.kicker}
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.5vw,4rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F5F5]">
                {activeSlide.title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D4] sm:text-lg">
                {activeSlide.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={activeSlide.ctaHref}
                  className="btn-gold-sheen inline-flex min-h-[48px] items-center gap-2.5 rounded-sm px-7 py-3 text-sm font-semibold tracking-wide whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#quem-somos"
                  className="inline-flex min-h-[48px] items-center rounded-sm border border-[#C5A059]/35 bg-[#121212]/55 px-6 py-3 text-sm font-medium text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#C5A059] hover:text-[#D4B475] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  Conheça a ALZ
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls Bar: Slide Indicators & Manual Arrows */}
      <div className="absolute inset-x-0 bottom-24 z-20 mx-auto flex max-w-7xl items-center justify-between px-5 sm:bottom-8 sm:pr-24 lg:px-8 lg:pr-28">
        <div
          className="flex items-center gap-3"
          role="tablist"
          aria-label="Selecionar slide do banner"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${index + 1}: ${slide.kicker}`}
                onClick={() => setCurrentIndex(index)}
                className="group flex h-10 items-center py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    isActive
                      ? 'w-12 bg-[#C5A059]'
                      : 'w-6 bg-[#F5F5F5]/30 group-hover:bg-[#C5A059]/65'
                  }`}
                />
              </button>
            );
          })}
          <span className="ml-2 font-mono text-xs tabular-nums text-[#A3A3A3]">
            0{currentIndex + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide anterior"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C5A059]/25 bg-[#121212]/65 text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#C5A059] hover:text-[#C5A059] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próximo slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C5A059]/25 bg-[#121212]/65 text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#C5A059] hover:text-[#C5A059] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <a
            href="#quem-somos"
            aria-label="Rolar para seção Quem Somos"
            className="ml-2 hidden h-11 w-11 items-center justify-center rounded-sm border border-[#F5F5F5]/15 text-[#A3A3A3] transition-colors hover:border-[#C5A059]/50 hover:text-[#C5A059] sm:inline-flex"
          >
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
