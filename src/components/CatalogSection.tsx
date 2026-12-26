import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Check, Plus, ShoppingBasket } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_CUTS,
  SCENE_IMAGES,
  type CatalogCategory,
  type CatalogCut,
} from '../data/siteData';
import { ParallaxSection } from './ParallaxSection';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onRequestQuote: (cuts: CatalogCut[]) => void;
}

export function CatalogSection({ onRequestQuote }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('todos');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const visibleCuts = useMemo(() => {
    if (activeCategory === 'todos') return CATALOG_CUTS;
    return CATALOG_CUTS.filter((cut) => cut.category === activeCategory);
  }, [activeCategory]);

  const selectedCuts = useMemo(
    () => CATALOG_CUTS.filter((cut) => selectedIds.includes(cut.id)),
    [selectedIds]
  );

  const toggleCutInList = (cutId: string) => {
    setSelectedIds((prev) =>
      prev.includes(cutId)
        ? prev.filter((id) => id !== cutId)
        : [...prev, cutId]
    );
  };

  const handleSingleQuote = (cut: CatalogCut) => {
    // Include previously checked cuts too if the user started building a list,
    // otherwise quote just this clicked cut immediately.
    const cutsToQuote =
      selectedIds.length > 0 && !selectedIds.includes(cut.id)
        ? [...selectedCuts, cut]
        : selectedIds.length > 0 && selectedIds.includes(cut.id)
          ? selectedCuts
          : [cut];

    onRequestQuote(cutsToQuote);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBatchQuote = () => {
    if (selectedCuts.length === 0) return;
    onRequestQuote(selectedCuts);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ParallaxSection
      id="catalogo"
      backgroundImage={SCENE_IMAGES.catalogChurrascoGrill}
      backgroundAlt="Churrasco de cortes bovinos nobres na brasa"
      imageOpacity="opacity-38"
      panDirection="right"
      parallaxStrength={14}
      overlayClassName="bg-gradient-to-b from-[#0A0A0A]/80 via-[#0E0B0B]/66 to-[#0A0A0A]/82"
      className="py-24 lg:py-32 border-t border-[#C5A059]/12"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Cabeçalho e filtros de categoria */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
              Catálogo B2B · Linha Açougue e Churrasco
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
              Cortes selecionados por padrão, rendimento e giro
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D4D4D4]">
              Explore cortes nobres, carnes com osso e miúdos frescos com inspeção oficial. Clique
              em <strong className="font-semibold text-[#F5F5F5]">Solicitar Cotação</strong> para
              enviar o corte direto ao nosso formulário comercial.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar catálogo por categoria"
            className="flex flex-wrap items-center gap-2 rounded-sm border border-[#C5A059]/25 bg-[#121212]/80 p-1.5 backdrop-blur-md"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    active
                      ? 'bg-[#C5A059] text-[#0A0A0A]'
                      : 'text-[#D4D4D4] hover:bg-[#1E1A18] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Multi-Cut Quote List Bar */}
        {selectedCuts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#C5A059]/45 bg-[#161213]/92 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 text-sm text-[#F5F5F5]">
              <ShoppingBasket className="h-5 w-5 shrink-0 text-[#C5A059]" aria-hidden="true" />
              <span>
                <strong className="font-mono text-[#C5A059]">{selectedCuts.length}</strong>{' '}
                {selectedCuts.length === 1
                  ? 'corte selecionado na lista de cotação:'
                  : 'cortes selecionados na lista de cotação:'}{' '}
                <span className="text-[#D4D4D4]">
                  {selectedCuts.map((cut) => cut.name).join(' · ')}
                </span>
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-xs font-medium text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
              >
                Limpar lista
              </button>
              <button
                type="button"
                onClick={handleBatchQuote}
                className="btn-gold-sheen inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap"
              >
                <span>Cotar selecionados</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Catalog Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleCuts.map((cut, index) => {
            const isSelected = selectedIds.includes(cut.id);

            return (
              <motion.article
                key={cut.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-sm border bg-[#121212]/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
                  isSelected
                    ? 'border-[#C5A059] shadow-[0_0_0_1px_rgba(197,160,89,0.4)]'
                    : 'border-[#C5A059]/22 hover:border-[#C5A059]/60'
                }`}
              >
                {/* Bright, vivid 4:3 photograph */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0A]">
                  <ResilientImage
                    src={cut.image}
                    alt={cut.imageAlt}
                    style={{ objectPosition: cut.objectPosition ?? 'center center' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Minimal bottom lip gradient only to keep photography crisp and bright */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121212]/80 to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-medium text-[#C5A059]">
                        {cut.categoryLabel}
                      </span>
                      <span className="font-mono tabular-nums text-[#A3A3A3]">
                        {cut.code}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#F5F5F5]">
                      {cut.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D4]">
                      {cut.description}
                    </p>

                    {/* Structured Grade Information */}
                    <dl className="mt-5 space-y-2 border-t border-[#C5A059]/18 pt-4 text-xs">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#A3A3A3]">Classificação</dt>
                        <dd className="text-right font-semibold text-[#D4B475]">
                          {cut.grade}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#A3A3A3]">Acabamento</dt>
                        <dd className="text-right text-[#E5E5E5]">{cut.marbling}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#A3A3A3]">Embalagem B2B</dt>
                        <dd className="text-right font-mono text-[11px] tabular-nums text-[#E5E5E5]">
                          {cut.packaging}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#A3A3A3]">Conservação</dt>
                        <dd className="text-right font-mono text-[11px] tabular-nums text-[#D4D4D4]">
                          {cut.conservation}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSingleQuote(cut)}
                      className="btn-gold-sheen flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                    >
                      <span>Solicitar Cotação</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCutInList(cut.id)}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Remover ${cut.name} da lista de cotação`
                          : `Adicionar ${cut.name} à lista de cotação`
                      }
                      title={isSelected ? 'Remover da lista' : 'Adicionar à lista'}
                      className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                        isSelected
                          ? 'border-[#C5A059] bg-[#5A1A26]/70 text-[#F5F5F5]'
                          : 'border-[#C5A059]/35 bg-[#0A0A0A]/80 text-[#C5A059] hover:border-[#C5A059] hover:text-[#D4B475]'
                      }`}
                    >
                      {isSelected ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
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
