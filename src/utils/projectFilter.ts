import type { ProjectDomain, ProjectFilter, ProjectItem } from '../data/types';

export interface ProjectFilterOption {
  readonly value: ProjectFilter;
  readonly label: string;
}

export const PROJECT_FILTER_OPTIONS: readonly ProjectFilterOption[] = [
  { value: 'all', label: 'Todos' },
  { value: 'backend', label: 'Back-End' },
  { value: 'frontend', label: 'Front-End' },
  { value: 'mobile', label: 'Mobile' },
];

const VALID_FILTERS = new Set<ProjectFilter>(['all', 'backend', 'frontend', 'mobile']);

export function parseProjectFilter(raw: string | null | undefined): ProjectFilter {
  if (!raw) {
    return 'all';
  }
  const normalized = raw.trim() as ProjectFilter;
  return VALID_FILTERS.has(normalized) ? normalized : 'all';
}

export function isProjectHighlighted(
  domains: readonly ProjectDomain[],
  activeFilter: ProjectFilter,
): boolean {
  if (activeFilter === 'all') {
    return true;
  }
  return domains.includes(activeFilter);
}

export function countProjectsByFilter(
  projects: readonly Pick<ProjectItem, 'domains'>[],
  filter: ProjectFilter,
): number {
  if (filter === 'all') {
    return projects.length;
  }
  return projects.filter((project) => isProjectHighlighted(project.domains, filter)).length;
}
