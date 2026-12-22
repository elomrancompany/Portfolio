"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { DEFAULT_SERVICES, DEFAULT_SITE_SETTINGS } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import QuotationForm from "@/components/sections/QuotationForm";
import type { Locale, ServiceItem, SiteSettings } from "@/lib/types";

interface ContactProps {
  locale?: Locale;
  services?: ServiceItem[];
  settings?: SiteSettings;
}

export default function Contact({
  locale = "ar",
  services = DEFAULT_SERVICES,
  settings = DEFAULT_SITE_SETTINGS,
}: ContactProps) {
  const copy = UI_COPY[locale];
  const address = locale === "en" ? settings.address_en : settings.address_ar;

  return (
    <section
      id="contact"
      className="section-padding bg-navy relative overflow-hidden border-t border-gold/10"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        <SectionHeader
          label={copy.contactLabel}
          title={copy.contactTitle}
          subtitle={copy.contactSubtitle}
          align="center"
          locale={locale}
          className="w-full text-center"
        />

        <div className="w-full max-w-3xl">
          <ScrollReveal direction="up" delay={0.1}>
            <QuotationForm
              locale={locale}
              services={services}
              settings={settings}
            />
          </ScrollReveal>
        </div>

        {/* Direct Contact Strip */}
        <div className="flex justify-center gap-6 sm:gap-8 mt-10 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-cream/75">
            <MapPin className="w-4 h-4 text-gold" />
            <span>{address}</span>
          </div>
          <a
            href={`tel:${settings.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm text-cream/75 hover:text-gold transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span dir="ltr">{settings.phone_formatted || settings.phone}</span>
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-2 text-sm text-cream/75 hover:text-gold transition-colors"
          >
            <Mail className="w-4 h-4 text-gold" />
            <span>{settings.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
