"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import SocialIcons from "@/components/ui/SocialIcons";
import {
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  NAV_LINKS,
  getNavHref,
} from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import type { Locale, ServiceItem, SiteSettings } from "@/lib/types";

interface FooterProps {
  locale?: Locale;
  settings?: SiteSettings;
  services?: ServiceItem[];
}

export default function Footer({
  locale = "ar",
  settings = DEFAULT_SITE_SETTINGS,
  services = DEFAULT_SERVICES,
}: FooterProps) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "/en";
  const copy = UI_COPY[locale];

  const companyName =
    locale === "en" ? settings.company_name_en : settings.company_name_ar;
  const address = locale === "en" ? settings.address_en : settings.address_ar;
  const quoteHref = locale === "en" ? "/en/quote" : "/quote";

  return (
    <footer className="bg-navy border-t border-gold/15 pt-12 md:pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <Logo locale={locale} companyName={companyName} />
            <p className="text-xs md:text-sm text-cream/70 leading-[1.9] mt-4 max-w-[290px]">
              {copy.footerDesc}
            </p>
            <SocialIcons
              facebookUrl={settings.facebook_url}
              instagramUrl={settings.instagram_url}
              emailAddress={settings.email}
              whatsappNumber={settings.whatsapp}
              className="flex gap-2.5 mt-5"
              iconClassName="w-9 h-9 border border-gold/20 rounded-lg flex items-center justify-center text-cream/70 hover:border-gold hover:text-gold hover:bg-gold/10 transition-all duration-300"
            />
          </div>

          {/* Quick links */}
          <div>
            <div className="text-sm font-black text-white mb-4 pb-2 border-b border-gold/15 relative">
              {copy.footerQuickLinks}
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getNavHref(link.href, locale, isHome)}
                    className="text-xs md:text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {locale === "en" ? link.labelEn : link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={locale === "en" ? "/en/projects/zomra-east" : "/projects/zomra-east"}
                  className="text-xs md:text-sm text-gold hover:text-gold-light font-semibold transition-colors"
                >
                  {locale === "en" ? "Zomra East Project" : "مشروع Zomra East"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-sm font-black text-white mb-4 pb-2 border-b border-gold/15 relative">
              {copy.footerServices}
            </div>
            <ul className="space-y-2.5">
              {services.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <Link
                    href={
                      locale === "en"
                        ? `/en/services/${s.slug}`
                        : `/services/${s.slug}`
                    }
                    className="text-xs md:text-sm text-cream/70 hover:text-gold transition-colors"
                  >
                    {locale === "en" ? s.name_en : s.name_ar}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-sm font-black text-white mb-4 pb-2 border-b border-gold/15 relative">
              {copy.footerContact}
            </div>
            <div className="space-y-2.5 mb-5">
              <div className="text-xs md:text-sm text-cream/75">{address}</div>
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                dir="ltr"
                className="block text-xs md:text-sm text-cream/75 hover:text-gold transition-colors w-fit"
              >
                {settings.phone_formatted || settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="block text-xs md:text-sm text-cream/75 hover:text-gold transition-colors break-all"
              >
                {settings.email}
              </a>
              <div className="text-xs md:text-sm text-cream/65">
                {settings.website}
              </div>
            </div>

            <Link
              href={quoteHref}
              className="btn-gold w-full justify-center !py-2.5 text-xs"
            >
              {copy.navConsult}
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} {companyName}. {copy.footerRights}
          </p>
          <div className="flex items-center gap-4 text-xs text-cream/45">
            <span>
              EL OMRAN General Contracting — EST. {settings.established}
            </span>
            <Link
              href="/admin"
              className="hover:text-gold transition-colors underline underline-offset-4"
            >
              {locale === "en" ? "Admin Portal" : "بوابة الإدارة"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
