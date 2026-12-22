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
    title: project.seo_title_en || `${project.name_en} | EL OMRAN General Contracting`,
    description: project.seo_desc_en || project.scope_summary_en,
    alternates: {
      canonical: `/en/projects/${project.slug}`,
      languages: {
        ar: `/projects/${project.slug}`,
        en: `/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: project.seo_title_en || project.name_en,
      description: project.seo_desc_en || project.scope_summary_en,
      images: [project.image_url],
    },
  };
}

export default async function EnglishProjectDetailPage({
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
      locale="en"
      project={project}
      allServices={allServices}
      settings={settings}
    />
  );
}
