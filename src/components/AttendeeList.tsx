// Katılımcı listesi: her satırda check-in butonu veya check-in saati bulunur.
import { cancelRegistrationAction, checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";
import { CancelButton } from "./CancelButton";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return (
      <p className="muted">
        Henüz kayıtlı katılımcı yok. Kayıt formundan ilk katılımcıyı ekleyin.
      </p>
    );
  }

  return (
    <ul className="attendee-list">
      {registrations.map((registration) => (
        <li key={registration.id} className="attendee">
          <div className="attendee__info">
            <span className="attendee__name">{registration.fullName}</span>
            <span className="attendee__email">{registration.email}</span>
          </div>
          <div className="attendee__actions">
            <CheckInCell registration={registration} />
            <CancelCell registration={registration} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, fullName, checkedInAt } = registration;
  if (checkedInAt) {
    return (
      <span className="checked-in">
        Check-in <time dateTime={checkedInAt}>{formatTime(checkedInAt)}</time>
      </span>
    );
  }

  return (
    <form action={checkInAction.bind(null, eventId, id)}>
      <button className="button" aria-label={`${fullName} için check-in yap`}>
        Check-in yap
      </button>
    </form>
  );
}

function CancelCell({ registration }: { registration: Registration }) {
  const { id, eventId, fullName, checkedInAt } = registration;
  if (checkedInAt) return null;

  return (
    <form action={cancelRegistrationAction.bind(null, eventId, id)}>
      <CancelButton fullName={fullName} />
    </form>
  );
}
