import type { MetadataRoute } from "next";
import { projects, projectHref } from "@/data/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://okadai-aistudio.com";
  return ["/", "/about/", "/activities/", "/projects/", "/projects/new/", "/showcase/", "/join/", ...projects.map((p) => projectHref(p.slug))].map(route => ({url: base + route, changeFrequency: "monthly" as const, priority: route === "/" ? 1 : 0.7}));
}
