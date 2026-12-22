import HomePageView from "@/components/views/HomePageView";
import { getProjects, getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;

export default async function ArabicHomePage() {
  const [settings, services, projects] = await Promise.all([
    getSiteSettings(),
    getServices(false),
    getProjects(false),
  ]);

  return (
    <HomePageView
      locale="ar"
      settings={settings}
      services={services}
      projects={projects}
    />
  );
}
