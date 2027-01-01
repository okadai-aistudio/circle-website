import Link from "next/link";
import { notFound } from "next/navigation";
import { EventRecruitment, EventStatus } from "@/components/event-recruitment";
import PageHeading from "@/components/page-heading";
import StudioMedia from "@/components/studio-media";
import { eventHref, events } from "@/data/events";
import { dateRangeLabel } from "@/lib/calendar";
import { pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const event = events.find((entry) => entry.slug === slug);
  if (!event) notFound();
  return pageMetadata(
    eventHref(event.slug),
    `${dateRangeLabel(event.start, event.end)}開催予定。岡大AIStudioからの参加方法とイベント概要をご案内します。`,
    event.title,
  );
}

export default async function EventDetail({ params }: Props) {
  const { slug } = await params;
  const event = events.find((entry) => entry.slug === slug);
  if (!event) notFound();

  return (
    <>
      <PageHeading title={event.title} description={dateRangeLabel(event.start, event.end)} />
      <section className="content-section">
        <div className="container event-hero">
          <div className="event-image tone-yellow">
            <StudioMedia image={event.image} width={event.image.width} height={event.image.height} icon="calendar" eager />
          </div>
          <div className="event-intro prose">
            <EventStatus event={event} />
            <p>{event.description}</p>
            <Link href="#participate" className="primary-link">サークル経由の参加案内 ↓</Link>
          </div>
        </div>
      </section>
      <section className="content-section tinted">
        <div className="container split-layout">
          <h2>ハッカソンとは？</h2>
          <p>限られた時間の中で、仲間とアイデアを考え、アプリやサービスなどを試作し、成果を発表するイベントです。開発のほか、アイデア出しやデザイン、発表など、得意なことから関われます。</p>
        </div>
      </section>
      <section className="content-section">
        <div className="container split-layout">
          <h2>イベント概要</h2>
          <dl className="organization-details">
            <dt>名称</dt><dd>{event.title}</dd>
            <dt>日程</dt><dd>{dateRangeLabel(event.start, event.end)}</dd>
            <dt>主催</dt><dd>{event.organizer}</dd>
            <dt>場所</dt><dd>{event.venue}</dd>
            <dt>参加資格</dt><dd>{event.eligibility}</dd>
          </dl>
        </div>
      </section>
      <EventRecruitment event={event} />
      <section className="content-section">
        <div className="container split-layout">
          <h2>公式情報</h2>
          <div className="prose">
            <p>参加資格・会場・当日の進行などは、主催者の最新の案内をご確認ください。</p>
            <div className="action-group">
              <a href={event.officialPage} className="text-arrow" target="_blank" rel="noopener noreferrer">イベント公式ページ <span aria-hidden="true">↗</span></a>
              <a href={event.organizerPage} className="text-arrow" target="_blank" rel="noopener noreferrer">Windrix公式サイト <span aria-hidden="true">↗</span></a>
            </div>
            <p>岡大AIStudioでは、今後も仲間と学び、開発の幅を広げられる外部イベントに挑戦していきます。</p>
            <Link href="/events/" className="text-arrow">← イベント一覧へ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
