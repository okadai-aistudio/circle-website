import Link from "next/link";
import ActivityVenue from "@/components/activity-venue";
import PageHeading from "@/components/page-heading";
import ParticipationFaq from "@/components/participation-faq";
import { activityLocation, scheduleHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/join/",
  "岡大AIStudioへの参加方法、初めて参加する方向けの案内、よくある質問を掲載しています。岡山大学の学生は文理や経験を問わず活動を見学できます。",
  "参加案内",
);

export default function Join() {
  return (
    <>
      <PageHeading title="参加案内" description="思い立ったら、気軽に参加しよう。" />
      <section className="content-section">
        <div className="container split-layout">
          <div><h2>飛び込み参加、大歓迎。</h2></div>
          <div className="prose">
            <p>岡山大学の学生なら、文理・学部・学年・経験を問わず参加できます。初めての方も、作りたいものがまだ決まっていない方も歓迎です。</p>
            <p>{activityLocation.dropIn} 途中参加・途中退出ができ、都合の合う回だけ参加できます。</p>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container split-layout">
          <div><h2>プロジェクトから参加する</h2></div>
          <div className="prose">
            <p>興味のあるプロジェクトを見つけたら、SNSのDMや活動時間中に相談できます。見学・相談時にGitHubは不要です。</p>
            <div className="action-group">
              <Link href="/projects/" className="primary-link">プロジェクト一覧</Link>
              <Link href="/projects/new/" className="secondary-link">立ち上げ案内</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="how-to-join">
        <div className="container split-layout">
          <div><h2>参加までの流れ</h2></div>
          <ol className="join-steps">
            <li><Link href={scheduleHref}>月間活動予定を開く</Link></li>
            <li>参加したい回の日時と基本の活動場所を確認する</li>
            <li><a href={site.x} target="_blank" rel="noopener noreferrer">公式Xで場所・日時の変更や中止を確認する <span aria-hidden="true">↗</span></a></li>
            <li>開催時間中に会場へ直接行く。詳しい居場所は必要に応じて公式SNSのDMなどで確認する</li>
          </ol>
        </div>
      </section>

      <section className="content-section" id="first-visit">
        <div className="container split-layout">
          <h2>初めて参加する方へ</h2>
          <div className="prose">
            <p>見学や相談から気軽に始められます。作りたいものがまだ決まっていない方も歓迎です。</p>
            <p>当日は気になる分野や、試してみたいことがあればお聞かせください。</p>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container split-layout">
          <div><h2>基本の活動場所</h2></div>
          <ActivityVenue />
        </div>
      </section>

      <section className="content-section" id="faq" aria-labelledby="faq-title">
        <div className="container split-layout">
          <h2 id="faq-title">よくある質問</h2>
          <ParticipationFaq />
        </div>
      </section>

      <section className="content-section" id="questions">
        <div className="container split-layout">
          <div><h2>学生の方からの質問・相談</h2></div>
          <div className="prose">
            <p>聞きたいことがあるときは、公式X・InstagramのDM（ダイレクトメッセージ）をご利用ください。</p>
            <div className="join-socials">
              <a href={site.x} target="_blank" rel="noopener noreferrer">Xで質問・相談する <span aria-hidden="true">↗</span></a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagramで質問・相談する <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-layout">
          <div>
            <h2>大学・企業・外部団体の方へ</h2>
            <p>ご連絡は、以下のメールアドレスへお願いいたします。</p>
          </div>
          <p className="email-text">{site.externalContact}</p>
        </div>
      </section>
    </>
  );
}
