"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Camera, Expand, PlayCircle, X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { DEFAULT_PROJECT_MEDIA } from "@/lib/data";
import {
  MEDIA_CATEGORIES,
  type Locale,
  type MediaCategory,
  type ProjectMediaItem,
} from "@/lib/types";

interface FieldGalleryProps {
  locale?: Locale;
  media?: ProjectMediaItem[];
}

export default function FieldGallery({
  locale = "ar",
  media = DEFAULT_PROJECT_MEDIA,
}: FieldGalleryProps) {
  const isEn = locale === "en";
  const [activeCategory, setActiveCategory] = useState<MediaCategory | "all">(
    "all"
  );
  const [lightboxItem, setLightboxItem] = useState<ProjectMediaItem | null>(
    null
  );

  const availableCategories = useMemo(() => {
    const used = new Set(media.map((m) => m.category));
    return MEDIA_CATEGORIES.filter((c) => used.has(c.key));
  }, [media]);

  const filtered = useMemo(() => {
    const ordered = [...media].sort(
      (a, b) => (a.stage_order || 99) - (b.stage_order || 99)
    );
    if (activeCategory === "all") return ordered;
    return ordered.filter((m) => m.category === activeCategory);
  }, [media, activeCategory]);

  const zomraHref = isEn ? "/en/projects/zomra-east" : "/projects/zomra-east";
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;

  return (
    <section
      id="field-gallery"
      className="section-padding relative border-t border-gold/10"
      style={{ background: "rgba(13,27,42,0.96)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            label={isEn ? "Live Site Documentation" : "توثيق ميداني من المواقع"}
            title={
              isEn
                ? "Real Construction Field Gallery"
                : "لقطات حقيقية من مواقع التنفيذ"
            }
            subtitle={
              isEn
                ? "Explore verified on-site photography across excavation, steel reinforcement, formwork carpentry, and concrete casting."
                : "صور ميدانية فعلية توثق أعمال الحفر وحديد التسليح والشدات والنجارة وصب الخرسانة بالمواقع."
            }
            locale={locale}
            className="mb-0 max-w-2xl"
          />

          <ScrollReveal direction="fade" delay={0.1}>
            <Link
              href={zomraHref}
              className="btn-outline !py-2.5 !px-5 text-sm whitespace-nowrap min-h-[44px]"
            >
              <Camera className="w-4 h-4" />
              <span>
                {isEn
                  ? "Full Zomra East Gallery"
                  : "معرض مشروع Zomra East الكامل"}
              </span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Filter Pills (horizontal scroll friendly on iPhone/Android) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border whitespace-nowrap min-h-[40px] transition-all ${
              activeCategory === "all"
                ? "bg-gold text-navy border-gold shadow"
                : "bg-navy-mid/15 text-cream/85 border-gold/20 hover:border-gold/50"
            }`}
          >
            {isEn ? "All Photos" : "كل الصور"} ({media.length})
          </button>

          {availableCategories.map((cat) => {
            const count = media.filter((m) => m.category === cat.key).length;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border whitespace-nowrap min-h-[40px] transition-all ${
                  activeCategory === cat.key
                    ? "bg-gold text-navy border-gold shadow"
                    : "bg-navy-mid/15 text-cream/85 border-gold/20 hover:border-gold/50"
                }`}
              >
                {isEn ? cat.label_en : cat.label_ar} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((item, idx) => {
            const cat = MEDIA_CATEGORIES.find((c) => c.key === item.category);
            const caption = isEn ? item.caption_en : item.caption_ar;
            const alt = isEn
              ? item.alt_en || item.caption_en
              : item.alt_ar || item.caption_ar;

            return (
              <ScrollReveal
                key={item.id}
                direction="up"
                delay={Math.min(idx * 0.04, 0.24)}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-gold/15 hover:border-gold/55 bg-navy shadow-xl transition-all duration-300 text-start focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  {item.media_type === "video" ? (
                    <div className="w-full h-full relative">
                      <video
                        src={item.media_url}
                        className="w-full h-full object-cover"
                        muted
                        playsInline
                      />
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <PlayCircle className="w-12 h-12 text-gold" />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={item.media_url}
                      alt={alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent opacity-90" />

                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-navy/90 border border-gold/35 text-[10px] font-bold text-gold">
                      {cat ? (isEn ? cat.label_en : cat.label_ar) : item.category}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-navy/80 border border-gold/25 flex items-center justify-center text-gold opacity-85 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div
                    className={`absolute bottom-0 right-0 left-0 p-4 ${
                      isEn ? "text-left" : "text-right"
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2">
                      {caption}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Responsive Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-navy border border-gold/40 text-white hover:text-gold min-w-[44px] min-h-[44px] flex items-center justify-center z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl w-full bg-navy border border-gold/30 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-black">
              {lightboxItem.media_type === "video" ? (
                <video
                  src={lightboxItem.media_url}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <Image
                  src={lightboxItem.media_url}
                  alt={isEn ? lightboxItem.alt_en : lightboxItem.alt_ar}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-cream/95">
                {isEn ? lightboxItem.caption_en : lightboxItem.caption_ar}
              </p>
              {lightboxItem.captured_date && (
                <span className="text-xs font-bold text-gold">
                  {lightboxItem.captured_date}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
