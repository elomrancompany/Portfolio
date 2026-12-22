import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  getDefaultCmsData,
  getQuotations,
  readCmsData,
  saveQuotations,
  writeCmsData,
} from "@/lib/cms";
import { getGitHubConfig } from "@/lib/github-store";
import type { ProjectItem, ServiceItem } from "@/lib/types";

function revalidateAllPublic() {
  revalidatePath("/", "layout");
  revalidatePath("/en", "layout");
  revalidatePath("/sitemap.xml");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [cms, quotations] = await Promise.all([readCmsData(), getQuotations()]);
  const gh = getGitHubConfig();

  return NextResponse.json({
    githubConfigured: gh.configured,
    githubRepo: gh.repo,
    githubBranch: gh.branch,
    settings: cms.settings,
    services: [...cms.services].sort((a, b) => a.sort_order - b.sort_order),
    projects: [...cms.projects].sort((a, b) => a.sort_order - b.sort_order),
    scope_items: cms.scope_items.filter((s) => s.project_id === "zomra-east"),
    media: cms.media,
    updates: cms.updates
      .filter((u) => u.project_id === "zomra-east")
      .sort((a, b) => b.update_date.localeCompare(a.update_date)),
    quotations,
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const entity = String(body.entity || "");
    const payload = body.payload || {};

    if (entity === "seed") {
      const defaults = getDefaultCmsData();
      const result = await writeCmsData(
        defaults,
        "chore(cms): initialize data/cms.json in GitHub repository"
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: result.persistedTo });
    }

    const cms = await readCmsData();

    if (entity === "settings") {
      cms.settings = { ...cms.settings, ...payload, id: "default" };
      const res = await writeCmsData(
        cms,
        "chore(cms): update company site settings"
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    if (entity === "service") {
      const slug = String(payload.slug || "").trim();
      if (!slug) {
        return NextResponse.json(
          { error: "Service slug is required" },
          { status: 400 }
        );
      }
      const nextService: ServiceItem = {
        id: payload.id || `svc-${Date.now()}`,
        code: String(payload.code || String(cms.services.length + 1).padStart(2, "0")),
        slug,
        name_ar: String(payload.name_ar || ""),
        name_en: String(payload.name_en || ""),
        short_desc_ar: String(payload.short_desc_ar || ""),
        short_desc_en: String(payload.short_desc_en || ""),
        full_desc_ar: String(payload.full_desc_ar || payload.short_desc_ar || ""),
        full_desc_en: String(payload.full_desc_en || payload.short_desc_en || ""),
        scope_items_ar: Array.isArray(payload.scope_items_ar)
          ? payload.scope_items_ar
          : [],
        scope_items_en: Array.isArray(payload.scope_items_en)
          ? payload.scope_items_en
          : [],
        image_url:
          String(payload.image_url || "") ||
          "/images/projects/construction-site.jpg",
        gallery_urls: Array.isArray(payload.gallery_urls)
          ? payload.gallery_urls
          : [],
        related_slugs: Array.isArray(payload.related_slugs)
          ? payload.related_slugs
          : [],
        seo_title_ar: String(payload.seo_title_ar || ""),
        seo_title_en: String(payload.seo_title_en || ""),
        seo_desc_ar: String(payload.seo_desc_ar || ""),
        seo_desc_en: String(payload.seo_desc_en || ""),
        sort_order: Number(payload.sort_order || cms.services.length + 1),
        is_active: payload.is_active !== false,
      };

      const idx = cms.services.findIndex(
        (s) => s.id === nextService.id || s.slug === slug
      );
      if (idx >= 0) cms.services[idx] = nextService;
      else cms.services.push(nextService);

      const res = await writeCmsData(
        cms,
        `feat(cms): save service ${nextService.slug}`
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    if (entity === "project") {
      const slug = String(payload.slug || payload.id || "").trim();
      if (!slug) {
        return NextResponse.json(
          { error: "Project slug is required" },
          { status: 400 }
        );
      }
      const nextProject: ProjectItem = {
        id: payload.id || slug,
        slug,
        name_ar: String(payload.name_ar || ""),
        name_en: String(payload.name_en || ""),
        sub_name_ar: String(payload.sub_name_ar || ""),
        sub_name_en: String(payload.sub_name_en || ""),
        location_ar: String(payload.location_ar || ""),
        location_en: String(payload.location_en || ""),
        category_ar: String(payload.category_ar || "الأعمال الإنشائية والمدنية"),
        category_en: String(payload.category_en || "Construction & Civil Works"),
        client_ar: String(payload.client_ar || ""),
        client_en: String(payload.client_en || ""),
        contractor_ar:
          String(payload.contractor_ar || "") || "شركة العمران للمقاولات العامة",
        contractor_en:
          String(payload.contractor_en || "") || "El Omran General Contracting",
        status: payload.status || "in_progress",
        scope_summary_ar: String(payload.scope_summary_ar || ""),
        scope_summary_en: String(payload.scope_summary_en || ""),
        image_url:
          String(payload.image_url || "") ||
          "/images/projects/construction-site.jpg",
        featured: Boolean(payload.featured),
        is_published: payload.is_published !== false,
        approval_note: String(payload.approval_note || ""),
        seo_title_ar: String(payload.seo_title_ar || ""),
        seo_title_en: String(payload.seo_title_en || ""),
        seo_desc_ar: String(payload.seo_desc_ar || ""),
        seo_desc_en: String(payload.seo_desc_en || ""),
        sort_order: Number(payload.sort_order || cms.projects.length + 1),
      };

      const idx = cms.projects.findIndex(
        (p) => p.id === nextProject.id || p.slug === slug
      );
      if (idx >= 0) cms.projects[idx] = nextProject;
      else cms.projects.push(nextProject);

      const res = await writeCmsData(cms, `feat(cms): update project ${slug}`);
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    if (entity === "scope") {
      const id = payload.id || `scope-${Date.now()}`;
      const record = {
        id,
        project_id: payload.project_id || "zomra-east",
        title_ar: String(payload.title_ar || ""),
        title_en: String(payload.title_en || ""),
        description_ar: String(payload.description_ar || ""),
        description_en: String(payload.description_en || ""),
        status: payload.status || "contracted_pending",
        confirmed_executed: Boolean(payload.confirmed_executed),
        is_visible: payload.is_visible !== false,
        sort_order: Number(payload.sort_order || cms.scope_items.length + 1),
      };

      const idx = cms.scope_items.findIndex((s) => s.id === id);
      if (idx >= 0) cms.scope_items[idx] = record;
      else cms.scope_items.push(record);

      const res = await writeCmsData(
        cms,
        `feat(cms): update scope item ${record.title_en}`
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    if (entity === "media") {
      const record = {
        id: payload.id || `media-${Date.now()}`,
        project_id: payload.project_id || "zomra-east",
        service_slug: payload.service_slug || null,
        category: payload.category || "site_preparation",
        media_type: (payload.media_type === "video" ? "video" : "image") as
          | "image"
          | "video",
        media_url: String(payload.media_url || ""),
        caption_ar: String(payload.caption_ar || ""),
        caption_en: String(payload.caption_en || ""),
        alt_ar: String(payload.alt_ar || payload.caption_ar || ""),
        alt_en: String(payload.alt_en || payload.caption_en || ""),
        stage_order: Number(payload.stage_order || 1),
        captured_date:
          String(payload.captured_date || "") ||
          new Date().toISOString().slice(0, 10),
        is_approved: payload.is_approved !== false,
        created_at: new Date().toISOString(),
      };

      cms.media.push(record);
      const res = await writeCmsData(
        cms,
        `feat(cms): add gallery media for ${record.project_id}`
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    if (entity === "update") {
      const record = {
        id: payload.id || `upd-${Date.now()}`,
        project_id: payload.project_id || "zomra-east",
        update_date:
          String(payload.update_date || "") ||
          new Date().toISOString().slice(0, 10),
        status: payload.status || "in_progress",
        title_ar: String(payload.title_ar || ""),
        title_en: String(payload.title_en || ""),
        description_ar: String(payload.description_ar || ""),
        description_en: String(payload.description_en || ""),
        is_approved: payload.is_approved !== false,
        created_at: new Date().toISOString(),
      };

      cms.updates.unshift(record);
      const res = await writeCmsData(
        cms,
        `feat(cms): add progress update for ${record.project_id}`
      );
      revalidateAllPublic();
      return NextResponse.json({ ok: true, persistedTo: res.persistedTo });
    }

    return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save to GitHub" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity");
  const id = searchParams.get("id");
  if (!entity || !id) {
    return NextResponse.json(
      { error: "entity and id query params are required" },
      { status: 400 }
    );
  }

  try {
    if (entity === "quotation") {
      const quotations = await getQuotations();
      const filtered = quotations.filter((q) => q.id !== id);
      await saveQuotations(filtered, `chore(cms): delete quotation ${id}`);
      return NextResponse.json({ ok: true });
    }

    const cms = await readCmsData();
    if (entity === "service") {
      cms.services = cms.services.filter((s) => s.id !== id);
    } else if (entity === "project") {
      cms.projects = cms.projects.filter((p) => p.id !== id);
    } else if (entity === "scope") {
      cms.scope_items = cms.scope_items.filter((s) => s.id !== id);
    } else if (entity === "media") {
      cms.media = cms.media.filter((m) => m.id !== id);
    } else if (entity === "update") {
      cms.updates = cms.updates.filter((u) => u.id !== id);
    } else {
      return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
    }

    await writeCmsData(cms, `chore(cms): delete ${entity} ${id}`);
    revalidateAllPublic();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
