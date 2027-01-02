import Link from "next/link";
import ActivitySchedule from "@/components/activity-schedule";
import ActivityVenue from "@/components/activity-venue";
import PageHeading from "@/components/page-heading";
import { activityLocation } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";
import { loadScheduleImages } from "@/lib/schedule-images.mjs";
import { validateSchedules } from "@/lib/validate-schedules";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "/activities/",
  "岡大AIStudioの月間活動予定と活動内容。Webサービスの開発・公開・運営を中心に、任意の勉強会・情報交換会・成果発表を行います。",
  "活動・予定",
);

const activities = [
  {
    id: "study",
    title: "勉強会",
    detail: "木曜の活動では、AIやプログラミングなど、開発に役立つ知識を学ぶ勉強会を基本としています。",
  },
  {
    id: "exchange",
    title: "情報交換会",
    detail: "金曜の活動では、AIのニュースや作品、アイデアを持ち寄り、相談や雑談をする情報交換会を基本としています。",
  },
  {
    id: "showcase",
    title: "成果発表",
    detail: "希望者は作品や開発の途中で得た知見を紹介できます。サイトなどで公開する場合は、制作者の同意を確認します。",
  },
  {
    id: "online",
    title: "オンラインでの交流・開発",
    detail: "オンラインでも交流したり一緒に開発したりできる環境を整えていく予定です。",
  },
];

export default async function Activities() {
  validateSchedules();
  const scheduleImages = await loadScheduleImages();

  return (
    <>
      <PageHeading title="活動・予定" description="月間カレンダーと活動場所、ふだんの活動を確認できます。" />
      <ActivitySchedule scheduleImages={scheduleImages} />

      <section className="content-section tinted" id="venue">
        <div className="container split-layout">
          <h2>活動場所・参加案内</h2>
          <div className="prose">
            <ActivityVenue />
            <p>{activityLocation.dropIn}</p>
            <Link href="/join/" className="text-arrow">参加案内を見る →</Link>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-layout">
          <h2>イベント</h2>
          <div className="prose">
            <p>ハッカソンなど、外部イベントの募集状況と参加方法を案内しています。</p>
            <Link href="/events/" className="text-arrow">イベントの募集を見る →</Link>
          </div>
        </div>
      </section>

      <section className="content-section tinted" id="development">
        <div className="container split-layout">
          <div><h2>Webサービスの開発・公開・運営</h2></div>
          <div className="prose">
            <p>個人でもチームでも、身近な困りごとからWebアプリを考えます。AIは画面の試作やコードの検討、テストに活用できます。アプリ自体にAI機能を入れる必要はありません。</p>
            <p>公開後は、使ってほしい人にサービスを紹介し、感想を聞いて改善します。企画の相談や試作品の使い勝手を確かめるところからでも参加できます。</p>
            <Link href="/projects/" className="text-arrow">プロジェクトを探す →</Link>
          </div>
        </div>
      </section>

      <section className="content-section" aria-labelledby="activity-types">
        <div className="container activity-list">
          <h2 id="activity-types">勉強会・交流・発表</h2>
          <p className="project-intro">勉強会・情報交換会への参加は任意で、その時間も各自の開発を続けられます。開催日は月間カレンダーをご確認ください。</p>
          {activities.map((activity) => (
            <article className="activity-row" key={activity.id} id={activity.id}>
              <h3>{activity.title}</h3>
              <p>{activity.detail}</p>
            </article>
          ))}
        </div>
      </section>

    </>
  );
}
