import type { ArchitectureModalTab, ProjectId, ProjectItem } from '../data/types';

export const OPEN_ARCHITECTURE_EVENT = 'portfolio:open-architecture';

export interface OpenArchitectureEventDetail {
  readonly projectId: ProjectId;
  readonly initialTab?: ArchitectureModalTab;
}

export interface PendingArchitectureStore {
  __pendingArchitectureProjectId?: ProjectId;
  __pendingArchitectureTab?: ArchitectureModalTab;
}

declare global {
  interface Window {
    __pendingArchitectureProjectId?: ProjectId;
    __pendingArchitectureTab?: ArchitectureModalTab;
  }
}

export function queueArchitectureOpen(
  store: PendingArchitectureStore,
  projectId: ProjectId,
  initialTab?: ArchitectureModalTab,
): void {
  store.__pendingArchitectureProjectId = projectId;
  if (initialTab !== undefined) {
    store.__pendingArchitectureTab = initialTab;
  } else {
    delete store.__pendingArchitectureTab;
  }
}

export function consumePendingArchitectureRequest(
  store: PendingArchitectureStore,
): OpenArchitectureEventDetail | undefined {
  const projectId = store.__pendingArchitectureProjectId;
  const initialTab = store.__pendingArchitectureTab;
  if (projectId !== undefined) {
    delete store.__pendingArchitectureProjectId;
  }
  if (initialTab !== undefined) {
    delete store.__pendingArchitectureTab;
  }
  if (projectId === undefined) {
    return undefined;
  }
  return initialTab !== undefined ? { projectId, initialTab } : { projectId };
}

export function consumePendingArchitectureOpen(
  store: PendingArchitectureStore,
): ProjectId | undefined {
  return consumePendingArchitectureRequest(store)?.projectId;
}

export function findProjectById(
  projects: readonly ProjectItem[],
  id: string,
): ProjectItem | undefined {
  return projects.find((project) => project.id === id);
}
