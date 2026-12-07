export type Project = {
  slug: string;
  name: string;
  description: string;
  purpose: string;
  activityStatus: "企画中" | "活動中" | "休止中" | "完了";
  recruitmentStatus: "募集中" | "募集なし" | "募集停止";
  roles: readonly { name: string; description: string }[];
  experience: string;
  activity: string;
  updated: string;
  githubUrl?: string;
};

// 公開承認済みの情報のみ。原本: okadai-aistudio/projects。
// 初回プロジェクトは正式登録後に追加する。
export const projects: readonly Project[] = [];

export function projectHref(slug: string) {
  return `/projects/${slug}/`;
}

export const recruitingProjects = projects.filter(
  (project) => project.recruitmentStatus === "募集中" &&
    (project.activityStatus === "企画中" || project.activityStatus === "活動中"),
);
