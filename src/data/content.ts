export type PropertyCategory =
  | 'todos'
  | 'residencial'
  | 'apartamentos'
  | 'lancamentos'
  | 'comercial';

export interface PropertyProfile {
  readonly id: string;
  readonly category: Exclude<PropertyCategory, 'todos'>;
  readonly categoryLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly inquiryProfile: string;
  readonly featured?: boolean;
}

export interface ServiceItem {
  readonly number: string;
  readonly id: string;
  readonly title: string;
  readonly tag?: string;
  readonly summary: string;
  readonly details: string;
  readonly deliverables: readonly string[];
  readonly inquiryGoal: ConsultationGoal;
}

export interface DifferentiatorItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface CascavelRegion {
  readonly name: string;
  readonly focus: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export type ConsultationGoal =
  | 'Comprar imóvel'
  | 'Vender meu imóvel'
  | 'Investir em lançamentos ou comercial'
  | 'Avaliação e consultoria patrimonial';

export const NAV_LINKS = [
  { label: 'Curadoria', href: '#curadoria' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Cascavel', href: '#regiao' },
  { label: 'Dúvidas', href: '#duvidas' },
] as const;

export const PROPERTY_CATEGORIES: readonly {
  readonly id: PropertyCategory;
  readonly label: string;
}[] = [
  { id: 'todos', label: 'Todos os perfis' },
  { id: 'residencial', label: 'Casas & Condomínios' },
  { id: 'apartamentos', label: 'Apartamentos' },
  { id: 'lancamentos', label: 'Lançamentos' },
  { id: 'comercial', label: 'Comercial & Corporativo' },
];

export const PROPERTY_PROFILES: readonly PropertyProfile[] = [
  {
    id: 'residencial-alto-padrao',
    category: 'residencial',
    categoryLabel: 'Residencial Alto Padrão',
    title: 'Casas contemporâneas e condomínios fechados',
    subtitle: 'Privacidade, arquitetura autoral e conforto familiar em Cascavel',
    description:
      'Seleção sob medida de residências prontas para morar e lotes em condomínios consolidados, avaliando insolação, padrão construtivo, segurança perimetral e liquidez futura.',
    highlights: [
      'Condomínios fechados e bairros nobres',
      'Análise técnica de padrão construtivo',
      'Plantas integradas e área de lazer completa',
    ],
    image: '/images/hero-residence.jpg',
    imageAlt:
      'Residência contemporânea de alto padrão com concreto aparente, madeira natural, fachada envidraçada e paisagismo ao entardecer',
    inquiryProfile: 'Casa de alto padrão ou condomínio fechado',
    featured: true,
  },
  {
    id: 'apartamentos-modernos',
    category: 'apartamentos',
    categoryLabel: 'Apartamentos Selecionados',
    title: 'Apartamentos amplos em regiões valorizadas',
    subtitle: 'Praticidade urbana com acabamento sofisticado e vista privilegiada',
    description:
      'Curadoria de apartamentos novos e seminovos próximos ao Centro, Região do Lago e bairros residenciais estratégicos, priorizando planta inteligente, silêncio e valorização.',
    highlights: [
      'Proximidade a serviços, parques e escolas',
      'Varanda gourmet e suítes bem distribuídas',
      'Condomínios com infraestrutura completa',
    ],
    image: '/images/apartment-living.jpg',
    imageAlt:
      'Sala de estar contemporânea de apartamento amplo com janelas do piso ao teto, pedra natural e iluminação quente',
    inquiryProfile: 'Apartamento residencial pronto para morar',
  },
  {
    id: 'lancamentos-planta',
    category: 'lancamentos',
    categoryLabel: 'Lançamentos & Planta',
    title: 'Empreendimentos na planta com potencial de valorização',
    subtitle: 'Leitura criteriosa de construtoras, localização e condições de pagamento',
    description:
      'Acompanhamento de lançamentos residenciais em Cascavel para quem busca comprar nas primeiras tabelas, planejar fluxo de pagamento ou construir patrimônio com visão de médio prazo.',
    highlights: [
      'Avaliação do histórico da incorporadora',
      'Comparativo técnico entre plantas e unidades',
      'Análise de valorização por eixo urbano',
    ],
    image: '/images/launch-tower.jpg',
    imageAlt:
      'Torre residencial contemporânea com brises de madeira, varandas arborizadas e linhas arquitetônicas limpas',
    inquiryProfile: 'Lançamento ou imóvel na planta',
  },
  {
    id: 'comercial-corporativo',
    category: 'comercial',
    categoryLabel: 'Comercial & Investimento',
    title: 'Salas corporativas, pontos comerciais e renda',
    subtitle: 'Imóveis estratégicos para empresas, clínicas e investidores',
    description:
      'Atendimento direcionado para aquisição de imóveis comerciais, espaços corporativos e ativos com foco em rentabilidade, fluxo qualificado e solidez patrimonial no Oeste do Paraná.',
    highlights: [
      'Estudo de vocação comercial e fluxo da região',
      'Salas clínicas, escritórios e pontos térreos',
      'Foco em liquidez e retorno patrimonial',
    ],
    image: '/images/commercial-space.jpg',
    imageAlt:
      'Edifício corporativo moderno com pé-direito duplo, pedra travertino, fachada de vidro e recepção elegante',
    inquiryProfile: 'Imóvel comercial, corporativo ou para renda',
  },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    id: 'compra-assistida',
    title: 'Compra Assistida e Curadoria Personalizada',
    tag: 'Serviço Prioritário',
    summary:
      'Em vez de perder semanas filtrando anúncios genéricos, você recebe uma seleção enxuta de imóveis aderentes ao seu perfil real.',
    details:
      'Realizamos uma entrevista inicial para mapear estilo de vida, orçamento, regiões prioritárias em Cascavel e critérios inegociáveis. A partir disso, conduzimos uma busca ativa — incluindo oportunidades fora dos portais tradicionais — e organizamos visitas objetivas.',
    deliverables: [
      'Mapeamento técnico do perfil e da faixa de investimento',
      'Pré-seleção criteriosa com prós, contras e comparativo de mercado',
      'Agendamento coordenado de visitas e condução da proposta',
    ],
    inquiryGoal: 'Comprar imóvel',
  },
  {
    number: '02',
    id: 'venda-estrategica',
    title: 'Venda Estratégica e Posicionamento de Imóveis',
    summary:
      'Valorizamos o seu patrimônio com precificação realista, apresentação cuidadosa e atendimento a compradores qualificados.',
    details:
      'Vender bem exige leitura precisa do mercado local de Cascavel para evitar tanto a desvalorização quanto a estagnação do imóvel. Atuamos com posicionamento comercial transparente, filtragem de interessados e negociação estruturada.',
    deliverables: [
      'Estudo comparativo de valor de mercado por região e padrão',
      'Apresentação comercial orientada aos diferenciais do imóvel',
      'Negociação assistida com proteção aos interesses do proprietário',
    ],
    inquiryGoal: 'Vender meu imóvel',
  },
  {
    number: '03',
    id: 'consultoria-investidores',
    title: 'Consultoria para Investidores e Lançamentos',
    summary:
      'Decisões baseadas na dinâmica urbana e econômica de Cascavel, polo estratégico do Oeste do Paraná.',
    details:
      'Apoiamos investidores locais e de outras cidades na seleção de imóveis na planta, unidades compactas de alta demanda e imóveis comerciais com análise clara de liquidez, perfil de demanda e potencial de valorização.',
    deliverables: [
      'Leitura dos vetores de expansão e valorização em Cascavel',
      'Curadoria de lançamentos e ativos comerciais selecionados',
      'Atendimento remoto completo com relatórios e visitas guiadas por vídeo',
    ],
    inquiryGoal: 'Investir em lançamentos ou comercial',
  },
  {
    number: '04',
    id: 'assessoria-documental',
    title: 'Assessoria Documental e Apoio ao Financiamento',
    summary:
      'Segurança jurídica do sinal de negócio até a lavratura da escritura e o registro definitivo em cartório.',
    details:
      'Cada negociação é conduzida com verificação rigorosa de matrículas, certidões e prazos contratuais, além de orientação completa para compradores que utilizarão financiamento bancário ou carta de crédito.',
    deliverables: [
      'Conferência organizada de documentação do imóvel e das partes',
      'Orientação prática para aprovação de crédito e uso de FGTS',
      'Acompanhamento de contrato, ITBI, escritura e registro',
    ],
    inquiryGoal: 'Avaliação e consultoria patrimonial',
  },
];

export const DIFFERENTIATORS: readonly DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Leitura profunda do mercado de Cascavel',
    description:
      'Conhecimento real da dinâmica de cada bairro, dos eixos de valorização, da qualidade construtiva local e do perfil de liquidez na cidade.',
  },
  {
    number: '02',
    title: 'Atendimento consultivo, sem pressa ou pressão',
    description:
      'Um imóvel envolve patrimônio e projeto de vida. Trabalhamos com escuta ativa, clareza nos argumentos e respeito ao seu tempo de decisão.',
  },
  {
    number: '03',
    title: 'Transparência técnica e rigor documental',
    description:
      'Apresentamos vantagens e pontos de atenção de cada imóvel com franqueza, acompanhando a conferência documental para uma transação tranquila.',
  },
  {
    number: '04',
    title: 'Negociação estruturada de ponta a ponta',
    description:
      'Da definição da estratégia de proposta ao fechamento em cartório, você conta com um único ponto de contato comprometido com o resultado.',
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    step: '01',
    title: 'Conversa inicial e diagnóstico',
    description:
      'Entendemos o seu objetivo — moradia, venda ou investimento —, preferências de região em Cascavel, prazo e orçamento.',
  },
  {
    step: '02',
    title: 'Curadoria e análise comparativa',
    description:
      'Selecionamos as opções mais alinhadas ao seu perfil ou estruturamos a estratégia ideal para posicionar o seu imóvel à venda.',
  },
  {
    step: '03',
    title: 'Visitas qualificadas e parecer técnico',
    description:
      'Acompanhamos cada visita destacando potencial, detalhes construtivos, entorno e condições comerciais reais.',
  },
  {
    step: '04',
    title: 'Proposta, documentação e entrega das chaves',
    description:
      'Conduzimos a negociação com clareza e acompanhamos toda a etapa contratual, de financiamento e de registro até a conclusão.',
  },
];

export const CASCAVEL_REGIONS: readonly CascavelRegion[] = [
  {
    name: 'Centro & Country',
    focus: 'Conveniência urbana e liquidez consolidada',
    description:
      'Regiões centrais com infraestrutura completa, alto padrão residencial e forte demanda tanto para moradia quanto para salas corporativas.',
  },
  {
    name: 'Região do Lago & Maria Luiza',
    focus: 'Qualidade de vida e contato com áreas verdes',
    description:
      'Bairros muito procurados por famílias que priorizam bem-estar, proximidade ao Lago Municipal e ruas arborizadas.',
  },
  {
    name: 'Neva, Parque São Paulo & Coqueiral',
    focus: 'Residencial consolidado e valorização contínua',
    description:
      'Ampla variedade de apartamentos modernos, sobrados contemporâneos e acesso ágil aos principais corredores de Cascavel.',
  },
  {
    name: 'Condomínios & Vetores de Expansão',
    focus: 'Segurança, amplitude e visão patrimonial',
    description:
      'Opções de casas em condomínio fechado, terrenos selecionados e empreendimentos planejados com forte potencial de valorização.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Como funciona a curadoria personalizada para compra de imóvel?',
    answer:
      'Após você enviar seu objetivo pelo formulário ou agendar uma conversa inicial, mapeamos o perfil ideal (tipo de imóvel, região em Cascavel, faixa de valor e requisitos essenciais). Em vez de enviar dezenas de opções desalinhadas, apresentamos uma curadoria enxuta e comentada para visitas objetivas.',
  },
  {
    question: 'Vocês auxiliam em compras com financiamento bancário ou consórcio?',
    answer:
      'Sim. Orientamos o comprador sobre a documentação necessária, prazos usuais de análise de crédito, uso de FGTS e alinhamento entre a proposta de compra e as exigências da instituição financeira ou administradora de consórcio.',
  },
  {
    question: 'Quero vender meu imóvel em Cascavel. Como é feita a avaliação?',
    answer:
      'Realizamos uma análise comparativa considerando localização, padrão construtivo, estado de conservação, liquidez do bairro e imóveis concorrentes no mercado atual de Cascavel. Assim definimos uma estratégia de preço competitiva e coerente com o valor real do patrimônio.',
  },
  {
    question: 'Moro fora de Cascavel e quero investir ou me mudar para a cidade. É possível fazer o atendimento à distância?',
    answer:
      'Perfeitamente. Estruturamos reuniões online de alinhamento, enviamos dossiês comparativos das regiões de Cascavel, realizamos visitas guiadas por vídeo quando necessário e organizamos um roteiro concentrado para quando você estiver presencialmente na cidade.',
  },
  {
    question: 'Como garantir segurança jurídica durante a negociação?',
    answer:
      'Acompanhamos a checagem prévia de matrícula atualizada, certidões necessárias e cláusulas contratuais antes da assinatura e do pagamento de sinal, reduzindo riscos e garantindo transparência tanto para quem compra quanto para quem vende.',
  },
];

export const CONSULTATION_GOALS: readonly ConsultationGoal[] = [
  'Comprar imóvel',
  'Vender meu imóvel',
  'Investir em lançamentos ou comercial',
  'Avaliação e consultoria patrimonial',
];

export const PROPERTY_PROFILE_OPTIONS: readonly string[] = [
  'Casa de alto padrão ou condomínio fechado',
  'Apartamento residencial pronto para morar',
  'Lançamento ou imóvel na planta',
  'Imóvel comercial, corporativo ou para renda',
  'Terreno ou imóvel para avaliação/venda',
];
