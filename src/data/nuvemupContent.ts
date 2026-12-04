export interface HeroPillar {
  id: string;
  kicker: string;
  title: string;
  description: string;
  icon: 'shield' | 'lock' | 'zap' | 'globe';
}

export interface ComparisonRow {
  id: string;
  beforeText: string;
  afterText: string;
  align: 'left' | 'right';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  pricePrefix?: string;
  priceValue: string;
  priceSuffix?: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'privacidade',
    kicker: 'PRIVACIDADE',
    title: 'Privacidade como padrão',
    description:
      'Seus dados protegidos por criptografia de ponta a ponta. Sua privacidade não é opcional.',
    icon: 'shield',
  },
  {
    id: 'seguranca',
    kicker: 'SEGURANÇA',
    title: 'Segurança Blindada',
    description:
      'ISO 27001 e monitoramento 24/7. O mesmo nível de segurança dos maiores bancos.',
    icon: 'lock',
  },
  {
    id: 'facilidade',
    kicker: 'FACILIDADE',
    title: 'Facilidade Absoluta',
    description:
      'Acesso instantâneo de qualquer dispositivo. Sem complicação ou suporte técnico.',
    icon: 'zap',
  },
  {
    id: 'independencia',
    kicker: 'INDEPENDÊNCIA',
    title: 'Sua Independência',
    description:
      'Liberdade total para gerenciar sua empresa de onde estiver. Sem surpresas no boleto.',
    icon: 'globe',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'row-1',
    beforeText: 'Acesso restrito ao escritório',
    afterText: 'Liberdade para trabalhar de qualquer lugar',
    align: 'left',
  },
  {
    id: 'row-2',
    beforeText: 'Altos custos de manutenção',
    afterText: 'Infraestrutura 100% gerenciada',
    align: 'right',
  },
  {
    id: 'row-3',
    beforeText: 'Risco de perda de dados',
    afterText: 'Infraestrutura 100% gerenciada',
    align: 'left',
  },
  {
    id: 'row-4',
    beforeText: 'Desorganização na rede local',
    afterText: 'Colaboração total em tempo real',
    align: 'right',
  },
];

export const BENEFIT_ITEMS: BenefitItem[] = [
  {
    id: 'preco-fixo',
    title: 'Preço Fixo',
    description: 'Esqueça a cobrança variável. Você sabe exatamente quanto vai pagar.',
  },
  {
    id: 'acesso-remoto',
    title: 'Acesso Remoto',
    description: 'Acesse de qualquer lugar com total estabilidade.',
  },
  {
    id: 'seguranca-iso',
    title: 'Segurança ISO 27001',
    description: 'Garantia internacional de proteção de dados.',
  },
  {
    id: 'backup-automatico',
    title: 'Backup Automático',
    description: 'Seus dados protegidos contra qualquer perda.',
  },
];

export const CERTIFICATIONS: string[] = [
  'ISO 20000',
  'ISO 20000-1',
  'ISO 22301',
  'ISO 27001',
  'ISO 50001',
  'ISO 9001',
  'PCI DSS',
  'SOC 1 Type II',
  'SOC 2 Type II',
  'UpTime-Design',
  'UpTime-Facility',
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basico',
    name: 'Básico',
    subtitle: 'Pequenos negócios e autônomos',
    pricePrefix: 'R$',
    priceValue: '249,90',
    priceSuffix: '/mês',
    features: [
      '1 usuário',
      '2 VCPus',
      '4 GB de RAM',
      'Armazenamento 60 GB',
      'Sistema Operacional Windows',
      'Segurança ISO 27001',
    ],
    ctaLabel: 'Assinar Agora',
  },
  {
    id: 'profissional',
    name: 'Profissional',
    subtitle: 'Escritórios e comércios em expansão',
    pricePrefix: 'R$',
    priceValue: '769,90',
    priceSuffix: '/mês',
    popular: true,
    features: [
      'Até 5 usuários',
      '4 VCPus',
      '12 GB de RAM',
      'Armazenamento 100 GB',
      'Sistema Operacional Windows',
      'Segurança ISO 27001',
    ],
    ctaLabel: 'Assinar Agora',
  },
  {
    id: 'personalizado',
    name: 'Personalizado',
    subtitle: 'Monte o servidor ideal para sua carga',
    priceValue: 'Sob consulta',
    features: [
      'Configuração sob demanda',
      'Usuários Ilimitados',
      'Armazenamento Flexível',
      'Backup Redundante',
      'Suporte 24/7 Prioritário',
      'Segurança ISO 27001',
    ],
    ctaLabel: 'Montar meu servidor',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso de um técnico de TI para usar o NuvemUP?',
    answer:
      'Não! O NuvemUP foi criado exatamente para ser um servidor sem TI. Nós entregamos a estrutura pronta para uso em minutos, sem configurações difíceis.',
  },
  {
    id: 'faq-2',
    question: 'Meus dados estarão seguros? É confiável?',
    answer:
      'Sim. Nossa infraestrutura conta com certificação internacional ISO 27001, criptografia de ponta a ponta, monitoramento contínuo 24/7 e backups automáticos.',
  },
  {
    id: 'faq-3',
    question: 'O NuvemUp é igual à AWS ou Azure?',
    answer:
      'Não. Enquanto nuvens genéricas exigem equipe de TI especializada e faturam em dólar com custos variáveis, o NuvemUP entrega seu servidor pronto para usar, em Reais e com preço fixo mensal.',
  },
  {
    id: 'faq-4',
    question: 'Posso hospedar meu sistema de gestão (ERP)?',
    answer:
      'Sim! O NuvemUP foi projetado para rodar os principais ERPs e sistemas locais do mercado — como TOTVS, SAP, Sankhya, Senior, Nasajon, Contmatic, Thomson Reuters e Alterdata — com performance nativa.',
  },
];

export function clampSliderPercentage(value: number): number {
  if (!Number.isFinite(value)) {
    return 50;
  }
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export interface LoginValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateLoginCredentials(username: string, password: string): LoginValidationResult {
  const cleanUser = username.trim();
  if (!cleanUser) {
    return { valid: false, error: 'Informe seu código.nome para continuar.' };
  }
  if (!cleanUser.includes('.') || cleanUser.split('.').some((part) => part.trim().length === 0)) {
    return { valid: false, error: 'Use o formato Código.nome (ex: 123456.Pedro).' };
  }
  if (password.length < 4) {
    return { valid: false, error: 'Informe uma senha com pelo menos 4 caracteres.' };
  }
  return { valid: true, error: null };
}
