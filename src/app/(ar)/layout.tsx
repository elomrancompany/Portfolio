import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import ErrorBoundary from "@/components/ErrorBoundary";

export const metadata: Metadata = {
  title: "شركة العمران للمقاولات العامة | شريككم الاستراتيجي",
  description:
    "شركة العمران للمقاولات العامة - نبني اليوم لمستقبل مستدام. أعمال الحفر والهدم، الخرسانة المسلحة، حديد التسليح، الشدات والنجارة، المباني، المحارة، الدهانات، والعزل المائي.",
  keywords: [
    "شركة العمران للمقاولات العامة",
    "العمران للمقاولات",
    "Zomra East",
    "أعمال الحفر والهدم",
    "أعمال الخرسانة المسلحة",
    "أعمال حديد التسليح",
    "أعمال الشدات والنجارة",
    "أعمال المباني والطوب",
    "أعمال المحارة",
    "أعمال النقاشة والدهانات",
    "أعمال العزل المائي",
  ],
  metadataBase: new URL("https://www.elomraneg.com"),
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      en: "/en",
    },
  },
  openGraph: {
    title: "شركة العمران للمقاولات العامة | شريككم الاستراتيجي",
    description:
      "أعمال مدنية وإنشائية وتشطيبات متكاملة بمواصفات قياسية وجودة هندسية موثوقة في مصر.",
    url: "https://www.elomraneg.com",
    siteName: "EL OMRAN General Contracting",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/projects/concrete-night.png",
        width: 1200,
        height: 630,
        alt: "شركة العمران للمقاولات العامة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة العمران للمقاولات العامة",
    description:
      "أعمال مدنية وإنشائية وتشطيبات متكاملة بمواصفات قياسية في مصر.",
    images: ["/images/projects/concrete-night.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function ArabicRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "شركة العمران للمقاولات العامة",
    alternateName: "EL OMRAN General Contracting",
    description:
      "شركة مقاولات عامة متخصصة في الأعمال الإنشائية والمدنية والتشطيبات والبنية التحتية في مصر.",
    url: "https://www.elomraneg.com",
    foundingDate: "2025",
    address: {
      "@type": "PostalAddress",
      addressLocality: "القاهرة",
      addressCountry: "EG",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+201153895074",
      contactType: "sales",
      email: "elomrancompanyegy@gmail.com",
      areaServed: "EG",
      availableLanguage: ["Arabic", "English"],
    },
    sameAs: [
      "https://web.facebook.com/profile.php?id=61589768965958",
      "https://www.instagram.com/elomranegy/",
    ],
  };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="antialiased min-h-screen">
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
