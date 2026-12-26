import { motion } from 'framer-motion';
import { ABOUT_METRICS, BRAND_ASSETS, SCENE_IMAGES } from '../data/siteData';
import { ParallaxSection } from './ParallaxSection';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <ParallaxSection
      id="quem-somos"
      backgroundImage={SCENE_IMAGES.aboutButcherCraft}
      backgroundAlt="Especialista inspecionando corte bovino marmorizado em câmara fria"
      imageOpacity="opacity-55"
      panDirection="right"
      parallaxStrength={12}
      overlayClassName="bg-gradient-to-b from-[#0A0A0A]/74 via-[#0A0A0A]/56 to-[#0A0A0A]/78"
      className="py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-3 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
              Quem Somos · Açougue Sustentável Pará
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
              Tradição no corte, rigor sanitário e compromisso com o Pará
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#D4D4D4]">
              A <strong className="font-semibold text-[#F5F5F5]">ALZ Comércio de Carnes</strong> nasceu
              com o propósito de elevar o padrão de abastecimento dos pequenos e médios açougues de
              Belém e Ananindeua. Atuamos como elo direto entre fazendas com conformidade
              socioambiental comprovada e o balcão do varejo especializado.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
              Por meio da iniciativa <span className="text-[#D4B475]">Açougue Sustentável Pará</span>,
              unimos seleção criteriosa de lotes, cadeia de frio monitorada e rastreabilidade digital
              de origem, garantindo ao açougueiro previsibilidade de margens, segurança alimentar
              inquestionável e carne de excelência para as famílias paraenses.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#C5A059]/20 pt-6 text-sm text-[#A3A3A3]">
              <span>Sede em Belém · PA</span>
              <span aria-hidden="true" className="text-[#C5A059]/60">
                /
              </span>
              <span>Atendimento Belém e Ananindeua</span>
              <span aria-hidden="true" className="text-[#C5A059]/60">
                /
              </span>
              <span>Conformidade Socioambiental</span>
            </div>
          </motion.div>

          {/* Banner institucional */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="glass-luxury group overflow-hidden rounded-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A0A]">
                <ResilientImage
                  src={BRAND_ASSETS.ogBanner}
                  alt="ALZ Comércio de Carnes - Apresentação institucional com emblema e cortes nobres sobre pedra escura"
                  className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-[#C5A059]/20 bg-[#0F0E0E]/90 px-6 py-4">
                <p className="text-xs font-medium tracking-[0.06em] text-[#C5A059]">
                  Padrão ALZ de Curadoria
                </p>
                <p className="mt-1 text-sm text-[#F5F5F5]/90">
                  Do pasto certificado à desossa no seu açougue, com integridade do início ao fim.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Quantified KPI Row below split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#C5A059]/20 bg-[#C5A059]/20 md:grid-cols-3"
        >
          {ABOUT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col bg-[#121212]/90 px-7 py-8 backdrop-blur-md transition-colors hover:bg-[#171213]"
            >
              <span className="font-mono text-3xl font-semibold tabular-nums text-[#C5A059] sm:text-4xl">
                {metric.value}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#F5F5F5]">
                {metric.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </ParallaxSection>
  );
}
