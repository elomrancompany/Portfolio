"use client";

import React from "react";
import { PROCESS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Locale } from "@/lib/types";

export default function Process({ locale = "ar" }: { locale?: Locale }) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="process"
      className="section-padding bg-navy relative border-t border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label={copy.processLabel}
          title={copy.processTitle}
          subtitle={copy.processSubtitle}
          align="center"
          locale={locale}
          className="max-w-3xl"
        />

        {/* Single responsive grid (Task 18: eliminates duplicate mobile/desktop DOM rendering) */}
        <div className="relative mt-14">
          <div className="hidden lg:block absolute top-[28px] right-[10%] left-[10%] h-[2px] bg-gradient-to-l from-transparent via-gold/40 to-transparent z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {PROCESS.map((step, i) => (
              <ScrollReveal
                key={step.step}
                direction="up"
                delay={i * 0.08}
                className="flex flex-col items-center text-center gap-3 p-5 lg:p-2 rounded-2xl bg-navy-mid/10 lg:bg-transparent border border-gold/10 lg:border-0 group"
              >
                <div className="w-14 h-14 bg-navy border-2 border-gold rounded-full flex items-center justify-center text-lg font-black text-gold transition-all duration-300 group-hover:bg-gold-gradient group-hover:text-navy group-hover:scale-105 shadow-lg font-heading">
                  {step.step}
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-gold transition-colors">
                  {locale === "en" ? step.titleEn : step.title}
                </h4>
                <p className="text-xs sm:text-sm text-cream/70 leading-relaxed max-w-[240px]">
                  {locale === "en" ? step.descEn : step.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
