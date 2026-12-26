import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SCENE_IMAGES, SERVICES_LIST } from '../data/siteData';
import { ParallaxSection } from './ParallaxSection';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectSubject: (subject: string) => void;
}

export function ServicesSection({ onSelectSubject }: ServicesSectionProps) {
  const handleServiceAction = (subject: string) => {
    onSelectSubject(subject);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ParallaxSection
      id="servicos"
      backgroundImage={SCENE_IMAGES.heroSustainablePasture}
      backgroundAlt="Pastagem sustentável paraense ao entardecer"
      imageOpacity="opacity-42"
      panDirection="left"
      parallaxStrength={13}
      overlayClassName="bg-gradient-to-b from-[#0A0A0A]/78 via-[#120d0e]/64 to-[#0A0A0A]/80"
      className="py-24 lg:py-32 border-t border-[#C5A059]/12"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
              Serviços Especializados
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
              Soluções completas da seleção ao recebimento refrigerado
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
            Estrutura dedicada a pequenos e médios açougues que buscam padrão de grande rede com
            atendimento direto e ágil.
          </p>
        </motion.div>

        {/* Asymmetric bento grid layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICES_LIST.map((service, idx) => {
            const colSpan = idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : 'lg:col-span-12';
            const minHeight = idx === 2 ? 'min-h-[340px]' : 'min-h-[440px]';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex ${minHeight} flex-col justify-between overflow-hidden rounded-sm border border-[#C5A059]/20 bg-[#121212] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] ${colSpan}`}
              >
                {/* Photographic card background */}
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  style={{
                    objectPosition:
                      idx === 1 ? '85% center' : idx === 2 ? 'center 52%' : 'center center',
                  }}
                  className="absolute inset-0 h-full w-full object-cover opacity-88 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    idx === 2
                      ? 'bg-gradient-to-r from-[#0A0A0A]/86 via-[#0A0A0A]/64 to-[#0A0A0A]/36 lg:from-[#0A0A0A]/78 lg:via-[#0A0A0A]/52 lg:to-[#0A0A0A]/18'
                      : 'bg-gradient-to-t from-[#0A0A0A]/78 via-[#0A0A0A]/48 to-[#0A0A0A]/12'
                  }`}
                />

                <div
                  className={`relative z-10 flex h-full flex-col justify-between p-7 sm:p-9 ${
                    idx === 2 ? 'lg:flex-row lg:items-end lg:gap-12' : ''
                  }`}
                >
                  <div className={idx === 2 ? 'max-w-2xl' : ''}>
                    <span className="font-mono text-sm font-medium text-[#C5A059]">
                      {service.number}.
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={idx === 2 ? 'mt-8 shrink-0 lg:mt-0' : 'mt-8 pt-4'}>
                    <button
                      type="button"
                      onClick={() => handleServiceAction(service.contactSubject)}
                      className="inline-flex min-h-[44px] w-full max-w-full items-center justify-center gap-2 rounded-sm border border-[#C5A059]/45 bg-[#121212]/80 px-4 py-2.5 text-center text-sm font-semibold text-[#D4B475] backdrop-blur-sm transition-all duration-200 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#0A0A0A] sm:w-auto sm:px-5 sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      <span>{service.ctaLabel ?? `Falar sobre ${service.title}`}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </ParallaxSection>
  );
}
