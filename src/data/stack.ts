import type { StackGroup } from './types';

export const stackGroups: readonly StackGroup[] = [
  {
    id: 'frontend-mobile',
    title: 'Front-End & Mobile',
    description:
      'Interfaces web e aplicativos nativos tipados, acessíveis e orientados a performance.',
    items: [
      'TypeScript',
      'React.js / React 19',
      'React Native',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Sass',
      'React Hook Form + Zod',
      'Redux & Context API',
      'i18next',
    ],
  },
  {
    id: 'backend-architecture',
    title: 'Back-End & Arquitetura',
    description:
      'Serviços resilientes, mensageria assíncrona, isolamento de domínio e segurança de dados.',
    items: [
      'Node.js',
      'NestJS',
      'Python 3.12 (FastAPI)',
      'Java 17 (Spring Boot)',
      'Arquitetura Hexagonal',
      'Microserviços & RabbitMQ',
      'APIs RESTful',
      'JWT (Refresh Tokens) & RBAC',
      'Criptografia PII (LGPD/HIPAA)',
      'Google Gemini API',
    ],
  },
  {
    id: 'databases',
    title: 'Bancos de Dados',
    description:
      'Modelagem relacional, documentos dinâmicos e persistência assíncrona com migrations versionadas.',
    items: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'SQL Server',
      'SQLite',
      'Async SQLAlchemy',
      'Alembic',
    ],
  },
  {
    id: 'devops-testing',
    title: 'DevOps & Testes',
    description:
      'Qualidade automatizada, análise estática de segurança, observabilidade e fluxo ágil.',
    items: [
      'Docker',
      'Git & GitHub',
      'Jest & Testing Library',
      'Pytest',
      'Mypy & Ruff',
      'SAST (Bandit)',
      'Firebase Analytics',
      'Chart.js & jsPDF',
      'Figma & Jira (SCRUM)',
    ],
  },
];
