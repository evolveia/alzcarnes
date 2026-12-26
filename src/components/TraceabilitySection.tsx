import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileCheck2,
  Leaf,
  MapPin,
  QrCode,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { SCENE_IMAGES, TRACEABILITY_BATCHES } from '../data/siteData';
import { ParallaxSection } from './ParallaxSection';

/**
 * Generates a deterministic, crisp 13x13 QR-style matrix SVG seeded by batch code
 * with authentic three-corner finder patterns.
 */
function BatchQrMatrix({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    const size = 17;
    const grid: boolean[][] = Array.from({ length: size }, () =>
      Array<boolean>(size).fill(false)
    );

    const drawFinder = (startR: number, startC: number) => {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const isBorder = r === 0 || r === 4 || c === 0 || c === 4;
          const isCenter = r === 2 && c === 2;
          grid[startR + r][startC + c] = isBorder || isCenter;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 5);
    drawFinder(size - 5, 0);

    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 6 && c < 6;
        const inTopRight = r < 6 && c >= size - 6;
        const inBottomLeft = r >= size - 6 && c < 6;
        if (inTopLeft || inTopRight || inBottomLeft) continue;

        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 0) % 10 > 4;
      }
    }

    return grid;
  }, [seed]);

  return (
    <div className="inline-flex rounded-sm border border-[#C5A059]/35 bg-[#F5F5F5] p-2.5 shadow-inner">
      <svg
        viewBox="0 0 17 17"
        className="h-24 w-24 sm:h-28 sm:w-28"
        role="img"
        aria-label={`QR Code de rastreio do lote ${seed}`}
      >
        <rect width="17" height="17" fill="#F5F5F5" />
        {cells.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect key={`${r}-${c}`} x={c} y={r} width="0.96" height="0.96" fill="#0A0A0A" />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}

function TemperatureChart({
  data,
}: {
  data: { time: string; temp: number }[];
}) {
  const width = 420;
  const height = 148;
  const padX = 28;
  const padY = 22;
  const minTemp = 0;
  const maxTemp = 2.6;

  const points = data.map((point, index) => {
    const x =
      padX + (index / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((point.temp - minTemp) / (maxTemp - minTemp)) * (height - padY * 2);
    return { ...point, x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${
    height - padY
  } L ${points[0].x.toFixed(1)} ${height - padY} Z`;

  // Safe thermal band 0°C - 2°C
  const bandTop =
    height - padY - ((2.0 - minTemp) / (maxTemp - minTemp)) * (height - padY * 2);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[280px]"
        role="img"
        aria-label="Curva de temperatura da cadeia de frio nas últimas 24 horas"
      >
        <defs>
          <linearGradient id="tempAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C5A059" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#C5A059" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Safe range ceiling (2.0°C) */}
        <line
          x1={padX}
          y1={bandTop}
          x2={width - padX}
          y2={bandTop}
          stroke="#C5A059"
          strokeDasharray="4 4"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <text
          x={width - padX}
          y={bandTop - 5}
          textAnchor="end"
          fill="#C5A059"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          Limite seguro 2,0°C
        </text>

        {/* Baseline */}
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="#F5F5F5"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Filled area and line */}
        <path d={areaPath} fill="url(#tempAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#D4B475"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points & X labels */}
        {points.map((pt) => (
          <g key={pt.time}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="3.2"
              fill="#0A0A0A"
              stroke="#C5A059"
              strokeWidth="1.8"
            />
            <text
              x={pt.x}
              y={height - 6}
              textAnchor="middle"
              fill="#A3A3A3"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {pt.time}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function TraceabilitySection() {
  const [selectedBatchId, setSelectedBatchId] = useState(
    TRACEABILITY_BATCHES[0].id
  );
  const [showLaudo, setShowLaudo] = useState(false);

  const batch =
    TRACEABILITY_BATCHES.find((item) => item.id === selectedBatchId) ??
    TRACEABILITY_BATCHES[0];

  const pillars = [
    {
      icon: QrCode,
      title: 'Rastreio digital por lote / QR Code',
      desc: 'Consulta imediata da fazenda de origem, data de abate e rota de entrega em cada etiqueta.',
    },
    {
      icon: Leaf,
      title: 'Procedência certificada',
      desc: 'Monitoramento socioambiental contínuo para garantir origem livre de desmatamento ilegal.',
    },
    {
      icon: Thermometer,
      title: 'Cadeia de frio em tempo real',
      desc: 'Registro térmico contínuo da câmara fria ao caminhão frigorífico, mantendo frescor e cor.',
    },
    {
      icon: FileCheck2,
      title: 'Laudos e conformidade sanitária',
      desc: 'Histórico organizado de pH, selo de inspeção oficial e liberação veterinária por carregamento.',
    },
  ];

  return (
    <ParallaxSection
      id="gestao-rastreio"
      backgroundImage={SCENE_IMAGES.traceabilityFacilityBg}
      backgroundAlt="Corredor frigorífico moderno e centro de controle de qualidade"
      imageOpacity="opacity-56"
      panDirection="left"
      parallaxStrength={12}
      overlayClassName="bg-gradient-to-b from-[#0A0A0A]/78 via-[#0A0A0A]/56 to-[#0A0A0A]/80"
      className="py-24 lg:py-32 border-t border-[#C5A059]/12"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
            Sistema de Gestão e Rastreio
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
            Transparência auditável em cada lote entregue
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3]">
            Selecione um lote de exemplo abaixo para consultar como o painel reúne origem,
            temperatura de transporte e laudo sanitário antes da entrega ao seu açougue.
          </p>
        </motion.div>

        {/* 4 Pillars strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="border-t border-[#C5A059]/25 pt-5 transition-colors hover:border-[#C5A059]"
            >
              <Icon className="h-5 w-5 text-[#C5A059]" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-[#F5F5F5]">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Simulated Traceability Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="glass-luxury-strong mt-14 overflow-hidden rounded-sm shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          {/* Interactive Batch Selector Tabs */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#C5A059]/20 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Lotes rastreados">
              {TRACEABILITY_BATCHES.map((item) => {
                const active = item.id === batch.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedBatchId(item.id);
                      setShowLaudo(false);
                    }}
                    className={`min-h-[40px] rounded-sm px-4 py-2 font-mono text-xs font-medium tracking-wide transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                      active
                        ? 'bg-[#C5A059] text-[#0A0A0A] font-semibold'
                        : 'border border-[#C5A059]/20 bg-[#121212] text-[#D4D4D4] hover:border-[#C5A059]/55 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {item.code}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#A3A3A3]">
              Consulta de exemplo · Painel de Rastreabilidade ALZ
            </span>
          </div>

          {/* Dashboard Content Grid */}
          <div className="grid grid-cols-1 divide-y divide-[#C5A059]/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Origin, QR Code & Compliance */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#C5A059]">{batch.code}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                      {batch.cutLine}
                    </h3>
                  </div>
                  <ShieldCheck
                    className="h-6 w-6 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                </div>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#F5F5F5]/8 pb-2.5">
                    <dt className="flex items-center gap-2 text-[#A3A3A3]">
                      <MapPin className="h-4 w-4 text-[#C5A059]/80" aria-hidden="true" />
                      Origem
                    </dt>
                    <dd className="text-right font-medium text-[#F5F5F5]">
                      {batch.originFarm} · {batch.municipality}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#F5F5F5]/8 pb-2.5">
                    <dt className="text-[#A3A3A3]">Conformidade CAR</dt>
                    <dd className="text-right font-medium text-[#D4B475]">
                      {batch.carStatus}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#F5F5F5]/8 pb-2.5">
                    <dt className="text-[#A3A3A3]">Selo sanitário</dt>
                    <dd className="text-right font-mono text-xs text-[#F5F5F5]">
                      {batch.sanitarySeal}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#F5F5F5]/8 pb-2.5">
                    <dt className="text-[#A3A3A3]">Abate / Expedição</dt>
                    <dd className="text-right font-mono text-xs tabular-nums text-[#F5F5F5]">
                      {batch.slaughterDate} · {batch.weightKg}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-1">
                    <dt className="text-[#A3A3A3]">Rota prevista</dt>
                    <dd className="text-right font-medium text-[#F5F5F5]">
                      {batch.deliveryWindow}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#C5A059]/15 pt-6">
                <BatchQrMatrix seed={batch.qrSeed} />
                <div className="min-w-[160px] flex-1">
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    Etiqueta Digital QR Code
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                    {batch.deforestationCheck}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowLaudo((prev) => !prev)}
                    aria-expanded={showLaudo}
                    className="mt-3 inline-flex min-h-[38px] items-center gap-2 rounded-sm border border-[#C5A059]/40 bg-[#5A1A26]/35 px-4 py-1.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#C5A059] hover:bg-[#5A1A26]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>{showLaudo ? 'Ocultar laudo do lote' : 'Consultar laudo do lote'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Cold-Chain Thermal Chart & Laudo */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.06em] text-[#C5A059]">
                      Monitoramento de Cadeia de Frio (24h)
                    </p>
                    <h4 className="mt-1 text-lg font-semibold text-[#F5F5F5]">
                      {batch.qualityScore}
                    </h4>
                  </div>
                  <div className="flex items-baseline gap-6">
                    <div>
                      <span className="block text-[11px] text-[#A3A3A3]">Atual</span>
                      <span className="font-mono text-2xl font-semibold tabular-nums text-[#C5A059]">
                        {batch.currentTemp}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#A3A3A3]">Média</span>
                      <span className="font-mono text-lg font-medium tabular-nums text-[#F5F5F5]">
                        {batch.avgTemp}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#A3A3A3]">Pico</span>
                      <span className="font-mono text-lg font-medium tabular-nums text-[#D4D4D4]">
                        {batch.maxTemp}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-sm border border-[#C5A059]/15 bg-[#0A0A0A]/65 p-4">
                  <TemperatureChart data={batch.tempCurve} />
                </div>
              </div>

              {/* Sanitary Report (expanded or default summary) */}
              <div className="mt-6 border-t border-[#C5A059]/15 pt-5">
                <p className="text-xs font-medium tracking-[0.06em] text-[#C5A059]">
                  {showLaudo
                    ? 'Laudo Técnico e Conformidade Sanitária (Detalhado)'
                    : 'Resumo da Inspeção Sanitária'}
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(showLaudo ? batch.laudoSummary : batch.laudoSummary.slice(0, 2)).map(
                    (line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 rounded-sm bg-[#121212]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#D4D4D4]"
                      >
                        <ShieldCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </ParallaxSection>
  );
}
