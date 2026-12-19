// Etkinliğin kayıtlı, check-in yapan ve boş kontenjan sayılarını gösterir.
import type { EventSummary } from "@/lib/types";
import { CapacityMeter } from "./CapacityMeter";

export function SummaryCard({ summary }: { summary: EventSummary }) {
  const capacity = summary.registered + summary.available;

  return (
    <section className="summary-card" aria-label="Kontenjan durumu">
      <CapacityMeter
        registered={summary.registered}
        checkedIn={summary.checkedIn}
        capacity={capacity}
        size="large"
      />
      <dl className="summary-card__numbers">
        <div className="summary-card__item summary-card__item--checked-in">
          <dt>Check-in yapan</dt>
          <dd>{summary.checkedIn}</dd>
        </div>
        <div className="summary-card__item summary-card__item--registered">
          <dt>Kayıtlı</dt>
          <dd>{summary.registered}</dd>
        </div>
        <div className="summary-card__item">
          <dt>Boş kontenjan</dt>
          <dd>{summary.available}</dd>
        </div>
      </dl>
    </section>
  );
}
