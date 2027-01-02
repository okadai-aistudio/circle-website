import Link from "next/link";
import PageHeading from "@/components/page-heading";
import ParticipationFaq from "@/components/participation-faq";
import { activityLocation, firstVisitSurveyUrl, scheduleHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/join/",
  "岡大AIStudioへの参加手順、任意の初参加アンケート、よくある質問。岡山大学の学生は文理や経験を問わず活動を見学できます。",
  "参加案内",
);

export default function Join() {
  return (
    <>
      <PageHeading title="参加案内" description="岡山大学の学生なら、文理・学部・学年・経験を問わず参加できます。" />

      <section className="content-section" id="how-to-join">
        <div className="container split-layout">
          <div><h2>参加までの流れ</h2></div>
          <div className="prose">
            <ol className="join-steps">
              <li><Link href={scheduleHref}>月間活動予定</Link>で日時を確認する。基本の会場は<Link href="/activities/#venue">{activityLocation.main}</Link>です。</li>
              <li><a href={site.x} target="_blank" rel="noopener noreferrer">公式Xで場所・日時の変更や中止を確認する <span aria-hidden="true">↗</span></a></li>
              <li>開催時間中に会場へ直接行く。詳しい居場所は<Link href="#questions">公式SNSのDM</Link>で確認できます。</li>
            </ol>
            <p>{activityLocation.dropIn} 途中参加・途中退出も可能です。</p>
          </div>
        </div>
      </section>

      <section className="content-section" id="first-visit">
        <div className="container split-layout">
          <h2>初めて参加する方へ</h2>
          <div className="prose">
            <p>「こんなWebアプリがあったら便利」「デザインや広報に興味がある」など、気になることを聞かせてください。アイデアがなくても、見学だけでも歓迎です。</p>
            <p>初参加アンケートでは、興味や経験を伺い、当日の案内の参考にします。所要時間は約3分で、回答は任意です。参加の選考には使いません。回答しなくても見学・相談できます。</p>
            <div className="action-group">
              <a href={firstVisitSurveyUrl} className="primary-link" target="_blank" rel="noopener noreferrer">
                初参加アンケートに回答する <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section tinted">
        <div className="container split-layout">
          <h2>プロジェクトから参加する</h2>
          <div className="prose">
            <p>興味のある企画があれば、募集内容を確認してご相談ください。見学・相談時にGitHubは不要です。</p>
            <Link href="/projects/" className="text-arrow">プロジェクトの募集を見る →</Link>
          </div>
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
            <p>参加前の質問や当日の居場所は、公式X・InstagramのDMでお問い合わせください。</p>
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
