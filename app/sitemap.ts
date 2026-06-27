import type { MetadataRoute } from "next";
import { conference } from "@/content/conference";
import { navItems } from "@/content/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    url: `${conference.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "weekly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
