import { useRef, type PointerEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ResilientImage } from './ResilientImage';

interface ParallaxSectionProps {
  id?: string;
  backgroundImage: string;
  backgroundAlt: string;
  overlayClassName?: string;
  className?: string;
  parallaxStrength?: number;
  panDirection?: 'left' | 'right' | 'center';
  imageOpacity?: string;
  imagePosition?: string;
  children: ReactNode;
}

export function ParallaxSection({
  id,
  backgroundImage,
  backgroundAlt,
  overlayClassName = 'bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/52 to-[#0A0A0A]/72',
  className = '',
  parallaxStrength = 12,
  panDirection = 'right',
  imageOpacity = 'opacity-65',
  imagePosition = '50% 50%',
  children,
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Suaviza o movimento para acompanhar roda do mouse e toque com fluidez
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  const maxShift = Math.min(Math.max(parallaxStrength, 4), 15);
  const y = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : [`-${maxShift}%`, `${maxShift}%`]
  );

  const horizontalRange: [string, string] =
    panDirection === 'left'
      ? ['2.2%', '-2.2%']
      : panDirection === 'right'
        ? ['-2.2%', '2.2%']
        : ['0%', '0%'];

  const x = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : horizontalRange
  );

  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.04, 1.14, 1.06]
  );

  // Movimento interativo sutil com o cursor em desktop (zero re-render)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 90, damping: 20 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(-nx * 24);
    pointerY.set(-ny * 16);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative scroll-mt-[72px] overflow-hidden bg-[#0A0A0A] ${className}`}
    >
      {/* Camada de fundo com deslocamento vertical, horizontal e zoom no scroll */}
      <motion.div
        style={{ y, x, scale }}
        className="pointer-events-none absolute -inset-x-[6%] -inset-y-[22%] z-0 will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: smoothPointerX, y: smoothPointerY }}
          className="h-full w-full will-change-transform"
        >
          <ResilientImage
            src={backgroundImage}
            alt={backgroundAlt}
            style={{ objectPosition: imagePosition }}
            className={`h-full w-full object-cover ${imageOpacity}`}
          />
        </motion.div>
      </motion.div>

      {/* Camada de contraste para leitura */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 ${overlayClassName}`}
        aria-hidden="true"
      />

      {/* Conteúdo */}
      <div className="relative z-20">{children}</div>
    </section>
  );
}
