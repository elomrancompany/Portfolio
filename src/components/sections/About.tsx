"use client";

import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";
import { DEFAULT_SITE_SETTINGS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import type { Locale, SiteSettings } from "@/lib/types";

const ValueIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "vision":
      return (
        <svg className="w-6 h-6 text-gold mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      );
    case "mission":
      return (
        <svg className="w-6 h-6 text-gold mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      );
    case "quality":
    default:
      return (
        <svg className="w-6 h-6 text-gold mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      );
  }
};

export default function About({
  locale = "ar",
  settings = DEFAULT_SITE_SETTINGS,
}: {
  locale?: Locale;
  settings?: SiteSettings;
}) {
  const copy = UI_COPY[locale];
  const summary =
    locale === "en" ? settings.about_summary_en : settings.about_summary_ar;

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ background: "rgba(13,27,42,0.92)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Dual Editorial Site Collage */}
        <ScrollReveal direction="up" className="relative order-2 lg:order-1">
          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
            <div className="col-span-7 relative rounded-2xl overflow-hidden aspect-[4/5] group border border-gold/20 shadow-2xl">
              <Image
                src="/images/projects/deep-foundation-rebar.jpg"
                alt={
                  locale === "en"
                    ? "EL OMRAN Deep Foundation & Steel Reinforcement"
                    : "أعمال الحفر العميق وحديد التسليح - شركة العمران"
                }
                fill
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="object-cover brightness-[0.82] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 left-4">
                <span className="inline-block text-[10px] sm:text-xs font-bold text-gold bg-navy/90 border border-gold/30 px-2.5 py-1 rounded-lg">
                  {locale === "en"
                    ? "Foundations & Rebar"
                    : "الأساسات وحديد التسليح"}
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <div className="relative flex-1 rounded-2xl overflow-hidden min-h-[160px] group border border-gold/20 shadow-xl">
                <Image
                  src="/images/projects/night-slab-pump.jpg"
                  alt={
                    locale === "en"
                      ? "Night Concrete Casting Operations"
                      : "أعمال الصب الليلي ومضخات الخرسانة"
                  }
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover brightness-[0.85] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="bg-navy/95 backdrop-blur-md border border-gold/35 text-gold p-4 sm:p-5 rounded-2xl text-center shadow-xl">
                <div className="text-2xl sm:text-3xl font-black leading-none font-heading">
                  {settings.established}
                </div>
                <div className="text-[11px] font-bold tracking-wide mt-1.5 text-cream/85">
                  {copy.aboutSince}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Text & Value Cards */}
        <ScrollReveal
          direction="up"
          className={`order-1 lg:order-2 flex flex-col ${
            locale === "en" ? "text-left" : "text-right"
          }`}
        >
          <div className="text-xs font-bold tracking-[3px] text-gold uppercase mb-3 flex items-center gap-3">
            {copy.aboutLabel}
            <span className="inline-block w-12 h-0.5 bg-gold-gradient" />
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black leading-tight text-white mb-5">
            {copy.aboutTitle1}
            <br />
            <span className="text-gradient-gold">{copy.aboutTitle2}</span>
          </h2>

          <p className="text-sm sm:text-lg text-cream/85 leading-relaxed mb-4">
            {summary}
          </p>

          <p className="text-sm sm:text-base text-cream/70 leading-relaxed mb-7">
            {locale === "en"
              ? "From strategic national developments with Concord Engineering & Contracting and coastal works with El Soadaa Group to ongoing civil and finishing packages at Zomra East in New Cairo, we uphold strict drawing compliance and site supervision."
              : "نواصل تقديم حلول مقاولات متكاملة بالتعاون مع كبرى شركات التطوير والمقاولات في مصر، ومن أحدث مواقعنا الجارية تنفيذ حزمة الأعمال المدنية والإنشائية والتشطيبات بمشروع Zomra East في القاهرة الجديدة."}
          </p>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {copy.aboutValues.map((item) => (
              <div
                key={item.key}
                className="p-3 sm:p-4 border border-gold/15 bg-navy-mid/10 rounded-xl text-center hover:border-gold/50 hover:bg-navy-mid/25 transition-all duration-300 shadow-lg group"
              >
                <ValueIcon type={item.key} />
                <span className="text-[11px] sm:text-sm font-bold text-gold group-hover:text-gold-light">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
