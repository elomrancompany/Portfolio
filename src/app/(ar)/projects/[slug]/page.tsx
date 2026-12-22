import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/views/ProjectDetailView";
import {
  getProjectBySlug,
  getProjects,
  getServices,
  getSiteSettings,
} from "@/lib/cms";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const projects = await getProjects(false);
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return {};

  return {
    title: project.seo_title_ar || `${project.name_ar} | شركة العمران للمقاولات العامة`,
    description: project.seo_desc_ar || project.scope_summary_ar,
    alternates: {
      canonical: `/projects/${project.slug}`,
      languages: {
        ar: `/projects/${project.slug}`,
        en: `/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: project.seo_title_ar || project.name_ar,
      description: project.seo_desc_ar || project.scope_summary_ar,
      images: [project.image_url],
    },
  };
}

export default async function ArabicProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [project, allServices, settings] = await Promise.all([
    getProjectBySlug(params.slug),
    getServices(false),
    getSiteSettings(),
  ]);

  if (!project) notFound();

  return (
    <ProjectDetailView
      locale="ar"
      project={project}
      allServices={allServices}
      settings={settings}
    />
  );
}
