// Yeni etkinlik oluşturma sayfası.
import Link from "next/link";
import { EventForm } from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <>
      <Link href="/" className="back-link">
        Etkinlikler
      </Link>
      <h1>Yeni etkinlik</h1>
      <p className="muted lead">
        Etkinlik oluşturulduktan sonra katılımcı kaydı hemen açılır.
      </p>
      <section className="panel panel--form">
        <EventForm />
      </section>
    </>
  );
}
