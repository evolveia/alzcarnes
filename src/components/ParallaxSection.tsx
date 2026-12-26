import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ResilientImage } from './ResilientImage';

interface ParallaxSectionProps {
  id?: string;
  backgroundImage: string;
  backgroundAlt: string;
  overlayClassName?: string;
  className?: string;
  parallaxOffset?: number;
  imageOpacity?: string;
  children: ReactNode;
}

export function ParallaxSection({
  id,
  backgroundImage,
  backgroundAlt,
  overlayClassName = 'bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/52 to-[#0A0A0A]/72',
  className = '',
  parallaxOffset = 64,
  imageOpacity = 'opacity-65',
  children,
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-parallaxOffset, parallaxOffset]
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative scroll-mt-[72px] overflow-hidden bg-[#0A0A0A] ${className}`}
    >
      {/* Parallax background layer */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-x-0 -top-20 -bottom-20 z-0 will-change-transform"
        aria-hidden="true"
      >
        <ResilientImage
          src={backgroundImage}
          alt={backgroundAlt}
          className={`h-full w-full object-cover ${imageOpacity}`}
        />
      </motion.div>

      {/* Contrast scrim overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 ${overlayClassName}`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </section>
  );
}
