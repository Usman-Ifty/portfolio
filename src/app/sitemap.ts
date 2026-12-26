import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
