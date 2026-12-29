import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { company, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${company.domain}`;
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.8, changeFrequency: "weekly" as const })),
    { path: "/30x40-sites-in-mysore", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    ...posts.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/gmcc", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  ];
  return pages.map((page) => ({
    url: `${base}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
