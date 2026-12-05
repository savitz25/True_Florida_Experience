import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

const routes = ["", "/hunts", "/tours", "/camping", "/gallery", "/about", "/faq", "/book", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05");
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/hunts" || route === "/book" ? 0.9 : 0.7,
  }));
}
