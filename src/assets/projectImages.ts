import type { ImageMetadata } from 'astro';
import type { ProjectImageAssetKey } from '../data/types';
import clinicalSupportSaasAiChat from './projects/clinical-support-saas-ai-chat.png';
import clinicalSupportSaasDashboard from './projects/clinical-support-saas-dashboard.png';
import masterSheetModelBuilder from './projects/master-sheet-model-builder.png';
import masterSheetSheets from './projects/master-sheet-sheets.png';
import scanCleanAdmin from './projects/scan-clean-admin.png';
import scanCleanGuest from './projects/scan-clean-guest.png';

export const PROJECT_IMAGE_ASSETS: Readonly<Record<ProjectImageAssetKey, ImageMetadata>> = {
  'clinical-support-saas-dashboard': clinicalSupportSaasDashboard,
  'clinical-support-saas-ai-chat': clinicalSupportSaasAiChat,
  'master-sheet-model-builder': masterSheetModelBuilder,
  'master-sheet-sheets': masterSheetSheets,
  'scan-clean-admin': scanCleanAdmin,
  'scan-clean-guest': scanCleanGuest,
};
