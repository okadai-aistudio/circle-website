import Link from "next/link";
import { EventStatus } from "@/components/event-recruitment";
import StudioMedia from "@/components/studio-media";
import { eventHref, type SiteEvent } from "@/data/events";
import { dateRangeLabel } from "@/lib/calendar";

export default function EventCard({ event }: { event: SiteEvent }) {
  return (
    <article className="media-card event-card">
      <div className="event-image tone-yellow">
        <StudioMedia image={event.image} width={event.image.width} height={event.image.height} icon="calendar" />
      </div>
      <div className="media-card-content">
        <EventStatus event={event} />
        <h3>{event.title}</h3>
        <p>{dateRangeLabel(event.start, event.end)}</p>
        <Link href={eventHref(event.slug)} className="text-arrow" aria-label={`${event.title}の詳細・参加案内`}>詳細・参加案内 →</Link>
      </div>
    </article>
  );
}
