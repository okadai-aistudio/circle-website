export type SiteEvent = {
  slug: string;
  title: string;
  shortTitle: string;
  start: string;
  end: string;
  status: "recruiting" | "closed" | "cancelled";
  organizer: string;
  venue: string;
  eligibility: string;
  description: string;
  participation: string;
  image: { src: string; alt: string; width: number; height: number };
  officialPage: string;
  organizerPage: string;
};

export const events: readonly SiteEvent[] = [
  {
    slug: "windrix-ai-hackathon-2027",
    title: "WINDRIX AI HACKATHON 2027",
    shortTitle: "ハッカソン",
    start: "2027-03-19",
    end: "2027-03-21",
    status: "recruiting",
    organizer: "大阪大学のAI学生団体 Windrix",
    venue: "大阪。成果発表（Demo Day）の会場として大阪大学豊中キャンパスが案内されています。各日の会場は公式情報をご確認ください。",
    eligibility: "大学生・大学院生（修士・博士）。最新の参加資格はイベント公式ページをご確認ください。",
    description: "大阪大学のAI学生団体 Windrix から招待を受け、岡大AIStudioから一緒に参加する仲間を募るイベントです。",
    participation: "岡大AIStudioの公式X・InstagramのDMで参加希望をお知らせください。",
    image: {
      src: "/events/windrix-ai-hackathon-2027.png",
      alt: "Windrix AI Hackathon 2027の文字と、積み木の上で開発や学習に取り組む学生たちのイラスト",
      width: 1088,
      height: 610,
    },
    officialPage: "https://www.craftstadium.com/hackathon/windrix-ai-hackathon-2027",
    organizerPage: "https://ai-windrix.com/",
  },
];

export function eventHref(slug: string) {
  return `/events/${slug}/`;
}

export function eventStatus(event: SiteEvent, today: string | null) {
  if (event.status === "cancelled") return "中止";
  if (today && today > event.end) return "募集終了（イベント終了）";
  return event.status === "closed" ? "募集終了" : "参加メンバー募集中";
}
