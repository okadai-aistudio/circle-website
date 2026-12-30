import EventCard from "@/components/event-card";
import PageHeading from "@/components/page-heading";
import { events } from "@/data/events";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/events/",
  "岡大AIStudioが参加・募集するイベントや、過去に掲載したイベントをご案内します。",
  "イベント",
);

export default function Events() {
  return (
    <>
      <PageHeading title="イベント" description="岡大AIStudioが参加・募集するイベントをご案内します。" />
      <section className="content-section">
        <div className="container">
          <ul className="event-grid" role="list">
            {events.map((event) => <li key={event.slug}><EventCard event={event} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
