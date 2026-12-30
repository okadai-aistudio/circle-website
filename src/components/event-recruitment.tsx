"use client";

import { useTokyoDate } from "@/components/use-tokyo-date";
import { eventStatus, type SiteEvent } from "@/data/events";
import { site } from "@/data/site";

export function EventStatus({ event }: { event: SiteEvent }) {
  const today = useTokyoDate();
  return <span className="event-status">{eventStatus(event, today)}</span>;
}

export function EventRecruitment({ event }: { event: SiteEvent }) {
  const today = useTokyoDate();
  const status = eventStatus(event, today);

  return (
    <section className="content-section tinted" id="participate">
      <div className="container split-layout">
        <h2>サークル経由の参加案内</h2>
        <div className="prose">
          {status === "参加メンバー募集中" ? (
            <>
              <p>文理や開発経験を問わず、一緒に挑戦したい岡山大学の学生を歓迎します。イベント自体の参加資格は主催者の案内をご確認ください。</p>
              <ol className="join-steps">
                <li>{event.participation}</li>
                <li>サークルから参加の希望を確認します。初めての方も質問できます。</li>
                <li>仲間集めや申込みについてご案内します。</li>
              </ol>
              <div className="join-socials">
                <a href={site.x} target="_blank" rel="noopener noreferrer">Xで相談する <span aria-hidden="true">↗</span></a>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagramで相談する <span aria-hidden="true">↗</span></a>
              </div>
            </>
          ) : <p>{status === "中止" ? "このイベントは中止です。" : "このイベントのサークル経由の募集は終了しました。"}</p>}
        </div>
      </div>
    </section>
  );
}
