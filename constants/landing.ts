import {
  Brain,
  CalendarRange,
  FileText,
  Layers,
  LineChart,
  ListChecks,
  Medal,
  MessagesSquare,
  NotebookPen,
  Repeat,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Award,
  Bot,
  Gauge,
  ClipboardList,
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Plataforma', href: '#plataforma' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Correção IA', href: '#correcao-ia' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Preços', href: '/precos' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const STATS = [
  { value: 1_000_000, suffix: '+', label: 'Questões resolvidas', description: 'Banco completo com questões reais do ENEM.' },
  { value: 500_000, suffix: '+', label: 'Estudantes ativos', description: 'Comunidade que estuda todos os dias.' },
  { value: 97, suffix: '%', label: 'Satisfação', description: 'Avaliação média dos nossos usuários.' },
  { value: 120_000, suffix: '+', label: 'Redações corrigidas', description: 'Corrigidas pela IA com critérios oficiais.' },
] as const;

export const UNIVERSITIES = [
  'USP',
  'UNICAMP',
  'UFRJ',
  'ITÁ',
  'UFRGS',
  'UNIFESP',
  'UFMG',
  'FUVEST',
] as const;

export const PROBLEMS = [
  {
    icon: Layers,
    title: 'Volume impossível de conteúdo',
    description:
      'O ENEM cobra milhares de tópicos em 4 áreas de conhecimento. Sem organização, você se perde no que estudar primeiro.',
  },
  {
    icon: CalendarRange,
    title: 'Cronograma que nunca funciona',
    description:
      'Planilhas genéricas não consideram seu nível real. Você perde semanas revisando o que já domina.',
  },
  {
    icon: FileText,
    title: 'Redação sem feedback real',
    description:
      'Escrever 30 redações sem correção profissional é treinar o erro. Você precisa de nota por competência.',
  },
  {
    icon: LineChart,
    title: 'Desempenho opaco',
    description:
      'Sem estatísticas claras, você não sabe onde está perdendo pontos — e nem onde está evoluindo.',
  },
] as const;

export const SOLUTIONS = [
  {
    icon: Bot,
    title: 'Plano 100% personalizado por IA',
    description:
      'A IA mapeia seu nível por matéria e monta um cronograma que se adapta a você todos os dias.',
  },
  {
    icon: ListChecks,
    title: 'Banco de questões inteligente',
    description:
      'Mais de 1 milhão de questões reais com resolução comentada e filtros por dificuldade.',
  },
  {
    icon: NotebookPen,
    title: 'Correção de redação em segundos',
    description:
      'A IA corrige pelos 5 critérios oficiais do ENEM e devolve nota, erros e sugestões detalhadas.',
  },
  {
    icon: Gauge,
    title: 'Desempenho em tempo real',
    description:
      'Gráficos por matéria, evolução histórica e metas. Você enxerga exatamente onde melhorar.',
  },
] as const;

export const FEATURES = [
  {
    icon: CalendarRange,
    title: 'Cronograma Inteligente',
    description: 'A IA gera e ajusta seu plano de estudos todos os dias com base no seu desempenho.',
    accent: 'primary',
  },
  {
    icon: ListChecks,
    title: 'Banco de Questões',
    description: 'Mais de 1 milhão de questões reais com resolução comentada e filtros avançados.',
    accent: 'secondary',
  },
  {
    icon: Bot,
    title: 'Correção de Redação IA',
    description: 'Correção completa pelos critérios oficiais do ENEM em segundos, com sugestões.',
    accent: 'accent',
  },
  {
    icon: ClipboardList,
    title: 'Simulados',
    description: 'Simulados cronometrados no formato real do ENEM com correção automática.',
    accent: 'primary',
  },
  {
    icon: Repeat,
    title: 'Flashcards',
    description: 'Repetições espaçadas que fixam o conteúdo no momento certo do esquecimento.',
    accent: 'highlight',
  },
  {
    icon: Trophy,
    title: 'Ranking',
    description: 'Compare seu desempenho com estudantes de todo o Brasil em tempo real.',
    accent: 'secondary',
  },
  {
    icon: TrendingUp,
    title: 'Desempenho',
    description: 'Estatísticas detalhadas por matéria, tópico e tipo de questão.',
    accent: 'accent',
  },
  {
    icon: LineChart,
    title: 'Estatísticas',
    description: 'Gráficos de evolução, metas e previsão de nota no ENEM.',
    accent: 'primary',
  },
  {
    icon: Medal,
    title: 'Gamificação',
    description: 'Conquistas, sequência de estudos e níveis que mantêm sua motivação alta.',
    accent: 'highlight',
  },
  {
    icon: FileText,
    title: 'Relatórios',
    description: 'Relatórios completos do seu progresso, prontos para imprimir ou compartilhar.',
    accent: 'secondary',
  },
  {
    icon: MessagesSquare,
    title: 'IA Tutor',
    description: 'Tire dúvidas a qualquer momento com um tutor de IA disponível 24h por dia.',
    accent: 'accent',
  },
  {
    icon: Target,
    title: 'Estudos Personalizados',
    description: 'Trilhas inteligentes que se adaptam ao seu objetivo, peso e curso desejado.',
    accent: 'primary',
  },
] as const;

export const PLATFORM_MODULES = [
  { id: 'dashboard', label: 'Dashboard', icon: Gauge },
  { id: 'cronograma', label: 'Cronograma', icon: CalendarRange },
  { id: 'questoes', label: 'Questões', icon: ListChecks },
  { id: 'simulados', label: 'Simulados', icon: ClipboardList },
  { id: 'redacao', label: 'Redação', icon: NotebookPen },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
] as const;

export const ESSAY_COMPETENCES = [
  { name: 'C1 — Domínio da norma padrão', score: 160, max: 200 },
  { name: 'C2 — Compreensão da proposta', score: 180, max: 200 },
  { name: 'C3 — Argumentação', score: 140, max: 200 },
  { name: 'C4 — Coesão', score: 160, max: 200 },
  { name: 'C5 — Proposta de intervenção', score: 120, max: 200 },
] as const;

export const TIMELINE = [
  {
    step: '01',
    title: 'Crie sua conta',
    description: 'Em 30 segundos você está dentro. Sem burocracia, sem cartão de crédito.',
    icon: GraduationCap,
  },
  {
    step: '02',
    title: 'Defina seu objetivo',
    description: 'Informe o curso, o peso por matéria e a meta de nota. A IA entende seu contexto.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Receba um plano personalizado',
    description: 'Um cronograma inteligente é gerado na hora, adaptado ao seu nível real.',
    icon: Bot,
  },
  {
    step: '04',
    title: 'Estude diariamente',
    description: 'Trilhas curtas e objetivas. Questões, flashcards e revisões no ritmo certo.',
    icon: BookOpen,
  },
  {
    step: '05',
    title: 'Corrija redações',
    description: 'Envie redações e receba correção completa pelos critérios oficiais do ENEM.',
    icon: NotebookPen,
  },
  {
    step: '06',
    title: 'Acompanhe sua evolução',
    description: 'Gráficos, metas e previsão de nota mostram exatamente onde você está.',
    icon: TrendingUp,
  },
  {
    step: '07',
    title: 'Seja aprovado',
    description: 'No dia da prova, você chega preparado, confiante e com histórico de evolução.',
    icon: Award,
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Marina Costa',
    role: 'Aprovada em Medicina — USP',
    avatar: 'https://images.pexels.com/photos/5906041/pexels-photo-5906041.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 847,
    text: 'A correção de redação da PreparaAI mudou meu jogo. Em 3 meses minha nota saltou de 560 para 920. O cronograma me manteve focada todos os dias.',
    rating: 5,
  },
  {
    name: 'Pedro Almeida',
    role: 'Aprovado em Engenharia — ITA',
    avatar: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 892,
    text: 'Os simulados são idênticos ao ENEM. A IA apontou exatamente onde eu perdia pontos em Matemática e montou um plano que me levou ao ITA.',
    rating: 5,
  },
  {
    name: 'Júlia Fernandes',
    role: 'Aprovada em Direito — UFRJ',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 810,
    text: 'Os flashcards e as revisões espaçadas salvaram minha memória. Estudei menos horas, mas com muito mais qualidade. Valeu cada minuto.',
    rating: 5,
  },
  {
    name: 'Lucas Ribeiro',
    role: 'Aprovado em Computação — UNICAMP',
    avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    score: 856,
    text: 'O ranking me deu competição saudável. Ver minha evolução subindo no gráfico a cada semana foi a motivação que faltava nos últimos meses.',
    rating: 5,
  },
] as const;

export const FAQ = [
  {
    question: 'A PreparaAI substitui um curso preparatório?',
    answer:
      'A PreparaAI é uma plataforma de estudos completa que pode ser usada sozinha ou como complemento. Ela oferece cronograma, questões, simulados, correção de redação por IA e acompanhamento de desempenho — tudo em um só lugar.',
  },
  {
    question: 'Como funciona a correção de redação por IA?',
    answer:
      'Você envia sua redação e a IA analisa em segundos pelos 5 critérios oficiais do ENEM. Recebe nota por competência, erros gramaticais destacados, sugestões de argumentação, repertório sociocultural e proposta de intervenção.',
  },
  {
    question: 'O cronograma é realmente personalizado?',
    answer:
      'Sim. A IA avalia seu nível por matéria a partir de um diagnóstico inicial e gera um cronograma que se ajusta todos os dias conforme você estuda. Ele prioriza o que você menos domina e revisa no momento certo.',
  },
  {
    question: 'Preciso de cartão de crédito para começar?',
    answer:
      'Não. Você cria sua conta em segundos e já tem acesso ao diagnóstico e ao primeiro plano de estudos. O cartão só é necessário caso queira assinar o plano completo.',
  },
  {
    question: 'As questões são reais e atualizadas?',
    answer:
      'Nosso banco tem mais de 1 milhão de questões reais do ENEM e dos principais vestibulares, com resolução comentada e filtros por ano, área, dificuldade e tópico.',
  },
  {
    question: 'Funciona no celular?',
    answer:
      'Sim. A PreparaAI é uma PWA — funciona perfeitamente no navegador do celular, pode ser instalada como aplicativo e funciona offline para revisões e flashcards.',
  },
] as const;

export const FOOTER_LINKS = {
  Produto: [
    { label: 'Plataforma', href: '/plataforma' },
    { label: 'Correção IA', href: '/correcao-ia' },
    { label: 'Recursos', href: '/recursos' },
    { label: 'Como funciona', href: '/como-funciona' },
  ],
  Empresa: [
    { label: 'Sobre nós', href: '/sobre' },
    { label: 'Manifesto', href: '/manifesto' },
    { label: 'Carreiras', href: '/carreiras' },
    { label: 'Imprensa', href: '/imprensa' },
  ],
  Recursos: [
    { label: 'Blog', href: '/blog' },
    { label: 'Guia do ENEM', href: '/guia-enem' },
    { label: 'Simulado gratuito', href: '/simulado-gratuito' },
    { label: 'Central de ajuda', href: '/central-ajuda' },
  ],
  Legal: [
    { label: 'Termos de uso', href: '/termos' },
    { label: 'Privacidade', href: '/privacidade' },
    { label: 'LGPD', href: '/lgpd' },
    { label: 'Cookies', href: '/cookies' },
  ],
} as const;

export const ICONS = {
  Brain,
  Sparkles,
  Rocket,
  Zap,
  Users,
  Target,
  GraduationCap,
  Award,
  Trophy,
  Bot,
};
