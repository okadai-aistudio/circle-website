export type Showcase = {
  name: string;
  description: string;
  category: string;
  creator: string;
  url: string;
  status?: string;
  image?: { src: string; alt: string; width: number; height: number };
  githubUrl?: string;
};

export const showcase: readonly Showcase[] = [
  {
    name: "回答します",
    description: "誰かが投稿したお題に、みんなで自由に回答して楽しめるWebサービスです。",
    category: "Webサービス",
    creator: "サークル発起人による個人開発",
    url: "https://kaitousimasu.com/",
    status: "過去に公開・現在の運営状況は未確認",
    image: {
      src: "/projects/kaitousimasu.webp",
      alt: "「回答します」のお題一覧画面。検索や並べ替え、おすすめのお題が表示されている",
      width: 1600,
      height: 900,
    },
  },
];
