import HomePageView from "@/components/views/HomePageView";
import { getAllMedia, getProjects, getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;

export default async function ArabicHomePage() {
  const [settings, services, projects, media] = await Promise.all([
    getSiteSettings(),
    getServices(false),
    getProjects(false),
    getAllMedia(false),
  ]);

  return (
    <HomePageView
      locale="ar"
      settings={settings}
      services={services}
      projects={projects}
      media={media}
    />
  );
}
