"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { NAV_LINKS, DEFAULT_SITE_SETTINGS, getNavHref } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import type { Locale, SiteSettings } from "@/lib/types";

interface NavbarProps {
  locale?: Locale;
  settings?: SiteSettings;
}

export default function Navbar({
  locale = "ar",
  settings = DEFAULT_SITE_SETTINGS,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "/en";
  const copy = UI_COPY[locale];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const handleScrollSpy = () => {
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      let currentSection = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            currentSection = `#${section}`;
          }
        }
      }

      if (window.scrollY < 200) {
        currentSection = NAV_LINKS[0].href;
      }

      if (currentSection) setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const quoteHref = locale === "en" ? "/en/quote" : "/quote";
  const companyName =
    locale === "en" ? settings.company_name_en : settings.company_name_ar;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-navy/95 backdrop-blur-xl border-b border-gold/15 shadow-lg"
          : "py-4 bg-navy/50 backdrop-blur-md border-b border-gold/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Logo locale={locale} companyName={companyName} />

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label={locale === "en" ? "Main Navigation" : "القائمة الرئيسية"}
          >
            {NAV_LINKS.map((link) => {
              const label = locale === "en" ? link.labelEn : link.label;
              const href = getNavHref(link.href, locale, isHome);
              const isActive = isHome && activeSection === link.href;
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={`nav-link text-sm font-medium tracking-wide whitespace-nowrap ${
                    isActive ? "active text-gold" : "text-cream/90 hover:text-gold"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <Link
              href={quoteHref}
              className="btn-gold !py-2.5 !px-5 text-sm whitespace-nowrap"
            >
              {copy.navConsult}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher locale={locale} />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center justify-center p-2.5 min-w-[44px] min-h-[44px] rounded-lg text-cream hover:text-gold hover:bg-white/5 transition-all duration-300 relative z-50"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-[9px]" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 pt-20 pb-[max(1.5rem,env(safe-area-inset-bottom))] bg-navy/98 backdrop-blur-2xl z-40 transition-all duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 translate-x-0"
            : locale === "en"
            ? "opacity-0 -translate-x-full pointer-events-none"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full justify-between p-6 overflow-y-auto">
          <nav className="flex flex-col gap-4 mt-4">
            {NAV_LINKS.map((link) => {
              const label = locale === "en" ? link.labelEn : link.label;
              const href = getNavHref(link.href, locale, isHome);
              const isActive = isHome && activeSection === link.href;
              return (
                <Link
                  key={link.href}
                  href={href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-bold tracking-wide py-2.5 border-b border-gold/10 transition-colors ${
                    locale === "en" ? "text-left" : "text-right"
                  } ${isActive ? "text-gold" : "text-cream hover:text-gold"}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-4 pt-6 border-t border-gold/15">
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              dir="ltr"
              className="text-center font-bold text-cream hover:text-gold text-base transition-colors"
            >
              {settings.phone_formatted || settings.phone}
            </a>
            <Link
              href={quoteHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-gold w-full text-center justify-center"
            >
              {copy.navConsult}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
