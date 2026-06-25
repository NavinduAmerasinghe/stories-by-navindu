import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { stories } from "@/data/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/stories", "/photography", "/contact"].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const storyRoutes = stories.map((s) => ({
    url: `${site.url}/stories/${s.slug}`,
    lastModified: new Date(s.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...storyRoutes];
}
