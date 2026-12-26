import { PARTNER_LOGOS } from '../data/siteData';

export function PartnersMarquee() {
  const repeatedPartners = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      id="parceiros"
      aria-label="Empresas Parceiras"
      className="relative scroll-mt-[72px] overflow-hidden border-y border-[#C5A059]/18 bg-[#0E0D0D] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2.5 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
            Rede de Confiança no Pará
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#F5F5F5]">
            Açougues, frigoríficos e parceiros conectados à ALZ
          </h2>
        </div>
      </div>

      {/* Infinite marquee with fade edges; pauses on hover/focus */}
      <div className="marquee-wrapper relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0E0D0D] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0E0D0D] to-transparent"
        />

        <div className="animate-marquee flex items-center gap-6 px-3">
          {repeatedPartners.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              tabIndex={idx < PARTNER_LOGOS.length ? 0 : -1}
              aria-hidden={idx >= PARTNER_LOGOS.length}
              className="group flex h-24 w-64 shrink-0 items-center gap-4 rounded-sm border border-[#C5A059]/15 bg-[#121212]/85 px-6 transition-all duration-300 hover:border-[#C5A059]/55 hover:bg-[#171314] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#C5A059]/30 bg-[#0A0A0A] font-display text-lg font-bold tracking-wider text-[#C5A059] transition-colors group-hover:bg-[#5A1A26]/40 group-hover:text-[#D4B475]">
                {partner.monogram}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#E5E5E5] transition-colors group-hover:text-[#F5F5F5]">
                  {partner.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#A3A3A3]">
                  {partner.segment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
