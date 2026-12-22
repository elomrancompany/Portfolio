import type { Metadata } from "next";
import QuotePageView from "@/components/views/QuotePageView";
import { getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Request a Quotation | EL OMRAN General Contracting",
  description:
    "Request a technical quotation for excavation, demolition, reinforced concrete, steel reinforcement, formwork, masonry, plastering, painting, and waterproofing in Egypt.",
  alternates: {
    canonical: "/en/quote",
    languages: { ar: "/quote", en: "/en/quote" },
  },
};

export default async function EnglishQuotePage({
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
      locale="en"
      services={services}
      settings={settings}
      initialServiceSlug={searchParams?.service}
    />
  );
}
