type StudioImage = { src: string; alt: string; width: number; height: number };

// Add the approved WebP in public/studio/ and its URL, alt text, and dimensions here.
export const studioImages: Partial<Record<"hero" | "web" | "ai" | "games" | "making" | "learning", StudioImage>> = {
  hero: {
    src: "/studio/okadai-ai-studio-banner.png",
    alt: "紺色を背景に、岡大AIStudioの文字と青と黄色の帽子をかぶった公式キャラクター",
    width: 1672,
    height: 941,
  },
  web: {
    src: "/studio/web.webp",
    alt: "ノートPCに表示されたWebサイトと、スマートフォンに表示されたアプリ",
    width: 1448,
    height: 1086,
  },
  ai: {
    src: "/studio/ai.webp",
    alt: "ニューラルネットワークの図を表示するノートPCと、生成や分析を表すアイコン",
    width: 1448,
    height: 1086,
  },
  games: {
    src: "/studio/games.webp",
    alt: "黄色い背景に置かれた、カラフルなボタン付きのゲームコントローラー",
    width: 1448,
    height: 1086,
  },
  making: {
    src: "/studio/making.webp",
    alt: "紫の背景に、色とりどりの立体や階段、透明な造形を組み合わせた作品",
    width: 1448,
    height: 1086,
  },
  learning: {
    src: "/studio/learning.webp",
    alt: "仲間と試作し、アイデアから試行錯誤とプログラミングを経て発見へ進む様子",
    width: 1672,
    height: 941,
  },
};
