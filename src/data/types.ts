export type ProjectId =
  | 'clinical-support-saas'
  | 'app-smiles'
  | 'multiclinica'
  | 'master-sheet'
  | 'scan-clean';

export type ProjectDomain = 'backend' | 'frontend' | 'mobile';

export type ProjectFilter = 'all' | ProjectDomain;

export type ProjectGridSpan = 'featured-primary' | 'featured-secondary' | 'compact';

export type ArchitectureModalTab = 'overview' | 'diagram' | 'decisions';

export interface DiagramNode {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly highlight?: boolean;
}

export interface DiagramEdge {
  readonly from: string;
  readonly to: string;
  readonly label?: string;
  readonly highlight?: boolean;
}

export interface ArchitectureDiagramSpec {
  readonly id: ProjectId;
  readonly title: string;
  readonly caption: string;
  readonly viewBoxWidth: number;
  readonly viewBoxHeight: number;
  readonly nodes: readonly DiagramNode[];
  readonly edges: readonly DiagramEdge[];
}

export interface ArchitectureDecision {
  readonly title: string;
  readonly rationale: string;
}

export type ProjectImageAssetKey =
  | 'clinical-support-saas-dashboard'
  | 'clinical-support-saas-ai-chat'
  | 'master-sheet-model-builder'
  | 'master-sheet-sheets'
  | 'scan-clean-admin'
  | 'scan-clean-guest';

export interface ProjectImage {
  readonly assetKey: ProjectImageAssetKey;
  readonly alt: string;
  readonly caption: string;
  readonly label?: string;
  readonly orientation?: 'landscape' | 'portrait';
}

export interface ResolvedProjectImage extends ProjectImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export interface ProjectOverview {
  readonly context: string;
  readonly role: string;
  readonly impact: string;
}

export interface ProjectItem {
  readonly id: ProjectId;
  readonly title: string;
  readonly tag: string;
  readonly statusBadge?: string;
  readonly domains: readonly ProjectDomain[];
  readonly gridSpan: ProjectGridSpan;
  readonly showCardDiagram: boolean;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly images?: readonly ProjectImage[];
  readonly repoUrl?: string;
  readonly demoUrl?: string;
  readonly overview: ProjectOverview;
  readonly diagram: ArchitectureDiagramSpec;
  readonly decisions: readonly ArchitectureDecision[];
  readonly challenges: readonly string[];
}

export type ResolvedProjectItem = Omit<ProjectItem, 'images'> & {
  readonly images?: readonly ResolvedProjectImage[];
};

export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly kind: 'work' | 'education';
  readonly current?: boolean;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface StackGroup {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly kind: 'github' | 'linkedin';
}

export interface BlueprintMetric {
  readonly value: string;
  readonly label: string;
}

export interface ProfileData {
  readonly name: string;
  readonly shortName: string;
  readonly role: string;
  readonly title: string;
  readonly headline: string;
  readonly availabilityBadge: string;
  readonly subtitle: string;
  readonly email: string;
  readonly cvPath: string;
  readonly cvDownloadName: string;
  readonly socialLinks: readonly SocialLink[];
  readonly blueprintMetrics: readonly BlueprintMetric[];
}

export interface PortfolioDataset {
  readonly profile: ProfileData;
  readonly projects: readonly ProjectItem[];
  readonly experience: readonly ExperienceEntry[];
  readonly stackGroups: readonly StackGroup[];
}
