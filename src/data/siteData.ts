export const BRAND_ASSETS = {
  logoDarkText: '/images/alz-logo-dark.png',
  logoLightText: '/images/alz-logo-light.png',
  emblemIcon: '/images/alz-emblem.png',
  ogBanner: '/images/alz-banner.jpg',
};

export const SCENE_IMAGES = {
  heroNobleCuts: '/src/assets/images/cortes-nobres-hero.jpg',
  heroColdLogistics: '/src/assets/images/caminhao-frigorifico-alz.jpg',
  heroSustainablePasture: '/src/assets/images/pastagem-sustentavel-para.jpg',
  aboutButcherCraft: '/src/assets/images/curadoria-acougue.jpg',
  serviceSelectionQuality: '/src/assets/images/selecao-camara-fria.jpg',
  traceabilityFacilityBg: '/src/assets/images/painel-rastreio-bg.jpg',
  catalogPicanhaNobre: '/src/assets/images/catalogo-picanha.jpg',
  catalogContrafileAncho: '/src/assets/images/catalogo-ancho-contrafile.jpg',
  catalogChurrascoGrill: '/src/assets/images/catalogo-churrasco-parrilla.jpg',
  catalogCostelaOsso: '/src/assets/images/catalogo-costela-osso.jpg',
  catalogTBoneOsso: '/src/assets/images/catalogo-tbone-ossobuco.jpg',
  catalogMiudosBovinos: '/src/assets/images/catalogo-miudos.jpg',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Gestão e Rastreio', href: '#gestao-rastreio' },
  { label: 'Parceiros', href: '#parceiros' },
  { label: 'Contato', href: '#contato' },
];

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'origem-excelencia',
    kicker: 'Origem e Excelência · Belém e Ananindeua',
    title: 'Abastecimento bovino de alto padrão para o seu açougue',
    subtitle:
      'Selecionamos cortes e carcaças de fazendas certificadas no Pará para entregar regularidade, rendimento real de bancada e frescor impecável todos os dias.',
    ctaLabel: 'Solicitar Cotação B2B',
    ctaHref: '#contato',
    image: SCENE_IMAGES.heroNobleCuts,
    imageAlt:
      'Cortes nobres bovinos sobre pedra escura com iluminação lateral quente',
    objectPosition: 'center right',
  },
  {
    id: 'logistica-frigorifica',
    kicker: 'Logística Frigorífica · Cadeia de Frio Monitorada',
    title: 'Pontualidade e integridade térmica em cada rota',
    subtitle:
      'Frota refrigerada dedicada com rotas inteligentes entre centros de distribuição e bairros de Belém e Ananindeua, preservando a maciez e a cor natural da carne.',
    ctaLabel: 'Conhecer Nossa Logística',
    ctaHref: '#servicos',
    image: SCENE_IMAGES.heroColdLogistics,
    imageAlt:
      'Caminhão frigorífico acoplado à doca de câmara fria iluminada ao entardecer',
    objectPosition: 'center center',
  },
  {
    id: 'rastreabilidade-sustentabilidade',
    kicker: 'Rastreabilidade e Sustentabilidade · Açougue Sustentável Pará',
    title: 'Procedência certificada da fazenda amazônica ao balcão',
    subtitle:
      'Cada lote é rastreado digitalmente por QR Code, garantindo conformidade socioambiental, respeito ao bioma e segurança sanitária para você e seus clientes.',
    ctaLabel: 'Ver Sistema de Rastreio',
    ctaHref: '#gestao-rastreio',
    image: SCENE_IMAGES.heroSustainablePasture,
    imageAlt:
      'Gado Nelore em pastagem verde sustentável no Pará próximo à floresta amazônica ao pôr do sol',
    objectPosition: 'center center',
  },
];

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export const ABOUT_METRICS: MetricItem[] = [
  {
    value: '98,4%',
    label: 'Entregas no prazo',
    detail: 'Rotas programadas em Belém e Ananindeua (últimos 12 meses)',
  },
  {
    value: '0°C a 2°C',
    label: 'Cadeia de frio monitorada',
    detail: 'Leitura térmica contínua do embarque até a porta do açougue',
  },
  {
    value: '100%',
    label: 'Rastreabilidade de origem',
    detail: 'Lotes auditados com CAR ativo e conformidade socioambiental',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  contactSubject: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  ctaLabel?: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'compra-selecao',
    number: '01',
    title: 'Compra e Seleção',
    summary:
      'Curadoria rigorosa de lotes bovinos diretamente junto a produtores parceiros e frigoríficos inspecionados no Pará, priorizando padrão de acabamento, marmoreio e conformidade ambiental.',
    highlights: [
      'Avaliação técnica de conformação e cobertura de gordura',
      'Parceria direta com pecuaristas verificados no Pará',
      'Redução de desperdício e maior rendimento na desossa',
    ],
    contactSubject: 'Parceria / Fornecedor',
    image: SCENE_IMAGES.serviceSelectionQuality,
    imageAlt: 'Cortes bovinos selecionados em câmara de maturação escura',
    featured: true,
  },
  {
    id: 'venda-direta-b2b',
    number: '02',
    title: 'Venda Direta B2B',
    summary:
      'Abastecimento programado com tabela competitiva exclusiva para pequenos e médios açougues, minimercados e casas de carnes que exigem previsibilidade de estoque e atendimento próximo.',
    highlights: [
      'Pedidos flexíveis ajustados ao giro real da sua loja',
      'Condições comerciais transparentes e sem intermediários',
      'Suporte ágil pelo WhatsApp com histórico por cliente',
    ],
    contactSubject: 'Compra B2B / Cotação',
    image: SCENE_IMAGES.heroNobleCuts,
    imageAlt: 'Cortes bovinos prontos para abastecimento B2B de açougues',
  },
  {
    id: 'logistica-frigorifica',
    number: '03',
    title: 'Logística Frigorífica Inteligente',
    summary:
      'Malha de distribuição otimizada para Belém e Ananindeua, com câmaras frias e veículos refrigerados que garantem estabilidade térmica, pontualidade e menos perdas no recebimento.',
    highlights: [
      'Janelas de entrega sincronizadas com a abertura do açougue',
      'Baús isotérmicos higienizados e termômetros aferidos',
      'Cobertura consolidada em bairros estratégicos da RMB',
    ],
    contactSubject: 'Logística e Entregas',
    ctaLabel: 'Falar sobre Logística Inteligente',
    image: SCENE_IMAGES.heroColdLogistics,
    imageAlt: 'Transporte frigorífico moderno em doca refrigerada',
  },
];

export interface TraceabilityBatch {
  id: string;
  code: string;
  cutLine: string;
  originFarm: string;
  municipality: string;
  carStatus: string;
  slaughterDate: string;
  deliveryWindow: string;
  sanitarySeal: string;
  currentTemp: string;
  avgTemp: string;
  maxTemp: string;
  tempCurve: { time: string; temp: number }[];
  weightKg: string;
  deforestationCheck: string;
  qualityScore: string;
  qrSeed: string;
  laudoSummary: string[];
}

export const TRACEABILITY_BATCHES: TraceabilityBatch[] = [
  {
    id: 'pa-041',
    code: 'ALZ-PA-2026-041',
    cutLine: 'Traseiro Especial Resfriado (Nelore)',
    originFarm: 'Fazenda Rio Verde Sustentável',
    municipality: 'Paragominas · PA',
    carStatus: 'CAR Ativo · Sem embargos',
    slaughterDate: '24/12/2026',
    deliveryWindow: 'Belém (Marco / Pedreira)',
    sanitarySeal: 'SIE-PA 0148 / Inspecionado',
    currentTemp: '1,2°C',
    avgTemp: '1,4°C',
    maxTemp: '1,9°C',
    weightKg: '4.280 kg',
    deforestationCheck: 'Monitoramento satélite aprovado (PRODES/DETER)',
    qualityScore: 'Grau A · Padrão Exportação',
    qrSeed: 'https://alzcarnes.com.br/rastreio/ALZ-PA-2026-041',
    tempCurve: [
      { time: '00h', temp: 1.5 },
      { time: '03h', temp: 1.3 },
      { time: '06h', temp: 1.2 },
      { time: '09h', temp: 1.6 },
      { time: '12h', temp: 1.4 },
      { time: '15h', temp: 1.9 },
      { time: '18h', temp: 1.3 },
      { time: '21h', temp: 1.2 },
    ],
    laudoSummary: [
      'pH muscular final em 5,58, faixa ideal para conservação e maciez.',
      'Coloração vermelho-cereja uniforme e gordura de cobertura cremosa.',
      'Higienização de transporte auditada antes do carregamento.',
      'GTA e documentação fiscal vinculadas ao código do lote.',
    ],
  },
  {
    id: 'pa-042',
    code: 'ALZ-PA-2026-042',
    cutLine: 'Dianteiro e Ponta de Agulha Resfriados',
    originFarm: 'Estância Sol Nascente',
    municipality: 'Redenção · PA',
    carStatus: 'CAR Ativo · Auditado',
    slaughterDate: '25/12/2026',
    deliveryWindow: 'Ananindeua (Cidade Nova)',
    sanitarySeal: 'SIF 3209 / Liberado',
    currentTemp: '0,9°C',
    avgTemp: '1,1°C',
    maxTemp: '1,6°C',
    weightKg: '3.920 kg',
    deforestationCheck: 'Zero desmatamento verificado em polígono integral',
    qualityScore: 'Grau A · Rendimento Alto',
    qrSeed: 'https://alzcarnes.com.br/rastreio/ALZ-PA-2026-042',
    tempCurve: [
      { time: '00h', temp: 1.1 },
      { time: '03h', temp: 1.0 },
      { time: '06h', temp: 1.2 },
      { time: '09h', temp: 1.6 },
      { time: '12h', temp: 1.3 },
      { time: '15h', temp: 1.1 },
      { time: '18h', temp: 1.0 },
      { time: '21h', temp: 0.9 },
    ],
    laudoSummary: [
      'pH muscular final em 5,62, excelente vida útil de balcão.',
      'Embarque realizado em doca climatizada a 0,8°C.',
      'Sem histórico de quebra térmica durante todo o trajeto.',
      'Certificado sanitário assinado pelo médico veterinário responsável.',
    ],
  },
  {
    id: 'pa-043',
    code: 'ALZ-PA-2026-043',
    cutLine: 'Lombo Bovino Premium (Contrafilé e Alcatra)',
    originFarm: 'Fazenda Alto do Guamá',
    municipality: 'São Félix do Xingu · PA',
    carStatus: 'CAR Ativo · Rastreio Individual',
    slaughterDate: '25/12/2026',
    deliveryWindow: 'Belém (Umarizal / Nazaré)',
    sanitarySeal: 'SIE-PA 0148 / Inspecionado',
    currentTemp: '1,0°C',
    avgTemp: '1,2°C',
    maxTemp: '1,5°C',
    weightKg: '1.840 kg',
    deforestationCheck: 'Conformidade socioambiental validada por imagem orbital',
    qualityScore: 'Grau Especial · Marmoreio Uniforme',
    qrSeed: 'https://alzcarnes.com.br/rastreio/ALZ-PA-2026-043',
    tempCurve: [
      { time: '00h', temp: 1.2 },
      { time: '03h', temp: 1.1 },
      { time: '06h', temp: 1.0 },
      { time: '09h', temp: 1.3 },
      { time: '12h', temp: 1.5 },
      { time: '15h', temp: 1.2 },
      { time: '18h', temp: 1.1 },
      { time: '21h', temp: 1.0 },
    ],
    laudoSummary: [
      'Acabamento de gordura acima de 4 mm para cortes nobres de vitrine.',
      'Embalagens a vácuo conferidas e lacradas com etiqueta QR Code.',
      'Roteamento direto sem transbordo intermediário.',
      'Análise microbiológica em conformidade com padrões vigentes.',
    ],
  },
];

export interface PartnerLogo {
  id: string;
  name: string;
  segment: string;
  monogram: string;
}

export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'p1', name: 'Açougue Norte Prime', segment: 'Belém · Marco', monogram: 'NP' },
  { id: 'p2', name: 'Casa de Carnes Nazaré', segment: 'Belém · Nazaré', monogram: 'CN' },
  { id: 'p3', name: 'FrigoPará Seleções', segment: 'Indústria Parceira', monogram: 'FP' },
  { id: 'p4', name: 'Empório do Boi RMB', segment: 'Ananindeua · PA', monogram: 'EB' },
  { id: 'p5', name: 'Mercado Tradição', segment: 'Belém · Pedreira', monogram: 'MT' },
  { id: 'p6', name: 'Fazendas Reunidas Guamá', segment: 'Origem Certificada', monogram: 'FG' },
  { id: 'p7', name: 'Açougue Imperial', segment: 'Ananindeua · Cidade Nova', monogram: 'AI' },
  { id: 'p8', name: 'FrioRota Logística', segment: 'Cadeia de Frio', monogram: 'FR' },
];

export const CONTACT_SUBJECTS: string[] = [
  'Compra B2B / Cotação',
  'Parceria / Fornecedor',
  'Logística e Entregas',
  'Rastreabilidade e Qualidade',
  'Outros',
];

export const CHATBOT_SUBJECTS: string[] = [
  'Cotação / Compra de Carnes (B2B)',
  'Logística e Entregas (Belém / Ananindeua)',
  'Rastreabilidade e Certificação',
  'Ser um Parceiro / Fornecedor',
  'Dúvidas Financeiras / Cadastro',
];

export type CatalogCategory = 'todos' | 'nobres' | 'osso' | 'miudos';

export interface CatalogCut {
  id: string;
  code: string;
  name: string;
  category: Exclude<CatalogCategory, 'todos'>;
  categoryLabel: string;
  description: string;
  grade: string;
  marbling: string;
  packaging: string;
  conservation: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CATALOG_CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Cortes' },
  { id: 'nobres', label: 'Cortes Nobres' },
  { id: 'osso', label: 'Carne com Osso' },
  { id: 'miudos', label: 'Miúdos' },
];

export const CATALOG_CUTS: CatalogCut[] = [
  {
    id: 'picanha-prime',
    code: 'NOB-01',
    name: 'Picanha Bovina Selecionada',
    category: 'nobres',
    categoryLabel: 'Cortes Nobres',
    description:
      'Peça clássica de altíssimo giro em açougues e casas de churrasco. Capa de gordura uniforme, fibras macias e excelente rendimento de porcionamento.',
    grade: 'Grau A · Padrão Churrasco',
    marbling: 'Cobertura uniforme (5–8 mm)',
    packaging: 'Embalada a vácuo · Caixa ~18 kg',
    conservation: 'Resfriada 0°C a 2°C',
    image: SCENE_IMAGES.catalogPicanhaNobre,
    imageAlt: 'Peça de Picanha bovina fresca com capa de gordura uniforme sobre tábua de madeira',
  },
  {
    id: 'ancho-contrafile',
    code: 'NOB-02',
    name: 'Ancho e Contrafilé (Chorizo)',
    category: 'nobres',
    categoryLabel: 'Cortes Nobres',
    description:
      'Cortes de lombo com marmoreio acentuado e textura suculenta, ideais para vitrines premium, steaks espessos e preparo na grelha.',
    grade: 'Grau Especial · Marmoreio 3+',
    marbling: 'Entremeio fino equilibrado',
    packaging: 'Vácuo individual · Caixa ~20 kg',
    conservation: 'Resfriada 0°C a 2°C',
    image: SCENE_IMAGES.catalogContrafileAncho,
    imageAlt: 'Bifes altos de Ancho e Contrafilé marmorizados sobre pedra escura',
  },
  {
    id: 'linha-churrasco',
    code: 'NOB-03',
    name: 'Tomahawk e Cortes de Parrilla',
    category: 'nobres',
    categoryLabel: 'Cortes Nobres',
    description:
      'Seleção especial maturada para o segmento de churrasco em Belém e Ananindeua. Apresentação imponente que valoriza o ticket médio da sua banca.',
    grade: 'Grau A · Linha Grill e Parrilla',
    marbling: 'Marmoreio alto e gordura cremosa',
    packaging: 'Vácuo reforçado · Sob encomenda',
    conservation: 'Resfriada 0°C a 2°C',
    image: SCENE_IMAGES.catalogChurrascoGrill,
    imageAlt: 'Cortes nobres de churrasco brasileiro e picanha fatiada sobre brasa na parrilla',
  },
  {
    id: 'costela-janela',
    code: 'OSS-01',
    name: 'Costela Bovina Janela / Minga',
    category: 'osso',
    categoryLabel: 'Carne com Osso',
    description:
      'Ripa selecionada com excelente proporção entre carne e osso, muito procurada para assados longos, bafo e espeto de fim de semana.',
    grade: 'Grau A · Acabamento Padrão',
    marbling: 'Camadas alternadas ricas em sabor',
    packaging: 'Peça inteira ou fatiada · Caixa ~22 kg',
    conservation: 'Resfriada 0°C a 2°C',
    image: SCENE_IMAGES.catalogCostelaOsso,
    imageAlt: 'Costela bovina janela fresca com camadas de carne marmorizada sobre cepo de madeira',
  },
  {
    id: 'tbone-ossobuco',
    code: 'OSS-02',
    name: 'Bisteca (T-Bone) e Ossobuco',
    category: 'osso',
    categoryLabel: 'Carne com Osso',
    description:
      'Combinação versátil entre cortes com osso nobres para grelha e músculo com tutano para cozimentos lentos, garantindo saída constante durante toda a semana.',
    grade: 'Grau A · Corte Padronizado',
    marbling: 'Osso limpo e músculo firme',
    packaging: 'Bandeja / Vácuo · Caixa ~18 kg',
    conservation: 'Resfriada 0°C a 2°C',
    image: SCENE_IMAGES.catalogTBoneOsso,
    imageAlt: 'Bisteca bovina T-bone e ossobuco com tutano sobre pedra escura',
  },
  {
    id: 'miudos-selecionados',
    code: 'MIU-01',
    name: 'Fígado e Coração Bovinos',
    category: 'miudos',
    categoryLabel: 'Miúdos',
    description:
      'Miúdos frescos rigorosamente inspecionados, limpos e refrigerados desde o abate. Cor brilhante, textura firme e excelente aceitação no varejo paraense.',
    grade: 'Inspeção SIF / SIE-PA · Frescor A',
    marbling: 'Limpeza sanitária padronizada',
    packaging: 'Pacotes 1 kg a 5 kg · Caixa ~15 kg',
    conservation: 'Resfriada 0°C a 2°C / Congelada',
    image: SCENE_IMAGES.catalogMiudosBovinos,
    imageAlt: 'Fígado bovino fatiado e coração bovino frescos em bandeja de aço inox e ardósia',
  },
];
