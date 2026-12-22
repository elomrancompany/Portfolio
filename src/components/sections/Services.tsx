"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DEFAULT_SERVICES } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Locale, ServiceItem } from "@/lib/types";

interface ServicesProps {
  locale?: Locale;
  services?: ServiceItem[];
}

export default function Services({
  locale = "ar",
  services = DEFAULT_SERVICES,
}: ServicesProps) {
  const copy = UI_COPY[locale];
  const quoteHref = locale === "en" ? "/en/quote" : "/quote";
  const ArrowIcon = locale === "en" ? ArrowRight : ArrowLeft;

  return (
    <section
      id="services"
      className="section-padding relative"
      style={{ background: "rgba(13,27,42,0.88)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 sm:mb-16 flex-wrap gap-6">
          <SectionHeader
            label={copy.servicesLabel}
            title={copy.servicesTitle}
            subtitle={copy.servicesSubtitle}
            locale={locale}
            className="mb-0 max-w-2xl"
          />
          <ScrollReveal direction="fade" delay={0.15}>
            <Link
              href={quoteHref}
              className="btn-outline !py-2.5 !px-5 text-sm whitespace-nowrap"
            >
              {copy.servicesConsultBtn}
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const title = locale === "en" ? service.name_en : service.name_ar;
            const desc =
              locale === "en" ? service.short_desc_en : service.short_desc_ar;
            const href =
              locale === "en"
                ? `/en/services/${service.slug}`
                : `/services/${service.slug}`;

            return (
              <ScrollReveal
                key={service.id}
                direction="up"
                delay={Math.min(i * 0.04, 0.35)}
                className="h-full"
              >
                <Link
                  href={href}
                  className="service-card relative overflow-hidden rounded-2xl group border border-gold/15 shadow-xl w-full flex flex-col justify-end transition-all duration-500 hover:border-gold/50 min-h-[260px] sm:min-h-[300px] h-full"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${service.image_url}')`,
                      filter: "brightness(0.58)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/15" />
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

                  <div
                    className={`relative z-10 p-6 flex flex-col ${
                      locale === "en" ? "text-left" : "text-right"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-gold tracking-widest font-heading">
                        {service.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold/90 group-hover:text-gold transition-colors">
                        {copy.servicesDetailsBtn}
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-gold transition-colors">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm text-cream/75 leading-relaxed line-clamp-3">
                      {desc}
                    </p>

                    <div className="service-line w-0 group-hover:w-12 h-[3px] bg-gold-gradient rounded-full mt-4 transition-all duration-500" />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
