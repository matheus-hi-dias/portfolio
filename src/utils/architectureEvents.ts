import type { ProjectId, ProjectItem } from '../data/types';

export const OPEN_ARCHITECTURE_EVENT = 'portfolio:open-architecture';

export interface OpenArchitectureEventDetail {
  readonly projectId: ProjectId;
}

export interface PendingArchitectureStore {
  __pendingArchitectureProjectId?: ProjectId;
}

declare global {
  interface Window {
    __pendingArchitectureProjectId?: ProjectId;
  }
}

export function queueArchitectureOpen(
  store: PendingArchitectureStore,
  projectId: ProjectId,
): void {
  store.__pendingArchitectureProjectId = projectId;
}

export function consumePendingArchitectureOpen(
  store: PendingArchitectureStore,
): ProjectId | undefined {
  const pending = store.__pendingArchitectureProjectId;
  if (pending !== undefined) {
    delete store.__pendingArchitectureProjectId;
  }
  return pending;
}

export function findProjectById(
  projects: readonly ProjectItem[],
  id: string,
): ProjectItem | undefined {
  return projects.find((project) => project.id === id);
}
