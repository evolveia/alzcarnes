import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BRAND_ASSETS, SCENE_IMAGES } from '../data/siteData';

interface PreloaderProps {
  onComplete?: () => void;
}

const CRITICAL_ASSETS = [
  BRAND_ASSETS.emblemIcon,
  BRAND_ASSETS.logoLightText,
  SCENE_IMAGES.heroNobleCuts,
];

function getStageLabel(percent: number): string {
  if (percent < 35) return 'Selecionando origem';
  if (percent < 75) return 'Preparando experiência';
  if (percent < 100) return 'Quase pronto';
  return 'Bem-vindo';
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let assetsReady = false;
    let rafId = 0;
    let exitTimer = 0;
    let cancelled = false;

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const fontsPromise =
      typeof document.fonts !== 'undefined' && document.fonts.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    Promise.all([...CRITICAL_ASSETS.map(preloadImage), fontsPromise]).then(() => {
      assetsReady = true;
    });

    const failsafeTimer = window.setTimeout(() => {
      assetsReady = true;
    }, 2600);

    const minDuration = prefersReducedMotion ? 320 : 1450;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeRatio = Math.min(elapsed / minDuration, 1);
      // Curva de desaceleração elegante (ease-out cúbico)
      const easedTime = 1 - Math.pow(1 - timeRatio, 3);
      const targetCap = assetsReady ? 100 : 88;
      const nextValue = Math.min(Math.round(easedTime * 100), targetCap);

      setProgress((prev) => (nextValue > prev ? nextValue : prev));

      if (assetsReady && timeRatio >= 1) {
        setProgress(100);
        exitTimer = window.setTimeout(() => {
          if (!cancelled) {
            setIsVisible(false);
            document.body.style.overflow = previousOverflow;
            onComplete?.();
          }
        }, prefersReducedMotion ? 80 : 280);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(failsafeTimer);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion, onComplete]);

  const ringRadius = 60;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Carregando ALZ Comércio de Carnes: ${progress}%`}
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 text-[#F5F5F5]"
        >
          {/* Ambient glow sutil da marca (bordô e dourado) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#C5A059]/8 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 h-80 w-[520px] rounded-full bg-[#5A1A26]/26 blur-[110px]"
          />

          {/* Linha sutil dourada na borda inferior para a cortina de saída */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.94, y: prefersReducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex w-full max-w-xs flex-col items-center text-center"
          >
            {/* Emblema oficial com anel de progresso dourado sincronizado */}
            <div className="relative flex h-36 w-36 items-center justify-center">
              <svg
                viewBox="0 0 136 136"
                className="absolute inset-0 h-full w-full -rotate-90"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="alzPreloaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8F7035" />
                    <stop offset="50%" stopColor="#C5A059" />
                    <stop offset="100%" stopColor="#E6CC93" />
                  </linearGradient>
                </defs>
                <circle
                  cx="68"
                  cy="68"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(197, 160, 89, 0.14)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="68"
                  cy="68"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#alzPreloaderGold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>

              <motion.img
                src={BRAND_ASSETS.emblemIcon}
                alt="ALZ Comércio de Carnes"
                referrerPolicy="no-referrer"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.035, 1] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="h-20 w-20 object-contain drop-shadow-[0_6px_20px_rgba(197,160,89,0.22)]"
              />
            </div>

            {/* Marca tipográfica ALZ */}
            <div className="mt-7">
              <p className="font-display text-4xl font-semibold tracking-[0.22em] text-[#F5F5F5] pl-[0.22em]">
                ALZ
              </p>
              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.34em] text-[#C5A059] pl-[0.34em]">
                Comércio de Carnes
              </p>
            </div>

            {/* Barra de progresso linear metálica + porcentagem */}
            <div className="mt-9 w-full">
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#F5F5F5]/12">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#8F7035] via-[#C5A059] to-[#E6CC93] shadow-[0_0_12px_rgba(197,160,89,0.55)]"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[11px]">
                <span className="tracking-[0.08em] text-[#A3A3A3]">
                  {getStageLabel(progress)}
                </span>
                <span
                  data-testid="preloader-percent"
                  className="font-mono text-sm font-medium tabular-nums text-[#D4B475]"
                >
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
