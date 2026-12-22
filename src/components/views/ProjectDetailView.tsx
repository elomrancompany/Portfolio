"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Layers,
  MapPin,
  MessageCircle,
  PlayCircle,
  X,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { getScopeStatusLabel, getStatusLabel } from "@/lib/i18n";
import {
  MEDIA_CATEGORIES,
  type Locale,
  type MediaCategory,
  type ProjectItem,
  type ProjectMediaItem,
  type ServiceItem,
  type SiteSettings,
} from "@/lib/types";

interface ProjectDetailViewProps {
  locale: Locale;
  project: ProjectItem;
  allServices: ServiceItem[];
  settings: SiteSettings;
}

export default function ProjectDetailView({
  locale,
  project,
  allServices,
  settings,
}: ProjectDetailViewProps) {
  const isEn = locale === "en";
  const [activeCategory, setActiveCategory] = useState<MediaCategory | "all">(
    "all"
  );
  const [selectedMedia, setSelectedMedia] = useState<ProjectMediaItem | null>(
    null
  );

  const name = isEn ? project.name_en : project.name_ar;
  const subName = isEn ? project.sub_name_en : project.sub_name_ar;
  const location = isEn ? project.location_en : project.location_ar;
  const category = isEn ? project.category_en : project.category_ar;
  const contractor = isEn ? project.contractor_en : project.contractor_ar;
  const scopeSummary = isEn
    ? project.scope_summary_en
    : project.scope_summary_ar;

  const scopeItems = useMemo(() => project.scope_items || [], [project.scope_items]);
  const mediaItems = useMemo(() => project.media || [], [project.media]);
  const updates = useMemo(() => project.updates || [], [project.updates]);

  const filteredMedia = useMemo(() => {
    const ordered = [...mediaItems].sort(
      (a, b) => (a.stage_order || 99) - (b.stage_order || 99)
    );
    if (activeCategory === "all") return ordered;
    return ordered.filter((m) => m.category === activeCategory);
  }, [mediaItems, activeCategory]);

  const homeHref = isEn ? "/en" : "/";
  const projectsAnchor = isEn ? "/en#projects" : "/#projects";
  const quoteHref = isEn ? "/en/quote" : "/quote";

  const waMsg = isEn
    ? `Hello EL OMRAN Team, I would like to inquire regarding project: ${project.name_en}`
    : `مرحباً فريق شركة العمران، أرغب في الاستفسار بخصوص مشروع: ${project.name_ar}`;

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
              href={projectsAnchor}
              className="hover:text-gold transition-colors"
            >
              {isEn ? "Projects" : "المشروعات"}
            </Link>
            <span>/</span>
            <span className="text-gold font-semibold">{name}</span>
          </nav>

          {/* Project Overview Card */}
          <section className="rounded-3xl overflow-hidden border border-gold/25 bg-navy-mid/10 mb-14 shadow-2xl">
            <div className="relative h-[280px] sm:h-[380px] w-full">
              <Image
                src={project.image_url}
                alt={name}
                fill
                sizes="100vw"
                className="object-cover brightness-[0.55]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
              <div className="absolute bottom-6 right-6 left-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex bg-gold text-navy text-xs font-bold px-3.5 py-1 rounded-full mb-3">
                    {getStatusLabel(project.status, locale)}
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                    {name}
                  </h1>
                  {subName && (
                    <p className="text-sm sm:text-base text-gold font-semibold mt-1">
                      {subName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Required Project Metadata Grid (Task 09) */}
            <div className="p-6 sm:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-navy/80 border border-gold/15">
                  <div className="flex items-center gap-2 text-xs text-gold font-bold mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>{isEn ? "Project Location" : "موقع المشروع"}</span>
                  </div>
                  <div className="text-sm font-bold text-white">{location}</div>
                </div>

                <div className="p-4 rounded-xl bg-navy/80 border border-gold/15">
                  <div className="flex items-center gap-2 text-xs text-gold font-bold mb-1">
                    <Layers className="w-4 h-4" />
                    <span>{isEn ? "Project Category" : "تصنيف المشروع"}</span>
                  </div>
                  <div className="text-sm font-bold text-white">{category}</div>
                </div>

                <div className="p-4 rounded-xl bg-navy/80 border border-gold/15">
                  <div className="flex items-center gap-2 text-xs text-gold font-bold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>{isEn ? "Project Status" : "حالة المشروع"}</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {getStatusLabel(project.status, locale)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-navy/80 border border-gold/15">
                  <div className="flex items-center gap-2 text-xs text-gold font-bold mb-1">
                    <Building2 className="w-4 h-4" />
                    <span>{isEn ? "Contractor" : "المقاول المنفذ"}</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {contractor}
                  </div>
                </div>
              </div>

              {/* Scope Description strictly describing El Omran works */}
              <div className="border-t border-gold/15 pt-6">
                <h2 className="text-lg font-bold text-gold mb-2">
                  {isEn
                    ? "EL OMRAN Scope Description"
                    : "وصف نطاق أعمال شركة العمران بالمشروع"}
                </h2>
                <p className="text-sm sm:text-base text-cream/85 leading-relaxed max-w-4xl">
                  {scopeSummary}
                </p>
              </div>
            </div>
          </section>

          {/* TASK 10 — Dynamic Scope of Work */}
          {scopeItems.length > 0 && (
            <section className="mb-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold tracking-widest text-gold uppercase block mb-1">
                    {isEn ? "Contracted Works" : "نطاق التعاقد والتنفيذ"}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {isEn ? "Scope of Work" : "نطاق الأعمال (Scope of Work)"}
                  </h2>
                </div>
                <p className="text-xs text-cream/65 max-w-md">
                  {isEn
                    ? "Items are marked as Executed only after formal site confirmation by EL OMRAN management."
                    : "ملاحظة: لا يتم تمييز أي بند كمنفذ فعلياً إلا بعد تأكيد تنفيذه واعتماده ميدانياً من إدارة شركة العمران."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {scopeItems.map((item) => {
                  // Enforce Task 10 rule: never show unconfirmed item as executed
                  const displayStatus = item.confirmed_executed
                    ? "confirmed_executed"
                    : item.status === "confirmed_executed"
                    ? "contracted_pending"
                    : item.status;

                  const statusStyles =
                    displayStatus === "confirmed_executed"
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
                      : displayStatus === "in_progress"
                      ? "bg-gold/15 text-gold border-gold/40"
                      : "bg-navy-mid/25 text-cream/70 border-gold/15";

                  return (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl border border-gold/15 bg-navy-mid/10 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-base font-bold text-white">
                            {isEn ? item.title_en : item.title_ar}
                          </h3>
                          {displayStatus === "confirmed_executed" && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-cream/70 leading-relaxed">
                          {isEn ? item.description_en : item.description_ar}
                        </p>
                      </div>

                      <span
                        className={`inline-block w-fit text-[11px] font-bold px-3 py-1 rounded-full border ${statusStyles}`}
                      >
                        {getScopeStatusLabel(displayStatus, locale)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* TASK 11 & 19 — Categorized Project Progress Gallery (Images + Videos) */}
          <section className="mb-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-gold uppercase block mb-1">
                  {isEn ? "Site Documentation" : "توثيق مراحل التنفيذ"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  {isEn
                    ? "Project Progress Gallery"
                    : "معرض صور وفيديوهات تقدم المشروع"}
                </h2>
              </div>
            </div>

            {/* Category Filters (8 Construction Stages) */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  activeCategory === "all"
                    ? "bg-gold text-navy border-gold"
                    : "bg-navy-mid/15 text-cream/80 border-gold/15 hover:border-gold/45"
                }`}
              >
                {isEn ? "All Stages" : "كل المراحل"} ({mediaItems.length})
              </button>
              {MEDIA_CATEGORIES.map((cat) => {
                const count = mediaItems.filter(
                  (m) => m.category === cat.key
                ).length;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      activeCategory === cat.key
                        ? "bg-gold text-navy border-gold"
                        : "bg-navy-mid/15 text-cream/80 border-gold/15 hover:border-gold/45"
                    }`}
                  >
                    {isEn ? cat.label_en : cat.label_ar} ({count})
                  </button>
                );
              })}
            </div>

            {filteredMedia.length === 0 ? (
              <div className="p-10 rounded-2xl border border-gold/15 bg-navy-mid/10 text-center text-sm text-cream/65">
                {isEn
                  ? "No approved media uploaded yet for this stage. Add photos or videos anytime from the Admin Dashboard."
                  : "لا توجد صور أو فيديوهات معتمدة لهذه المرحلة حالياً — يمكن إضافتها مباشرة من لوحة التحكم دون تعديل الكود."}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMedia.map((item) => {
                  const catInfo = MEDIA_CATEGORIES.find(
                    (c) => c.key === item.category
                  );
                  const caption = isEn ? item.caption_en : item.caption_ar;
                  const alt = isEn
                    ? item.alt_en || item.caption_en || name
                    : item.alt_ar || item.caption_ar || name;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl overflow-hidden border border-gold/15 bg-navy-mid/10 hover:border-gold/45 transition-all flex flex-col"
                    >
                      <div
                        className="relative aspect-[16/10] bg-black/40 cursor-pointer group"
                        onClick={() => setSelectedMedia(item)}
                      >
                        {item.media_type === "video" ? (
                          <div className="w-full h-full flex items-center justify-center relative">
                            <video
                              src={item.media_url}
                              className="w-full h-full object-cover"
                              muted
                              playsInline
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <PlayCircle className="w-12 h-12 text-gold" />
                            </div>
                          </div>
                        ) : (
                          <Image
                            src={item.media_url}
                            alt={alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-navy/90 border border-gold/30 text-[10px] font-bold text-gold">
                          {catInfo
                            ? isEn
                              ? catInfo.label_en
                              : catInfo.label_ar
                            : item.category}
                        </span>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <p className="text-xs sm:text-sm text-cream/85 leading-relaxed">
                          {caption}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-cream/55 border-t border-gold/10 pt-2.5">
                          <span>{item.captured_date || "—"}</span>
                          <a
                            href={item.media_url}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-gold hover:underline"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{isEn ? "Download" : "تحميل"}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* TASK 12 — Project Progress Updates Timeline */}
          {updates.length > 0 && (
            <section className="mb-14">
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
                {isEn
                  ? "Project Progress Updates"
                  : "سجل تحديثات حالة المشروع ومراحل التنفيذ"}
              </h2>
              <div className="space-y-4">
                {updates.map((upd) => (
                  <div
                    key={upd.id}
                    className="p-5 sm:p-6 rounded-2xl border border-gold/15 bg-navy-mid/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-gold">
                          <Calendar className="w-3.5 h-3.5" />
                          {upd.update_date}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gold/15 border border-gold/30 text-gold">
                          {getStatusLabel(upd.status, locale)}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {isEn ? upd.title_en : upd.title_ar}
                      </h3>
                      <p className="text-xs sm:text-sm text-cream/75 leading-relaxed">
                        {isEn ? upd.description_en : upd.description_ar}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA Footer Banner */}
          <section className="p-8 rounded-3xl border border-gold/25 bg-gradient-to-br from-navy-light/30 to-navy text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
              {isEn
                ? "Planning a Similar Construction Package?"
                : "هل لديك مشروع مماثل وتبحث عن مقاول موثوق؟"}
            </h2>
            <p className="text-sm text-cream/75 mb-6 max-w-2xl mx-auto">
              {isEn
                ? "Request a customized technical and commercial quotation from EL OMRAN General Contracting."
                : "أرسل تفاصيل مشروعك وسيقوم فريقنا الهندسي بإعداد دراسة وعرض سعر متكامل."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href={quoteHref} className="btn-gold text-sm">
                <FileText className="w-4 h-4" />
                <span>
                  {isEn ? "Request a Quotation" : "اطلب عرض سعر الآن"}
                </span>
              </Link>
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  waMsg
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isEn ? "WhatsApp Inquiry" : "تواصل عبر واتساب"}</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Media Lightbox */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedMedia(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-navy border border-gold/30 text-white hover:text-gold"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full bg-navy border border-gold/25 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              {selectedMedia.media_type === "video" ? (
                <video
                  src={selectedMedia.media_url}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <Image
                  src={selectedMedia.media_url}
                  alt={
                    isEn ? selectedMedia.alt_en : selectedMedia.alt_ar
                  }
                  fill
                  className="object-contain"
                />
              )}
            </div>
            <div className="p-4 flex items-center justify-between gap-4">
              <p className="text-sm text-cream/90">
                {isEn ? selectedMedia.caption_en : selectedMedia.caption_ar}
              </p>
              <span className="text-xs text-gold whitespace-nowrap">
                {selectedMedia.captured_date}
              </span>
            </div>
          </div>
        </div>
      )}

      <Footer locale={locale} settings={settings} services={allServices} />
      <WhatsAppFloat whatsapp={settings.whatsapp} />
    </div>
  );
}
