"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircle,
  X,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import type {
  Locale,
  ProjectMediaItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";

interface ServiceDetailViewProps {
  locale: Locale;
  service: ServiceItem;
  related: ServiceItem[];
  media: ProjectMediaItem[];
  allServices: ServiceItem[];
  settings: SiteSettings;
}

export default function ServiceDetailView({
  locale,
  service,
  related,
  media,
  allServices,
  settings,
}: ServiceDetailViewProps) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const isEn = locale === "en";

  const title = isEn ? service.name_en : service.name_ar;
  const altTitle = isEn ? service.name_ar : service.name_en;
  const fullDesc = isEn ? service.full_desc_en : service.full_desc_ar;
  const scopeItems = isEn ? service.scope_items_en : service.scope_items_ar;

  const homeHref = isEn ? "/en" : "/";
  const servicesAnchor = isEn ? "/en#services" : "/#services";
  const quoteHref = isEn
    ? `/en/quote?service=${service.slug}`
    : `/quote?service=${service.slug}`;

  const galleryImages = Array.from(
    new Set([
      service.image_url,
      ...(service.gallery_urls || []),
      ...media.filter((m) => m.media_type === "image").map((m) => m.media_url),
    ])
  ).filter(Boolean);

  const waText = isEn
    ? `Hello EL OMRAN Team, I would like to inquire about: ${service.name_en}`
    : `مرحباً فريق شركة العمران، أرغب في الاستفسار وطلب عرض سعر لخدمة: ${service.name_ar}`;

  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen flex flex-col bg-navy">
      <Navbar locale={locale} settings={settings} />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-cream/65 mb-8">
            <Link href={homeHref} className="hover:text-gold transition-colors">
              {isEn ? "Home" : "الرئيسية"}
            </Link>
            <span>/</span>
            <Link
              href={servicesAnchor}
              className="hover:text-gold transition-colors"
            >
              {isEn ? "Services" : "خدماتنا"}
            </Link>
            <span>/</span>
            <span className="text-gold font-semibold">{title}</span>
          </nav>

          {/* Hero Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold">
                <span>{service.code}</span>
                <span>•</span>
                <span>{altTitle}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {title}
              </h1>

              <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
                {fullDesc}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-3">
                <Link href={quoteHref} className="btn-gold text-sm">
                  <FileText className="w-4 h-4" />
                  <span>
                    {isEn ? "Request a Quotation" : "اطلب عرض سعر للخدمة"}
                  </span>
                </Link>
                <a
                  href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                    waText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/50 text-[#4ade80] hover:bg-[#25D366] hover:text-white text-sm font-bold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isEn ? "WhatsApp Contact" : "تواصل عبر واتساب"}</span>
                </a>
              </div>
            </div>

            {/* Primary Service Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/25 shadow-2xl">
                <Image
                  src={service.image_url}
                  alt={title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Scope of Work */}
          <section className="mb-14 p-6 sm:p-10 rounded-2xl border border-gold/20 bg-navy-mid/10">
            <h2 className="text-2xl font-bold text-white mb-6">
              {isEn ? "Scope of Work" : "نطاق الأعمال التفصيلي"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {scopeItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl bg-navy/70 border border-gold/15"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-cream/90 font-medium leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Execution Photos Gallery */}
          {galleryImages.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {isEn ? "Execution & Site Photos" : "صور من التنفيذ والمواقع"}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {galleryImages.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxUrl(url)}
                    className="group relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/15 hover:border-gold/50 transition-all text-start"
                  >
                    <Image
                      src={url}
                      alt={`${title} - ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Related Services */}
          {related.length > 0 && (
            <section className="border-t border-gold/15 pt-12">
              <h2 className="text-2xl font-bold text-white mb-6">
                {isEn ? "Related Services" : "خدمات ذات صلة"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((rel) => {
                  const relTitle = isEn ? rel.name_en : rel.name_ar;
                  const relDesc = isEn ? rel.short_desc_en : rel.short_desc_ar;
                  const relHref = isEn
                    ? `/en/services/${rel.slug}`
                    : `/services/${rel.slug}`;
                  return (
                    <Link
                      key={rel.id}
                      href={relHref}
                      className="p-6 rounded-2xl border border-gold/15 hover:border-gold/45 bg-navy-mid/10 hover:bg-navy-mid/20 transition-all group"
                    >
                      <span className="text-xs font-bold text-gold block mb-2">
                        {rel.code}
                      </span>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors">
                        {relTitle}
                      </h3>
                      <p className="text-xs text-cream/70 line-clamp-2 mb-4">
                        {relDesc}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-gold">
                        {isEn ? "View Service" : "استعرض الخدمة"}
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-navy border border-gold/30 text-white hover:text-gold"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative w-full max-w-4xl aspect-[16/10]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxUrl}
              alt={title}
              fill
              className="object-contain rounded-xl"
            />
          </div>
        </div>
      )}

      <Footer locale={locale} settings={settings} services={allServices} />
      <WhatsAppFloat whatsapp={settings.whatsapp} />
    </div>
  );
}
