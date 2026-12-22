"use client";

import React from "react";
import { PARTNERS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Image from "next/image";
import type { Locale } from "@/lib/types";

export default function Partners({ locale = "ar" }: { locale?: Locale }) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="partners"
      className="py-16 bg-navy relative border-y border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <ScrollReveal
            direction="up"
            className={`flex-shrink-0 ${
              locale === "en" ? "text-left" : "text-right"
            }`}
          >
            <span className="text-xs font-bold tracking-[3px] text-gold uppercase block mb-1">
              {copy.partnersLabel}
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              {copy.partnersTitle}
            </h3>
          </ScrollReveal>

          <div className="hidden md:block w-px h-16 bg-gold/15" />

          <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto flex-grow justify-end">
            {PARTNERS.map((partner, i) => (
              <ScrollReveal
                key={partner.name}
                direction="up"
                delay={i * 0.1}
                className="w-full sm:w-[280px]"
              >
                <div className="flex flex-col items-center justify-center p-6 bg-navy-mid/10 border border-gold/15 hover:border-gold/45 rounded-2xl hover:-translate-y-1 transition-all duration-300 shadow-lg group">
                  <div className="h-16 w-full flex items-center justify-center relative mb-4">
                    <Image
                      src={partner.logo}
                      alt={locale === "en" ? partner.nameEn : partner.name}
                      fill
                      sizes="150px"
                      className="object-contain brightness-95 group-hover:brightness-100 transition-all duration-500 transform group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors duration-300">
                      {locale === "en" ? partner.nameEn : partner.name}
                    </h4>
                    <p className="text-[11px] text-cream/55 mt-1">
                      {locale === "en"
                        ? partner.descriptionEn
                        : partner.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
