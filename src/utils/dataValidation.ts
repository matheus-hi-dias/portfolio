import type { PortfolioDataset, ProjectImageAssetKey } from '../data/types';

export const PROJECT_IMAGE_ASSET_KEYS: readonly ProjectImageAssetKey[] = [
  'clinical-support-saas-dashboard',
  'clinical-support-saas-ai-chat',
  'master-sheet-model-builder',
  'master-sheet-sheets',
  'scan-clean-admin',
  'scan-clean-guest',
];

const VALID_IMAGE_ASSET_KEYS = new Set<string>(PROJECT_IMAGE_ASSET_KEYS);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidHttpsUrl(rawUrl: string): boolean {
  if (!rawUrl || rawUrl.trim().length === 0) {
    return false;
  }

  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validatePortfolioData(dataset: PortfolioDataset): readonly string[] {
  const errors: string[] = [];

  if (dataset.profile.role.trim().length === 0) {
    errors.push('Profile role must not be empty');
  }

  if (!isValidEmail(dataset.profile.email)) {
    errors.push(`Invalid profile email: "${dataset.profile.email}"`);
  }

  if (!dataset.profile.cvPath.startsWith('/')) {
    errors.push(`Profile cvPath must be a root-relative path: "${dataset.profile.cvPath}"`);
  }

  for (const link of dataset.profile.socialLinks) {
    if (!isValidHttpsUrl(link.href)) {
      errors.push(`Invalid social link URL for ${link.label}: "${link.href}"`);
    }
  }

  if (dataset.projects.length === 0) {
    errors.push('Portfolio must contain at least one project');
  }

  const seenProjectIds = new Set<string>();
  for (const project of dataset.projects) {
    if (seenProjectIds.has(project.id)) {
      errors.push(`Duplicate project id: "${project.id}"`);
    }
    seenProjectIds.add(project.id);

    if (project.domains.length === 0) {
      errors.push(`Project "${project.id}" must specify at least one domain`);
    }

    if (project.stack.length === 0) {
      errors.push(`Project "${project.id}" must specify at least one stack item`);
    }

    if (project.repoUrl !== undefined && !isValidHttpsUrl(project.repoUrl)) {
      errors.push(`Project "${project.id}" has invalid repoUrl: "${project.repoUrl}"`);
    }

    if (project.demoUrl !== undefined && !isValidHttpsUrl(project.demoUrl)) {
      errors.push(`Project "${project.id}" has invalid demoUrl: "${project.demoUrl}"`);
    }

    if (project.decisions.length === 0) {
      errors.push(`Project "${project.id}" must include architectural decisions`);
    }

    if (project.challenges.length === 0) {
      errors.push(`Project "${project.id}" must include solved challenges`);
    }

    if (project.diagram.nodes.length === 0) {
      errors.push(`Project "${project.id}" diagram must include at least one node`);
    }

    for (const image of project.images ?? []) {
      if (!VALID_IMAGE_ASSET_KEYS.has(image.assetKey)) {
        errors.push(
          `Project "${project.id}" has invalid image assetKey: "${String(image.assetKey)}"`,
        );
      }
      if (image.alt.trim().length === 0) {
        errors.push(`Project "${project.id}" has empty image alt for "${image.assetKey}"`);
      }
      if (image.caption.trim().length === 0) {
        errors.push(`Project "${project.id}" has empty image caption for "${image.assetKey}"`);
      }
      if (image.label !== undefined && image.label.trim().length === 0) {
        errors.push(`Project "${project.id}" has empty image label for "${image.assetKey}"`);
      }
    }

    const nodeIds = new Set(project.diagram.nodes.map((node) => node.id));
    for (const edge of project.diagram.edges) {
      if (!nodeIds.has(edge.from)) {
        errors.push(`Project "${project.id}" diagram edge references unknown source node "${edge.from}"`);
      }
      if (!nodeIds.has(edge.to)) {
        errors.push(`Project "${project.id}" diagram edge references unknown target node "${edge.to}"`);
      }
    }
  }

  const seenExpIds = new Set<string>();
  for (const entry of dataset.experience) {
    if (seenExpIds.has(entry.id)) {
      errors.push(`Duplicate experience id: "${entry.id}"`);
    }
    seenExpIds.add(entry.id);
  }

  const seenStackIds = new Set<string>();
  for (const group of dataset.stackGroups) {
    if (seenStackIds.has(group.id)) {
      errors.push(`Duplicate stack group id: "${group.id}"`);
    }
    seenStackIds.add(group.id);
    if (group.items.length === 0) {
      errors.push(`Stack group "${group.id}" must include at least one item`);
    }
  }

  return errors;
}
