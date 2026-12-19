// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import { CapacityMeter } from "@/components/CapacityMeter";
import { EventBadges } from "@/components/EventBadges";
import { formatDate, formatDateParts } from "@/lib/format";
import { listEvents } from "@/lib/services";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <h1>Etkinlikler</h1>
      {events.length === 0 ? (
        <p className="muted">
          Henüz etkinlik yok.{" "}
          <Link href="/events/new">İlk etkinliği oluşturun</Link>.
        </p>
      ) : (
        <ol className="event-list">
          {events.map((event) => {
            const { day, month } = formatDateParts(event.date);
            return (
              <li key={event.id} className="event-row">
                <time
                  className="date-stub"
                  dateTime={event.date}
                  title={formatDate(event.date)}
                >
                  <span className="date-stub__day">{day}</span>
                  <span className="date-stub__month">{month}</span>
                </time>
                <div className="event-row__info">
                  <Link
                    href={`/events/${event.id}`}
                    className="event-row__title"
                  >
                    {event.title}
                  </Link>
                  <span className="muted">{event.location}</span>
                </div>
                <div className="event-row__capacity">
                  <span className="event-row__count">
                    {event.registeredCount} / {event.capacity}
                    <span className="muted"> kayıtlı</span>
                  </span>
                  <CapacityMeter
                    registered={event.registeredCount}
                    capacity={event.capacity}
                  />
                </div>
                <EventBadges
                  date={event.date}
                  registered={event.registeredCount}
                  capacity={event.capacity}
                />
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
