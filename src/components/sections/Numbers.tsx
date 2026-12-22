"use client";

import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { QUALITATIVE_PILLARS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Numbers({ locale = "ar" }: { locale?: Locale }) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="pillars"
      className="section-padding bg-navy-mid/10 relative overflow-hidden border-y border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal direction="up" className="flex flex-col items-center">
          <span className="section-label mb-2">{copy.pillarsLabel}</span>
          <h2 className="section-title text-white">
            {copy.pillarsTitle1}
            <span className="text-gradient-gold"> {copy.pillarsTitle2}</span>
          </h2>
          <p className="section-subtitle mt-2 text-cream/70 text-base max-w-2xl">
            {copy.pillarsSubtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {QUALITATIVE_PILLARS.map((pillar, i) => (
            <ScrollReveal
              key={pillar.key}
              direction="up"
              delay={i * 0.08}
              className="h-full"
            >
              <div className="h-full p-6 rounded-2xl border border-gold/15 hover:border-gold/45 bg-navy/85 hover:bg-navy-mid/20 transition-all duration-300 flex flex-col items-center text-center shadow-deep">
                <span className="inline-block text-xs font-bold text-gold bg-gold/10 border border-gold/30 px-3 py-1 rounded-full mb-4">
                  {locale === "en" ? pillar.badge_en : pillar.badge_ar}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  {locale === "en" ? pillar.title_en : pillar.title_ar}
                </h3>
                <p className="text-xs sm:text-sm text-cream/65 leading-relaxed">
                  {locale === "en" ? pillar.sub_en : pillar.sub_ar}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
