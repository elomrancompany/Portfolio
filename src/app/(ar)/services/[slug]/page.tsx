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
    title: service.seo_title_ar || `${service.name_ar} | شركة العمران للمقاولات العامة`,
    description: service.seo_desc_ar || service.short_desc_ar,
    alternates: {
      canonical: `/services/${service.slug}`,
      languages: {
        ar: `/services/${service.slug}`,
        en: `/en/services/${service.slug}`,
      },
    },
    openGraph: {
      title: service.seo_title_ar || service.name_ar,
      description: service.seo_desc_ar || service.short_desc_ar,
      images: [service.image_url],
    },
  };
}

export default async function ArabicServiceDetailPage({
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
      locale="ar"
      service={service}
      related={related}
      media={media}
      allServices={allServices}
      settings={settings}
    />
  );
}
