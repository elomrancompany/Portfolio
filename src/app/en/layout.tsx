import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import ErrorBoundary from "@/components/ErrorBoundary";

export const metadata: Metadata = {
  title: "EL OMRAN General Contracting | Building Quality. Delivering Excellence.",
  description:
    "EL OMRAN General Contracting in Egypt: Excavation & Demolition, Reinforced Concrete, Steel Reinforcement, Formwork & Carpentry, Masonry, Plastering, Painting, and Waterproofing.",
  keywords: [
    "EL OMRAN General Contracting",
    "Zomra East New Cairo",
    "Excavation and Demolition Egypt",
    "Reinforced Concrete Works Egypt",
    "Steel Reinforcement Works",
    "Formwork and Carpentry",
    "Masonry Works",
    "Plastering Works",
    "Painting and Finishing Works",
    "Waterproofing Works",
  ],
  metadataBase: new URL("https://www.elomraneg.com"),
  alternates: {
    canonical: "/en",
    languages: {
      ar: "/",
      en: "/en",
    },
  },
  openGraph: {
    title: "EL OMRAN General Contracting | Strategic Construction Partner",
    description:
      "Building Quality. Delivering Excellence. Full-scope civil, structural concrete, and finishing services in Egypt.",
    url: "https://www.elomraneg.com/en",
    siteName: "EL OMRAN General Contracting",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/projects/concrete-night.png",
        width: 1200,
        height: 630,
        alt: "EL OMRAN General Contracting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EL OMRAN General Contracting",
    description:
      "Building Quality. Delivering Excellence. Civil, structural, and finishing works across Egypt.",
    images: ["/images/projects/concrete-night.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body className="antialiased min-h-screen">
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
