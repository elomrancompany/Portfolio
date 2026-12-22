import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import QuotationForm from "@/components/sections/QuotationForm";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import type { Locale, ServiceItem, SiteSettings } from "@/lib/types";

interface QuotePageViewProps {
  locale: Locale;
  services: ServiceItem[];
  settings: SiteSettings;
  initialServiceSlug?: string;
}

export default function QuotePageView({
  locale,
  services,
  settings,
  initialServiceSlug,
}: QuotePageViewProps) {
  const isEn = locale === "en";
  const homeHref = isEn ? "/en" : "/";

  return (
    <div className="min-h-screen flex flex-col bg-navy">
      <Navbar locale={locale} settings={settings} />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-cream/65 mb-6">
            <Link href={homeHref} className="hover:text-gold transition-colors">
              {isEn ? "Home" : "الرئيسية"}
            </Link>
            <span>/</span>
            <span className="text-gold font-semibold">
              {isEn ? "Request a Quotation" : "طلب عرض سعر"}
            </span>
          </nav>

          <div className="mb-10">
            <span className="section-label block mb-2">
              {isEn ? "Engineering Quotation" : "دراسة وتسعير المشروعات"}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
              {isEn ? "Request a Quotation" : "طلب عرض سعر هندسي"}
            </h1>
            <p className="text-sm sm:text-base text-cream/75 leading-relaxed">
              {isEn
                ? "Select one or more services below and share your project scope and location. Our team will respond promptly."
                : "يمكنك اختيار خدمة واحدة أو أكثر في نفس الطلب وإرفاق بيانات وموقع المشروع وسيتواصل معك فريقنا الهندسي."}
            </p>
          </div>

          <QuotationForm
            locale={locale}
            services={services}
            settings={settings}
            initialServiceSlug={initialServiceSlug}
          />
        </div>
      </main>

      <Footer locale={locale} settings={settings} services={services} />
      <WhatsAppFloat whatsapp={settings.whatsapp} />
    </div>
  );
}
