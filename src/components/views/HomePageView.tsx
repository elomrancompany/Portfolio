import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import About from "@/components/sections/About";
import Numbers from "@/components/sections/Numbers";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import FieldGallery from "@/components/sections/FieldGallery";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Quality from "@/components/sections/Quality";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import type {
  Locale,
  ProjectItem,
  ProjectMediaItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";

interface HomePageViewProps {
  locale: Locale;
  settings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  media: ProjectMediaItem[];
}

export default function HomePageView({
  locale,
  settings,
  services,
  projects,
  media,
}: HomePageViewProps) {
  return (
    <main>
      <Navbar locale={locale} settings={settings} />
      <Hero locale={locale} settings={settings} />
      <Partners locale={locale} />
      <About locale={locale} settings={settings} />
      <Numbers locale={locale} />
      <Services locale={locale} services={services} />
      <Projects locale={locale} projects={projects} />
      <FieldGallery locale={locale} media={media} />
      <WhyUs locale={locale} />
      <Process locale={locale} />
      <Quality locale={locale} />
      <Contact locale={locale} services={services} settings={settings} />
      <Footer locale={locale} settings={settings} services={services} />
      <WhatsAppFloat whatsapp={settings.whatsapp} />
    </main>
  );
}
