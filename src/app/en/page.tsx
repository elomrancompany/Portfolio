import HomePageView from "@/components/views/HomePageView";
import { getAllMedia, getProjects, getServices, getSiteSettings } from "@/lib/cms";

export const revalidate = 60;

export default async function EnglishHomePage() {
  const [settings, services, projects, media] = await Promise.all([
    getSiteSettings(),
    getServices(false),
    getProjects(false),
    getAllMedia(false),
  ]);

  return (
    <HomePageView
      locale="en"
      settings={settings}
      services={services}
      projects={projects}
      media={media}
    />
  );
}
