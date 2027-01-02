import { events } from "@/data/events";

export type ScheduleKind = "activity" | "study" | "exchange" | "event";

export type ScheduleEntry = {
  id: string;
  title: string;
  shortTitle?: string;
  kind: ScheduleKind;
  start: string;
  end?: string;
  startTime?: string;
  endTime?: string;
  venue: string;
  description: string;
  participation: string;
  status: "scheduled" | "cancelled";
  eventSlug?: string;
};

export const scheduleRange = { first: "2026-11", last: "2027-03" };

// Months with a published regular-activity schedule. A published month can have no entries.
export const publishedMonths: readonly string[] = ["2026-11", "2026-12", "2027-01"];

export const scheduleKindLabels: Record<ScheduleKind, string> = {
  activity: "通常活動",
  study: "勉強会",
  exchange: "情報交換会",
  event: "イベント",
};

type ArchivedSlot = [day: number, start: string, end: string, kind?: "study" | "exchange"];

function archivedActivities(month: string, slots: ArchivedSlot[]): ScheduleEntry[] {
  return slots.map(([day, startTime, endTime, archivedKind]) => {
    const kind = archivedKind ?? "activity";
    const date = `${month}-${String(day).padStart(2, "0")}`;
    return {
      id: `activity-${date}`,
      title: scheduleKindLabels[kind],
      shortTitle: kind === "exchange" ? "交流会" : undefined,
      kind,
      start: date,
      startTime,
      endTime,
      venue: "岡山大学 中央図書館 本館3階 グループ学修室2A（予約できない場合は2Bとの案内）",
      description: "当時の予定表には、AIの学習・開発、プログラミング・個人開発、情報交換・技術相談などが活動例として掲載されています。",
      participation: "当時の予定表で、途中参加・途中退出可と案内されていました。",
      status: "scheduled",
    };
  });
}

// Transcribed from the schedule images checked into public/schedules/.
const archivedEntries = [
  ...archivedActivities("2026-11", [
    [20, "18:30", "20:00"],
    [21, "14:00", "17:00"],
    [22, "14:00", "17:00"],
    [23, "12:30", "15:30"],
    [25, "17:30", "20:00"],
    [26, "17:00", "20:00"],
    [27, "17:00", "20:00"],
    [28, "12:30", "15:30"],
    [29, "14:00", "17:00"],
    [30, "18:00", "20:00"],
  ]),
  ...archivedActivities("2026-12", [
    [4, "17:00", "20:00", "exchange"],
    [5, "14:00", "17:00"],
    [6, "14:00", "17:00"],
    [7, "17:30", "20:00"],
    [9, "17:30", "20:00"],
    [10, "17:30", "20:00", "study"],
    [11, "17:00", "20:00", "exchange"],
    [13, "14:00", "17:00"],
    [14, "17:30", "20:00"],
    [16, "17:30", "20:00"],
    [18, "17:00", "20:00", "exchange"],
    [19, "14:00", "17:00"],
    [20, "14:00", "17:00"],
    [21, "17:30", "20:00"],
    [23, "17:30", "20:00"],
    [24, "17:30", "20:00", "study"],
  ]),
];

const regularEntries: readonly ScheduleEntry[] = [
  {"id":"activity-2027-01-04","title":"Web開発・運営","kind":"activity","start":"2027-01-04","startTime":"14:30","endTime":"16:30","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-06","title":"Web開発・運営","kind":"activity","start":"2027-01-06","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-07","title":"Web開発・勉強会","kind":"study","start":"2027-01-07","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-13","title":"Web開発・運営","kind":"activity","start":"2027-01-13","startTime":"15:00","endTime":"18:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-14","title":"Web開発・勉強会","kind":"study","start":"2027-01-14","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-15","title":"Web開発・情報交換","kind":"exchange","start":"2027-01-15","startTime":"14:30","endTime":"16:30","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-18","title":"Web開発・運営","kind":"activity","start":"2027-01-18","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-20","title":"Web開発・運営","kind":"activity","start":"2027-01-20","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-21","title":"Web開発・勉強会","kind":"study","start":"2027-01-21","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-22","title":"Web開発・情報交換","kind":"exchange","start":"2027-01-22","startTime":"15:00","endTime":"18:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-23","title":"Web開発・運営","kind":"activity","start":"2027-01-23","startTime":"14:00","endTime":"17:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-24","title":"Web開発・運営","kind":"activity","start":"2027-01-24","startTime":"14:00","endTime":"16:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-25","title":"Web開発・運営","kind":"activity","start":"2027-01-25","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-27","title":"Web開発・運営","kind":"activity","start":"2027-01-27","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-28","title":"Web開発・勉強会","kind":"study","start":"2027-01-28","startTime":"17:30","endTime":"20:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
  {"id":"activity-2027-01-31","title":"Web開発・運営","kind":"activity","start":"2027-01-31","startTime":"14:00","endTime":"17:00","venue":"岡山大学 中央図書館本館1階 ラーニングコモンズ","description":"AIを活用し、Webサービスの開発・公開・運営に取り組みます。勉強会・情報交換への参加は任意です。","participation":"途中参加・途中退出可。当日の詳しい居場所は公式X・InstagramのDMへ。変更・中止は公式Xで案内します。","status":"scheduled"},
];

export const schedules: readonly ScheduleEntry[] = [
  ...archivedEntries,
  ...regularEntries,
  ...events.map((event): ScheduleEntry => ({
    id: event.slug,
    title: event.title,
    shortTitle: event.shortTitle,
    kind: "event",
    start: event.start,
    end: event.end,
    venue: event.venue,
    description: `${event.organizer}が主催するハッカソンです。`,
    participation: "サークル経由の参加方法や募集状況はイベント詳細をご確認ください。",
    status: event.status === "cancelled" ? "cancelled" : "scheduled",
    eventSlug: event.slug,
  })),
];
