import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { experience } from '../src/data/experience';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';
import { stackGroups } from '../src/data/stack';
import type { PortfolioDataset, ProjectImageAssetKey, ProjectItem } from '../src/data/types';
import {
  isValidEmail,
  isValidHttpsUrl,
  validatePortfolioData,
} from '../src/utils/dataValidation';

function createValidDataset(): PortfolioDataset {
  const sampleProject: ProjectItem = {
    id: 'clinical-support-saas',
    title: 'SaaS de Apoio Clínico',
    tag: 'Arquitetura & Código Privado',
    domains: ['backend', 'frontend'],
    gridSpan: 'featured-primary',
    showCardDiagram: false,
    summary: 'Plataforma clínica com arquitetura hexagonal.',
    highlights: ['LGPD/HIPAA', 'Gemini API'],
    stack: ['Python 3.12', 'FastAPI', 'React 19'],
    overview: {
      context: 'SaaS clínico',
      role: 'Full Stack Engineer',
      impact: 'Segurança e rastreabilidade clínica.',
    },
    diagram: {
      id: 'clinical-support-saas',
      title: 'Arquitetura SaaS de Apoio Clínico',
      caption: 'Fluxo principal',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        { id: 'client', label: 'React 19', x: 20, y: 80, width: 140, height: 64 },
        { id: 'api', label: 'FastAPI', x: 240, y: 80, width: 140, height: 64, highlight: true },
      ],
      edges: [{ from: 'client', to: 'api', label: 'JWT' }],
    },
    decisions: [
      {
        title: 'Arquitetura Hexagonal',
        rationale: 'Desacopla regras clínicas de infraestrutura e drivers externos.',
      },
    ],
    challenges: ['Garantir criptografia PII sem degradar latência de leitura.'],
  };

  return {
    profile: {
      name: 'Matheus Henrique',
      shortName: 'MH',
      role: 'Desenvolvedor Full Stack',
      title: 'Matheus Henrique — Desenvolvedor Full Stack',
      headline: 'Matheus Henrique',
      availabilityBadge: 'Disponível para oportunidades CLT / PJ / Freelance',
      subtitle: 'Especialista em aplicações web e mobile escaláveis.',
      email: 'matheushidias.dev@gmail.com',
      cvPath: '/cv-matheus-henrique.pdf',
      cvDownloadName: 'CV-Matheus-Henrique.pdf',
      socialLinks: [
        { label: 'GitHub', href: 'https://github.com/matheus-hi-dias', kind: 'github' },
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/matheus-hi-dias/',
          kind: 'linkedin',
        },
      ],
      blueprintMetrics: [{ value: '3+ anos', label: 'Full Stack' }],
    },
    projects: [sampleProject],
    experience: [
      {
        id: 'freelancer',
        role: 'Desenvolvedor Full Stack Freelancer',
        organization: 'Atuação Independente',
        period: '2024 – Atual',
        kind: 'work',
        current: true,
        summary: 'Desenvolvimento end-to-end.',
        highlights: ['Homeotag'],
      },
    ],
    stackGroups: [
      {
        id: 'frontend',
        title: 'Front-End & Mobile',
        description: 'Interfaces web e apps nativos.',
        items: ['React', 'TypeScript'],
      },
    ],
  };
}

describe('isValidHttpsUrl', () => {
  it('accepts valid https URLs', () => {
    expect(isValidHttpsUrl('https://github.com/matheus-hi-dias')).toBe(true);
    expect(isValidHttpsUrl('https://www.linkedin.com/in/matheus-hi-dias/')).toBe(true);
  });

  it('rejects non-https, unsafe schemes, and malformed values', () => {
    expect(isValidHttpsUrl('http://github.com/matheus-hi-dias')).toBe(false);
    expect(isValidHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpsUrl('')).toBe(false);
    expect(isValidHttpsUrl('not-a-url')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('accepts valid email addresses', () => {
    expect(isValidEmail('matheushidias.dev@gmail.com')).toBe(true);
  });

  it('rejects malformed email addresses', () => {
    expect(isValidEmail('matheushidias.dev')).toBe(false);
    expect(isValidEmail('@gmail.com')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});

describe('validatePortfolioData', () => {
  it('returns no errors for a valid dataset', () => {
    expect(validatePortfolioData(createValidDataset())).toEqual([]);
  });

  it('detects duplicate project IDs, invalid URLs, empty sections, and broken diagram edges', () => {
    const base = createValidDataset();
    const firstProject = base.projects[0];

    const broken: PortfolioDataset = {
      ...base,
      profile: {
        ...base.profile,
        email: 'invalid-email',
        socialLinks: [{ label: 'GitHub', href: 'http://insecure.example.com', kind: 'github' }],
      },
      projects: [
        {
          ...firstProject,
          repoUrl: 'javascript:void(0)',
          decisions: [],
          diagram: {
            ...firstProject.diagram,
            edges: [{ from: 'client', to: 'missing-node' }],
          },
        },
        {
          ...firstProject,
          demoUrl: 'not-a-url',
          challenges: [],
        },
      ],
    };

    const errors = validatePortfolioData(broken);
    expect(errors.length).toBeGreaterThanOrEqual(6);
    expect(errors.some((e) => e.includes('email'))).toBe(true);
    expect(errors.some((e) => e.includes('Duplicate project id'))).toBe(true);
    expect(errors.some((e) => e.includes('repoUrl'))).toBe(true);
    expect(errors.some((e) => e.includes('demoUrl'))).toBe(true);
    expect(errors.some((e) => e.includes('decisions'))).toBe(true);
    expect(errors.some((e) => e.includes('missing-node'))).toBe(true);
  });

  it('rejects invalid image metadata on projects', () => {
    const base = createValidDataset();
    const firstProject = base.projects[0];

    const brokenImages: PortfolioDataset = {
      ...base,
      projects: [
        {
          ...firstProject,
          images: [
            {
              assetKey: 'missing-key' as ProjectImageAssetKey,
              alt: '   ',
              caption: '',
              label: '   ',
            },
          ],
        },
      ],
    };

    const errors = validatePortfolioData(brokenImages);
    expect(errors.some((e) => e.includes('image assetKey'))).toBe(true);
    expect(errors.some((e) => e.includes('image alt'))).toBe(true);
    expect(errors.some((e) => e.includes('image caption'))).toBe(true);
    expect(errors.some((e) => e.includes('image label'))).toBe(true);
  });
});

describe('portfolio dataset integrity', () => {
  it('passes full dataset validation without any errors', () => {
    const errors = validatePortfolioData({
      profile,
      projects,
      experience,
      stackGroups,
    });
    expect(errors).toEqual([]);
  });

  it('matches the expected brand, project order, images, and link rules', () => {
    expect(profile.name).toBe('Matheus Dias');
    expect(profile.shortName).toBe('MD');
    expect(profile.role).toBe('Desenvolvedor Full Stack');
    expect(existsSync(resolve(process.cwd(), 'public', 'og-image.png'))).toBe(true);
    expect(projects.map((project) => project.id)).toEqual([
      'clinical-support-saas',
      'master-sheet',
      'scan-clean',
      'app-smiles',
      'multiclinica',
    ]);
    expect(experience).toHaveLength(4);
    expect(stackGroups).toHaveLength(4);

    const clinicalSaas = projects.find((project) => project.id === 'clinical-support-saas');
    const appSmiles = projects.find((project) => project.id === 'app-smiles');
    const multiclinica = projects.find((project) => project.id === 'multiclinica');
    const masterSheet = projects.find((project) => project.id === 'master-sheet');
    const scanClean = projects.find((project) => project.id === 'scan-clean');

    expect(clinicalSaas?.title).toBe('SaaS de Apoio Clínico');
    expect(clinicalSaas?.demoUrl).toBeUndefined();
    expect(clinicalSaas?.repoUrl).toBeUndefined();
    expect(clinicalSaas?.images).toHaveLength(2);

    expect(appSmiles?.images).toBeUndefined();
    expect(appSmiles?.showCardDiagram).toBe(true);
    expect(appSmiles?.challenges.some((item) => item.includes('checkout'))).toBe(true);

    expect(multiclinica?.images).toBeUndefined();
    expect(multiclinica?.showCardDiagram).toBe(true);

    expect(masterSheet?.gridSpan).toBe('featured-secondary');
    expect(masterSheet?.statusBadge).toBe('Em desenvolvimento');
    expect(masterSheet?.repoUrl).toBe('https://github.com/matheus-hi-dias/master-sheet');
    expect(masterSheet?.domains).toContain('mobile');
    expect(masterSheet?.stack).toContain('React Native');
    expect(masterSheet?.images).toHaveLength(2);

    expect(scanClean?.repoUrl).toBeUndefined();
    expect(scanClean?.demoUrl).toBeUndefined();
    expect(scanClean?.images).toHaveLength(2);
    expect(scanClean?.images?.[0]?.assetKey).toBe('scan-clean-guest');

    for (const project of projects) {
      for (const image of project.images ?? []) {
        const assetFilePath = resolve(
          process.cwd(),
          'src',
          'assets',
          'projects',
          `${image.assetKey}.png`,
        );
        expect(existsSync(assetFilePath), `Missing image asset: ${assetFilePath}`).toBe(true);
      }
    }
  });
});
