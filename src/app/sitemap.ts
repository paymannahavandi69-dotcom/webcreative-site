import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://webcreative.site";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/ai-lab",
    "/blog",
    "/contact",
    "/privacy",
    "/terms"
  ].map((route) => ({
    url: base + route,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: base + "/services/" + s.slug,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9
  }));

  const blogRoutes = BLOG_POSTS.map((p) => ({
    url: base + "/blog/" + p.slug,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
