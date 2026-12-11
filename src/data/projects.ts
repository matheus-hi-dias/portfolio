import type { ProjectItem } from './types';

export const projects: readonly ProjectItem[] = [
  {
    id: 'homeotag',
    title: 'Homeotag',
    tag: 'Arquitetura & Código Privado',
    domains: ['backend', 'frontend'],
    gridSpan: 'featured-primary',
    showCardDiagram: true,
    summary:
      'SaaS de apoio clínico e repertorização construído em Arquitetura Hexagonal com Python 3.12 (FastAPI), criptografia PII em nível de campo sob LGPD/HIPAA, RBAC, assistente com Gemini API e front-end em React 19.',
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
    overview: {
      context:
        'Plataforma SaaS voltada ao apoio clínico e repertorização médica, lidando diretamente com prontuários e dados sensíveis de pacientes.',
      role: 'Concepção arquitetural e desenvolvimento Full Stack end-to-end (Back-End, Segurança e SPA React 19).',
      impact:
        'Domínio clínico 100% isolado de drivers externos via Ports & Adapters, conformidade LGPD/HIPAA por design e geração assistida por IA sem exposição de PII.',
    },
    diagram: {
      id: 'homeotag',
      title: 'Diagrama arquitetural do Homeotag',
      caption:
        'Fluxo Hexagonal: SPA React 19 autentica via JWT/RBAC, atravessa Ports & Adapters em FastAPI e protege dados clínicos antes da persistência ou chamada ao Gemini.',
      viewBoxWidth: 640,
      viewBoxHeight: 240,
      nodes: [
        {
          id: 'spa',
          label: 'React 19 SPA',
          sublabel: 'Zod · i18n · jsPDF',
          x: 20,
          y: 86,
          width: 136,
          height: 68,
        },
        {
          id: 'auth',
          label: 'JWT + RBAC',
          sublabel: 'Refresh Tokens',
          x: 186,
          y: 86,
          width: 128,
          height: 68,
        },
        {
          id: 'core',
          label: 'Hexagonal Core',
          sublabel: 'FastAPI Ports',
          x: 344,
          y: 86,
          width: 136,
          height: 68,
          highlight: true,
        },
        {
          id: 'pii',
          label: 'PII Vault (DB)',
          sublabel: 'LGPD / HIPAA',
          x: 508,
          y: 28,
          width: 116,
          height: 68,
          highlight: true,
        },
        {
          id: 'gemini',
          label: 'Gemini API',
          sublabel: 'Apoio Clínico',
          x: 508,
          y: 144,
          width: 116,
          height: 68,
        },
      ],
      edges: [
        { from: 'spa', to: 'auth', label: 'HTTPS' },
        { from: 'auth', to: 'core', label: 'Claims' },
        { from: 'core', to: 'pii', label: 'Cipher', highlight: true },
        { from: 'core', to: 'gemini', label: 'Contexto' },
      ],
    },
    decisions: [
      {
        title: 'Arquitetura Hexagonal (Ports & Adapters) em FastAPI assíncrono',
        rationale:
          'Isola as regras de repertorização clínica dos adaptadores de banco, provedor de IA e camada HTTP, permitindo testar casos de uso em Pytest com dublês em memória.',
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
    id: 'app-smiles',
    title: 'App Smiles',
    tag: 'Case Corporativo · Rethink Tecnologia',
    domains: ['mobile'],
    gridSpan: 'featured-secondary',
    showCardDiagram: true,
    summary:
      'Atuação em squad ágil (SCRUM) na evolução do aplicativo mobile Smiles em React Native, alcançando 95% de cobertura de testes automatizados com Jest e tagueamento de dados com Firebase.',
    highlights: ['95% cobertura Jest', 'Firebase Analytics', 'Squad SCRUM'],
    stack: ['React Native', 'TypeScript', 'Jest', 'Testing Library', 'Firebase', 'Figma', 'SCRUM'],
    overview: {
      context:
        'Aplicativo mobile de fidelidade de alto tráfego atendido em squad multidisciplinar na Rethink Tecnologia.',
      role: 'Desenvolvedor em squad ágil (SCRUM), colaborando diretamente com Engenharia, QA e Design no Figma.',
      impact:
        '95% de cobertura de testes unitários com Jest em módulos críticos e rastreabilidade confiável de jornada do usuário via Firebase.',
    },
    diagram: {
      id: 'app-smiles',
      title: 'Diagrama de fluxo do App Smiles',
      caption:
        'Entrega contínua mobile: telas React Native alinhadas ao Figma passam por suíte Jest (95%) e emitem telemetria estruturada ao Firebase.',
      viewBoxWidth: 640,
      viewBoxHeight: 240,
      nodes: [
        {
          id: 'figma',
          label: 'Design System',
          sublabel: 'Figma Specs',
          x: 20,
          y: 86,
          width: 132,
          height: 68,
        },
        {
          id: 'rn',
          label: 'App Smiles',
          sublabel: 'React Native',
          x: 184,
          y: 86,
          width: 136,
          height: 68,
          highlight: true,
        },
        {
          id: 'jest',
          label: 'Suíte Jest',
          sublabel: '95% Coverage',
          x: 356,
          y: 28,
          width: 136,
          height: 68,
          highlight: true,
        },
        {
          id: 'firebase',
          label: 'Firebase',
          sublabel: 'Event Tagging',
          x: 356,
          y: 144,
          width: 136,
          height: 68,
        },
        {
          id: 'squad',
          label: 'Release SCRUM',
          sublabel: 'Monitoramento',
          x: 516,
          y: 86,
          width: 108,
          height: 68,
        },
      ],
      edges: [
        { from: 'figma', to: 'rn', label: 'UI Tokens' },
        { from: 'rn', to: 'jest', label: 'CI Gate', highlight: true },
        { from: 'rn', to: 'firebase', label: 'Eventos' },
        { from: 'jest', to: 'squad' },
        { from: 'firebase', to: 'squad' },
      ],
    },
    decisions: [
      {
        title: 'Gate de 95% de cobertura com Jest e Testing Library',
        rationale:
          'Protege jornadas sensíveis de pontos e resgates contra regressões em releases frequentes de um app com grande base de usuários.',
      },
      {
        title: 'Camada centralizada de tagueamento para Firebase',
        rationale:
          'Padroniza nomes e payloads de eventos entre fluxos de navegação sem poluir os componentes visuais com regras de analytics.',
      },
    ],
    challenges: [
      'Testar fluxos assíncronos e navegação React Native com mocks determinísticos para manter 95% de cobertura sem flakiness.',
      'Validar consistência de eventos Firebase durante sprints curtas em squad ágil junto ao time de produto.',
    ],
  },
  {
    id: 'multiclinica',
    title: 'Plataforma Multiclínica',
    tag: 'Case Corporativo',
    domains: ['backend', 'frontend'],
    gridSpan: 'compact',
    showCardDiagram: false,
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
      viewBoxWidth: 640,
      viewBoxHeight: 240,
      nodes: [
        {
          id: 'ui',
          label: 'Admin Next.js',
          sublabel: 'Matriz + 4 Filiais',
          x: 16,
          y: 86,
          width: 132,
          height: 68,
        },
        {
          id: 'admin',
          label: 'MS Admin / Fin',
          sublabel: 'NestJS Services',
          x: 174,
          y: 86,
          width: 136,
          height: 68,
        },
        {
          id: 'mq',
          label: 'RabbitMQ',
          sublabel: 'Filas & Retries',
          x: 338,
          y: 86,
          width: 124,
          height: 68,
          highlight: true,
        },
        {
          id: 'cielo',
          label: 'MS + API Cielo',
          sublabel: '+3.000 Clientes',
          x: 492,
          y: 28,
          width: 132,
          height: 68,
          highlight: true,
        },
        {
          id: 'legacy',
          label: 'Legado PHP',
          sublabel: 'Integração ENEL',
          x: 492,
          y: 144,
          width: 132,
          height: 68,
        },
      ],
      edges: [
        { from: 'ui', to: 'admin', label: 'REST' },
        { from: 'admin', to: 'mq', label: 'Eventos', highlight: true },
        { from: 'mq', to: 'cielo', label: 'Recorrência', highlight: true },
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
  {
    id: 'master-sheet',
    title: 'Master-Sheet',
    tag: 'Projeto Autoral',
    statusBadge: 'Em desenvolvimento',
    domains: ['backend', 'frontend'],
    gridSpan: 'compact',
    showCardDiagram: false,
    summary:
      'Monorepo multi-sistema de fichas de RPG combinando React + Vite e NestJS com persistência híbrida em PostgreSQL (dados relacionais) e MongoDB (schemas dinâmicos por sistema).',
    highlights: ['Monorepo Multi-Sistema', 'PostgreSQL + MongoDB', 'NestJS + React'],
    stack: ['React', 'Vite', 'TypeScript', 'NestJS', 'PostgreSQL', 'MongoDB'],
    repoUrl: 'https://github.com/matheus-hi-dias/master-sheet',
    overview: {
      context:
        'Projeto autoral concebido para suportar múltiplos sistemas de RPG em uma única plataforma extensível de criação e gestão de fichas.',
      role: 'Arquiteto e desenvolvedor Full Stack do monorepo.',
      impact:
        'Modelo híbrido de dados que evita migrations rígidas para atributos específicos de cada sistema sem abrir mão da integridade relacional.',
    },
    diagram: {
      id: 'master-sheet',
      title: 'Arquitetura híbrida do Master-Sheet',
      caption:
        'Monorepo compartilhando contratos TypeScript entre React/Vite e NestJS, separando identidade relacional (PostgreSQL) de fichas dinâmicas (MongoDB).',
      viewBoxWidth: 640,
      viewBoxHeight: 240,
      nodes: [
        {
          id: 'web',
          label: 'React + Vite',
          sublabel: 'Editor de Fichas',
          x: 20,
          y: 86,
          width: 136,
          height: 68,
        },
        {
          id: 'shared',
          label: 'Shared Types',
          sublabel: 'Monorepo Contracts',
          x: 186,
          y: 86,
          width: 136,
          height: 68,
        },
        {
          id: 'api',
          label: 'NestJS API',
          sublabel: 'Multi-Sistema',
          x: 352,
          y: 86,
          width: 124,
          height: 68,
          highlight: true,
        },
        {
          id: 'pg',
          label: 'PostgreSQL',
          sublabel: 'Auth & Campanhas',
          x: 504,
          y: 28,
          width: 120,
          height: 68,
        },
        {
          id: 'mongo',
          label: 'MongoDB',
          sublabel: 'Schemas RPG',
          x: 504,
          y: 144,
          width: 120,
          height: 68,
          highlight: true,
        },
      ],
      edges: [
        { from: 'web', to: 'shared', label: 'Types' },
        { from: 'shared', to: 'api', label: 'REST' },
        { from: 'api', to: 'pg', label: 'Relacional' },
        { from: 'api', to: 'mongo', label: 'Documentos', highlight: true },
      ],
    },
    decisions: [
      {
        title: 'Persistência políglota (PostgreSQL + MongoDB)',
        rationale:
          'Usuários, permissões e campanhas vivem em PostgreSQL; estruturas variáveis de fichas por regra de RPG vivem em documentos MongoDB.',
      },
      {
        title: 'Monorepo com contratos TypeScript compartilhados',
        rationale:
          'Elimina divergência entre payloads da API NestJS e formulários no React + Vite.',
      },
    ],
    challenges: [
      'Projetar abstração de regras capaz de renderizar e validar fichas de sistemas distintos sem duplicar componentes de UI.',
      'Coordenar consistência referencial entre registros de campanha no PostgreSQL e documentos de ficha no MongoDB.',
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
      'Plataforma web de autoatendimento e gestão de lavanderia hoteleira via QR Code no quarto, unindo fluxo passwordless com painel operacional e métricas financeiras em Next.js 14.',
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
    overview: {
      context:
        'Plataforma hoteleira para que hóspedes solicitem, personalizem e acompanhem lavagens direto do quarto, enquanto lavanderia e gestão operam fila e faturamento.',
      role: 'Desenvolvedor Front-End responsável pelo fluxo mobile do hóspede e painel administrativo.',
      impact:
        'Eliminação de cadastro prévio no mobile e cálculo determinístico de peças, modalidades (lavar, passar, urgência) e fila operacional.',
    },
    diagram: {
      id: 'scan-clean',
      title: 'Fluxo de acesso e operação do Scan Clean',
      caption:
        'Leitura de QR Code valida quarto por código curto, calcula pedido via schema Zod e envia direto para fila operacional e métricas Chart.js.',
      viewBoxWidth: 640,
      viewBoxHeight: 240,
      nodes: [
        {
          id: 'qr',
          label: 'QR Code Quarto',
          sublabel: 'Acesso Passwordless',
          x: 16,
          y: 86,
          width: 136,
          height: 68,
          highlight: true,
        },
        {
          id: 'zod',
          label: 'Código + Zod',
          sublabel: 'Hook Form Tipado',
          x: 180,
          y: 86,
          width: 132,
          height: 68,
          highlight: true,
        },
        {
          id: 'calc',
          label: 'Motor de Pedido',
          sublabel: 'Peças & Urgência',
          x: 340,
          y: 86,
          width: 132,
          height: 68,
        },
        {
          id: 'queue',
          label: 'Fila Lavanderia',
          sublabel: 'Status Tempo Real',
          x: 500,
          y: 28,
          width: 124,
          height: 68,
        },
        {
          id: 'charts',
          label: 'Painel Admin',
          sublabel: 'Métricas Chart.js',
          x: 500,
          y: 144,
          width: 124,
          height: 68,
        },
      ],
      edges: [
        { from: 'qr', to: 'zod', label: 'Código curto', highlight: true },
        { from: 'zod', to: 'calc', label: 'Validado' },
        { from: 'calc', to: 'queue', label: 'Ordem' },
        { from: 'calc', to: 'charts', label: 'Receita' },
      ],
    },
    decisions: [
      {
        title: 'Fluxo passwordless via QR Code com validação por código curto do quarto',
        rationale:
          'Remove qualquer barreira de login para o hóspede no celular, mantendo conferência segura do quarto solicitante.',
      },
      {
        title: 'Schemas Zod + React Hook Form no cálculo dinâmico de peças e serviços',
        rationale:
          'Garante consistência estrita entre opções de lavagem, passar e taxa de urgência antes do envio imediato à fila da lavanderia.',
      },
    ],
    challenges: [
      'Equilibrar simplicidade extrema no fluxo mobile do hóspede com densidade informacional no painel administrativo Chart.js.',
      'Manter qualidade de código estrita com ESLint (Airbnb + Prettier) e testes em Jest com React Testing Library.',
    ],
  },
];
