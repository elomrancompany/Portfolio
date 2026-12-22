export type Locale = "ar" | "en";

export type ProjectStatus = "upcoming" | "in_progress" | "completed";

export type ScopeItemStatus =
  | "contracted_pending"
  | "in_progress"
  | "confirmed_executed";

export type MediaCategory =
  | "site_preparation"
  | "excavation"
  | "reinforcement"
  | "formwork"
  | "concrete_casting"
  | "masonry"
  | "plastering"
  | "painting";

export type QuotationStatus = "new" | "reviewed" | "quoted" | "closed";

export interface SiteSettings {
  id: string;
  company_name_ar: string;
  company_name_en: string;
  tagline_ar: string;
  tagline_en: string;
  established: string;
  phone: string;
  phone_formatted: string;
  whatsapp: string;
  email: string;
  website: string;
  address_ar: string;
  address_en: string;
  facebook_url: string;
  instagram_url: string;
  about_summary_ar: string;
  about_summary_en: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  slug: string;
  name_ar: string;
  name_en: string;
  short_desc_ar: string;
  short_desc_en: string;
  full_desc_ar: string;
  full_desc_en: string;
  scope_items_ar: string[];
  scope_items_en: string[];
  image_url: string;
  gallery_urls: string[];
  related_slugs: string[];
  seo_title_ar: string;
  seo_title_en: string;
  seo_desc_ar: string;
  seo_desc_en: string;
  sort_order: number;
  is_active: boolean;
}

export interface ProjectScopeItem {
  id: string;
  project_id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  status: ScopeItemStatus;
  /** Strictly must remain false until El Omran confirms execution on site */
  confirmed_executed: boolean;
  is_visible: boolean;
  sort_order: number;
}

export interface ProjectMediaItem {
  id: string;
  project_id: string;
  service_slug?: string | null;
  category: MediaCategory;
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url?: string | null;
  caption_ar: string;
  caption_en: string;
  alt_ar: string;
  alt_en: string;
  stage_order: number;
  captured_date: string;
  is_approved: boolean;
  created_at?: string;
}

export interface ProjectUpdateItem {
  id: string;
  project_id: string;
  update_date: string;
  status: ProjectStatus;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  is_approved: boolean;
  created_at?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  name_ar: string;
  name_en: string;
  sub_name_ar: string;
  sub_name_en: string;
  location_ar: string;
  location_en: string;
  category_ar: string;
  category_en: string;
  client_ar: string;
  client_en: string;
  contractor_ar: string;
  contractor_en: string;
  status: ProjectStatus;
  scope_summary_ar: string;
  scope_summary_en: string;
  image_url: string;
  featured: boolean;
  is_published: boolean;
  approval_note: string;
  seo_title_ar: string;
  seo_title_en: string;
  seo_desc_ar: string;
  seo_desc_en: string;
  sort_order: number;
  scope_items?: ProjectScopeItem[];
  media?: ProjectMediaItem[];
  updates?: ProjectUpdateItem[];
}

export interface QuotationRequest {
  id: string;
  full_name: string;
  company_name: string;
  phone: string;
  email: string;
  project_location: string;
  project_type: string;
  required_services: string[];
  project_details: string;
  locale: Locale;
  status: QuotationStatus;
  admin_notes: string;
  created_at: string;
}

export const MEDIA_CATEGORIES: {
  key: MediaCategory;
  order: number;
  label_ar: string;
  label_en: string;
  post_title_ar: string;
  post_title_en: string;
}[] = [
  {
    key: "site_preparation",
    order: 1,
    label_ar: "تجهيز الموقع",
    label_en: "Site Preparation",
    post_title_ar: "تجهيز الموقع والأعمال التحضيرية",
    post_title_en: "Site Preparation Progress",
  },
  {
    key: "excavation",
    order: 2,
    label_ar: "الحفر",
    label_en: "Excavation",
    post_title_ar: "تقدم أعمال الحفر والتسوية",
    post_title_en: "Excavation Progress",
  },
  {
    key: "reinforcement",
    order: 3,
    label_ar: "حديد التسليح",
    label_en: "Reinforcement",
    post_title_ar: "تقدم أعمال حديد التسليح",
    post_title_en: "Reinforcement Progress",
  },
  {
    key: "formwork",
    order: 4,
    label_ar: "الشدات والنجارة",
    label_en: "Formwork",
    post_title_ar: "تقدم أعمال الشدات والنجارة",
    post_title_en: "Formwork Progress",
  },
  {
    key: "concrete_casting",
    order: 5,
    label_ar: "صب الخرسانة",
    label_en: "Concrete Casting",
    post_title_ar: "تقدم أعمال صب الخرسانة",
    post_title_en: "Concrete Casting Progress",
  },
  {
    key: "masonry",
    order: 6,
    label_ar: "المباني والطوب",
    label_en: "Masonry",
    post_title_ar: "تقدم أعمال المباني والطوب",
    post_title_en: "Masonry Progress",
  },
  {
    key: "plastering",
    order: 7,
    label_ar: "المحارة",
    label_en: "Plastering",
    post_title_ar: "تقدم أعمال المحارة",
    post_title_en: "Plastering Progress",
  },
  {
    key: "painting",
    order: 8,
    label_ar: "النقاشة والدهانات",
    label_en: "Painting",
    post_title_ar: "تقدم أعمال النقاشة والدهانات",
    post_title_en: "Painting Progress",
  },
];
