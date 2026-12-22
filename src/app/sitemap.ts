import type { MetadataRoute } from "next";
import { getProjects, getServices } from "@/lib/cms";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.elomraneg.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects] = await Promise.all([
    getServices(false),
    getProjects(false),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/en`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/quote`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/en/quote`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.flatMap((s) => [
    {
      url: `${BASE_URL}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/en/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]);

  const projectRoutes: MetadataRoute.Sitemap = projects.flatMap((p) => [
    {
      url: `${BASE_URL}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: p.slug === "zomra-east" ? 0.95 : 0.8,
    },
    {
      url: `${BASE_URL}/en/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: p.slug === "zomra-east" ? 0.9 : 0.75,
    },
  ]);

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
