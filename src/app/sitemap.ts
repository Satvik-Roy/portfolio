import type { MetadataRoute } from "next";
import { flagshipProjects } from "@/data/projects";

const BASE_URL = "https://satvik-roy.vercel.app";
const STATIC_LAST_MODIFIED = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes: MetadataRoute.Sitemap = flagshipProjects.map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...projectRoutes,
  ];
}
