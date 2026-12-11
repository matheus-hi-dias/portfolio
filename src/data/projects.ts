import type { ProjectItem } from './types';

export const projects: readonly ProjectItem[] = [
  {
    id: 'clinical-support-saas',
    title: 'SaaS de Apoio Clínico',
    tag: 'Arquitetura & Código Privado',
    domains: ['backend', 'frontend'],
    gridSpan: 'featured-primary',
    showCardDiagram: false,
    summary:
      'Plataforma clínica construída em Arquitetura Hexagonal com Python 3.12 (FastAPI), criptografia PII em nível de campo sob LGPD/HIPAA, RBAC, assistente com Gemini API e front-end em React 19.',
    highlights: ['Arquitetura Hexagonal', 'Criptografia PII (LGPD/HIPAA)', 'Gemini API'],
    stack: [
      'Python 3.12',
      'FastAPI',
      'React 19',
      'TypeScript',
      'Async SQLAlchemy',
      'PostgreSQL',
      'JWT + RBAC',
      'Gemini API',
      'Zod',
      'jsPDF',
    ],
    images: [
      {
        src: '/projects/clinical-support-saas-dashboard.png',
        alt: 'Visão geral do painel clínico com resumo de consultas, pacientes e atalhos operacionais',
        caption: 'Painel clínico em React 19 com resumo diário de atendimentos, acompanhamentos e i18n.',
        label: 'Painel Clínico',
        orientation: 'landscape',
      },
      {
        src: '/projects/clinical-support-saas-ai-chat.png',
        alt: 'Tela do assistente virtual clínico integrado à API do Google Gemini com contexto de paciente',
        caption: 'Assistente virtual integrado ao Google Gemini API com seletor de contexto clínico.',
        label: 'Assistente IA',
        orientation: 'landscape',
      },
    ],
    overview: {
      context:
        'Plataforma SaaS voltada ao apoio clínico e gestão de atendimentos, lidando diretamente com prontuários e dados sensíveis de pacientes.',
      role: 'Concepção arquitetural e desenvolvimento Full Stack end-to-end (Back-End, Segurança e SPA React 19).',
      impact:
        'Domínio clínico 100% isolado de drivers externos via Ports & Adapters, conformidade LGPD/HIPAA por design e geração assistida por IA sem exposição de PII.',
    },
    diagram: {
      id: 'clinical-support-saas',
      title: 'Diagrama arquitetural do SaaS de Apoio Clínico',
      caption:
        'Fluxo Hexagonal: SPA React 19 autentica via JWT/RBAC, atravessa Ports & Adapters em FastAPI e protege dados clínicos antes da persistência ou chamada ao Gemini.',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        {
          id: 'spa',
          label: 'React 19 SPA',
          sublabel: 'Zod · i18n · jsPDF',
          x: 16,
          y: 88,
          width: 140,
          height: 68,
        },
        {
          id: 'auth',
          label: 'JWT + RBAC',
          sublabel: 'Refresh Tokens',
          x: 224,
          y: 88,
          width: 136,
          height: 68,
        },
        {
          id: 'core',
          label: 'Hexagonal Core',
          sublabel: 'FastAPI Ports',
          x: 428,
          y: 88,
          width: 142,
          height: 68,
          highlight: true,
        },
        {
          id: 'pii',
          label: 'PII Vault (DB)',
          sublabel: 'LGPD / HIPAA',
          x: 642,
          y: 26,
          width: 122,
          height: 68,
          highlight: true,
        },
        {
          id: 'gemini',
          label: 'Gemini API',
          sublabel: 'Apoio Clínico',
          x: 642,
          y: 150,
          width: 122,
          height: 68,
        },
      ],
      edges: [
        { from: 'spa', to: 'auth', label: 'HTTPS' },
        { from: 'auth', to: 'core', label: 'Claims' },
        { from: 'core', to: 'pii', label: 'Cipher', highlight: true },
        { from: 'core', to: 'gemini', label: 'Prompt' },
      ],
    },
    decisions: [
      {
        title: 'Arquitetura Hexagonal (Ports & Adapters) em FastAPI assíncrono',
        rationale:
          'Isola as regras de negócio clínico dos adaptadores de banco, provedor de IA e camada HTTP, permitindo testar casos de uso em Pytest com dublês em memória.',
      },
      {
        title: 'Criptografia a nível de campo para dados PII e prontuários',
        rationale:
          'Garante que identificadores sensíveis sejam cifrados antes de tocar o PostgreSQL via Async SQLAlchemy, reduzindo o raio de exposição sob requisitos LGPD/HIPAA.',
      },
      {
        title: 'Front-end SPA React 19 com contratos tipados via Zod e exportação jsPDF',
        rationale:
          'Validação determinística no cliente antes do envio e geração instantânea de relatórios clínicos locais sem sobrecarregar o servidor.',
      },
    ],
    challenges: [
      'Conciliar criptografia de campos sensíveis com fluxos ágeis de consulta e controle granular de acesso (RBAC).',
      'Sanitizar e desacoplar prompts enviados à Google Gemini API para evitar vazamento de informações identificáveis de pacientes.',
      'Manter tipagem estrita e qualidade contínua com Mypy, Ruff e análise SAST (Bandit) no pipeline Python.',
    ],
  },
  {
    id: 'master-sheet',
    title: 'Master-Sheet',
    tag: 'Projeto Autoral',
    statusBadge: 'Em desenvolvimento',
    domains: ['backend', 'frontend', 'mobile'],
    gridSpan: 'featured-secondary',
    showCardDiagram: false,
    summary:
      'Monorepo multi-sistema de fichas de RPG e bestiário com Web (React + Vite), Mobile (React Native) e API NestJS, combinando PostgreSQL (usuários, campanhas e fichas) com MongoDB (bestiário e batalhas).',
    highlights: ['Web + Mobile + API', 'PostgreSQL + MongoDB', 'Bestiário & Batalhas'],
    stack: [
      'React',
      'Vite',
      'React Native',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'MongoDB',
    ],
    repoUrl: 'https://github.com/matheus-hi-dias/master-sheet',
    images: [
      {
        src: '/projects/master-sheet-model-builder.png',
        alt: 'Construtor de templates de fichas de RPG do Master-Sheet com pré-visualização em tempo real',
        caption: 'Builder de templates multi-sistema com abas dinâmicas e Live Preview em tempo real.',
        label: 'Model Builder',
        orientation: 'landscape',
      },
      {
        src: '/projects/master-sheet-sheets.png',
        alt: 'Tela de listagem e busca de fichas de personagens do Master-Sheet',
        caption: 'Listagem de fichas com filtros por nome, tags e operadores lógicos.',
        label: 'Listagem de Fichas',
        orientation: 'landscape',
      },
    ],
    overview: {
      context:
        'Projeto autoral concebido como plataforma multi-sistema de RPG cobrindo Web, aplicativo Mobile e Back-End em monorepo.',
      role: 'Arquiteto e desenvolvedor Full Stack & Mobile do monorepo (React + Vite, React Native e NestJS).',
      impact:
        'Separação clara de persistência: PostgreSQL garante integridade relacional para usuários, campanhas e fichas, enquanto MongoDB dá flexibilidade ao CRUD de monstros do bestiário e histórico de batalhas.',
    },
    diagram: {
      id: 'master-sheet',
      title: 'Arquitetura multi-plataforma do Master-Sheet',
      caption:
        'Clientes Web (React + Vite) e Mobile (React Native) consomem a API NestJS, persistindo fichas e campanhas no PostgreSQL e o bestiário com batalhas no MongoDB.',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        {
          id: 'web',
          label: 'Web (React + Vite)',
          sublabel: 'Builder & Fichas',
          x: 16,
          y: 26,
          width: 156,
          height: 68,
        },
        {
          id: 'mobile',
          label: 'Mobile App',
          sublabel: 'React Native',
          x: 16,
          y: 150,
          width: 156,
          height: 68,
        },
        {
          id: 'api',
          label: 'NestJS API',
          sublabel: 'Contratos Monorepo',
          x: 268,
          y: 88,
          width: 154,
          height: 68,
          highlight: true,
        },
        {
          id: 'pg',
          label: 'PostgreSQL',
          sublabel: 'Fichas & Campanhas',
          x: 564,
          y: 26,
          width: 196,
          height: 68,
        },
        {
          id: 'mongo',
          label: 'MongoDB',
          sublabel: 'Bestiário & Batalhas',
          x: 564,
          y: 150,
          width: 196,
          height: 68,
          highlight: true,
        },
      ],
      edges: [
        { from: 'web', to: 'api', label: 'REST' },
        { from: 'mobile', to: 'api', label: 'REST' },
        { from: 'api', to: 'pg', label: 'Relacional' },
        { from: 'api', to: 'mongo', label: 'Documentos', highlight: true },
      ],
    },
    decisions: [
      {
        title: 'Persistência políglota entre PostgreSQL e MongoDB por natureza de domínio',
        rationale:
          'Usuários, campanhas e fichas de RPG vivem em PostgreSQL com integridade relacional; o bestiário (CRUD de monstros de múltiplos sistemas) e o registro de batalhas contra eles usam MongoDB para acomodar atributos e habilidades variáveis sem migrations rígidas.',
      },
      {
        title: 'Monorepo compartilhando contratos entre NestJS, Web (React + Vite) e Mobile (React Native)',
        rationale:
          'Evita divergência de payloads entre os clientes desktop e mobile e acelera a evolução conjunta de modelos e batalhas.',
      },
    ],
    challenges: [
      'Projetar o builder de templates capaz de validar e pré-visualizar fichas de sistemas distintos em Web e React Native.',
      'Manter consistência entre entidades relacionais no PostgreSQL (fichas e campanhas) e os registros dinâmicos de monstros e batalhas no MongoDB.',
    ],
  },
  {
    id: 'scan-clean',
    title: 'Scan Clean',
    tag: 'Projeto Autoral',
    domains: ['frontend'],
    gridSpan: 'compact',
    showCardDiagram: false,
    summary:
      'Plataforma web de autoatendimento e gestão de lavanderia hoteleira via QR Code no quarto, substituindo o fluxo manual de telefone e formulários em papel por pedidos digitais direto para a fila.',
    highlights: ['QR Code Passwordless', 'Zod + Hook Form', 'Chart.js + Jest'],
    stack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Sass',
      'React Hook Form',
      'Zod',
      'Chart.js',
      'Jest + RTL',
    ],
    images: [
      {
        src: '/projects/scan-clean-guest.png',
        alt: 'Tela mobile do hóspede no Scan Clean confirmando peças, lavagem rápida e resumo do pedido',
        caption: 'Fluxo mobile do hóspede via QR Code: personalização de peças, urgência e resumo.',
        label: 'Fluxo do Hóspede',
        orientation: 'portrait',
      },
      {
        src: '/projects/scan-clean-admin.png',
        alt: 'Painel administrativo do Scan Clean com métricas financeiras em gráfico e transações de pedidos',
        caption: 'Painel administrativo com faturamento diário, volume por dia da semana e transações.',
        label: 'Painel Admin',
        orientation: 'landscape',
      },
    ],
    overview: {
      context:
        'Plataforma hoteleira para que hóspedes solicitem, personalizem e acompanhem lavagens direto do quarto, enquanto lavanderia e gestão operam fila e faturamento.',
      role: 'Desenvolvedor Front-End responsável pelo fluxo mobile do hóspede e painel administrativo.',
      impact:
        'Eliminou a cadeia manual anterior (hóspede liga para a recepção → recepção aciona a camareira → camareira vai ao quarto preencher papel com peças/modalidades e recolher a roupa), entregando pedidos validados via QR Code direto para a fila da lavanderia.',
    },
    diagram: {
      id: 'scan-clean',
      title: 'Fluxo de acesso e operação do Scan Clean',
      caption:
        'Leitura de QR Code valida quarto por código curto, calcula pedido via schema Zod e envia direto para fila operacional e métricas Chart.js.',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        {
          id: 'qr',
          label: 'QR Code Quarto',
          sublabel: 'Acesso Passwordless',
          x: 16,
          y: 88,
          width: 142,
          height: 68,
          highlight: true,
        },
        {
          id: 'zod',
          label: 'Código + Zod',
          sublabel: 'Hook Form Tipado',
          x: 226,
          y: 88,
          width: 138,
          height: 68,
          highlight: true,
        },
        {
          id: 'calc',
          label: 'Motor de Pedido',
          sublabel: 'Peças & Urgência',
          x: 432,
          y: 88,
          width: 138,
          height: 68,
        },
        {
          id: 'queue',
          label: 'Fila Lavanderia',
          sublabel: 'Status Tempo Real',
          x: 636,
          y: 26,
          width: 128,
          height: 68,
        },
        {
          id: 'charts',
          label: 'Painel Admin',
          sublabel: 'Métricas Chart.js',
          x: 636,
          y: 150,
          width: 128,
          height: 68,
        },
      ],
      edges: [
        { from: 'qr', to: 'zod', label: 'Código', highlight: true },
        { from: 'zod', to: 'calc', label: 'Schema' },
        { from: 'calc', to: 'queue', label: 'Ordem' },
        { from: 'calc', to: 'charts', label: 'Receita' },
      ],
    },
    decisions: [
      {
        title: 'Fluxo passwordless via QR Code com validação por código curto do quarto',
        rationale:
          'Remove qualquer barreira de login para o hóspede no celular e substitui o acionamento manual por telefone/papel, mantendo conferência segura do quarto solicitante.',
      },
      {
        title: 'Schemas Zod + React Hook Form no cálculo dinâmico de peças e serviços',
        rationale:
          'Garante consistência estrita entre opções de lavar, passar e taxa de urgência antes do envio imediato à fila da lavanderia.',
      },
    ],
    challenges: [
      'Equilibrar simplicidade extrema no fluxo mobile do hóspede com densidade informacional no painel administrativo Chart.js.',
      'Manter qualidade de código estrita com ESLint (Airbnb + Prettier) e testes em Jest com React Testing Library.',
    ],
  },
  {
    id: 'app-smiles',
    title: 'App Smiles',
    tag: 'Case Corporativo · Rethink Tecnologia',
    domains: ['mobile'],
    gridSpan: 'compact',
    showCardDiagram: true,
    summary:
      'Atuação em squad ágil (SCRUM) na evolução do aplicativo mobile Smiles em React Native, implementando interfaces a partir de protótipos no Figma, corrigindo bugs críticos e alcançando 95% de cobertura com Jest.',
    highlights: ['95% cobertura Jest', 'Firebase Analytics', 'Squad SCRUM'],
    stack: ['React Native', 'TypeScript', 'Jest', 'Testing Library', 'Firebase', 'Figma', 'SCRUM'],
    overview: {
      context:
        'Aplicativo mobile de fidelidade de alto tráfego atendido em squad multidisciplinar na Rethink Tecnologia.',
      role: 'Desenvolvedor em squad ágil (SCRUM), reproduzindo com fidelidade em React Native os protótipos criados pelo time de Design no Figma, além de atuar na resolução de bugs críticos, tagueamento Firebase e testes unitários.',
      impact:
        '95% de cobertura de testes unitários com Jest em módulos críticos, maior estabilidade em jornadas essenciais como o checkout e rastreabilidade confiável via Firebase.',
    },
    diagram: {
      id: 'app-smiles',
      title: 'Diagrama de funcionamento e validação do App Smiles',
      caption:
        'Funcionamento no app: interfaces React Native implementadas a partir dos protótipos no Figma disparam eventos para o Firebase Analytics e passam por validação automatizada de 95% no Jest.',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        {
          id: 'figma',
          label: 'Protótipos Figma',
          sublabel: 'Specs de Design',
          x: 16,
          y: 88,
          width: 140,
          height: 68,
        },
        {
          id: 'rn',
          label: 'Telas & Fluxos RN',
          sublabel: 'React Native',
          x: 226,
          y: 88,
          width: 146,
          height: 68,
          highlight: true,
        },
        {
          id: 'firebase',
          label: 'Firebase',
          sublabel: 'Eventos & Payloads',
          x: 446,
          y: 26,
          width: 148,
          height: 68,
        },
        {
          id: 'jest',
          label: 'Suíte Jest',
          sublabel: '95% Coverage',
          x: 446,
          y: 150,
          width: 148,
          height: 68,
          highlight: true,
        },
        {
          id: 'prod',
          label: 'App em Prod.',
          sublabel: 'Jornada Validada',
          x: 648,
          y: 88,
          width: 116,
          height: 68,
        },
      ],
      edges: [
        { from: 'figma', to: 'rn', label: 'Implementa' },
        { from: 'rn', to: 'firebase', label: 'Eventos' },
        { from: 'rn', to: 'jest', label: 'Testes', highlight: true },
        { from: 'firebase', to: 'prod' },
        { from: 'jest', to: 'prod', highlight: true },
      ],
    },
    decisions: [
      {
        title: 'Suíte unitária rigorosa com meta de 95% de cobertura em Jest e Testing Library',
        rationale:
          'Protege jornadas sensíveis de pontos, resgates e checkout contra regressões durante entregas contínuas de um aplicativo com grande base de usuários.',
      },
      {
        title: 'Fidelidade visual aos protótipos do Figma e aderência às specs de dados no Firebase',
        rationale:
          'Garante que cada fluxo implementado em React Native respeite exatamente o comportamento especificado por Design e dispare os eventos e payloads definidos pelo time de produto.',
      },
    ],
    challenges: [
      'Diagnóstico e resolução de bugs críticos em fluxos sensíveis do aplicativo, como o fluxo de checkout, preservando a estabilidade e confiabilidade da jornada do usuário.',
      'Testar fluxos assíncronos e navegação React Native com mocks determinísticos para manter 95% de cobertura sem flakiness.',
      'Garantir que o disparo dos eventos e payloads especificados para o Firebase ocorresse exatamente nos gatilhos corretos de navegação e interação.',
    ],
  },
  {
    id: 'multiclinica',
    title: 'Plataforma Multiclínica',
    tag: 'Case Corporativo',
    domains: ['backend', 'frontend'],
    gridSpan: 'compact',
    showCardDiagram: true,
    summary:
      'Modernização do sistema corporativo para matriz e 4 filiais com microserviços NestJS, mensageria assíncrona RabbitMQ e integração em tempo real com a API da Cielo para +3.000 clientes.',
    highlights: ['NestJS + RabbitMQ', 'API Cielo', '+3.000 clientes'],
    stack: ['NestJS', 'RabbitMQ', 'API Cielo', 'React.js', 'Next.js', 'Refine', 'PHP (ENEL)'],
    overview: {
      context:
        'Operação multi-unidade (matriz e 4 filiais) da Multiclínica Mais Saúde exigindo alta disponibilidade financeira e modernização gradual de legado.',
      role: 'Desenvolvedor Full Stack Júnior responsável por microserviços, mensageria, integrações de pagamento e UIs corporativas.',
      impact:
        'Processamento e atualização em tempo real de cobranças recorrentes para mais de 3.000 clientes com desacoplamento entre domínios.',
    },
    diagram: {
      id: 'multiclinica',
      title: 'Arquitetura de microserviços da Plataforma Multiclínica',
      caption:
        'Painéis Next.js/Refine acionam microserviços NestJS desacoplados via RabbitMQ para processar cobranças recorrentes na API da Cielo.',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        {
          id: 'ui',
          label: 'Admin Next.js',
          sublabel: 'Matriz + 4 Filiais',
          x: 16,
          y: 88,
          width: 138,
          height: 68,
        },
        {
          id: 'admin',
          label: 'MS Admin / Fin',
          sublabel: 'NestJS Services',
          x: 222,
          y: 88,
          width: 140,
          height: 68,
        },
        {
          id: 'mq',
          label: 'RabbitMQ',
          sublabel: 'Filas & Retries',
          x: 432,
          y: 88,
          width: 132,
          height: 68,
          highlight: true,
        },
        {
          id: 'cielo',
          label: 'MS + API Cielo',
          sublabel: '+3.000 Clientes',
          x: 632,
          y: 26,
          width: 132,
          height: 68,
          highlight: true,
        },
        {
          id: 'legacy',
          label: 'Legado PHP',
          sublabel: 'Integração ENEL',
          x: 632,
          y: 150,
          width: 132,
          height: 68,
        },
      ],
      edges: [
        { from: 'ui', to: 'admin', label: 'REST' },
        { from: 'admin', to: 'mq', label: 'Eventos', highlight: true },
        { from: 'mq', to: 'cielo', label: 'Cielo', highlight: true },
        { from: 'admin', to: 'legacy', label: 'Sync' },
      ],
    },
    decisions: [
      {
        title: 'Separação em microserviços NestJS (Administrativo, Financeiro e Cielo)',
        rationale:
          'Permite escalar e implantar integrações de pagamento de forma independente sem interromper agendamentos das 5 unidades.',
      },
      {
        title: 'Comunicação assíncrona orientada a eventos via RabbitMQ',
        rationale:
          'Absorve picos de cobrança recorrente e instabilidades externas do gateway com reprocessamento seguro e sem travar a UI.',
      },
    ],
    challenges: [
      'Sincronizar atualização de status financeiro em tempo real para +3.000 clientes garantindo idempotência nas respostas da API da Cielo.',
      'Evoluir sistema legado em PHP integrado à ENEL em paralelo à entrega das novas interfaces em React.js/Next.js e Refine.',
    ],
  },
];
