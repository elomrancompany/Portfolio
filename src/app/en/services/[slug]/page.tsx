import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/views/ServiceDetailView";
import { getServiceBySlug, getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const services = await getServices(false);
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { service } = await getServiceBySlug(params.slug);
  if (!service) return {};

  return {
    title: service.seo_title_en || `${service.name_en} | EL OMRAN General Contracting`,
    description: service.seo_desc_en || service.short_desc_en,
    alternates: {
      canonical: `/en/services/${service.slug}`,
      languages: {
        ar: `/services/${service.slug}`,
        en: `/en/services/${service.slug}`,
      },
    },
    openGraph: {
      title: service.seo_title_en || service.name_en,
      description: service.seo_desc_en || service.short_desc_en,
      images: [service.image_url],
    },
  };
}

export default async function EnglishServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [{ service, related, media }, allServices, settings] =
    await Promise.all([
      getServiceBySlug(params.slug),
      getServices(false),
      getSiteSettings(),
    ]);

  if (!service) notFound();

  return (
    <ServiceDetailView
      locale="en"
      service={service}
      related={related}
      media={media}
      allServices={allServices}
      settings={settings}
    />
  );
}
