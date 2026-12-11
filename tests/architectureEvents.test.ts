import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import {
  OPEN_ARCHITECTURE_EVENT,
  consumePendingArchitectureOpen,
  findProjectById,
  queueArchitectureOpen,
  type PendingArchitectureStore,
} from '../src/utils/architectureEvents';

describe('architectureEvents', () => {
  it('defines a stable custom event name', () => {
    expect(OPEN_ARCHITECTURE_EVENT).toBe('portfolio:open-architecture');
  });

  it('queues and consumes pending pre-hydration project IDs once', () => {
    const store: PendingArchitectureStore = {};

    queueArchitectureOpen(store, 'clinical-support-saas');
    queueArchitectureOpen(store, 'scan-clean');

    expect(consumePendingArchitectureOpen(store)).toBe('scan-clean');
    expect(consumePendingArchitectureOpen(store)).toBeUndefined();
  });

  it('finds projects by id and returns undefined when missing', () => {
    expect(findProjectById(projects, 'clinical-support-saas')?.title).toBe('SaaS de Apoio Clínico');
    expect(findProjectById(projects, 'scan-clean')?.title).toBe('Scan Clean');
    expect(findProjectById(projects, 'nonexistent')).toBeUndefined();
  });
});
