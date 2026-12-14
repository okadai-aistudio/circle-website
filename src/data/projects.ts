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
  image?: { src: string; alt: string; width: number; height: number };
};

// 公開承認済みの情報のみ。原本: okadai-aistudio/projects。
export const projects: readonly Project[] = [
  {
    "slug": "kaitousimasu-operations",
    "name": "回答します",
    "description": "お題に自由に回答して楽しめる既存Webサービスを題材に、広報・企画・運営を実践するプロジェクトです。",
    "purpose": "Webサービスの普及・運営を実践し、利用者のニーズやサービスを広める方法を学ぶ。",
    "activityStatus": "企画中",
    "recruitmentStatus": "募集中",
    "roles": [
      {
        "name": "広報・マーケティング",
        "description": "SNSでの宣伝、認知拡大、利用者獲得施策"
      },
      {
        "name": "企画",
        "description": "需要調査、サービスの改善案、新しい企画の検討"
      },
      {
        "name": "運営",
        "description": "サービスの運営方法、利用者の意見の分析"
      },
      {
        "name": "デザイン",
        "description": "宣伝素材やサービスのデザイン改善"
      }
    ],
    "experience": "文理・経験不問。プログラミング経験がなくても参加できます。",
    "activity": "需要調査、認知拡大・利用者獲得施策の検討、広報素材制作、運営・改善案の検討。岡大AIStudioの活動場所を利用し、活動頻度は参加者と相談して決定します。サービスの本格的な運営再開は別途判断します。",
    "updated": "2026-12-07",
    "githubUrl": "https://github.com/okadai-aistudio/projects/tree/main/projects/kaitousimasu-operations",
    "image": {
      "src": "/recruitment/kaitousimasu-operations.webp",
      "alt": "「回答します」のトップ画面。サービス紹介と「お題を見る」「検索」のボタンが並ぶ",
      "width": 1600,
      "height": 900
    }
  }
];

export function projectHref(slug: string) {
  return `/projects/${slug}/`;
}

export const recruitingProjects = projects.filter(
  (project) => project.recruitmentStatus === "募集中" &&
    (project.activityStatus === "企画中" || project.activityStatus === "活動中"),
);
