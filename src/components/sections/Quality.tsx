"use client";

import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Quality({ locale = "ar" }: { locale?: Locale }) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="quality"
      className="section-padding bg-navy relative overflow-hidden border-t border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <ScrollReveal
          direction="up"
          className={`flex flex-col ${
            locale === "en" ? "text-left" : "text-right"
          }`}
        >
          <div className="text-xs font-bold tracking-[3px] text-gold uppercase mb-3 flex items-center gap-3">
            {copy.qualityLabel}
            <span className="inline-block w-12 h-0.5 bg-gold-gradient" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-white mb-6">
            {copy.qualityTitle1}
            <br />
            <span className="text-gradient-gold">{copy.qualityTitle2}</span>
          </h2>

          <p className="text-base sm:text-lg text-cream/80 leading-relaxed mb-8">
            {copy.qualityDesc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {copy.qualityItems.map((item) => (
              <div
                key={item.title}
                className="quality-item flex items-start gap-4 p-4 border border-gold/15 bg-navy-mid/5 rounded-xl hover:border-gold/50 hover:bg-navy-mid/20 transition-all duration-300 group"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                <div
                  className={`flex flex-col ${
                    locale === "en" ? "text-left" : "text-right"
                  }`}
                >
                  <span className="text-sm font-bold text-white group-hover:text-gold transition-colors">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-cream/55 mt-0.5 font-semibold">
                    {item.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" className="relative">
          <div className="relative rounded-2xl overflow-hidden aspect-square group border border-gold/15 shadow-2xl">
            <Image
              src="/images/projects/footing-formwork.jpg"
              alt={
                locale === "en"
                  ? "EL OMRAN Site Quality and HSE Safety Standards"
                  : "معايير السلامة والجودة بموقع العمران للمقاولات"
              }
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover brightness-[0.78] transition-transform duration-700 group-hover:scale-105"
            />

            {/* Verified HSE Active Badge (Fixes 0% bug — Task 18) */}
            <div className="absolute top-6 left-6 bg-navy/95 backdrop-blur-md px-5 py-4 rounded-xl border border-gold/35 shadow-2xl text-center">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-gold tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>{copy.qualityBadgeTitle}</span>
              </div>
              <span className="text-2xl font-black text-white mt-1 block font-heading">
                {copy.qualityBadgeValue}
              </span>
              <span className="text-[11px] text-cream/70 block mt-0.5">
                {copy.qualityBadgeSub}
              </span>
            </div>

            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/40 opacity-70" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
