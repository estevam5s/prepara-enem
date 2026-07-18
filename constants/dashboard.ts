import {
  LayoutDashboard,
  CalendarRange,
  ListChecks,
  ClipboardList,
  NotebookPen,
  Repeat,
  Trophy,
  TrendingUp,
  BarChart3,
  Target,
  Bot,
  MessagesSquare,
  Flame,
  Award,
  Settings,
  Bell,
  CreditCard,
  HelpCircle,
  User,
  Library,
  FileText,
  Bookmark,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Cronograma', href: '/dashboard/cronograma', icon: CalendarRange },
      { label: 'Metas', href: '/dashboard/metas', icon: Target, badge: '3' },
    ],
  },
  {
    title: 'Estudos',
    items: [
      { label: 'Banco de Questões', href: '/dashboard/questoes', icon: ListChecks },
      { label: 'Simulados', href: '/dashboard/simulados', icon: ClipboardList },
      { label: 'Flashcards', href: '/dashboard/flashcards', icon: Repeat, badge: '24' },
      { label: 'Redação', href: '/dashboard/redacao', icon: NotebookPen },
      { label: 'Trilhas', href: '/dashboard/trilhas', icon: Library },
      { label: 'IA Tutor', href: '/dashboard/tutor', icon: Bot, badge: 'IA' },
    ],
  },
  {
    title: 'Desempenho',
    items: [
      { label: 'Estatísticas', href: '/dashboard/estatisticas', icon: BarChart3 },
      { label: 'Evolução', href: '/dashboard/evolucao', icon: TrendingUp },
      { label: 'Ranking', href: '/dashboard/ranking', icon: Trophy },
      { label: 'Conquistas', href: '/dashboard/conquistas', icon: Award },
      { label: 'Histórico', href: '/dashboard/historico', icon: FileText },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', href: '/dashboard/perfil', icon: User },
      { label: 'Assinatura', href: '/dashboard/assinatura', icon: CreditCard },
      { label: 'Notificações', href: '/dashboard/notificacoes', icon: Bell, badge: '5' },
      { label: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
      { label: 'Ajuda', href: '/dashboard/ajuda', icon: HelpCircle },
    ],
  },
];

export const PRICING_PLANS = [
  {
    name: 'Gratuito',
    price: 'R$ 0',
    period: '/mês',
    description: 'Para começar sua preparação sem compromisso.',
    features: [
      'Diagnóstico inicial completo',
      'Cronograma básico por IA',
      '50 questões por dia',
      '1 correção de redação por semana',
      'Estatísticas básicas',
    ],
    cta: 'Começar grátis',
    highlighted: false,
    accent: 'muted',
  },
  {
    name: 'Premium',
    price: 'R$ 49',
    period: '/mês',
    description: 'Para quem leva a aprovação a sério.',
    features: [
      'Cronograma adaptativo ilimitado',
      'Banco de questões completo (1M+)',
      'Correção de redação ilimitada por IA',
      'Simulados ilimitados no formato ENEM',
      'Flashcards com repetição espaçada',
      'IA Tutor 24h',
      'Estatísticas avançadas + previsão de nota',
      'Ranking nacional',
    ],
    cta: 'Assinar Premium',
    highlighted: true,
    accent: 'primary',
  },
  {
    name: 'Elite',
    price: 'R$ 99',
    period: '/mês',
    description: 'Mentoria humana + IA para máximo desempenho.',
    features: [
      'Tudo do Premium',
      'Mentoria humana semanal',
      'Plano de estudos 1:1 com especialista',
      'Correção de redação por corretor humano',
      'Aulas ao vivo de revisão',
      'Grupo exclusivo de aprovados',
      'Garantia de resultado',
    ],
    cta: 'Falar com o time',
    highlighted: false,
    accent: 'accent',
  },
] as const;

export const FAQ_PRICING = [
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Sim. Você pode cancelar a qualquer momento direto pelo painel, sem burocracia. O acesso continua até o fim do ciclo já pago.',
  },
  {
    question: 'Tem garantia de reembolso?',
    answer: 'Oferecemos 7 dias de garantia incondicional em todos os planos pagos. Se não gostar, devolvemos 100% do valor.',
  },
  {
    question: 'O plano Elite tem mentoria humana?',
    answer: 'Sim. O plano Elite inclui uma sessão semanal de mentoria com um especialista, além de correção humana de redações e aulas ao vivo.',
  },
  {
    question: 'Como funciona a correção de redação por IA?',
    answer: 'A IA analisa sua redação em segundos pelos 5 critérios oficiais do ENEM, devolvendo nota por competência, erros destacados e sugestões detalhadas.',
  },
  {
    question: 'Preciso de cartão para o plano gratuito?',
    answer: 'Não. O plano gratuito não pede cartão de crédito. Você só precisa informar se quiser fazer upgrade depois.',
  },
] as const;
