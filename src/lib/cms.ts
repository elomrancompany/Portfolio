import {
  DEFAULT_PROJECT_MEDIA,
  DEFAULT_PROJECT_UPDATES,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_ZOMRA_SCOPE,
} from "./data";
import { readJsonStore, writeJsonStore } from "./github-store";
import type {
  ProjectItem,
  ProjectMediaItem,
  ProjectScopeItem,
  ProjectUpdateItem,
  QuotationRequest,
  ServiceItem,
  SiteSettings,
} from "./types";

export const CMS_FILE_PATH = "data/cms.json";
export const QUOTATIONS_FILE_PATH = "data/quotations.json";

export interface CmsStoreData {
  settings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  scope_items: ProjectScopeItem[];
  media: ProjectMediaItem[];
  updates: ProjectUpdateItem[];
}

export function getDefaultCmsData(): CmsStoreData {
  return {
    settings: DEFAULT_SITE_SETTINGS,
    services: DEFAULT_SERVICES,
    projects: DEFAULT_PROJECTS,
    scope_items: DEFAULT_ZOMRA_SCOPE,
    media: DEFAULT_PROJECT_MEDIA,
    updates: DEFAULT_PROJECT_UPDATES,
  };
}

export async function readCmsData(): Promise<CmsStoreData> {
  const defaults = getDefaultCmsData();
  const data = await readJsonStore<Partial<CmsStoreData>>(
    CMS_FILE_PATH,
    defaults
  );
  return {
    settings: data.settings || defaults.settings,
    services:
      data.services && data.services.length > 0
        ? data.services
        : defaults.services,
    projects:
      data.projects && data.projects.length > 0
        ? data.projects
        : defaults.projects,
    scope_items:
      data.scope_items && data.scope_items.length > 0
        ? data.scope_items
        : defaults.scope_items,
    media:
      data.media && data.media.length > 0 ? data.media : defaults.media,
    updates:
      data.updates && data.updates.length > 0 ? data.updates : defaults.updates,
  };
}

export async function writeCmsData(
  data: CmsStoreData,
  commitMessage: string
) {
  return writeJsonStore<CmsStoreData>(CMS_FILE_PATH, data, commitMessage);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const cms = await readCmsData();
  return cms.settings;
}

export async function getServices(includeInactive = false): Promise<ServiceItem[]> {
  const cms = await readCmsData();
  const sorted = [...cms.services].sort((a, b) => a.sort_order - b.sort_order);
  return includeInactive ? sorted : sorted.filter((s) => s.is_active);
}

export async function getServiceBySlug(slug: string): Promise<{
  service: ServiceItem | null;
  related: ServiceItem[];
  media: ProjectMediaItem[];
}> {
  const cms = await readCmsData();
  const active = cms.services
    .filter((s) => s.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);

  const service = active.find((s) => s.slug === slug) || null;
  if (!service) {
    return { service: null, related: [], media: [] };
  }

  const related = active.filter((s) => service.related_slugs?.includes(s.slug));
  const fallbackRelated =
    related.length > 0
      ? related
      : active.filter((s) => s.slug !== slug).slice(0, 3);

  const serviceMedia = cms.media.filter(
    (m) => m.is_approved && m.service_slug === slug
  );

  return {
    service,
    related: fallbackRelated,
    media: serviceMedia,
  };
}

export async function getProjects(
  includeUnpublished = false
): Promise<ProjectItem[]> {
  const cms = await readCmsData();
  const sorted = [...cms.projects].sort((a, b) => a.sort_order - b.sort_order);
  return includeUnpublished ? sorted : sorted.filter((p) => p.is_published);
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectItem | null> {
  const cms = await readCmsData();
  const project =
    cms.projects.find(
      (p) => p.is_published && (p.slug === slug || p.id === slug)
    ) || null;
  if (!project) return null;

  const scope_items = cms.scope_items
    .filter((s) => s.project_id === project.id && s.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  let media = cms.media
    .filter((m) => m.project_id === project.id && m.is_approved)
    .sort((a, b) => a.stage_order - b.stage_order);

  if (media.length === 0) {
    media = [
      {
        id: `media-${project.id}-cover`,
        project_id: project.id,
        category: "concrete_casting",
        media_type: "image",
        media_url: project.image_url,
        caption_ar: project.sub_name_ar || project.name_ar,
        caption_en: project.sub_name_en || project.name_en,
        alt_ar: project.name_ar,
        alt_en: project.name_en,
        stage_order: 1,
        captured_date: "",
        is_approved: true,
      },
    ];
  }

  const updates = cms.updates
    .filter((u) => u.project_id === project.id && u.is_approved)
    .sort((a, b) => b.update_date.localeCompare(a.update_date));

  return {
    ...project,
    scope_items,
    media,
    updates,
  };
}

export async function getAllMedia(
  includeUnapproved = false
): Promise<ProjectMediaItem[]> {
  const cms = await readCmsData();
  const items = includeUnapproved
    ? cms.media
    : cms.media.filter((m) => m.is_approved);
  return [...items].sort((a, b) => a.stage_order - b.stage_order);
}

export async function getQuotations(): Promise<QuotationRequest[]> {
  const items = await readJsonStore<QuotationRequest[]>(
    QUOTATIONS_FILE_PATH,
    []
  );
  return Array.isArray(items) ? items : [];
}

export async function saveQuotations(
  items: QuotationRequest[],
  commitMessage: string
) {
  return writeJsonStore<QuotationRequest[]>(
    QUOTATIONS_FILE_PATH,
    items,
    commitMessage
  );
}
