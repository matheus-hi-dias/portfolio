import type { ExperienceEntry } from './types';

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'freelancer',
    role: 'Desenvolvedor Full Stack Freelancer',
    organization: 'Projetos Independentes & SaaS',
    period: '2024 – Atual',
    kind: 'work',
    current: true,
    summary:
      'Concepção e entrega end-to-end de sistemas web e mobile sob medida, com foco em arquitetura desacoplada, segurança de dados sensíveis e experiência de usuário.',
    highlights: [
      'SaaS de Apoio Clínico: back-end assíncrono em Python 3.12 (FastAPI) com Arquitetura Hexagonal, criptografia PII (LGPD/HIPAA), JWT + RBAC, Google Gemini API e SPA React 19.',
      'Aplicativo mobile em React Native com feed dinâmico e mensageria em tempo real (conversas privadas e em grupo).',
      'Interfaces web em React.js e Next.js para dashboards analíticos, ERPs, landing pages e SaaS de hotelaria integrados a APIs Node.js e NestJS.',
    ],
  },
  {
    id: 'multiclinica',
    role: 'Desenvolvedor Full Stack Júnior',
    organization: 'Multiclínica Mais Saúde',
    period: 'Out/2024 – 2025',
    kind: 'work',
    summary:
      'Modernização do ecossistema corporativo atendendo matriz e 4 filiais, migrando fluxos críticos para microserviços resilientes e mensageria assíncrona.',
    highlights: [
      'Microserviços em NestJS (Administrativo, Financeiro e Cielo) comunicando-se de forma assíncrona via RabbitMQ.',
      'Integração com API da Cielo para processamento e atualização em tempo real de cobranças recorrentes para mais de 3.000 clientes.',
      'Desenvolvimento de UIs em React.js/Next.js e Refine, evolução de sistema legado em PHP integrado à ENEL e alinhamento técnico com stakeholders.',
    ],
  },
  {
    id: 'rethink',
    role: 'Desenvolvedor Estagiário',
    organization: 'Rethink Tecnologia',
    period: '2023 – 2024',
    kind: 'work',
    summary:
      'Atuação em squad ágil (SCRUM) no desenvolvimento de aplicações web e mobile de alta escala, mantendo padrão rigoroso de qualidade e instrumentação.',
    highlights: [
      'Implementação de fluxos e telas no aplicativo Smiles (React Native) reproduzindo com fidelidade os protótipos do time de Design no Figma, alcançando 95% de cobertura de testes com Jest.',
      'Implementação do tagueamento de eventos e payloads no Firebase conforme especificações definidas pelo time de produto e dados.',
      'Construção de interfaces e serviços web utilizando React, Next.js e Node.js.',
    ],
  },
  {
    id: 'unileste',
    role: 'Bacharelado em Engenharia de Software',
    organization: 'Centro Universitário do Leste de Minas Gerais (Unileste)',
    period: '2021 – 2025',
    kind: 'education',
    summary:
      'Formação superior focada em arquitetura de software, engenharia de requisitos, qualidade, testes automatizados e bancos de dados relacionais e não relacionais.',
    highlights: [
      'Base sólida em modelagem de domínio, padrões arquiteturais, segurança da informação e metodologias ágeis.',
    ],
  },
];
