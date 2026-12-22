"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import type { Locale } from "@/lib/types";

export default function LanguageSwitcher({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const pathname = usePathname() || "/";

  const targetHref =
    locale === "ar"
      ? pathname === "/"
        ? "/en"
        : `/en${pathname}`
      : pathname.replace(/^\/en/, "") || "/";

  return (
    <Link
      href={targetHref}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold/25 bg-navy/60 hover:border-gold hover:bg-gold/10 text-xs font-bold text-gold transition-all duration-300 ${className}`}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      <Globe className="w-3.5 h-3.5" />
      <span>{locale === "ar" ? "EN" : "عربي"}</span>
    </Link>
  );
}
