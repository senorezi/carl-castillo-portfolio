import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { HOME, SITE_URL, projectPath } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [HOME, ...PROJECTS.map((p) => projectPath(p.slug))].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
