"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowLeft, ArrowRight } from "lucide-react";
import { DEFAULT_PROJECTS } from "@/lib/data";
import { getStatusLabel, UI_COPY } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Locale, ProjectItem } from "@/lib/types";

interface ProjectsProps {
  locale?: Locale;
  projects?: ProjectItem[];
}

export default function Projects({
  locale = "ar",
  projects = DEFAULT_PROJECTS,
}: ProjectsProps) {
  const copy = UI_COPY[locale];
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);
  const quoteHref = locale === "en" ? "/en/quote" : "/quote";
  const ArrowIcon = locale === "en" ? ArrowRight : ArrowLeft;

  const projectHref = (slug: string) =>
    locale === "en" ? `/en/projects/${slug}` : `/projects/${slug}`;

  return (
    <section
      id="projects"
      className="section-padding relative border-t border-gold/10"
      style={{ background: "rgba(13,27,42,0.92)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 sm:mb-16 flex-wrap gap-6">
          <SectionHeader
            label={copy.projectsLabel}
            title={copy.projectsTitle}
            subtitle={copy.projectsSubtitle}
            locale={locale}
            className="mb-0 max-w-2xl"
          />
          <ScrollReveal direction="fade" delay={0.15}>
            <Link
              href={quoteHref}
              className="btn-outline !py-2.5 !px-5 text-sm whitespace-nowrap"
            >
              {copy.projectsPartnerBtn}
            </Link>
          </ScrollReveal>
        </div>

        {/* Featured Project(s) */}
        {featured.map((project) => {
          const name = locale === "en" ? project.name_en : project.name_ar;
          const sub =
            locale === "en" ? project.sub_name_en : project.sub_name_ar;
          const loc =
            locale === "en" ? project.location_en : project.location_ar;
          const cat =
            locale === "en" ? project.category_en : project.category_ar;
          const scope =
            locale === "en"
              ? project.scope_summary_en
              : project.scope_summary_ar;

          return (
            <ScrollReveal key={project.id} direction="up" className="mb-8">
              <Link
                href={projectHref(project.slug)}
                className="project-card relative overflow-hidden rounded-2xl group border border-gold/25 bg-navy shadow-2xl flex flex-col justify-end min-h-[420px] lg:min-h-[480px] transition-all duration-300 hover:border-gold/60"
              >
                <Image
                  src={project.image_url}
                  alt={name}
                  fill
                  sizes="100vw"
                  className="object-cover brightness-[0.42] transition-all duration-700 group-hover:brightness-[0.52] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-transparent z-[1]" />

                <div
                  className={`relative z-10 p-6 sm:p-10 ${
                    locale === "en" ? "text-left" : "text-right"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="inline-flex bg-gold text-navy text-xs font-bold px-3.5 py-1 rounded-full">
                      {copy.projectFeaturedBadge}
                    </span>
                    <span className="inline-flex bg-gold/15 border border-gold/40 text-gold text-xs font-bold px-3.5 py-1 rounded-full">
                      {getStatusLabel(project.status, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-cream/80 bg-navy/70 border border-gold/20 px-3 py-1 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {loc}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-2 leading-tight group-hover:text-gold transition-colors">
                    {name}
                  </h3>
                  <div className="text-sm text-gold font-bold mb-3">
                    {cat} {sub ? `— ${sub}` : ""}
                  </div>
                  <p className="text-sm sm:text-base text-cream/80 leading-relaxed mb-6 max-w-3xl">
                    {scope}
                  </p>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-gold group-hover:translate-x-1 transition-transform">
                    {copy.projectViewBtn}
                    <ArrowIcon className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}

        {/* Secondary Projects Grid */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondary.map((project, i) => {
              const name = locale === "en" ? project.name_en : project.name_ar;
              const loc =
                locale === "en" ? project.location_en : project.location_ar;
              const client =
                locale === "en" ? project.client_en : project.client_ar;

              return (
                <ScrollReveal key={project.id} direction="up" delay={i * 0.08}>
                  <Link
                    href={projectHref(project.slug)}
                    className="project-card relative overflow-hidden rounded-2xl group border border-gold/15 bg-navy shadow-xl flex flex-col justify-end min-h-[300px] h-full transition-all duration-300 hover:border-gold/45"
                  >
                    <Image
                      src={project.image_url}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover brightness-[0.45] transition-all duration-700 group-hover:brightness-[0.55] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-transparent z-[1]" />

                    <div
                      className={`relative z-10 p-6 ${
                        locale === "en" ? "text-left" : "text-right"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex bg-gold/20 border border-gold/40 text-gold text-[11px] font-bold px-3 py-0.5 rounded-full">
                          {getStatusLabel(project.status, locale)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-cream/75">
                          <MapPin className="w-3 h-3 text-gold" />
                          {loc}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-white mb-1.5 leading-snug group-hover:text-gold transition-colors">
                        {name}
                      </h3>
                      {client && (
                        <div className="text-xs text-gold/90 font-semibold mb-3">
                          {client}
                        </div>
                      )}

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold pt-2">
                        {copy.projectViewBtn}
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
