import type { MetadataRoute } from "next";
import { company, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${company.domain}`;
  const paths = ["/", "/about", "/projects", "/gmcc", "/contact", ...projects.map((project) => `/projects/${project.slug}`)];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
