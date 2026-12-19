// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import { EventBadges } from "@/components/EventBadges";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { formatDate } from "@/lib/format";
import { CAPACITY_FULL_MESSAGE, getEventDetail } from "@/lib/services";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const detail = getEventDetail(Number(id));
  if (!detail.ok) notFound();

  const { event, registrations, summary } = detail.value;

  return (
    <>
      <Link href="/" className="back-link">
        Etkinlikler
      </Link>
      <div className="event-heading">
        <h1>{event.title}</h1>
        <EventBadges
          date={event.date}
          registered={summary.registered}
          capacity={event.capacity}
        />
      </div>
      <ul className="event-meta">
        <li>
          <time dateTime={event.date}>{formatDate(event.date)}</time>
        </li>
        <li>{event.location}</li>
        <li>{event.capacity} kişilik kontenjan</li>
      </ul>
      {event.description !== "" && (
        <p className="event-description">{event.description}</p>
      )}
      <SummaryCard summary={summary} />

      <div className="event-layout">
        <section className="panel event-layout__form">
          <h2>Katılımcı kaydı</h2>
          {summary.available > 0 ? (
            <RegistrationForm eventId={event.id} />
          ) : (
            <p className="notice">{CAPACITY_FULL_MESSAGE}</p>
          )}
        </section>

        <section className="event-layout__list">
          <h2>
            Katılımcılar{" "}
            <span className="heading-count">{registrations.length}</span>
          </h2>
          <AttendeeList registrations={registrations} />
        </section>
      </div>
    </>
  );
}
