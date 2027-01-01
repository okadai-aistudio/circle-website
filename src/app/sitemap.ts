import type { MetadataRoute } from "next";
import { events, eventHref } from "@/data/events";
import { projects, projectHref } from "@/data/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://okadai-aistudio.com";
  return ["/", "/about/", "/activities/", "/events/", "/projects/", "/projects/new/", "/learning/", "/showcase/", "/join/", ...events.map((event) => eventHref(event.slug)), ...projects.map((p) => projectHref(p.slug))].map(route => ({url: base + route, changeFrequency: "monthly" as const, priority: route === "/" ? 1 : 0.7}));
}
