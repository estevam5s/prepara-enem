import type { InfoPageData } from '@/components/landing/InfoPage';

export const SOBRE_DATA: InfoPageData = {
  eyebrow: 'Empresa',
  title: 'Sobre a PreparaAI',
  subtitle:
    'Nascemos de uma convicção simples: todo estudante brasileiro merece acesso a uma preparação de elite para o ENEM — independente de onde mora ou de quanto pode pagar.',
  sections: [
    {
      heading: 'Nossa missão',
      body: 'Democratizar o acesso a uma preparação de alto desempenho para o ENEM usando Inteligência Artificial. Acreditamos que tecnologia bem aplicada pode devolver tempo, foco e confiança a quem mais precisa: o estudante que sonha com uma vaga na universidade.',
    },
    {
      heading: 'Nossa história',
      body: 'A PreparaAI começou em 2023, quando um grupo de educadores e engenheiros percebeu que o estudo para o ENEM ainda era guiado por planilhas genéricas e apostilas paradas. Unimos correção de redação por IA, cronogramas adaptativos e um banco de questões real para criar a plataforma que gostaríamos de ter tido quando preparamos o ENEM.',
    },
    {
      heading: 'O que nos move',
      list: [
        'Excelência técnica: cada detalhe do produto é projetado como em uma empresa de tecnologia de classe mundial.',
        'Educação primeiro: a IA serve ao estudante, nunca o contrário.',
        'Acesso e equidade: planos gratuitos reais, não apenas trial.',
        'Resultado mensurável: cada feature precisa melhorar a chance de aprovação.',
      ],
    },
    {
      heading: 'Números que importam',
      body: 'Mais de 500 mil estudantes já usaram a PreparaAI. Mais de 120 mil redações foram corrigidas pela nossa IA. 97% dos usuários avaliam a plataforma como boa ou excelente. Mas o número que realmente importa é o de aprovações — e ele cresce a cada semestre.',
    },
  ],
  cta: {
    title: 'Faça parte da próxima geração de aprovados',
    subtitle: 'Crie sua conta gratuita e receba seu plano de estudos personalizado hoje.',
    button: 'Começar gratuitamente',
    href: '/dashboard',
  },
};

export const MANIFESTO_DATA: InfoPageData = {
  eyebrow: 'Empresa',
  title: 'Nosso manifesto',
  subtitle:
    'Acreditamos que estudar para o ENEM não deveria ser uma corrida solitária contra o tempo. Deveria ser um plano claro, guiado por dados e adaptado a cada estudante.',
  sections: [
    {
      heading: 'O problema que nos irrita',
      body: 'Milhões de estudantes brasileiros travam no caminho para a universidade não por falta de talento, mas por falta de método. Planilhas genéricas, apostilas desatualizadas, redações corrigidas semanas depois. O sistema ensina a desistir antes de ensinar a passar.',
    },
    {
      heading: 'O que acreditamos',
      list: [
        'Inteligência Artificial é uma ferramenta de equidade, não de exclusão.',
        'Cronograma não é PDF: é um sistema vivo que se adapta ao seu desempenho.',
        'Correção de redação em segundos não é luxo — é o mínimo.',
        'Estatística não serve para julgar; serve para guiar.',
      ],
    },
    {
      heading: 'Nosso compromisso',
      body: 'Vamos continuar investindo em IA, em design e em conteúdo até que qualquer estudante, em qualquer cidade do Brasil, tenha acesso à mesma qualidade de preparação que um cursinho de elite. A aprovação não deve ser privilégio de quem pode pagar — deve ser resultado de quem se dedica.',
    },
  ],
  cta: {
    title: 'Junte-se a quem acredita em método',
    subtitle: 'Sua aprovação começa com um plano personalizado por IA.',
    button: 'Criar conta gratuita',
    href: '/dashboard',
  },
};

export const CARREIRAS_DATA: InfoPageData = {
  eyebrow: 'Empresa',
  title: 'Carreiras na PreparaAI',
  subtitle:
    'Procuramos pessoas obcecadas por educação e tecnologia. Se você quer construir o futuro da preparação para o ENEM no Brasil, seu lugar é aqui.',
  sections: [
    {
      heading: 'Como trabalhamos',
      body: 'Somos uma equipe remota, distribuída pelo Brasil, com cultura de autonomia e responsabilidade. Trabalhamos em ciclos curtos, com código revisado, design testado e decisões baseadas em dados. Não há hierarquia por tempo de casa — há responsabilidade por entregar.',
    },
    {
      heading: 'O que valorizamos',
      list: [
        'Donos de produto, não cumpridores de tarefa.',
        'Excelência técnica sem dogma.',
        'Empatia real com o estudante brasileiro.',
        'Comunicação clara e direta.',
        'Curiosidade por IA, design e educação.',
      ],
    },
    {
      heading: 'Vagas abertas',
      body: 'Atualmente temos oportunidades em engenharia (frontend, backend, IA), produto, design, conteúdo educacional e sucesso do cliente. Mesmo sem vaga aberta na sua área, incentivamos candidaturas espontâneas — sempre lemos.',
    },
  ],
  cta: {
    title: 'Quer trabalhar com a gente?',
    subtitle: 'Envie um e-mail contando o que você faz e por que a PreparaAI faz sentido para você.',
    button: 'Enviar candidatura',
    href: 'mailto:carreiras@preparaai.com.br',
  },
};

export const IMPRENSA_DATA: InfoPageData = {
  eyebrow: 'Empresa',
  title: 'Imprensa',
  subtitle:
    'A PreparaAI é a plataforma de preparação para o ENEM que combina Inteligência Artificial, design premium e conteúdo educacional de elite.',
  sections: [
    {
      heading: 'Sobre a PreparaAI',
      body: 'Fundada em 2023, a PreparaAI já atendeu mais de 500 mil estudantes e corrigiu mais de 120 mil redações por IA. Nossa missão é democratizar o acesso a uma preparação de alto desempenho para o ENEM em todo o Brasil.',
    },
    {
      heading: 'Contato para imprensa',
      list: [
        'E-mail: imprensa@preparaai.com.br',
        'Telefone: +55 11 4000-0000',
        'Responsável: equipe de Comunicação',
      ],
    },
    {
      heading: 'Identidade visual',
      body: 'Nossa marca utiliza uma identidade visual baseada em azul, ciano e esmeralda, com tipografia Sora para títulos e Inter para corpo. Logos e assets em alta resolução estão disponíveis mediante solicitação.',
    },
  ],
  cta: {
    title: 'Precisa de mais informações?',
    subtitle: 'Fale com nossa equipe de comunicação para entrevistas, reports e parcerias.',
    button: 'Falar com a imprensa',
    href: 'mailto:imprensa@preparaai.com.br',
  },
};

export const GUIA_ENEM_DATA: InfoPageData = {
  eyebrow: 'Recursos',
  title: 'Guia completo do ENEM',
  subtitle:
    'Tudo o que você precisa saber sobre o ENEM em um só lugar — do formato da prova à estratégia de redação, com dicas práticas e dados reais.',
  sections: [
    {
      heading: 'Como funciona o ENEM',
      body: 'O Exame Nacional do Ensino Médio é aplicado em dois dias. O primeiro cobra Ciências Humanas e Linguagens (45 questões cada) e a redação. O segundo cobre Ciências da Natureza e Matemática (45 questões cada). Cada questão vale 1.000 pontos ponderados e a redação vale 1.000 pontos.',
    },
    {
      heading: 'Como a nota é calculada',
      list: [
        'TRI (Teoria de Resposta ao Item): questões certas não valem pontos fixos.',
        'Acertar questões fáceis e errar difíceis vale mais que o contrário.',
        'A redação é avaliada em 5 competências, cada uma de 0 a 200 pontos.',
        'A nota final é a soma ponderada das 5 áreas + redação.',
      ],
    },
    {
      heading: 'Estratégia de redação',
      body: 'A redação é o componente com maior peso relativo e onde a PreparaAI mais acelera sua evolução. Treine com correção por IA em segundos, receba nota por competência e evolua com base em dados — não em achismo.',
    },
    {
      heading: 'Como se preparar',
      body: 'O segredo não é estudar mais — é estudar certo. Um cronograma adaptativo prioriza o que você menos domina e revisa no momento certo do esquecimento. Simulados no formato real treinam tempo e resistência. Estatísticas mostram onde você perde pontos.',
    },
  ],
  cta: {
    title: 'Pronto para aplicar o guia?',
    subtitle: 'Receba um cronograma personalizado por IA baseado neste guia.',
    button: 'Criar plano gratuito',
    href: '/dashboard',
  },
};

export const CENTRAL_AJUDA_DATA: InfoPageData = {
  eyebrow: 'Recursos',
  title: 'Central de ajuda',
  subtitle:
    'Encontre respostas rápidas para as dúvidas mais comuns sobre a PreparaAI, sua conta, planos e funcionalidades.',
  sections: [
    {
      heading: 'Conta e acesso',
      list: [
        'Como criar uma conta gratuitamente em 30 segundos.',
        'Como recuperar sua senha.',
        'Como alterar seu e-mail cadastrado.',
        'Como excluir sua conta e seus dados.',
      ],
    },
    {
      heading: 'Planos e pagamentos',
      list: [
        'Diferenças entre os planos Gratuito, Premium e Elite.',
        'Como cancelar a assinatura a qualquer momento.',
        'Política de reembolso de 7 dias.',
        'Formas de pagamento aceitas (cartão e PIX).',
      ],
    },
    {
      heading: 'Funcionalidades',
      list: [
        'Como funciona a correção de redação por IA.',
        'Como o cronograma adaptativo se ajusta ao seu desempenho.',
        'Como usar flashcards com repetição espaçada.',
        'Como interpretar suas estatísticas e previsão de nota.',
      ],
    },
    {
      heading: 'Não encontrou sua resposta?',
      body: 'Nossa equipe de suporte responde em até 24h em dias úteis. Estamos aqui para garantir que sua experiência seja impecável do diagnóstico à aprovação.',
    },
  ],
  cta: {
    title: 'Fale com o suporte',
    subtitle: 'Estamos prontos para ajudar você a aproveitar ao máximo a plataforma.',
    button: 'Abrir chamado',
    href: 'mailto:ajuda@preparaai.com.br',
  },
};

export const TERMOS_DATA: InfoPageData = {
  eyebrow: 'Legal',
  title: 'Termos de uso',
  subtitle:
    'Os termos abaixo regulam o uso da plataforma PreparaAI. Ao criar uma conta, você concorda com estas condições.',
  sections: [
    {
      heading: '1. Aceitação dos termos',
      body: 'Ao acessar ou usar a PreparaAI, você concorda com estes Termos de Uso. Se não concordar, não utilize a plataforma. Podemos atualizar estes termos a qualquer momento, notificando mudanças relevantes por e-mail ou dentro do produto.',
    },
    {
      heading: '2. Conta e responsabilidade',
      body: 'Você é responsável pela precisão dos dados informados no cadastro e por manter a segurança de sua senha. Atividades realizadas em sua conta são de sua responsabilidade. Comunique imediatamente qualquer uso não autorizado.',
    },
    {
      heading: '3. Uso aceitável',
      list: [
        'Não compartilhar sua conta com terceiros.',
        'Não tentar burlar limites dos planos ou acessar conteúdo sem permissão.',
        'Não usar bots ou scripts para automatizar respostas.',
        'Não reproduzir ou redistribuir conteúdo sem autorização.',
      ],
    },
    {
      heading: '4. Conteúdo educacional',
      body: 'O conteúdo da plataforma — questões, resoluções, cronogramas e correções — é protegido por direitos autorais. Você pode usá-lo para fins pessoais de estudo. Reprodução comercial sem licença é proibida.',
    },
    {
      heading: '5. Limitação de responsabilidade',
      body: 'A PreparaAI é uma ferramenta de apoio à preparação. Não garantimos aprovação, notas específicas ou desempenho em instituições de ensino. As decisões de admissão são exclusivas das instituições e dos processos seletivos.',
    },
  ],
};

export const PRIVACIDADE_DATA: InfoPageData = {
  eyebrow: 'Legal',
  title: 'Política de privacidade',
  subtitle:
    'Levamos sua privacidade a sério. Esta política explica quais dados coletamos, como usamos e como você pode controlá-los.',
  sections: [
    {
      heading: '1. Dados que coletamos',
      list: [
        'Dados de cadastro: nome, e-mail, curso e meta de nota.',
        'Dados de uso: questões resolvidas, redações enviadas, estatísticas de desempenho.',
        'Dados técnicos: navegador, dispositivo e cookies de sessão.',
      ],
    },
    {
      heading: '2. Como usamos seus dados',
      body: 'Usamos seus dados para personalizar seu cronograma, gerar estatísticas, corrigir redações por IA e melhorar a plataforma. Nunca vendemos seus dados a terceiros. Dados agregados e anonimizados podem ser usados para pesquisa e melhoria do produto.',
    },
    {
      heading: '3. Compartilhamento',
      body: 'Compartilhamos dados apenas com provedores essenciais ao serviço (hospedagem, e-mail, pagamentos), sob contratos que exigem confidencialidade. Esses provedores estão obrigados a cumprir a LGPD.',
    },
    {
      heading: '4. Seus direitos',
      list: [
        'Acessar, corrigir ou excluir seus dados pessoais.',
        'Solicitar portabilidade dos seus dados.',
        'Revogar consentimento a qualquer momento.',
        'Entrar em contato: privacidade@preparaai.com.br',
      ],
    },
  ],
};

export const LGPD_DATA: InfoPageData = {
  eyebrow: 'Legal',
  title: 'LGPD — Lei Geral de Proteção de Dados',
  subtitle:
    'A PreparaAI cumpre integralmente a Lei nº 13.709/2018 (LGPD). Esta página detalha nossas práticas de conformidade.',
  sections: [
    {
      heading: 'Base legal',
      body: 'Tratamos seus dados pessoais com base no consentimento explícito (art. 7º, I), na execução de contrato (art. 7º, V) e no legítimo interesse (art. 7º, IX) para melhorar a experiência educacional. Você pode retirar o consentimento a qualquer momento.',
    },
    {
      heading: 'DPO — Encarregado pelo tratamento de dados',
      body: 'Nosso encarregado (DPO) está disponível para esclarecer dúvidas sobre tratamento de dados pessoais e exercício de direitos. Contato: dpo@preparaai.com.br.',
    },
    {
      heading: 'Princípios que seguimos',
      list: [
        'Finalidade: dados usados apenas para fins educacionais legítimos.',
        'Adequação: coleta compatível com a finalidade informada.',
        'Minimização: coletamos apenas o necessário.',
        'Transparência: políticas claras e acessíveis.',
        'Segurança: medidas técnicas e organizacionais para proteção.',
      ],
    },
    {
      heading: 'Crianças e adolescentes',
      body: 'A PreparaAI não direciona publicidade a menores de 18 anos sem o consentimento dos responsáveis. Contas de menores devem ser criadas com supervisão e autorização dos pais ou responsáveis legais.',
    },
  ],
  cta: {
    title: 'Dúvidas sobre seus dados?',
    subtitle: 'Fale com nosso encarregado de proteção de dados.',
    button: 'Contatar DPO',
    href: 'mailto:dpo@preparaai.com.br',
  },
};

export const COOKIES_DATA: InfoPageData = {
  eyebrow: 'Legal',
  title: 'Política de cookies',
  subtitle:
    'Usamos cookies para oferecer uma experiência melhor, segura e personalizada. Esta página explica quais cookies usamos e como controlá-los.',
  sections: [
    {
      heading: 'O que são cookies',
      body: 'Cookies são pequenos arquivos de texto armazenados no seu navegador. Eles permitem reconhecer você entre visitas, manter sua sessão ativa e entender como você usa a plataforma.',
    },
    {
      heading: 'Cookies que usamos',
      list: [
        'Essenciais: autenticação e segurança da sessão.',
        'Preferências: tema (claro/escuro) e idioma.',
        'Analíticos: entendimento agregado de uso (anonimizado).',
        'Não usamos cookies de publicidade de terceiros.',
      ],
    },
    {
      heading: 'Como controlar',
      body: 'Você pode aceitar ou recusar cookies não essenciais nas configurações do seu navegador. Cookies essenciais são necessários para o funcionamento da plataforma e não podem ser desativados.',
    },
    {
      heading: 'Retenção',
      body: 'Cookies de sessão expiram ao fechar o navegador. Cookies de preferência permanecem por até 12 meses. Cookies analíticos são renovados a cada 30 dias.',
    },
  ],
};
