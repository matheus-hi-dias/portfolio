import type { ProfileData } from './types';

export const profile: ProfileData = {
  name: 'Matheus Dias',
  shortName: 'MD',
  role: 'Desenvolvedor Full Stack',
  title: 'Matheus Dias — Desenvolvedor Full Stack',
  headline: 'Matheus Dias',
  availabilityBadge: 'Disponível para oportunidades CLT / PJ / Freelance',
  subtitle:
    'Especialista em aplicações web e mobile escaláveis, criando interfaces rápidas e sistemas bem arquitetados com React, React Native, TypeScript, Node.js/NestJS e Python/FastAPI.',
  email: 'matheushidias.dev@gmail.com',
  cvPath: '/cv-matheus-henrique.pdf',
  cvDownloadName: 'CV-Matheus-Dias.pdf',
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/matheus-hi-dias',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/matheus-hi-dias/',
      kind: 'linkedin',
    },
  ],
  blueprintMetrics: [
    {
      value: '3+ anos',
      label: 'Web, Mobile e APIs em produção',
    },
    {
      value: 'LGPD / HIPAA',
      label: 'Criptografia PII e RBAC',
    },
    {
      value: '95% Jest',
      label: 'Cobertura no App Smiles',
    },
    {
      value: '+3.000',
      label: 'Clientes em cobrança recorrente',
    },
  ],
};
