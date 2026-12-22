import type { Metadata } from "next";
import QuotePageView from "@/components/views/QuotePageView";
import { getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "طلب عرض سعر | شركة العمران للمقاولات العامة",
  description:
    "اطلب عرض سعر هندسي لأعمال الحفر والهدم، الخرسانة المسلحة، الحدادة، النجارة، المباني، المحارة، الدهانات، والعزل المائي من شركة العمران للمقاولات العامة.",
  alternates: {
    canonical: "/quote",
    languages: { ar: "/quote", en: "/en/quote" },
  },
};

export default async function ArabicQuotePage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const [services, settings] = await Promise.all([
    getServices(false),
    getSiteSettings(),
  ]);

  return (
    <QuotePageView
      locale="ar"
      services={services}
      settings={settings}
      initialServiceSlug={searchParams?.service}
    />
  );
}
