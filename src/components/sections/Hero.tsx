"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { DEFAULT_SITE_SETTINGS, QUALITATIVE_PILLARS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import type { Locale, SiteSettings } from "@/lib/types";

const PillarIcon = ({
  icon,
  className = "w-5 h-5 text-gold",
}: {
  icon: string;
  className?: string;
}) => {
  switch (icon) {
    case "building":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      );
    case "layers":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      );
    case "check":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "handshake":
    default:
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
  }
};

export default function Hero({
  locale = "ar",
  settings = DEFAULT_SITE_SETTINGS,
}: {
  locale?: Locale;
  settings?: SiteSettings;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const copy = UI_COPY[locale];

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 70]);
  const overlayOpacity = useTransform(scrollY, [0, 400], [0.84, 0.95]);

  const quoteHref = locale === "en" ? "/en/quote" : "/quote";
  const zomraHref = locale === "en" ? "/en/projects/zomra-east" : "/projects/zomra-east";

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/projects/concrete-night.png')`,
          y: bgY,
          scale: 1.06,
        }}
      />

      {/* Dark overlay */}
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{
          opacity: overlayOpacity,
          background:
            "linear-gradient(135deg, rgba(13,27,42,0.94) 0%, rgba(13,27,42,0.82) 55%, rgba(13,27,42,0.72) 100%)",
        }}
      />

      {/* Subtle gold architectural grid */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(196,154,90,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(196,154,90,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container-custom relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 pt-28 pb-20 lg:py-0 min-h-screen">
        {/* Brand Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col max-w-2xl w-full ${
            locale === "en" ? "text-left" : "text-right"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 mb-6">
            <span
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider text-gold border border-gold/30"
              style={{
                background: "rgba(196,154,90,0.08)",
                backdropFilter: "blur(12px)",
              }}
            >
              <span className="pulse-dot w-2 h-2 bg-gold rounded-full" />
              {copy.heroBadge} {settings.established}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.12] text-white mb-5">
            <span className="block">{copy.heroTitle1}</span>
            <span className="block text-gradient-gold font-extrabold">
              {copy.heroTitle2}
            </span>
            <span className="block">{copy.heroTitle3}</span>
          </h1>

          <p className="text-base sm:text-xl text-cream/80 leading-relaxed mb-8 max-w-xl">
            {copy.heroSubtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={zomraHref} className="btn-gold text-[15px] justify-center">
              {locale === "en" ? "Zomra East Project" : "مشروع Zomra East"}
            </Link>
            <Link
              href={quoteHref}
              className="btn-outline text-[15px] justify-center"
              style={{
                color: "rgba(230,232,236,0.92)",
                borderColor: "rgba(230,232,236,0.28)",
              }}
            >
              {copy.heroCtaQuote}
            </Link>
          </div>

          {/* Verified Partner Strip */}
          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gold/15">
            <p className="text-xs sm:text-sm text-cream/70 font-medium">
              {copy.heroTrustPrefix}{" "}
              <span className="text-gold font-bold">
                {locale === "en" ? "Concord" : "كونكورد"}
              </span>{" "}
              {copy.heroTrustAnd}{" "}
              <span className="text-gold font-bold">
                {locale === "en" ? "El Soadaa Group" : "السعود جروب"}
              </span>{" "}
              {copy.heroTrustSuffix}
            </p>
          </div>
        </motion.div>

        {/* Right/Left: Verified Qualitative Pillars (Replaces zero-bug counters — Task 18) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[360px] flex flex-col gap-3.5"
        >
          {QUALITATIVE_PILLARS.map((pillar) => (
            <div
              key={pillar.key}
              className="group relative flex items-center gap-4 px-5 py-4 rounded-2xl border border-gold/20 hover:border-gold/45 transition-all duration-300 overflow-hidden"
              style={{
                background: "rgba(13,27,42,0.72)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                style={{ background: "rgba(196,154,90,0.14)" }}
              >
                <PillarIcon icon={pillar.icon} />
              </div>

              <div
                className={`flex flex-col flex-1 ${
                  locale === "en" ? "text-left" : "text-right"
                }`}
              >
                <span className="text-sm font-bold text-white leading-snug">
                  {locale === "en" ? pillar.title_en : pillar.title_ar}
                </span>
                <span className="text-xs text-cream/65 mt-0.5 leading-snug">
                  {locale === "en" ? pillar.sub_en : pillar.sub_ar}
                </span>
              </div>

              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 whitespace-nowrap">
                {locale === "en" ? pillar.badge_en : pillar.badge_ar}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
