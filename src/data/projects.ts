import registry from "./.projects.generated.json";
import images from "./project-images.json";

export type Project = {
  slug: string;
  name: string;
  description: string;
  introduction: readonly string[];
  purpose: string;
  activityStatus: "企画中" | "活動中" | "休止中" | "完了";
  recruitmentStatus: "募集中" | "募集なし" | "募集停止";
  roles: readonly { name: string; description: string }[];
  recruitment?: { experience: string; location: string; frequency: string };
  activity: string;
  updated: string;
  githubUrl: string;
  image?: { src: string; alt: string; width: number; height: number };
};

const projectImages: Readonly<Partial<Record<string, NonNullable<Project["image"]>>>> = images;

export const projects: readonly Project[] = (registry.projects as Omit<Project, "image">[]).map((project) => ({
  ...project,
  image: projectImages[project.slug],
}));

export const retiredProjectSlugs: readonly string[] = registry.retired;

export function projectHref(slug: string) {
  return `/projects/${slug}/`;
}

export const recruitingProjects = projects.filter(
  (project) => project.recruitmentStatus === "募集中" &&
    (project.activityStatus === "企画中" || project.activityStatus === "活動中"),
);
